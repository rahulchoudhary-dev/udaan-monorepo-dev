import { Request, Response } from 'express';
import { State, District } from '../models';

/** Returns all states / union territories. */
export const getStates = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const states = await State.findAll({
      attributes: ['id', 'name'],
      order: [
        ['sortOrder', 'ASC'],
        ['name', 'ASC'],
      ],
    });
    return res.status(200).json(states.map((s) => ({ id: s.id, name: s.name })));
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};

/** Returns the districts / top cities belonging to a state. */
export const getDistricts = async (req: Request, res: Response): Promise<Response> => {
  try {
    const stateId = Number(req.params.stateId);
    if (!Number.isInteger(stateId) || stateId <= 0) {
      return res.status(400).json({ message: 'A valid state id is required' });
    }
    const districts = await District.findAll({
      where: { stateId },
      attributes: ['id', 'name'],
      order: [
        ['sortOrder', 'ASC'],
        ['name', 'ASC'],
      ],
    });
    return res.status(200).json(districts.map((d) => ({ id: d.id, name: d.name })));
  } catch (error) {
    return res.status(500).json({ message: (error as Error).message });
  }
};
