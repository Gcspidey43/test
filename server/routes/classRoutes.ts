import { Router } from 'express';
import { 
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
  getClassesByTeacher,
  getClassesByStudent
} from '../controllers/classController';
import { authenticate, authorizeAdmin, authorizeTeacher } from '../middleware/auth';

const router = Router();

// All routes in this file are protected
router.use(authenticate);

// Admin routes
router.get('/', authorizeAdmin, getClasses);
router.post('/', authorizeAdmin, createClass);
router.put('/:id', authorizeAdmin, updateClass);
router.delete('/:id', authorizeAdmin, deleteClass);

// Teacher routes
router.get('/teacher/:teacherId', authorizeTeacher, getClassesByTeacher);

// Student routes
router.get('/student/:studentId', getClassesByStudent);

// Public class details (accessible by authenticated users)
router.get('/:id', getClassById);

export default router;