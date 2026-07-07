import { Request, Response } from 'express';
import { Option } from '../models';

/** Maps the DB `group` discriminator to the camelCase key used by the client. */
const GROUP_KEYS: Record<string, string> = {
  business_category: 'businessCategories',
  organization_size: 'organizationSizes',
  legal_entity_type: 'legalEntityTypes',
  hiring_role: 'hiringRoles',
  employment_type: 'employmentTypes',
  shift_pattern: 'shiftPatterns',
  contact_method: 'contactMethods',
  perk: 'perks',
  designation: 'designations',
};

interface OptionDto {
  value: string;
  label: { en: string; hi: string };
  icon: string | null;
}

/** Returns every lookup list, grouped by type, for the registration wizard. */
export const getOptions = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const rows = await Option.findAll({
      order: [
        ['group', 'ASC'],
        ['sortOrder', 'ASC'],
      ],
    });

    const grouped: Record<string, OptionDto[]> = {};
    for (const key of Object.values(GROUP_KEYS)) grouped[key] = [];

    for (const row of rows) {
      const key = GROUP_KEYS[row.group];
      if (!key) continue;
      grouped[key].push({
        value: row.value,
        label: { en: row.labelEn, hi: row.labelHi },
        icon: row.icon ?? null,
      });
    }

    return res.status(200).json(grouped);
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};
