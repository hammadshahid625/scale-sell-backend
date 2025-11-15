import { Router } from 'express';
import { createContract, getContracts, updateContract } from '../controllers/contract.controller';
import { validateObjectId } from '../middleware/validateObjectId';

const router = Router();

router.post('/', createContract);
router.get('/', getContracts);
router.put('/:id', validateObjectId('id'), updateContract);

export default router;
