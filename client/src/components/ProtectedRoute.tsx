import { useEffect } from 'react';
import { useLocation, Redirect } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { USER_ROLES } from '@/../../shared/constants';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute = ({ children, allowedRoles = [] }: ProtectedRouteProps) => {
  const [location, setLocation] = useLocation();
  const { user, profile, loading } = useAuth();
  
  // Handle redirect logic when user state changes
  useEffect(() => {
    console.log('ProtectedRoute: Checking redirect needs', { 
      user: !!user, 
      profile: !!profile, 
      loading,
      currentLocation: location
    });
    
    // If still loading, wait
    if (loading) {
      console.log('ProtectedRoute: Still loading auth state');
      return;
    }
    
    // If user is not logged in and trying to access a protected route, redirect to sign in
    if (!user && location !== '/signin' && location !== '/signup' && location !== '/forgot-password') {
      console.log('ProtectedRoute: No user on protected route, redirecting to /signin');
      setLocation('/signin', { replace: true });
      return;
    }
    
    console.log('ProtectedRoute: No redirect needed');
  }, [user, profile, loading, location, setLocation]);

  // Handle loading state
  if (loading) {
    console.log('ProtectedRoute: Showing loading state');
    return <div className="flex justify-center items-center h-screen">Authenticating...</div>;
  }

  // If user is not logged in and trying to access a protected route
  if (!user && location !== '/signin' && location !== '/signup' && location !== '/forgot-password') {
    console.log('ProtectedRoute: Redirecting to sign in');
    return <Redirect to="/signin" />;
  }

  // Check role permissions if specified
  if (allowedRoles.length > 0 && user) {
    if (!profile) {
      console.log('ProtectedRoute: Waiting for profile');
      return <div className="flex justify-center items-center h-screen">Loading profile...</div>;
    }
    
    const hasPermission = allowedRoles.includes(profile.role);
    console.log('ProtectedRoute: Permission check', { allowedRoles, userRole: profile.role, hasPermission });
    
    if (!hasPermission) {
      console.log('ProtectedRoute: No permission, redirecting to unauthorized');
      return <Redirect to="/unauthorized" />;
    }
  }

  // If we get here, render the children
  console.log('ProtectedRoute: Rendering protected content');
  return <>{children}</>;
};

export default ProtectedRoute;