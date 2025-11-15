import { Router } from 'express';
import { createEscrow, changeEscrowStatus } from '../controllers/escrow.controller';
import { validateObjectId } from '../middleware/validateObjectId';

const r = Router();
r.post('/', createEscrow);
r.patch('/:id/status', validateObjectId('id'), changeEscrowStatus);
export default r;
