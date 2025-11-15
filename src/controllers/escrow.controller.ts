import { Request, Response } from 'express';
import { EscrowTransactionModel } from '../models/EscrowTransaction.model';

export const createEscrow = async (req: Request, res: Response) => {
  try {
    const { buyerId, sellerId, businessId, amount } = req.body;
    if (!buyerId || !sellerId || !businessId || !amount)
      return res.status(400).json({ message: 'Missing required fields' });

    const escrow = await EscrowTransactionModel.create({ buyerId, sellerId, businessId, amount });
    res.status(201).json(escrow);
  }
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const changeEscrowStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, releasedByAdmin } = req.body;
    if (!['pending','holding','released','cancelled'].includes(status))
      return res.status(400).json({ message: 'Invalid status' });

    const escrow = await EscrowTransactionModel.findByIdAndUpdate(id, { status, releasedByAdmin }, { new: true });
    if (!escrow) return res.status(404).json({ message: 'Escrow not found' });
    res.json(escrow);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
