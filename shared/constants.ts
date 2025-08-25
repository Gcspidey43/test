export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  PARENT: 'parent',
  ADMIN: 'admin',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const API_ROUTES = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/api/auth/profile',
  },
  STUDENT: {
    DASHBOARD: '/api/student/dashboard',
    GRADES: '/api/student/grades',
    RECORDED_LECTURES: '/api/student/recorded-lectures',
    LIVE_LECTURES: '/api/student/live-lectures',
    NOTES: '/api/student/notes',
    ATTENDANCE: '/api/student/attendance',
    RESULTS: '/api/student/results',
    SUPPORT: '/api/student/support',
  },
  TEACHER: {
    DASHBOARD: '/api/teacher/dashboard',
    STUDENTS: '/api/teacher/students',
    GRADES: '/api/teacher/grades',
  },
  PARENT: {
    DASHBOARD: '/api/parent/dashboard',
    CHILDREN: '/api/parent/children',
  },
  ADMIN: {
    DASHBOARD: '/api/admin/dashboard',
    USERS: '/api/admin/users',
    ROLES: '/api/admin/roles',
    CLASSES: '/api/admin/classes',
    CONTENT: '/api/admin/content',
    EXAMS: '/api/admin/exams',
    ANNOUNCEMENTS: '/api/admin/announcements',
    FINANCE: '/api/admin/finance',
    REPORTS: '/api/admin/reports',
    SETTINGS: '/api/admin/settings',
  },
} as const;