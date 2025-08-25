import { Router } from 'express';
import { getDashboard, getChildren } from '../controllers/parentController';
import { authenticate, authorizeParent } from '../middleware/auth';

const router = Router();

// All routes in this file are protected and only accessible by parents
router.use(authenticate, authorizeParent);

// Parent dashboard
router.get('/dashboard', getDashboard);

// Parent's children
router.get('/children', getChildren);

export default router;