import { Request, Response } from 'express';
import {
  Option,
  State,
  District,
  Organization,
  OrganizationLocation,
  OrganizationOption,
} from '../models';
import { verifyPassword } from '../utils/password';
import { signToken } from '../utils/jwt';
import type { AuthedRequest } from '../middlewares/auth.middleware';

const MOBILE_RE = /^[6-9]\d{9}$/;

/** Placeholder OTP request — confirms the mobile belongs to a registered org. */
export const sendOtp = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { mobile } = req.body as { mobile?: string };
    if (!mobile || !MOBILE_RE.test(mobile)) {
      return res.status(400).json({ message: 'Enter a valid 10-digit mobile number' });
    }
    const org = await Organization.findOne({ where: { mobile }, attributes: ['id'] });
    if (!org) {
      return res.status(404).json({ message: 'No account found for this mobile number' });
    }
    // Demo: an OTP would be sent by SMS here.
    return res.status(200).json({ message: 'OTP sent' });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

/** Logs an organization in by password or by OTP (demo). Returns a JWT. */
export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { mobile, password, otp } = req.body as {
      mobile?: string;
      password?: string;
      otp?: string;
    };
    if (!mobile || !MOBILE_RE.test(mobile)) {
      return res.status(400).json({ message: 'Enter a valid 10-digit mobile number' });
    }

    const org = await Organization.findOne({ where: { mobile } });
    if (!org) {
      return res.status(404).json({ message: 'No account found for this mobile number' });
    }

    if (password) {
      if (!org.passwordHash) {
        return res
          .status(400)
          .json({ message: 'This account has no password set. Please log in with OTP.' });
      }
      if (!verifyPassword(password, org.passwordHash)) {
        return res.status(401).json({ message: 'Incorrect password' });
      }
    } else if (otp) {
      if (!/^\d{6}$/.test(otp)) {
        return res.status(401).json({ message: 'Enter the 6-digit OTP' });
      }
      // Demo: any 6-digit OTP is accepted.
    } else {
      return res.status(400).json({ message: 'Enter your password or an OTP' });
    }

    const token = signToken({ orgId: org.id });
    return res.status(200).json({
      token,
      organization: { id: org.id, name: org.name, mobile: org.mobile, status: org.status },
    });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

interface OptionRef {
  value: string;
  labelEn: string;
  labelHi: string;
  group: string;
  icon: string | null;
}
interface LocationRef {
  id: number;
  address: string;
  city: string | null;
  area: string | null;
  pincode: string | null;
  isPrimary: boolean;
  state?: { name: string } | null;
  district?: { name: string } | null;
}
interface OrgFull {
  id: number;
  name: string;
  mobile: string;
  whatsapp: string | null;
  email: string | null;
  status: string;
  preferredLanguage: string;
  yearEstablished: string | null;
  about: string | null;
  website: string | null;
  logoName: string | null;
  premisesPhotoName: string | null;
  contactName: string;
  contactNumber: string | null;
  contactEmail: string | null;
  preferredTimings: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  otherPerks: string | null;
  gstin: string | null;
  udyam: string | null;
  pan: string | null;
  licenseNumber: string | null;
  authorizedPersonName: string | null;
  idProofName: string | null;
  createdAt: string;
  businessCategory?: OptionRef | null;
  organizationSize?: OptionRef | null;
  designation?: OptionRef | null;
  preferredContactMethod?: OptionRef | null;
  legalEntityType?: OptionRef | null;
  locations?: LocationRef[];
  selectedOptions?: { option?: OptionRef | null }[];
}

const toLabel = (o?: OptionRef | null) =>
  o ? { value: o.value, en: o.labelEn, hi: o.labelHi } : null;

/** Returns the authenticated organization's full profile for the dashboard. */
export const me = async (req: AuthedRequest, res: Response): Promise<Response> => {
  try {
    const org = await Organization.findByPk(req.orgId, {
      attributes: { exclude: ['passwordHash'] },
      include: [
        { model: Option, as: 'businessCategory' },
        { model: Option, as: 'organizationSize' },
        { model: Option, as: 'designation' },
        { model: Option, as: 'preferredContactMethod' },
        { model: Option, as: 'legalEntityType' },
        {
          model: OrganizationLocation,
          as: 'locations',
          include: [
            { model: State, as: 'state' },
            { model: District, as: 'district' },
          ],
        },
        { model: OrganizationOption, as: 'selectedOptions', include: [{ model: Option, as: 'option' }] },
      ],
    });

    if (!org) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    // Association data is present at runtime; shape it via a typed plain object.
    const data = org.toJSON() as unknown as OrgFull;

    const grouped: Record<string, { value: string; en: string; hi: string; icon: string | null }[]> = {};
    for (const sel of data.selectedOptions ?? []) {
      const o = sel.option;
      if (!o) continue;
      (grouped[o.group] ??= []).push({ value: o.value, en: o.labelEn, hi: o.labelHi, icon: o.icon });
    }

    return res.status(200).json({
      id: data.id,
      name: data.name,
      mobile: data.mobile,
      whatsapp: data.whatsapp,
      email: data.email,
      status: data.status,
      verified: data.status === 'verified',
      preferredLanguage: data.preferredLanguage,
      createdAt: data.createdAt,
      category: toLabel(data.businessCategory),
      size: toLabel(data.organizationSize),
      designation: toLabel(data.designation),
      preferredContactMethod: toLabel(data.preferredContactMethod),
      legalEntityType: toLabel(data.legalEntityType),
      yearEstablished: data.yearEstablished,
      about: data.about,
      website: data.website,
      logoName: data.logoName,
      premisesPhotoName: data.premisesPhotoName,
      contact: {
        name: data.contactName,
        number: data.contactNumber,
        email: data.contactEmail,
        timings: data.preferredTimings,
      },
      hiring: {
        salaryMin: data.salaryMin,
        salaryMax: data.salaryMax,
        otherPerks: data.otherPerks,
        roles: grouped.hiring_role ?? [],
        employmentTypes: grouped.employment_type ?? [],
        shiftPatterns: grouped.shift_pattern ?? [],
        perks: grouped.perk ?? [],
      },
      verification: {
        gstin: data.gstin,
        udyam: data.udyam,
        pan: data.pan,
        licenseNumber: data.licenseNumber,
        authorizedPersonName: data.authorizedPersonName,
        hasIdProof: Boolean(data.idProofName),
      },
      locations: (data.locations ?? []).map((l) => ({
        id: l.id,
        address: l.address,
        city: l.city,
        area: l.area,
        pincode: l.pincode,
        isPrimary: l.isPrimary,
        state: l.state?.name ?? null,
        district: l.district?.name ?? null,
      })),
    });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};
