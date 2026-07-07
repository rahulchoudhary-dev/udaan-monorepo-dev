import { Response } from 'express';
import {
  sequelize,
  Option,
  State,
  District,
  OrganizationLocation,
  Job,
  JobPerk,
} from '../models';
import type { AuthedRequest } from '../middlewares/auth.middleware';

const ALLOWED_STATUSES = ['open', 'paused', 'closed', 'filled', 'draft'] as const;
type JobStatus = (typeof ALLOWED_STATUSES)[number];

interface CreateJobInput {
  title?: string;
  role?: string;
  employmentType?: string;
  shiftPattern?: string;
  locationId?: number | null;
  description?: string;
  responsibilities?: string | null;
  openings?: number;
  salaryMin?: number | null;
  salaryMax?: number | null;
  salaryPeriod?: string;
  experience?: string | null;
  education?: string | null;
  genderPreference?: string;
  minAge?: number | null;
  maxAge?: number | null;
  contactNumber?: string | null;
  perks?: string[];
}

const trimOrNull = (v?: string | null): string | null => {
  const t = (v ?? '').trim();
  return t.length > 0 ? t : null;
};
const numOrNull = (v?: number | null): number | null => (typeof v === 'number' && !Number.isNaN(v) ? v : null);

const jobIncludes = [
  { model: Option, as: 'role' },
  { model: Option, as: 'employmentType' },
  { model: Option, as: 'shiftPattern' },
  {
    model: OrganizationLocation,
    as: 'location',
    include: [
      { model: State, as: 'state' },
      { model: District, as: 'district' },
    ],
  },
  { model: JobPerk, as: 'jobPerks', include: [{ model: Option, as: 'option' }] },
];

interface OptionRef {
  value: string;
  labelEn: string;
  labelHi: string;
  icon: string | null;
}
interface JobFull {
  id: number;
  title: string;
  status: string;
  openings: number;
  positionsFilled: number;
  views: number;
  applicantsCount: number;
  description: string;
  responsibilities: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryPeriod: string;
  experience: string | null;
  education: string | null;
  genderPreference: string;
  minAge: number | null;
  maxAge: number | null;
  contactNumber: string | null;
  postedAt: string;
  closedAt: string | null;
  createdAt: string;
  role?: OptionRef | null;
  employmentType?: OptionRef | null;
  shiftPattern?: OptionRef | null;
  location?: {
    id: number;
    address: string;
    city: string | null;
    state?: { name: string } | null;
    district?: { name: string } | null;
  } | null;
  jobPerks?: { option?: OptionRef | null }[];
}

const toLabel = (o?: OptionRef | null) =>
  o ? { value: o.value, en: o.labelEn, hi: o.labelHi, icon: o.icon } : null;

function shapeJob(job: Job) {
  const j = job.toJSON() as unknown as JobFull;
  return {
    id: j.id,
    title: j.title,
    status: j.status,
    openings: j.openings,
    positionsFilled: j.positionsFilled,
    views: j.views,
    applicantsCount: j.applicantsCount,
    role: toLabel(j.role),
    employmentType: toLabel(j.employmentType),
    shiftPattern: toLabel(j.shiftPattern),
    description: j.description,
    responsibilities: j.responsibilities,
    salary: { min: j.salaryMin, max: j.salaryMax, period: j.salaryPeriod },
    experience: j.experience,
    education: j.education,
    genderPreference: j.genderPreference,
    ageRange: { min: j.minAge, max: j.maxAge },
    contactNumber: j.contactNumber,
    location: j.location
      ? {
          id: j.location.id,
          address: j.location.address,
          city: j.location.city,
          state: j.location.state?.name ?? null,
          district: j.location.district?.name ?? null,
        }
      : null,
    perks: (j.jobPerks ?? []).map((jp) => toLabel(jp.option)).filter(Boolean),
    postedAt: j.postedAt,
    closedAt: j.closedAt,
    createdAt: j.createdAt,
  };
}

async function fetchJob(id: number, organizationId: number): Promise<Job | null> {
  return Job.findOne({ where: { id, organizationId }, include: jobIncludes });
}

/** Creates a job for the authenticated organization. */
export const createJob = async (req: AuthedRequest, res: Response): Promise<Response> => {
  const orgId = req.orgId as number;
  const body = req.body as CreateJobInput;

  if (!trimOrNull(body.title) || (body.title as string).trim().length < 3) {
    return res.status(400).json({ message: 'A job title of at least 3 characters is required' });
  }
  if (!trimOrNull(body.description) || (body.description as string).trim().length < 10) {
    return res.status(400).json({ message: 'A description of at least 10 characters is required' });
  }
  const openings = body.openings && body.openings > 0 ? Math.floor(body.openings) : 1;
  const salaryMin = numOrNull(body.salaryMin);
  const salaryMax = numOrNull(body.salaryMax);
  if (salaryMin !== null && salaryMax !== null && salaryMax < salaryMin) {
    return res.status(400).json({ message: 'Maximum salary cannot be less than minimum salary' });
  }

  try {
    // Validate the location (if any) belongs to this organization.
    let locationId: number | null = null;
    if (typeof body.locationId === 'number') {
      const loc = await OrganizationLocation.findOne({
        where: { id: body.locationId, organizationId: orgId },
        attributes: ['id'],
      });
      if (!loc) return res.status(400).json({ message: 'Invalid location for this organization' });
      locationId = loc.id;
    }

    const options = await Option.findAll({ attributes: ['id', 'group', 'value'] });
    const optionId = new Map<string, number>();
    for (const o of options) optionId.set(`${o.group}:${o.value}`, o.id);
    const single = (group: string, value?: string): number | null =>
      value ? optionId.get(`${group}:${value}`) ?? null : null;
    const perkIds = (body.perks ?? [])
      .map((v) => optionId.get(`perk:${v}`))
      .filter((id): id is number => typeof id === 'number');

    const created = await sequelize.transaction(async (tx) => {
      const job = await Job.create(
        {
          organizationId: orgId,
          title: (body.title as string).trim(),
          roleId: single('hiring_role', body.role),
          employmentTypeId: single('employment_type', body.employmentType),
          shiftPatternId: single('shift_pattern', body.shiftPattern),
          locationId,
          description: (body.description as string).trim(),
          responsibilities: trimOrNull(body.responsibilities),
          openings,
          salaryMin,
          salaryMax,
          salaryPeriod: trimOrNull(body.salaryPeriod) ?? 'monthly',
          experience: trimOrNull(body.experience),
          education: trimOrNull(body.education),
          genderPreference: trimOrNull(body.genderPreference) ?? 'any',
          minAge: numOrNull(body.minAge),
          maxAge: numOrNull(body.maxAge),
          contactNumber: trimOrNull(body.contactNumber),
          status: 'open',
        },
        { transaction: tx }
      );

      if (perkIds.length > 0) {
        await JobPerk.bulkCreate(
          perkIds.map((id) => ({ jobId: job.id, optionId: id })),
          { transaction: tx }
        );
      }
      return job;
    });

    const full = await fetchJob(created.id, orgId);
    return res.status(201).json(full ? shapeJob(full) : { id: created.id });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

/** Lists the authenticated organization's jobs (optionally filtered by status). */
export const listJobs = async (req: AuthedRequest, res: Response): Promise<Response> => {
  try {
    const orgId = req.orgId as number;
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const where: { organizationId: number; status?: string } = { organizationId: orgId };
    if (status && (ALLOWED_STATUSES as readonly string[]).includes(status)) {
      where.status = status;
    }
    const jobs = await Job.findAll({
      where,
      include: jobIncludes,
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json(jobs.map(shapeJob));
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

/** Returns a single job owned by the authenticated organization. */
export const getJob = async (req: AuthedRequest, res: Response): Promise<Response> => {
  try {
    const orgId = req.orgId as number;
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: 'Invalid job id' });
    const job = await fetchJob(id, orgId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    return res.status(200).json(shapeJob(job));
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

/** Updates a job's status (open / paused / closed / filled / draft). */
export const updateJobStatus = async (req: AuthedRequest, res: Response): Promise<Response> => {
  try {
    const orgId = req.orgId as number;
    const id = Number(req.params.id);
    const { status } = req.body as { status?: string };
    if (!status || !(ALLOWED_STATUSES as readonly string[]).includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const job = await Job.findOne({ where: { id, organizationId: orgId } });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    job.status = status as JobStatus;
    job.closedAt = status === 'closed' || status === 'filled' ? new Date() : null;
    await job.save();

    const full = await fetchJob(id, orgId);
    return res.status(200).json(full ? shapeJob(full) : { id, status });
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};
