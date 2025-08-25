import { Router } from 'express';
import { 
  getDashboard,
  getUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  createUser,
  updateUserPassword,
  updateUserProfile,
  updateStudentStatus,
  updateStudentClass,
  updateStudentSubjects,
  updateStudentGrade
} from '../controllers/adminControllerSupabase';
import { authenticate, authorizeAdmin } from '../middleware/authSupabase';

const router = Router();

// All routes in this file are protected and only accessible by admins
router.use(authenticate, authorizeAdmin);

// Admin dashboard
router.get('/dashboard', getDashboard);

// User management
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post('/users', createUser);
router.put('/users/:id/role', updateUserRole);
router.put('/users/:id/profile', updateUserProfile);
router.put('/users/:id/password', updateUserPassword);
router.put('/users/:id/status', updateStudentStatus);
router.put('/users/:id/class', updateStudentClass);
router.put('/users/:id/subjects', updateStudentSubjects);
router.put('/users/:id/grade', updateStudentGrade);
router.delete('/users/:id', deleteUser);

export default router;