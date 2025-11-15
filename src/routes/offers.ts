import { Router } from 'express';
import { createOffer, listOffersForBusiness, updateOfferStatus } from '../controllers/investment.controller';
import { validateObjectId } from '../middleware/validateObjectId';

const r = Router();
r.post('/', createOffer);
r.get('/business/:businessId', listOffersForBusiness);
r.patch('/:id/status', validateObjectId('id'), updateOfferStatus);
export default r;
