import { Router } from 'express';
import { getDashboard, getGrades } from '../controllers/studentController';
import { authenticate, authorizeStudent } from '../middleware/auth';

const router = Router();

// All routes in this file are protected and only accessible by students
router.use(authenticate, authorizeStudent);

// Student dashboard
router.get('/dashboard', getDashboard);

// Student grades
router.get('/grades', getGrades);

export default router;