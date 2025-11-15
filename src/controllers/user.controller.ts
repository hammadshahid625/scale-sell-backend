import { Request, Response } from 'express';
import { UserModel } from '../models/User.model';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, phone, role, location } = req.body;
    if (!name || !email || !password) return res.status(400).json({ 
      message: 'Missing required fields' 
    });

    const existing = await UserModel.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const user = await UserModel.create({ name, email, password, phone, role, location });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } 
  
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await UserModel.find().select('name email role phone location');
    res.json(users);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
