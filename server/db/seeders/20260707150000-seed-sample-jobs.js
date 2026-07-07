'use strict';

/**
 * Seeds a few sample jobs for existing organizations so the dashboard has
 * content to show. Guarded: skips any org that already has jobs, and does
 * nothing if there are no organizations yet (they are user-created).
 */

const SAMPLE_JOBS = [
  {
    title: 'Housekeeping Staff',
    role: 'housekeeping',
    employmentType: 'full-time',
    shiftPattern: 'day',
    description:
      'Looking for reliable housekeeping staff to keep our premises clean and tidy. Training provided.',
    openings: 3,
    salaryMin: 9000,
    salaryMax: 12000,
    experience: 'Fresher',
    genderPreference: 'any',
    perks: ['meals', 'weekly-off', 'uniform'],
  },
  {
    title: 'Cook / Kitchen Helper',
    role: 'cook',
    employmentType: 'full-time',
    shiftPattern: 'rotational',
    description:
      'Experienced cook needed for our kitchen. Should know local cuisine. Accommodation available.',
    openings: 2,
    salaryMin: 14000,
    salaryMax: 20000,
    experience: '1-3 years',
    genderPreference: 'any',
    perks: ['meals', 'stay', 'festival-bonus'],
  },
  {
    title: 'Security Guard',
    role: 'security',
    employmentType: 'full-time',
    shiftPattern: 'night',
    description:
      'Night-shift security guard required for premises. On-time salary guaranteed every month.',
    openings: 2,
    salaryMin: 11000,
    salaryMax: 15000,
    experience: 'Fresher',
    genderPreference: 'male',
    perks: ['on-time-salary', 'uniform', 'overtime'],
  },
];

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    const [orgs] = await queryInterface.sequelize.query(
      'SELECT id FROM organizations ORDER BY id ASC LIMIT 3'
    );
    if (!orgs.length) return;

    const [options] = await queryInterface.sequelize.query(
      "SELECT id, \"group\", value FROM options WHERE \"group\" IN ('hiring_role','employment_type','shift_pattern','perk')"
    );
    const optionId = {};
    for (const o of options) optionId[`${o.group}:${o.value}`] = o.id;

    for (const org of orgs) {
      const [existing] = await queryInterface.sequelize.query(
        `SELECT count(*)::int AS count FROM jobs WHERE organization_id = ${org.id}`
      );
      if (existing[0].count > 0) continue;

      const [locs] = await queryInterface.sequelize.query(
        `SELECT id FROM organization_locations WHERE organization_id = ${org.id} ORDER BY is_primary DESC, id ASC LIMIT 1`
      );
      const locationId = locs.length ? locs[0].id : null;

      for (const job of SAMPLE_JOBS) {
        const inserted = await queryInterface.bulkInsert(
          'jobs',
          [
            {
              organization_id: org.id,
              title: job.title,
              role_id: optionId[`hiring_role:${job.role}`] ?? null,
              employment_type_id: optionId[`employment_type:${job.employmentType}`] ?? null,
              shift_pattern_id: optionId[`shift_pattern:${job.shiftPattern}`] ?? null,
              location_id: locationId,
              description: job.description,
              openings: job.openings,
              salary_min: job.salaryMin,
              salary_max: job.salaryMax,
              salary_period: 'monthly',
              experience: job.experience,
              gender_preference: job.genderPreference,
              status: 'open',
              posted_at: now,
              created_at: now,
              updated_at: now,
            },
          ],
          { returning: ['id'] }
        );

        const jobId = Array.isArray(inserted) && inserted[0] ? inserted[0].id : null;
        if (jobId) {
          const perkRows = job.perks
            .map((v) => optionId[`perk:${v}`])
            .filter(Boolean)
            .map((optId) => ({ job_id: jobId, option_id: optId, created_at: now, updated_at: now }));
          if (perkRows.length) await queryInterface.bulkInsert('job_perks', perkRows);
        }
      }
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('job_perks', null, {});
    await queryInterface.bulkDelete('jobs', null, {});
  },
};
