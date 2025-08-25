import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useLocation } from 'wouter';
import { supabase } from '@/lib/supabaseClient';
import { User } from '@supabase/supabase-js';
import { USER_ROLES } from '@/../../shared/constants';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, role?: string) => Promise<void>;
  signOut: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to check if user is admin
const isAdminUser = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('id')
      .eq('user_id', userId)
      .single();
    
    return !error && data !== null;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    console.log('AuthProvider: Initializing');
    
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('AuthProvider: Session check complete', session?.user?.id);
      setUser(session?.user || null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log('AuthProvider: Auth state changed', _event, session?.user?.id);
      setUser(session?.user || null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      console.log('AuthProvider: Cleaning up subscription');
      subscription.unsubscribe();
    };
  }, []);

  // Handle redirects when user state changes
  useEffect(() => {
    console.log('AuthProvider: Checking for redirects', {
      user: !!user,
      profile: !!profile,
      loading,
      currentLocation: location
    });

    // If still loading, wait
    if (loading) {
      console.log('AuthProvider: Still loading auth state');
      return;
    }

    // If user is logged in but profile is not loaded yet, wait for profile
    if (user && !profile) {
      console.log('AuthProvider: User logged in but profile not loaded yet, waiting for profile');
      return;
    }

    // If user is logged in and on an auth page, redirect to their role-specific dashboard
    if (user && (location === '/signin' || location === '/signup' || location === '/forgot-password')) {
      console.log('AuthProvider: User logged in on auth page, redirecting to dashboard');

      // Get user role and redirect accordingly
      const userRole = profile?.role;
      console.log('AuthProvider: User role:', userRole);
      console.log('AuthProvider: Available roles:', USER_ROLES);

      if (userRole) {
        switch (userRole) {
          case USER_ROLES.ADMIN:
            console.log('AuthProvider: Redirecting admin to /admin/dashboard');
            setLocation('/admin/dashboard');
            break;
          case USER_ROLES.TEACHER:
            console.log('AuthProvider: Redirecting teacher to /teacher/dashboard');
            setLocation('/teacher/dashboard');
            break;
          case USER_ROLES.PARENT:
            console.log('AuthProvider: Redirecting parent to /parent/dashboard');
            setLocation('/parent/dashboard');
            break;
          default:
            console.log('AuthProvider: Redirecting student to /dashboard');
            setLocation('/dashboard');
            break;
        }
      } else {
        // Fallback redirect
        console.log('AuthProvider: No role found, redirecting to /dashboard');
        setLocation('/dashboard');
      }
    }
  }, [user, profile, loading, location, setLocation]);

  const fetchUserProfile = async (userId: string) => {
    try {
      console.log('AuthProvider: Fetching profile for user', userId);
      
      // Fetch user profile
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (profileError) {
        console.error('AuthProvider: Error fetching user profile', profileError);
        setProfile(null);
        return;
      }

      console.log('AuthProvider: User profile fetched', userProfile);

      // Fetch role-specific profile
      let roleProfile = null;
      try {
        switch (userProfile.role) {
          case 'student':
            const { data: studentData } = await supabase
              .from('students')
              .select('*')
              .eq('user_id', userId)
              .single();
            roleProfile = studentData;
            break;
          case 'teacher':
            const { data: teacherData } = await supabase
              .from('teachers')
              .select('*')
              .eq('user_id', userId)
              .single();
            roleProfile = teacherData;
            break;
          case 'parent':
            const { data: parentData } = await supabase
              .from('parents')
              .select('*')
              .eq('user_id', userId)
              .single();
            roleProfile = parentData;
            break;
          case 'admin':
            const { data: adminData } = await supabase
              .from('admins')
              .select('*')
              .eq('user_id', userId)
              .single();
            roleProfile = adminData;
            break;
        }
      } catch (roleError) {
        console.warn('AuthProvider: Error fetching role-specific profile', roleError);
      }

      const fullProfile = {
        ...userProfile,
        roleProfile
      };
      
      console.log('AuthProvider: Setting full profile', fullProfile);
      setProfile(fullProfile);
    } catch (err) {
      console.error('AuthProvider: Error in fetchUserProfile', err);
      setProfile(null);
    }
  };

  const signIn = async (email: string, password: string) => {
    console.log('AuthProvider: Signing in', email);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      // The onAuthStateChange listener will handle setting the user and profile
      console.log('AuthProvider: Sign in successful', data.user.id);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (name: string, email: string, password: string, role = 'student') => {
    console.log('AuthProvider: Signing up', email, name, role);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            role
          }
        }
      });

      if (error) throw error;
      
      // Create user profile in users table
      if (data.user) {
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: data.user.id,
            name: name,
            email: email,
            role: role
          });

        if (profileError) {
          console.error('AuthProvider: Error creating user profile', profileError);
        } else {
          console.log('AuthProvider: User profile created successfully');
        }

        // Create role-specific profile
        try {
          switch (role) {
            case 'student':
              await supabase.from('students').insert({
                user_id: data.user.id,
                class: '',
                status: 'pending'
              });
              break;
            case 'teacher':
              await supabase.from('teachers').insert({
                user_id: data.user.id,
                subjects: [],
                assigned_students: []
              });
              break;
            case 'parent':
              await supabase.from('parents').insert({
                user_id: data.user.id,
                children: []
              });
              break;
            case 'admin':
              await supabase.from('admins').insert({
                user_id: data.user.id,
                privileges: []
              });
              break;
          }
        } catch (roleError) {
          console.error('AuthProvider: Error creating role-specific profile', roleError);
        }
      }

      return data as unknown as void; // Type cast to void to match interface
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    console.log('AuthProvider: Signing out');
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    profile,
    signIn,
    signUp,
    signOut,
    loading
  };

  console.log('AuthProvider: Providing context value', { 
    hasUser: !!user, 
    hasProfile: !!profile, 
    loading,
    userId: user?.id,
    userProfile: profile
  });

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}