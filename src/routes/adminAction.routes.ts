import { Router } from 'express';
import { createAdminAction, listAdminActions } from '../controllers/adminAction.controller';

const router = Router();

router.post('/', createAdminAction);
router.get('/', listAdminActions);

export default router;
