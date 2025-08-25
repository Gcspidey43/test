import { supabase } from './supabaseClient';

// Helper function to check if user is admin
const isAdminUser = async (userId) => {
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

// Helper function to check if user is teacher
const isTeacherUser = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('teachers')
      .select('id')
      .eq('user_id', userId)
      .single();
    
    return !error && data !== null;
  } catch (error) {
    console.error('Error checking teacher status:', error);
    return false;
  }
};

// Helper function to check if user is student
const isStudentUser = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', userId)
      .single();
    
    return !error && data !== null;
  } catch (error) {
    console.error('Error checking student status:', error);
    return false;
  }
};

// Auth API
export const authApi = {
  signup: async (userData: { name: string; email: string; password: string; role?: string }) => {
    console.log('Signing up user:', userData);
    
    // Sign up user with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          name: userData.name,
          role: userData.role || 'student'
        },
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });

    if (error) {
      console.error('Supabase auth signup error:', error);
      throw error;
    }

    console.log('Supabase auth signup successful:', data);

    // For development, we'll automatically sign in the user
    if (data.user) {
      console.log('Auto-signing in user');
      
      // Create user profile in users table
      console.log('Creating user profile for user ID:', data.user.id);
      
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: data.user.id,
          name: userData.name,
          email: userData.email,
          role: userData.role || 'student'
        });

      if (profileError) {
        console.error('Error creating user profile:', profileError);
        // Check if it's a duplicate key error (user already exists)
        if (profileError.code === '23505') {
          console.log('User profile already exists, continuing...');
        } else {
          throw profileError;
        }
      } else {
        console.log('User profile created successfully');
      }

      // Create role-specific profile
      try {
        switch (userData.role || 'student') {
          case 'student':
            console.log('Creating student profile');
            const { error: studentError } = await supabase.from('students').insert({
              user_id: data.user.id,
              class: '',
              status: 'pending'
            });
            
            if (studentError) {
              console.error('Error creating student profile:', studentError);
              // Check if it's a duplicate key error
              if (studentError.code !== '23505') {
                throw studentError;
              }
            } else {
              console.log('Student profile created successfully');
            }
            break;
            
          case 'teacher':
            console.log('Creating teacher profile');
            const { error: teacherError } = await supabase.from('teachers').insert({
              user_id: data.user.id,
              subjects: [],
              assigned_students: []
            });
            
            if (teacherError) {
              console.error('Error creating teacher profile:', teacherError);
              // Check if it's a duplicate key error
              if (teacherError.code !== '23505') {
                throw teacherError;
              }
            } else {
              console.log('Teacher profile created successfully');
            }
            break;
            
          case 'parent':
            console.log('Creating parent profile');
            const { error: parentError } = await supabase.from('parents').insert({
              user_id: data.user.id,
              children: []
            });
            
            if (parentError) {
              console.error('Error creating parent profile:', parentError);
              // Check if it's a duplicate key error
              if (parentError.code !== '23505') {
                throw parentError;
              }
            } else {
              console.log('Parent profile created successfully');
            }
            break;
            
          case 'admin':
            console.log('Creating admin profile');
            const { error: adminError } = await supabase.from('admins').insert({
              user_id: data.user.id,
              privileges: []
            });
            
            if (adminError) {
              console.error('Error creating admin profile:', adminError);
              // Check if it's a duplicate key error
              if (adminError.code !== '23505') {
                throw adminError;
              }
            } else {
              console.log('Admin profile created successfully');
            }
            break;
        }
      } catch (roleError) {
        console.error('Error creating role-specific profile:', roleError);
        // Don't throw here as the main signup was successful
      }
    }

    return data;
  },

  login: async (credentials: { email: string; password: string }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password
    });

    if (error) throw error;
    return data;
  },

  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getProfile: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Get user profile
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) throw profileError;

    // Get role-specific profile
    let roleProfile = null;
    switch (profile.role) {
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

    return {
      user: profile,
      profile: roleProfile
    };
  }
};

// Student API
export const studentApi = {
  getDashboard: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is student
    const isStudent = await isStudentUser(user.id);
    if (!isStudent) {
      throw new Error('User is not authorized to access student dashboard');
    }

    // Get student profile
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id, class, status')
      .eq('user_id', user.id)
      .single();

    // If student record doesn't exist, return default data
    if (studentError) {
      console.warn('Student record not found, returning default data:', studentError.message);
      return {
        student: {
          id: null,
          class: 'Not assigned',
          status: 'pending',
          subjects: [],
          grades: {}
        }
      };
    }

    // Get student subjects and grades
    const { data: subjects, error: subjectsError } = await supabase
      .from('student_subjects')
      .select('subjects(name), grade')
      .eq('student_id', student.id);

    // If there's an error fetching subjects, log it but continue with empty array
    if (subjectsError) {
      console.warn('Error fetching student subjects:', subjectsError.message);
    }

    return {
      student: {
        ...student,
        subjects: subjects?.map(s => {
          // Simplified approach - just return a string
          return String(s.subjects || '');
        }) || [],
        grades: subjects?.reduce((acc, s) => {
          // Simplified approach
          const subjectStr = String(s.subjects || '');
          if (subjectStr) {
            acc[subjectStr] = s.grade || 0;
          }
          return acc;
        }, {} as Record<string, number>) || {}
      }
    };
  },

  getGrades: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is student
    const isStudent = await isStudentUser(user.id);
    if (!isStudent) {
      throw new Error('User is not authorized to access student grades');
    }

    // Get student subjects and grades
    const { data: subjects, error } = await supabase
      .from('student_subjects')
      .select('subjects(name), grade')
      .eq('student_id', user.id);

    // If there's an error fetching subjects, log it but continue with empty array
    if (error) {
      console.warn('Error fetching student grades:', error.message);
      return {
        subjects: []
      };
    }

    return {
      subjects: subjects?.map(s => ({
        name: String(s.subjects || ''),
        grade: s.grade || 0
      })) || []
    };
  }
};

// Teacher API
export const teacherApi = {
  getDashboard: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is teacher
    const isTeacher = await isTeacherUser(user.id);
    if (!isTeacher) {
      throw new Error('User is not authorized to access teacher dashboard');
    }

    // Get teacher profile
    const { data: teacher, error } = await supabase
      .from('teachers')
      .select('id, subjects, assigned_students')
      .eq('user_id', user.id)
      .single();

    if (error) throw error;

    return {
      teacher
    };
  },

  getStudents: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is teacher
    const isTeacher = await isTeacherUser(user.id);
    if (!isTeacher) {
      throw new Error('User is not authorized to access students');
    }

    // Get teacher's assigned students
    const { data: teacher, error: teacherError } = await supabase
      .from('teachers')
      .select('assigned_students')
      .eq('user_id', user.id)
      .single();

    // If teacher record doesn't exist, return empty array
    if (teacherError) {
      console.warn('Teacher record not found:', teacherError.message);
      return {
        students: []
      };
    }

    // If no assigned students, return empty array
    if (!teacher.assigned_students || teacher.assigned_students.length === 0) {
      return {
        students: []
      };
    }

    // Get student details
    const { data: students, error: studentsError } = await supabase
      .from('students')
      .select('id, user_id, class, status')
      .in('id', teacher.assigned_students || []);

    // If there's an error fetching students, log it but continue with empty array
    if (studentsError) {
      console.warn('Error fetching students:', studentsError.message);
      return {
        students: []
      };
    }

    // Get user details for each student
    const studentsWithDetails = await Promise.all(
      students?.map(async (student) => {
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('name, email')
          .eq('id', student.user_id)
          .single();
        
        // If user data not found, continue with student data only
        if (userError) {
          console.warn('User data not found for student:', student.user_id, userError.message);
          return {
            ...student
          };
        }
        
        return {
          ...student,
          ...userData
        };
      }) || []
    );

    return {
      students: studentsWithDetails
    };
  },

  updateStudentGrades: async (studentId: string, subject: string, grade: number) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is teacher
    const isTeacher = await isTeacherUser(user.id);
    if (!isTeacher) {
      throw new Error('User is not authorized to update student grades');
    }

    // Update student grade in student_subjects table
    const { data, error } = await supabase
      .from('student_subjects')
      .update({ grade })
      .eq('student_id', studentId)
      .eq('subjects', subject);

    if (error) throw error;
    return data;
  }
};

// Admin API
export const adminApi = {
  getDashboard: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to access admin dashboard');
    }

    try {
      // Get total user count
      const { count: totalUsers, error: totalUsersError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      if (totalUsersError) throw totalUsersError;

      // Get role-specific counts
      const { count: studentCount, error: studentError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'student');

      if (studentError) throw studentError;

      const { count: teacherCount, error: teacherError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'teacher');

      if (teacherError) throw teacherError;

      const { count: parentCount, error: parentError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'parent');

      if (parentError) throw parentError;

      const { count: adminCount, error: adminError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'admin');

      if (adminError) throw adminError;

      // Get student status counts
      const { count: approvedStudents, error: approvedError } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'approved');

      if (approvedError) throw approvedError;

      const { count: pendingStudents, error: pendingError } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      if (pendingError) throw pendingError;

      const { count: rejectedStudents, error: rejectedError } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'rejected');

      if (rejectedError) throw rejectedError;

      return {
        admin: {
          name: 'Admin User',
          email: 'admin@example.com',
          privileges: ['manage_users']
        },
        userCounts: {
          total: totalUsers || 0,
          students: studentCount || 0,
          teachers: teacherCount || 0,
          parents: parentCount || 0,
          admins: adminCount || 0,
          kycApproved: approvedStudents || 0,
          kycPending: pendingStudents || 0,
          kycRejected: rejectedStudents || 0,
          classes: 0,
          pendingPayments: 0,
          completedPayments: 0
        }
      };
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Return default values
      return {
        admin: {
          name: 'Admin User',
          email: 'admin@example.com',
          privileges: ['manage_users']
        },
        userCounts: {
          total: 0,
          students: 0,
          teachers: 0,
          parents: 0,
          admins: 0,
          kycApproved: 0,
          kycPending: 0,
          kycRejected: 0,
          classes: 0,
          pendingPayments: 0,
          completedPayments: 0
        }
      };
    }
  },

  getUsers: async (page = 1, limit = 10, search = '', role = '', status = '') => {
    console.log('Fetching users with params:', { page, limit, search, role, status });
    
    const { data: { user } } = await supabase.auth.getUser();
    console.log('Current user:', user);
    
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to access users');
    }
    
    let query = supabase
      .from('users')
      .select('id, name, email, role, created_at', { count: 'exact' })
      .range((page - 1) * limit, page * limit - 1);

    // Apply search filter
    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    // Apply role filter
    if (role && role !== 'all') {
      query = query.eq('role', role);
    }

    const { data: users, count, error } = await query;
    
    console.log('Users query result:', { users, count, error });

    if (error) {
      console.error('Error fetching users:', error);
      throw error;
    }

    // Get all user IDs for batch profile fetching
    const userIds = users?.map(user => user.id) || [];
    console.log('User IDs for profile fetching:', userIds);

    // Batch fetch all profiles based on user roles
    const profiles: Record<string, any> = {};
    
    if (userIds.length > 0) {
      // Create promises for each role type
      const profilePromises = [];
      
      // Get students (regardless of status for admin view)
      profilePromises.push(
        supabase
          .from('students')
          .select('user_id, class, status')
          .in('user_id', userIds)
          .then(({ data, error }) => {
            console.log('Students profiles result:', { data, error });
            if (!error && data) {
              data.forEach(student => {
                console.log('Student profile:', student);
                console.log('Storing profile with key:', student.user_id);
                profiles[student.user_id] = student;
              });
            }
          })
      );
      
      // Get teachers
      profilePromises.push(
        supabase
          .from('teachers')
          .select('user_id, subjects')
          .in('user_id', userIds)
          .then(({ data, error }) => {
            console.log('Teachers profiles result:', { data, error });
            if (!error && data) {
              data.forEach(teacher => {
                profiles[teacher.user_id] = teacher;
              });
            }
          })
      );
      
      // Get parents
      profilePromises.push(
        supabase
          .from('parents')
          .select('user_id, children')
          .in('user_id', userIds)
          .then(({ data, error }) => {
            console.log('Parents profiles result:', { data, error });
            if (!error && data) {
              data.forEach(parent => {
                profiles[parent.user_id] = parent;
              });
            }
          })
      );
      
      // Get admins
      profilePromises.push(
        supabase
          .from('admins')
          .select('user_id, privileges')
          .in('user_id', userIds)
          .then(({ data, error }) => {
            console.log('Admins profiles result:', { data, error });
            if (!error && data) {
              data.forEach(admin => {
                profiles[admin.user_id] = admin;
              });
            }
          })
      );
      
      // Execute all profile fetches in parallel
      await Promise.allSettled(profilePromises);
    }
    
    console.log('All profiles fetched:', profiles);
    console.log('Profiles keys:', Object.keys(profiles));
    if (Object.keys(profiles).length > 0) {
      const firstKey = Object.keys(profiles)[0];
      console.log('First profile key:', firstKey, 'value:', profiles[firstKey]);
    }
    if (Object.keys(profiles).length > 1) {
      const secondKey = Object.keys(profiles)[1];
      console.log('Second profile key:', secondKey, 'value:', profiles[secondKey]);
    }

    // Enrich users with profile data
    const enrichedUsers = users?.map(user => {
      console.log('Looking up profile for user:', user.id);
      console.log('Available profiles:', profiles);
      const profile = profiles[user.id];
      console.log('Found profile for user', user.id, ':', profile);
      const enrichedUser = {
        ...user,
        profile: profile || null
      };
      console.log('Enriched user:', enrichedUser);
      return enrichedUser;
    }) || [];
    
    console.log('Enriched users array:', enrichedUsers);

    // Apply status filter after enrichment if needed (but not for admins viewing all students)
    let filteredUsers = enrichedUsers;
    if (status && status !== 'all') {
      filteredUsers = enrichedUsers.filter(user => {
        // For students, filter by profile status
        if (user.role === 'student') {
          return user.profile?.status === status;
        }
        // For other roles, we don't filter by status
        return true;
      });
    }
    
    console.log('Filtered users:', filteredUsers);

    return {
      users: filteredUsers,
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    };
  },

  getUserById: async (id: string) => {
    const { data: { user: currentUser } } = await supabase.auth.getUser();
    if (!currentUser) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(currentUser.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to access user details');
    }

    // Get user
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (userError) throw userError;

    // Get role-specific profile
    let profile = null;
    switch (user.role) {
      case 'student':
        const { data: student } = await supabase
          .from('students')
          .select('*')
          .eq('user_id', id)
          .single();
        profile = student;
        break;
      case 'teacher':
        const { data: teacher } = await supabase
          .from('teachers')
          .select('*')
          .eq('user_id', id)
          .single();
        profile = teacher;
        break;
      case 'parent':
        const { data: parent } = await supabase
          .from('parents')
          .select('*')
          .eq('user_id', id)
          .single();
        profile = parent;
        break;
      case 'admin':
        const { data: admin } = await supabase
          .from('admins')
          .select('*')
          .eq('user_id', id)
          .single();
        profile = admin;
        break;
    }

    return { user, profile };
  },

  createUser: async (userData: { name: string; email: string; password: string; role: string }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to create users');
    }

    // This would typically be handled by the auth system
    // For now, we'll just create a user profile
    const { data, error } = await supabase
      .from('users')
      .insert({
        name: userData.name,
        email: userData.email,
        role: userData.role
      });

    if (error) throw error;
    return data;
  },

  updateUserRole: async (id: string, role: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to update user roles');
    }

    // Update the user's role
    const { data, error } = await supabase
      .from('users')
      .update({ role })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    
    // Handle role-specific profile creation/deletion
    try {
      // Delete existing role-specific profile
      await Promise.allSettled([
        supabase.from('students').delete().eq('user_id', id),
        supabase.from('teachers').delete().eq('user_id', id),
        supabase.from('parents').delete().eq('user_id', id),
        supabase.from('admins').delete().eq('user_id', id)
      ]);
      
      // Create new role-specific profile
      switch (role) {
        case 'student':
          await supabase.from('students').insert({
            user_id: id,
            class: '',
            status: 'pending'
          });
          break;
        case 'teacher':
          await supabase.from('teachers').insert({
            user_id: id,
            subjects: [],
            assigned_students: []
          });
          break;
        case 'parent':
          await supabase.from('parents').insert({
            user_id: id,
            children: []
          });
          break;
        case 'admin':
          await supabase.from('admins').insert({
            user_id: id,
            privileges: ['manage_users', 'manage_content', 'view_reports']
          });
          break;
      }
    } catch (profileError) {
      console.warn('Error updating role-specific profile:', profileError);
      // Don't throw here as the main role update was successful
    }
    
    return data;
  },

  updateUserProfile: async (id: string, profileData: { name: string; email: string }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin or owner
    const isAdmin = await isAdminUser(user.id);
    const isOwner = user.id === id;
    
    if (!isAdmin && !isOwner) {
      throw new Error('User is not authorized to update this profile');
    }

    const { data, error } = await supabase
      .from('users')
      .update(profileData)
      .eq('id', id);

    if (error) throw error;
    return data;
  },

  updateUserPassword: async (id: string, passwordData: { currentPassword: string; newPassword: string }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is owner
    const isOwner = user.id === id;
    
    if (!isOwner) {
      throw new Error('User is not authorized to update this password');
    }

    // Password updates are handled by Supabase Auth
    // This is just a placeholder
    return { message: 'Password update handled by Supabase Auth' };
  },

  deleteUser: async (id: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to delete users');
    }

    // First delete role-specific profiles
    await Promise.allSettled([
      supabase.from('students').delete().eq('user_id', id),
      supabase.from('teachers').delete().eq('user_id', id),
      supabase.from('parents').delete().eq('user_id', id),
      supabase.from('admins').delete().eq('user_id', id)
    ]);
    
    // Then delete the main user profile
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { message: 'User deleted successfully' };
  },

  updateUserStatus: async (id: string, status: 'pending' | 'approved' | 'rejected') => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to update user status');
    }

    // First, get the user to determine their role
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('role')
      .eq('id', id)
      .single();

    if (userError) throw userError;

    // Update status based on user role
    let data, error;
    switch (userData.role) {
      case 'student':
        ({ data, error } = await supabase
          .from('students')
          .update({ status })
          .eq('user_id', id));
        break;
      // For other roles, we might want to implement a different status system
      // For now, we'll just return a success message
      default:
        return { message: `Status update not applicable for ${userData.role} role` };
    }

    if (error) throw error;
    return data;
  },

  updateStudentStatus: async (id: string, status: 'pending' | 'approved' | 'rejected') => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to update student status');
    }

    const { data, error } = await supabase
      .from('students')
      .update({ status })
      .eq('user_id', id);

    if (error) throw error;
    return data;
  },

  updateStudentClass: async (id: string, studentClass: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to update student class');
    }

    const { data, error } = await supabase
      .from('students')
      .update({ class: studentClass })
      .eq('user_id', id);

    if (error) throw error;
    return data;
  },

  updateStudentSubjects: async (id: string, subjects: string[]) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to update student subjects');
    }

    // This would require a more complex implementation with a junction table
    // For now, we'll just return a placeholder
    return { message: 'Student subjects updated' };
  },

  updateStudentGrade: async (id: string, subject: string, grade: number) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin or teacher
    const isAdmin = await isAdminUser(user.id);
    const isTeacher = await isTeacherUser(user.id);
    
    if (!isAdmin && !isTeacher) {
      throw new Error('User is not authorized to update student grades');
    }

    // This would require a more complex implementation with a junction table
    // For now, we'll just return a placeholder
    return { message: 'Student grade updated' };
  },

  getUpcomingClasses: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is authenticated
    // Any authenticated user can view classes
    try {
      const { data, error } = await supabase
        .from('classes')
        .select(`
          id,
          name,
          schedule,
          teacher_id,
          teachers(name)
        `)
        .limit(10);

      if (error) throw error;

      // Transform the data to match the expected format
      return data?.map((cls: any) => ({
        id: cls.id,
        subject: cls.name,
        teacher: cls.teachers?.name || 'Not assigned',
        time: cls.schedule?.time || 'TBD',
        date: cls.schedule?.date || 'TBD'
      })) || [];
    } catch (error) {
      console.error('Error fetching upcoming classes:', error);
      // Return empty array as fallback
      return [];
    }
  },

  getUpcomingExams: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is authenticated
    // Any authenticated user can view exams
    try {
      const { data, error } = await supabase
        .from('exams')
        .select(`
          id,
          name,
          date,
          start_time,
          end_time,
          duration,
          class_id,
          classes(name)
        `)
        .gte('date', new Date().toISOString().split('T')[0]) // Only future exams
        .order('date', { ascending: true })
        .limit(10);

      if (error) throw error;

      // Transform the data to match the expected format
      return data?.map((exam: any) => ({
        id: exam.id,
        subject: exam.subject_id || 'Not specified',
        class: exam.classes?.name || 'Not specified',
        date: exam.date,
        duration: exam.duration ? `${exam.duration} hours` : 
                  (exam.start_time && exam.end_time) ? 
                  `${exam.start_time} - ${exam.end_time}` : 
                  'Not specified'
      })) || [];
    } catch (error) {
      console.error('Error fetching upcoming exams:', error);
      // Return empty array as fallback
      return [];
    }
  },

  getPaymentStatistics: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(user.id);
    if (!isAdmin) {
      throw new Error('User is not authorized to access payment statistics');
    }

    try {
      // Get total revenue from completed payments
      const { data: completedPayments, error: completedError } = await supabase
        .from('payments')
        .select('amount')
        .eq('status', 'completed');

      if (completedError) throw completedError;

      const totalRevenue = completedPayments?.reduce((sum, payment) => sum + (payment.amount || 0), 0) || 0;

      // Get pending payments
      const { data: pendingPayments, error: pendingError } = await supabase
        .from('payments')
        .select('amount')
        .eq('status', 'pending');

      if (pendingError) throw pendingError;

      const pendingAmount = pendingPayments?.reduce((sum, payment) => sum + (payment.amount || 0), 0) || 0;

      // Get overdue payments
      const { data: overduePayments, error: overdueError } = await supabase
        .from('payments')
        .select('amount')
        .eq('status', 'overdue');

      if (overdueError) throw overdueError;

      const overdueAmount = overduePayments?.reduce((sum, payment) => sum + (payment.amount || 0), 0) || 0;

      return {
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        pendingPayments: parseFloat(pendingAmount.toFixed(2)),
        overduePayments: parseFloat(overdueAmount.toFixed(2))
      };
    } catch (error) {
      console.error('Error fetching payment statistics:', error);
      // Return default values as fallback
      return {
        totalRevenue: 0,
        pendingPayments: 0,
        overduePayments: 0
      };
    }
  }
};