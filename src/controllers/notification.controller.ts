import { Request, Response } from 'express';
import { NotificationModel } from '../models/Notification.model';

export const createNotification = async (req: Request, res: Response) => {
  try {
    const { userId, type, message } = req.body;
    if (!userId || !type || !message)
      return res.status(400).json({ message: 'Missing required fields' });

    const notification = await NotificationModel.create({ userId, type, message });
    res.status(201).json(notification);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const listNotifications = async (req: Request, res: Response) => {
  try {
    const notifications = await NotificationModel.find().populate('userId', 'name email');
    res.json(notifications);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
