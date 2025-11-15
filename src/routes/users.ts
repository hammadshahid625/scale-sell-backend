import { Router } from 'express';
import { register, listUsers } from '../controllers/user.controller';

const router = Router();
router.post('/register', register);
router.get('/', listUsers);

export default router;
