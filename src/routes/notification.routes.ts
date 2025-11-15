import { Router } from 'express';
import { createNotification, listNotifications } from '../controllers/notification.controller';

const router = Router();

router.post('/', createNotification);
router.get('/', listNotifications);

export default router;
