import { Router } from 'express';
import { 
  getExams,
  getExamById,
  createExam,
  updateExam,
  deleteExam,
  updateExamStatus,
  getUpcomingExams,
  getStudentExamResults,
  submitExamAnswers,
  evaluateExam
} from '../controllers/examController';
import { authenticate, authorizeAdmin, authorizeTeacher, authorizeStudent } from '../middleware/auth';

const router = Router();

// Public routes (accessible by all authenticated users)
router.get('/upcoming', getUpcomingExams);

// Student routes
router.get('/student/:studentId', authenticate, authorizeStudent, getStudentExamResults);
router.put('/:id/submit', authenticate, authorizeStudent, submitExamAnswers);

// Teacher routes
router.put('/:id/evaluate', authenticate, authorizeTeacher, evaluateExam);

// Admin routes (protected)
router.use(authenticate, authorizeAdmin);

router.get('/', getExams);
router.get('/:id', getExamById);
router.post('/', createExam);
router.put('/:id', updateExam);
router.delete('/:id', deleteExam);
router.put('/:id/status', updateExamStatus);

export default router;