import { Router } from 'express';
import { createBusiness, getBusinesses, getBusiness } from '../controllers/business.controller';
import { validateObjectId } from '../middleware/validateObjectId';

const r = Router();
r.post('/', createBusiness);
r.get('/', getBusinesses);
r.get('/:id', validateObjectId('id'), getBusiness);
export default r;
