import { Router } from 'express';
import { 
  getAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  publishAnnouncement,
  archiveAnnouncement,
  getRecentAnnouncements,
  incrementShareCount
} from '../controllers/announcementController';
import { authenticate, authorizeAdmin } from '../middleware/auth';

const router = Router();

// Public routes (accessible by all authenticated users)
router.get('/', getAnnouncements);
router.get('/recent', getRecentAnnouncements);
router.get('/:id', getAnnouncementById);

// Admin routes (protected)
router.use(authenticate, authorizeAdmin);

router.post('/', createAnnouncement);
router.put('/:id', updateAnnouncement);
router.delete('/:id', deleteAnnouncement);
router.put('/:id/publish', publishAnnouncement);
router.put('/:id/archive', archiveAnnouncement);
router.put('/:id/share', incrementShareCount);

export default router;