import { USER_ROLES } from '@shared/constants';
import { useAuth } from '@/contexts/AuthContext';

// Save user data to localStorage (for backward compatibility)
export const saveAuthData = (token: string, user: any) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Get user data from localStorage (for backward compatibility)
export const getAuthData = () => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  if (!token || !userStr) return null;
  
  try {
    const user = JSON.parse(userStr);
    return { token, user };
  } catch {
    return null;
  }
};

// Clear user data from localStorage (for backward compatibility)
export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Get user role (for backward compatibility)
export const getUserRole = () => {
  const authData = getAuthData();
  return authData ? authData.user.role : null;
};

// Role-based access checks using Supabase
export const isStudent = (user: any) => user?.user_metadata?.role === USER_ROLES.STUDENT;
export const isTeacher = (user: any) => user?.user_metadata?.role === USER_ROLES.TEACHER;
export const isParent = (user: any) => user?.user_metadata?.role === USER_ROLES.PARENT;
export const isAdmin = (user: any) => user?.user_metadata?.role === USER_ROLES.ADMIN;

// Check if user has specific role
export const hasRole = (user: any, role: string) => {
  return user?.user_metadata?.role === role;
};

// Check if user has any of the specified roles
export const hasAnyRole = (user: any, roles: string[]) => {
  const userRole = user?.user_metadata?.role;
  return userRole ? roles.includes(userRole) : false;
};