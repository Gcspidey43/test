import { API_ROUTES } from '@shared/constants';
import { supabase } from '@/lib/supabaseClient';

const API_BASE_URL = import.meta.env.DEV ? '' : '/api';

// Generic API call function
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add Supabase token to request if available
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  
  if (token) {
    config.headers = {
      ...config.headers,
      'Authorization': `Bearer ${token}`,
    };
  }

  try {
    const response = await fetch(url, config);
    
    // Handle 401 Unauthorized responses
    if (response.status === 401) {
      // Clear token and redirect to login
      await supabase.auth.signOut();
      window.location.href = '/signin';
      throw new Error('Unauthorized');
    }
    
    // Check if response has content before parsing JSON
    const contentType = response.headers.get('content-type');
    let data: any = {};
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else if (response.status !== 204) {
      // If not JSON and not 204 (No Content), try to get text
      const text = await response.text();
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { message: text || 'Request failed' };
      }
    }
    
    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}: Request failed`);
    }
    
    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Admin Dashboard API
export const adminDashboardApi = {
  getDashboardData: () => 
    apiCall(API_ROUTES.ADMIN.DASHBOARD),
  
  getUserCounts: () => 
    apiCall(`${API_ROUTES.ADMIN.DASHBOARD}/counts`),
  
  getUpcomingClasses: () => 
    apiCall(`${API_ROUTES.ADMIN.DASHBOARD}/upcoming-classes`),
  
  getUpcomingExams: () => 
    apiCall(`${API_ROUTES.ADMIN.DASHBOARD}/upcoming-exams`),
  
  getPaymentStats: () => 
    apiCall(`${API_ROUTES.ADMIN.DASHBOARD}/payment-stats`),
  
  getKycStats: () => 
    apiCall(`${API_ROUTES.ADMIN.DASHBOARD}/kyc-stats`),
};

// Admin Users API
export const adminUsersApi = {
  getUsers: (page = 1, limit = 10, search = '', role = '') => 
    apiCall(`${API_ROUTES.ADMIN.USERS}?page=${page}&limit=${limit}&search=${search}&role=${role}`),
  
  getUserById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.USERS}/${id}`),
  
  createUser: (userData: { name: string; email: string; password: string; role: string }) => 
    apiCall(API_ROUTES.ADMIN.USERS, {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  
  updateUserRole: (id: string, role: string) => 
    apiCall(`${API_ROUTES.ADMIN.USERS}/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    }),
  
  updateUserProfile: (id: string, profileData: { name: string; email: string }) => 
    apiCall(`${API_ROUTES.ADMIN.USERS}/${id}/profile`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
  
  updateUserPassword: (id: string, passwordData: { currentPassword: string; newPassword: string }) => 
    apiCall(`${API_ROUTES.ADMIN.USERS}/${id}/password`, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    }),
  
  deleteUser: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.USERS}/${id}`, {
      method: 'DELETE',
    }),
};

// Admin Classes API
export const adminClassesApi = {
  getClasses: (page = 1, limit = 10, search = '', grade = '', subject = '') => 
    apiCall(`${API_ROUTES.ADMIN.CLASSES}?page=${page}&limit=${limit}&search=${search}&grade=${grade}&subject=${subject}`),
  
  getClassById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.CLASSES}/${id}`),
  
  createClass: (classData: { name: string; grade: string; section: string; subject: string; teacher: string; students: string[]; schedule: any[] }) => 
    apiCall(API_ROUTES.ADMIN.CLASSES, {
      method: 'POST',
      body: JSON.stringify(classData),
    }),
  
  updateClass: (id: string, classData: { name: string; grade: string; section: string; subject: string; teacher: string; students: string[]; schedule: any[] }) => 
    apiCall(`${API_ROUTES.ADMIN.CLASSES}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(classData),
    }),
  
  deleteClass: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.CLASSES}/${id}`, {
      method: 'DELETE',
    }),
};

// Admin Content API
export const adminContentApi = {
  getContent: (page = 1, limit = 10, search = '', type = '', subject = '', grade = '') => 
    apiCall(`${API_ROUTES.ADMIN.CONTENT}?page=${page}&limit=${limit}&search=${search}&type=${type}&subject=${subject}&grade=${grade}`),
  
  getContentById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.CONTENT}/${id}`),
  
  createContent: (contentData: { title: string; description: string; type: string; category: string; subject: string; grade: string; chapter: string; class: string; teacher: string; filePath: string; youtubeUrl: string; accessLevel: string; tags: string[] }) => 
    apiCall(API_ROUTES.ADMIN.CONTENT, {
      method: 'POST',
      body: JSON.stringify(contentData),
    }),
  
  updateContent: (id: string, contentData: { title: string; description: string; type: string; category: string; subject: string; grade: string; chapter: string; class: string; teacher: string; filePath: string; youtubeUrl: string; accessLevel: string; tags: string[] }) => 
    apiCall(`${API_ROUTES.ADMIN.CONTENT}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(contentData),
    }),
  
  deleteContent: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.CONTENT}/${id}`, {
      method: 'DELETE',
    }),
  
  incrementDownloadCount: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.CONTENT}/${id}/download`, {
      method: 'PUT',
    }),
};

// Admin Exams API
export const adminExamsApi = {
  getExams: (page = 1, limit = 10, search = '', subject = '', grade = '', status = '') => 
    apiCall(`${API_ROUTES.ADMIN.EXAMS}?page=${page}&limit=${limit}&search=${search}&subject=${subject}&grade=${grade}&status=${status}`),
  
  getExamById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.EXAMS}/${id}`),
  
  createExam: (examData: { title: string; type: string; subject: string; grade: string; class: string; teacher: string; date: string; startTime: string; duration: number; totalMarks: number; passingMarks: number; questions: any[]; students: any[] }) => 
    apiCall(API_ROUTES.ADMIN.EXAMS, {
      method: 'POST',
      body: JSON.stringify(examData),
    }),
  
  updateExam: (id: string, examData: { title: string; type: string; subject: string; grade: string; class: string; teacher: string; date: string; startTime: string; duration: number; totalMarks: number; passingMarks: number; status: string; questions: any[]; students: any[] }) => 
    apiCall(`${API_ROUTES.ADMIN.EXAMS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(examData),
    }),
  
  deleteExam: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.EXAMS}/${id}`, {
      method: 'DELETE',
    }),
  
  updateExamStatus: (id: string, status: string) => 
    apiCall(`${API_ROUTES.ADMIN.EXAMS}/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};

// Admin Announcements API
export const adminAnnouncementsApi = {
  getAnnouncements: (page = 1, limit = 10, search = '', audience = '', priority = '', status = '') => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}?page=${page}&limit=${limit}&search=${search}&audience=${audience}&priority=${priority}&status=${status}`),
  
  getAnnouncementById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}/${id}`),
  
  createAnnouncement: (announcementData: { title: string; content: string; audience: string; priority: string; status: string; publishDate: string; expirationDate: string; attachments: string[]; tags: string[] }) => 
    apiCall(API_ROUTES.ADMIN.ANNOUNCEMENTS, {
      method: 'POST',
      body: JSON.stringify(announcementData),
    }),
  
  updateAnnouncement: (id: string, announcementData: { title: string; content: string; audience: string; priority: string; status: string; publishDate: string; expirationDate: string; attachments: string[]; tags: string[] }) => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(announcementData),
    }),
  
  deleteAnnouncement: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}/${id}`, {
      method: 'DELETE',
    }),
  
  publishAnnouncement: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}/${id}/publish`, {
      method: 'PUT',
    }),
  
  archiveAnnouncement: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.ANNOUNCEMENTS}/${id}/archive`, {
      method: 'PUT',
    }),
};

// Admin Finance API
export const adminFinanceApi = {
  getPayments: (page = 1, limit = 10, search = '', status = '') => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments?page=${page}&limit=${limit}&search=${search}&status=${status}`),
  
  getPaymentById: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments/${id}`),
  
  createPayment: (paymentData: { student: string; amount: number; currency: string; paymentMethod: string; status: string; invoiceId: string; description: string; dueDate: string; paymentDate: string; refundedAmount: number; refundReason: string }) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }),
  
  updatePayment: (id: string, paymentData: { student: string; amount: number; currency: string; paymentMethod: string; status: string; invoiceId: string; description: string; dueDate: string; paymentDate: string; refundedAmount: number; refundReason: string }) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(paymentData),
    }),
  
  deletePayment: (id: string) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments/${id}`, {
      method: 'DELETE',
    }),
  
  processPayment: (id: string, transactionData: { transactionId: string; paymentDate: string }) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments/${id}/process`, {
      method: 'PUT',
      body: JSON.stringify(transactionData),
    }),
  
  refundPayment: (id: string, refundData: { refundedAmount: number; refundReason: string }) => 
    apiCall(`${API_ROUTES.ADMIN.FINANCE}/payments/${id}/refund`, {
      method: 'PUT',
      body: JSON.stringify(refundData),
    }),
};

// Admin Reports API
export const adminReportsApi = {
  getStudentPerformance: (page = 1, limit = 10, sort = 'avgScore', order = 'desc') => 
    apiCall(`${API_ROUTES.ADMIN.REPORTS}/student-performance?page=${page}&limit=${limit}&sort=${sort}&order=${order}`),
  
  getTeacherPerformance: (page = 1, limit = 10, sort = 'avgRating', order = 'desc') => 
    apiCall(`${API_ROUTES.ADMIN.REPORTS}/teacher-performance?page=${page}&limit=${limit}&sort=${sort}&order=${order}`),
  
  getAttendanceStats: (period = 'last-month') => 
    apiCall(`${API_ROUTES.ADMIN.REPORTS}/attendance-stats?period=${period}`),
  
  getParentEngagement: (page = 1, limit = 10, sort = 'lastActivity', order = 'desc') => 
    apiCall(`${API_ROUTES.ADMIN.REPORTS}/parent-engagement?page=${page}&limit=${limit}&sort=${sort}&order=${order}`),
};

// Admin Settings API
export const adminSettingsApi = {
  getSettings: () => 
    apiCall(API_ROUTES.ADMIN.SETTINGS),
  
  getSettingByKey: (key: string) => 
    apiCall(`${API_ROUTES.ADMIN.SETTINGS}/key/${key}`),
  
  updateSetting: (key: string, settingData: { value: any; type: string; category: string; description: string }) => 
    apiCall(`${API_ROUTES.ADMIN.SETTINGS}/key/${key}`, {
      method: 'PUT',
      body: JSON.stringify(settingData),
    }),
  
  deleteSetting: (key: string) => 
    apiCall(`${API_ROUTES.ADMIN.SETTINGS}/key/${key}`, {
      method: 'DELETE',
    }),
  
  getSettingsByCategory: (category: string) => 
    apiCall(`${API_ROUTES.ADMIN.SETTINGS}/category/${category}`),
};

export default {
  adminDashboardApi,
  adminUsersApi,
  adminClassesApi,
  adminContentApi,
  adminExamsApi,
  adminAnnouncementsApi,
  adminFinanceApi,
  adminReportsApi,
  adminSettingsApi,
};