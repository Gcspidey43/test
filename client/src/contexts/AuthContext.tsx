import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { useLocation } from 'wouter';
import { supabase } from '@/lib/supabaseClient';
import { User } from '@supabase/supabase-js';
import { USER_ROLES } from '@/../../shared/constants';
import SubjectSelectionModal from '@/components/student/SubjectSelectionModal';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, role?: string, grade?: string) => Promise<void>;
  signOut: () => Promise<void>;
  loading: boolean;
  showSubjectSelection: boolean;
  setShowSubjectSelection: (show: boolean) => void;
  newStudentId: string | null;
  setNewStudentId: (id: string | null) => void;
  studentGrade: string | null;
  setStudentGrade: (grade: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In-memory cache for user profiles with TTL
class ProfileCache {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private defaultTTL: number = 5 * 60 * 1000; // 5 minutes

  set(key: string, data: any, ttl?: number) {
    const expiration = ttl !== undefined ? ttl : this.defaultTTL;
    this.cache.set(key, {
      data,
      timestamp: Date.now() + expiration
    });
  }

  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;

    // Check if item has expired
    if (Date.now() > item.timestamp) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  clear() {
    this.cache.clear();
  }

  delete(key: string) {
    this.cache.delete(key);
  }
}

const profileCache = new ProfileCache();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useLocation();
  const [showSubjectSelection, setShowSubjectSelection] = useState(false);
  const [newStudentId, setNewStudentId] = useState<string | null>(null);
  const [studentGrade, setStudentGrade] = useState<string | null>(null);

  // Check if student has selected subjects
  const checkStudentSubjects = useCallback(async () => {
    if (!user || !profile) {
      return;
    }

    try {
      // For new students (those who just signed up), use the student ID from state
      if (newStudentId) {
        // Import adminApi to check if student has subjects
        const { adminApi } = await import('@/lib/supabaseApi');
        
        // Check if student has selected subjects
        const hasSubjects = await adminApi.checkIfStudentHasSubjects(newStudentId);
        
        if (hasSubjects) {
          // Only redirect if we're not already on the dashboard
          if (location !== '/dashboard' && location !== '/') {
            setLocation('/dashboard');
          }
        } else {
          setShowSubjectSelection(true);
        }
        return;
      }

      // For existing students, check their own subjects
      const { studentApi } = await import('@/lib/supabaseApi');
      
      // Check if student has selected subjects
      const hasSubjects = await studentApi.checkIfCurrentUserHasSubjects();
      
      if (hasSubjects) {
        // Only redirect if we're not already on the dashboard
        if (location !== '/dashboard' && location !== '/') {
          setLocation('/dashboard');
        }
      } else {
        // Get student ID from profile for existing students
        const studentId = profile.profile?.id;
        if (studentId) {
          setNewStudentId(studentId);
          setShowSubjectSelection(true);
        } else {
          // Fallback redirect if we can't get student ID
          setLocation('/dashboard');
        }
      }
    } catch (error) {
      console.error('AuthProvider: Error checking student subjects:', error);
      // Redirect to dashboard if there's an error
      // Only redirect if we're not already on the dashboard
      if (location !== '/dashboard' && location !== '/') {
        setLocation('/dashboard');
      }
    }
  }, [user, profile, setLocation, showSubjectSelection, newStudentId, location]);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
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
      setUser(session?.user || null);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Handle redirects when user state changes
  useEffect(() => {
    // If still loading, wait
    if (loading) {
      return;
    }

    // If user is logged in but profile is not loaded yet, wait for profile
    if (user && !profile) {
      return;
    }

    // If user is logged in and on an auth page, redirect to their role-specific dashboard
    if (user && (location === '/signin' || location === '/signup' || location === '/forgot-password')) {
      // Get user role and redirect accordingly
      const userRole = profile?.user?.role;

      if (userRole) {
        switch (userRole) {
          case USER_ROLES.ADMIN:
            setLocation('/admin/dashboard');
            break;
          case USER_ROLES.TEACHER:
            setLocation('/teacher/dashboard');
            break;
          case USER_ROLES.PARENT:
            setLocation('/parent/dashboard');
            break;
          case USER_ROLES.STUDENT:
            // For students, check if they need to select subjects
            checkStudentSubjects();
            break;
          default:
            // Fallback redirect for any other role
            setLocation('/dashboard');
            break;
        }
      } else {
        // Fallback redirect
        // Check if this is a new student signup
        if (newStudentId) {
          setLocation('/dashboard');
        } else {
          setLocation('/dashboard');
        }
      }
    }
    
    // Additional check: If user is a student and on dashboard but hasn't selected subjects
    // Only check if we're not already in the process of showing the subject selection
    if (user && profile && profile.user?.role === USER_ROLES.STUDENT && 
        (location === '/dashboard' || location === '/') && !showSubjectSelection) {
      checkStudentSubjects();
    }
  }, [user, profile, loading, location, setLocation, showSubjectSelection, newStudentId, checkStudentSubjects]);

  const fetchUserProfile = async (userId: string) => {
    try {
      // Check cache first
      const cacheKey = `user_profile_${userId}`;
      const cachedProfile = profileCache.get(cacheKey);
      if (cachedProfile) {
        setProfile(cachedProfile);
        return;
      }
      
      // Fetch fresh profile data
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setProfile(null);
        return;
      }

      // Fetch user profile from users table
      const { data: profileData, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) {
        setProfile(null);
        return;
      }

      // Fetch role-specific profile
      let roleProfile = null;
      switch (profileData.role) {
        case 'student':
          const { data: studentData } = await supabase
            .from('students')
            .select('*')
            .eq('user_id', user.id)
            .single();
          roleProfile = studentData;
          break;
        case 'teacher':
          const { data: teacherData } = await supabase
            .from('teachers')
            .select('*')
            .eq('user_id', user.id)
            .single();
          roleProfile = teacherData;
          break;
        case 'parent':
          const { data: parentData } = await supabase
            .from('parents')
            .select('*')
            .eq('user_id', user.id)
            .single();
          roleProfile = parentData;
          break;
        case 'admin':
          const { data: adminData } = await supabase
            .from('admins')
            .select('*')
            .eq('user_id', user.id)
            .single();
          roleProfile = adminData;
          break;
      }

      const fullProfile = {
        user: profileData,
        profile: roleProfile
      };

      // Cache the profile
      profileCache.set(cacheKey, fullProfile);
      setProfile(fullProfile);
      
      // If this is a new student signup, trigger subject selection
      if (fullProfile?.user?.role === USER_ROLES.STUDENT && newStudentId) {
        checkStudentSubjects();
      }
    } catch (err) {
      console.error('AuthProvider: Error in fetchUserProfile', err);
      setProfile(null);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      // The onAuthStateChange listener will handle setting the user and profile
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (name: string, email: string, password: string, role = 'student', grade?: string) => {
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

      if (error) {
        throw error;
      }

      // Clear any existing cache for this user
      if (data.user?.id) {
        const cacheKey = `user_profile_${data.user.id}`;
        profileCache.delete(cacheKey);
      }
      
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
        }

        // Create role-specific profile
        try {
          switch (role) {
            case 'student':
              const { data: studentData, error: studentError } = await supabase
                .from('students')
                .insert({
                  user_id: data.user.id,
                  class: '', // Will be updated when student selects subjects
                  status: 'pending' // Changed from 'active' to 'pending' to match schema
                })
                
              if (!studentError && studentData) {
                // Set the new student ID to trigger subject selection
                setNewStudentId(studentData.id);
                // Store the grade for later use
                if (grade) {
                  setStudentGrade(grade);
                }
              }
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
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setProfile(null);
      setShowSubjectSelection(false);
      setNewStudentId(null);
      // Clear all cache on sign out
      profileCache.clear();
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectSelectionComplete = () => {
    setShowSubjectSelection(false);
    setNewStudentId(null);
    // Redirect to dashboard after subject selection
    // Only redirect if we're not already on the dashboard
    if (location !== '/dashboard' && location !== '/') {
      setLocation('/dashboard');
    }
  };

  const handleSubjectSelectionCancel = () => {
    setShowSubjectSelection(false);
    setNewStudentId(null);
    signOut(); // Log out if user cancels subject selection
  };

  const value = {
    user,
    profile,
    signIn,
    signUp,
    signOut,
    loading,
    showSubjectSelection,
    setShowSubjectSelection,
    newStudentId,
    setNewStudentId,
    studentGrade,
    setStudentGrade
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {showSubjectSelection && newStudentId && (
        <SubjectSelectionModal
          studentId={newStudentId}
          studentGrade={studentGrade || undefined}
          onComplete={handleSubjectSelectionComplete}
          onCancel={handleSubjectSelectionCancel}
        />
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}