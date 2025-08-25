import { Router } from 'express';
import { 
  getSettings,
  getSettingByKey,
  updateSetting,
  deleteSetting,
  getSettingsByCategory
} from '../controllers/settingsController';
import { authenticate, authorizeAdmin } from '../middleware/auth';

const router = Router();

// All routes in this file are protected
router.use(authenticate);

// Public routes (accessible by all authenticated users)
router.get('/', getSettings);
router.get('/key/:key', getSettingByKey);
router.get('/category/:category', getSettingsByCategory);

// Admin-only routes
router.put('/key/:key', authenticate, authorizeAdmin, updateSetting);
router.delete('/key/:key', authenticate, authorizeAdmin, deleteSetting);

export default router;