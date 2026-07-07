import { Request, Response } from 'express';
import {
  sequelize,
  Option,
  Organization,
  OrganizationLocation,
  OrganizationOption,
} from '../models';
import { hashPassword } from '../utils/password';

const MOBILE_RE = /^[6-9]\d{9}$/;
const PIN_RE = /^\d{6}$/;

interface LocationInput {
  address?: string;
  stateId?: number | null;
  districtId?: number | null;
  city?: string | null;
  area?: string | null;
  pincode?: string | null;
  isPrimary?: boolean;
}

interface CreateOrgInput {
  mobile?: string;
  whatsapp?: string | null;
  email?: string | null;
  password?: string | null;
  preferredLanguage?: string;
  name?: string;
  businessCategory?: string;
  organizationSize?: string | null;
  yearEstablished?: string | null;
  about?: string | null;
  website?: string | null;
  logoName?: string | null;
  premisesPhotoName?: string | null;
  contactName?: string;
  designation?: string | null;
  contactNumber?: string | null;
  contactEmail?: string | null;
  preferredContactMethod?: string | null;
  preferredTimings?: string | null;
  salaryMin?: number | null;
  salaryMax?: number | null;
  otherPerks?: string | null;
  roles?: string[];
  employmentTypes?: string[];
  shiftPatterns?: string[];
  perks?: string[];
  legalEntityType?: string | null;
  gstin?: string | null;
  udyam?: string | null;
  pan?: string | null;
  licenseNumber?: string | null;
  authorizedPersonName?: string | null;
  idProofName?: string | null;
  agreeTerms?: boolean;
  consentContact?: boolean;
  locations?: LocationInput[];
}

const trimOrNull = (v?: string | null): string | null => {
  const t = (v ?? '').trim();
  return t.length > 0 ? t : null;
};

/** Creates an employer/organization record with all its references. */
export const createOrganization = async (req: Request, res: Response): Promise<Response> => {
  const body = req.body as CreateOrgInput;

  // --- Validate the essentials (mirrors the client-side required fields) ---
  if (!body.mobile || !MOBILE_RE.test(body.mobile)) {
    return res.status(400).json({ message: 'A valid 10-digit mobile number is required' });
  }
  if (!trimOrNull(body.name)) {
    return res.status(400).json({ message: 'Organization name is required' });
  }
  if (!trimOrNull(body.businessCategory)) {
    return res.status(400).json({ message: 'Business category is required' });
  }
  if (!trimOrNull(body.contactName)) {
    return res.status(400).json({ message: 'Contact person name is required' });
  }
  if (body.agreeTerms !== true) {
    return res.status(400).json({ message: 'You must accept the terms & conditions' });
  }

  const primary = body.locations?.[0];
  if (!primary || !trimOrNull(primary.address)) {
    return res.status(400).json({ message: 'A primary location address is required' });
  }
  if (primary.pincode && !PIN_RE.test(primary.pincode)) {
    return res.status(400).json({ message: 'Enter a valid 6-digit pincode' });
  }

  try {
    // Build a lookup of option ids keyed by `group:value`.
    const options = await Option.findAll({ attributes: ['id', 'group', 'value'] });
    const optionId = new Map<string, number>();
    for (const o of options) optionId.set(`${o.group}:${o.value}`, o.id);

    const resolveSingle = (group: string, value?: string | null): number | null =>
      value ? optionId.get(`${group}:${value}`) ?? null : null;

    const resolveMulti = (group: string, values?: string[]): number[] =>
      (values ?? [])
        .map((v) => optionId.get(`${group}:${v}`))
        .filter((id): id is number => typeof id === 'number');

    const businessCategoryId = resolveSingle('business_category', body.businessCategory);
    if (businessCategoryId === null) {
      return res.status(400).json({ message: 'Unknown business category' });
    }

    const selectedOptionIds = [
      ...resolveMulti('hiring_role', body.roles),
      ...resolveMulti('employment_type', body.employmentTypes),
      ...resolveMulti('shift_pattern', body.shiftPatterns),
      ...resolveMulti('perk', body.perks),
    ];

    const passwordHash = body.password ? hashPassword(body.password) : null;

    const result = await sequelize.transaction(async (tx) => {
      const org = await Organization.create(
        {
          mobile: body.mobile as string,
          whatsapp: trimOrNull(body.whatsapp),
          email: trimOrNull(body.email),
          passwordHash,
          preferredLanguage: body.preferredLanguage === 'hi' ? 'hi' : 'en',
          name: (body.name as string).trim(),
          businessCategoryId,
          organizationSizeId: resolveSingle('organization_size', body.organizationSize),
          yearEstablished: trimOrNull(body.yearEstablished),
          about: trimOrNull(body.about),
          website: trimOrNull(body.website),
          logoName: trimOrNull(body.logoName),
          premisesPhotoName: trimOrNull(body.premisesPhotoName),
          contactName: (body.contactName as string).trim(),
          designationId: resolveSingle('designation', body.designation),
          contactNumber: trimOrNull(body.contactNumber),
          contactEmail: trimOrNull(body.contactEmail),
          preferredContactMethodId: resolveSingle('contact_method', body.preferredContactMethod),
          preferredTimings: trimOrNull(body.preferredTimings),
          salaryMin: typeof body.salaryMin === 'number' ? body.salaryMin : null,
          salaryMax: typeof body.salaryMax === 'number' ? body.salaryMax : null,
          otherPerks: trimOrNull(body.otherPerks),
          legalEntityTypeId: resolveSingle('legal_entity_type', body.legalEntityType),
          gstin: trimOrNull(body.gstin),
          udyam: trimOrNull(body.udyam),
          pan: trimOrNull(body.pan),
          licenseNumber: trimOrNull(body.licenseNumber),
          authorizedPersonName: trimOrNull(body.authorizedPersonName),
          idProofName: trimOrNull(body.idProofName),
          consentContact: body.consentContact !== false,
          status: 'pending',
        },
        { transaction: tx }
      );

      const locations = (body.locations ?? [])
        .filter((loc) => trimOrNull(loc.address))
        .map((loc, index) => ({
          organizationId: org.id,
          address: (loc.address as string).trim(),
          stateId: typeof loc.stateId === 'number' ? loc.stateId : null,
          districtId: typeof loc.districtId === 'number' ? loc.districtId : null,
          city: trimOrNull(loc.city),
          area: trimOrNull(loc.area),
          pincode: trimOrNull(loc.pincode),
          isPrimary: index === 0,
          sortOrder: index,
        }));
      if (locations.length > 0) {
        await OrganizationLocation.bulkCreate(locations, { transaction: tx });
      }

      if (selectedOptionIds.length > 0) {
        await OrganizationOption.bulkCreate(
          selectedOptionIds.map((id) => ({ organizationId: org.id, optionId: id })),
          { transaction: tx }
        );
      }

      return org;
    });

    return res.status(201).json({
      id: result.id,
      status: result.status,
      message: 'Registration submitted. Verification pending.',
    });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};
