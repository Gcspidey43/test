import { Request, Response, NextFunction } from 'express';
import { supabase } from '../supabaseClient';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: string;
      }
    }
  }
}

// Authentication middleware to verify Supabase session
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    // Verify session with Supabase
    const { data, error } = await supabase.auth.getUser(token);
    
    if (error || !data.user) {
      return res.status(401).json({ message: 'Invalid token.' });
    }

    // Get user role from the users table
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('role')
      .eq('id', data.user.id)
      .single();

    if (profileError || !userProfile) {
      return res.status(401).json({ message: 'User profile not found.' });
    }

    // Attach user info to request
    req.user = {
      id: data.user.id,
      email: data.user.email || '',
      role: userProfile.role
    };

    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid token.' });
  }
};

// Authorization middleware to check user roles
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Access denied. No user information.' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }

    next();
  };
};

// Specific role authorization middleware
export const authorizeStudent = authorize('student');
export const authorizeTeacher = authorize('teacher');
export const authorizeParent = authorize('parent');
export const authorizeAdmin = authorize('admin');