import { Router } from 'express';
import { 
  // Health check
  dbHealthCheck,
  
  // Class Management
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
  addStudentToClass,
  removeStudentFromClass,
  
  // Content Management
  getContent,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
  incrementDownloadCount,
  
  // Exam Management
  getExams,
  getExamById,
  createExam,
  updateExam,
  deleteExam,
  updateExamStatus,
  
  // Announcement Management
  getAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  publishAnnouncement,
  archiveAnnouncement,
  
  // Payment Management
  getPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
  processPayment,
  refundPayment,
  
  // Attendance Management
  getAttendance,
  getAttendanceById,
  recordAttendance,
  updateAttendance,
  deleteAttendance,
  getAttendanceSummary,
  
  // Settings Management
  getSettings,
  getSettingByKey,
  updateSetting,
  deleteSetting,
  getSettingsByCategory,
  
  // Notification Management
  getNotifications,
  createNotification,
  updateNotificationStatus,
  deleteNotification,
  markAllNotificationsAsRead
} from '../controllers/adminExtendedController';
import { authenticate, authorizeAdmin } from '../middleware/authSupabase';

const router = Router();

// All routes in this file are protected and only accessible by admins
router.use(authenticate, authorizeAdmin);

// Health check
router.get('/health', dbHealthCheck);

// ==================== CLASS MANAGEMENT ====================
router.get('/classes', getClasses);
router.get('/classes/:id', getClassById);
router.post('/classes', createClass);
router.put('/classes/:id', updateClass);
router.delete('/classes/:id', deleteClass);
router.post('/classes/:id/students', addStudentToClass);
router.delete('/classes/:id/students', removeStudentFromClass);

// ==================== CONTENT MANAGEMENT ====================
router.get('/content', getContent);
router.get('/content/:id', getContentById);
router.post('/content', createContent);
router.put('/content/:id', updateContent);
router.delete('/content/:id', deleteContent);
router.put('/content/:id/download', incrementDownloadCount);

// ==================== EXAM MANAGEMENT ====================
router.get('/exams', getExams);
router.get('/exams/:id', getExamById);
router.post('/exams', createExam);
router.put('/exams/:id', updateExam);
router.delete('/exams/:id', deleteExam);
router.put('/exams/:id/status', updateExamStatus);

// ==================== ANNOUNCEMENT MANAGEMENT ====================
router.get('/announcements', getAnnouncements);
router.get('/announcements/:id', getAnnouncementById);
router.post('/announcements', createAnnouncement);
router.put('/announcements/:id', updateAnnouncement);
router.delete('/announcements/:id', deleteAnnouncement);
router.put('/announcements/:id/publish', publishAnnouncement);
router.put('/announcements/:id/archive', archiveAnnouncement);

// ==================== PAYMENT MANAGEMENT ====================
router.get('/payments', getPayments);
router.get('/payments/:id', getPaymentById);
router.post('/payments', createPayment);
router.put('/payments/:id', updatePayment);
router.delete('/payments/:id', deletePayment);
router.put('/payments/:id/process', processPayment);
router.put('/payments/:id/refund', refundPayment);

// ==================== ATTENDANCE MANAGEMENT ====================
router.get('/attendance', getAttendance);
router.get('/attendance/:id', getAttendanceById);
router.post('/attendance', recordAttendance);
router.put('/attendance/:id', updateAttendance);
router.delete('/attendance/:id', deleteAttendance);
router.get('/attendance/summary', getAttendanceSummary);

// ==================== SETTINGS MANAGEMENT ====================
router.get('/settings', getSettings);
router.get('/settings/key/:key', getSettingByKey);
router.put('/settings/key/:key', updateSetting);
router.delete('/settings/key/:key', deleteSetting);
router.get('/settings/category/:category', getSettingsByCategory);

// ==================== NOTIFICATION MANAGEMENT ====================
router.get('/notifications', getNotifications);
router.post('/notifications', createNotification);
router.put('/notifications/:id/status', updateNotificationStatus);
router.delete('/notifications/:id', deleteNotification);
router.put('/notifications/mark-all-read', markAllNotificationsAsRead);

export default router;