import { Request, Response } from 'express';
import { InvestmentOfferModel } from '../models/InvestmentOffer.model';

export const createOffer = async (req: Request, res: Response) => {
  try {
    const { investorId, businessId, offeredAmount, message } = req.body;
    if (!investorId || !businessId || !offeredAmount)
      return res.status(400).json({ message: 'Missing required fields' });

    const offer = await InvestmentOfferModel.create({ investorId, businessId, offeredAmount, message });
    res.status(201).json(offer);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const listOffersForBusiness = async (req: Request, res: Response) => {
  try {
    const { businessId } = req.params;
    const offers = await InvestmentOfferModel.find({ businessId }).populate('investorId', 'name email');
    res.json(offers);
  } 
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};

export const updateOfferStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['pending','accepted','rejected'].includes(status))
      return res.status(400).json({ message: 'Invalid status' });

    const offer = await InvestmentOfferModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!offer) return res.status(404).json({ message: 'Offer not found' });
    res.json(offer);
  }
  
  catch (err: any) {
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
};
