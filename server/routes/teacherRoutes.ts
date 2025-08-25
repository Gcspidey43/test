import { Router } from 'express';
import { 
  getDashboard, 
  getStudents, 
  updateStudentGrades 
} from '../controllers/teacherController';
import { authenticate, authorizeTeacher } from '../middleware/auth';

const router = Router();

// All routes in this file are protected and only accessible by teachers
router.use(authenticate, authorizeTeacher);

// Teacher dashboard
router.get('/dashboard', getDashboard);

// Teacher's students
router.get('/students', getStudents);

// Update student grades
router.put('/grades', updateStudentGrades);

export default router;