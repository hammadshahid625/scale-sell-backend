
import { Request, Response } from 'express';
import { BusinessModel } from '../models/Business.model';


export const createBusiness = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    if (!body.title || !body.sellerId)
      return res.status(400).json({ message: 'title and sellerId required' });

    const biz = await BusinessModel.create(body);
    res.status(201).json(biz);
  } 
  
  
  catch (error: any) {
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};


export const getBusinesses = async (req: Request, res: Response) => {
  try {
    const { page = '1', limit = '20', status } = req.query as any;
    const q: any = {};
    if (status) q.status = status;

    const p = Math.max(1, parseInt(page));
    const lim = Math.min(100, parseInt(limit));

    const total = await BusinessModel.countDocuments(q);
    const items = await BusinessModel.find(q)
      .skip((p - 1) * lim)
      .limit(lim)
      .populate('sellerId', 'name email');

    res.json({ total, page: p, limit: lim, data: items });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};


export const getBusiness = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const biz = await BusinessModel.findById(id).populate('sellerId', 'name email');
    if (!biz) return res.status(404).json({ message: 'Business not found' });
    res.json(biz);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};
