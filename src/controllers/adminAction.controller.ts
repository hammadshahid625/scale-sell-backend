import { Request, Response } from 'express';
import { AdminActionModel } from '../models/AdminAction.model';

export const createAdminAction = async (req: Request, res: Response) => {
  try {
    const { adminId, actionType, targetId, note } = req.body;
    if (!adminId || !actionType || !targetId)
      return res.status(400).json({ message: 'Missing required fields' });

    const action = await AdminActionModel.create({ adminId, actionType, targetId, note });
    res.status(201).json(action);
  } 
  
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const listAdminActions = async (req: Request, res: Response) => {
  try {
    const actions = await AdminActionModel.find().populate('adminId', 'name email');
    res.json(actions);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
