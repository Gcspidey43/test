import { Router } from 'express';
import { 
  getContent,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
  incrementDownloadCount,
  getContentBySubject,
  getPopularContent
} from '../controllers/contentController';

const router = Router();

// Admin content management routes
// All routes are protected by admin middleware in the parent router
router.get('/', getContent);
router.get('/:id', getContentById);
router.post('/', createContent);
router.put('/:id', updateContent);
router.put('/:id/download', incrementDownloadCount);
router.delete('/:id', deleteContent);

export default router;