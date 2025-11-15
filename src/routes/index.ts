import { Router } from 'express';
import users from './users';
import businesses from './businesses';
import offers from './offers';
import escrow from './escrow';
import contracts from './contract.routes';
import notifications from './notification.routes';
import adminActions from './adminAction.routes';

const router = Router();

// Mount routes
router.use('/users', users);
router.use('/businesses', businesses);
router.use('/offers', offers);
router.use('/escrow', escrow);
router.use('/contracts', contracts);
router.use('/notifications', notifications);
router.use('/admin-actions', adminActions);

export default router;
