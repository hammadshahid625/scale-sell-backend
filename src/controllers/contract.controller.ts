import { Request, Response } from 'express';
import { ContractModel } from '../models/Contract.model';

export const createContract = async (req: Request, res: Response) => {
  try {
    const { businessId, sellerId, investorId, contractText } = req.body;
    if (!businessId || !sellerId || !investorId)
      return res.status(400).json({ message: 'Missing required fields' });

    const contract = await ContractModel.create({ businessId, sellerId, investorId, contractText });
    res.status(201).json(contract);
  }
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const getContracts = async (req: Request, res: Response) => {
  try {
    const contracts = await ContractModel.find().populate('businessId sellerId investorId', 'title name email');
    res.json(contracts);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const updateContract = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const contract = await ContractModel.findByIdAndUpdate(id, data, { new: true });
    if (!contract) return res.status(404).json({ message: 'Contract not found' });
    res.json(contract);
  } 
  
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
