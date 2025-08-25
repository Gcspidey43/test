import { Router } from 'express';
import { 
  getRecordedLectures,
  getLiveLectures,
  getNotes,
  getAttendance,
  getResults,
  getSupportTickets,
  createSupportTicket
} from '../controllers/studentPortalController';
import { authenticate, authorizeStudent } from '../middleware/auth';

const router = Router();

// All routes in this file are protected and only accessible by students
router.use(authenticate, authorizeStudent);

// Recorded Lectures
router.get('/recorded-lectures', getRecordedLectures);

// Live Lectures
router.get('/live-lectures', getLiveLectures);

// Teacher Notes
router.get('/notes', getNotes);

// Attendance
router.get('/attendance', getAttendance);

// Results
router.get('/results', getResults);

// Support
router.get('/support', getSupportTickets);
router.post('/support', createSupportTicket);

export default router;