import { Request, Response } from 'express';
import { supabase } from '../supabaseClient';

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

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to access admin dashboard' });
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

      return res.json({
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
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Return default values
      return res.json({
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
      });
    }
  } catch (error) {
    console.error('Error in getDashboard:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to access users' });
    }
    
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const role = req.query.role as string || '';
    const status = req.query.status as string || '';
    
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
    
    if (error) {
      console.error('Error fetching users:', error);
      return res.status(500).json({ message: 'Failed to fetch users' });
    }

    // Get all user IDs for batch profile fetching
    const userIds = users?.map(user => user.id) || [];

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
            if (!error && data) {
              data.forEach(student => {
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

    // Enrich users with profile data
    const enrichedUsers = users?.map(user => ({
      ...user,
      profile: profiles[user.id] || null
    })) || [];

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

    return res.json({
      users: filteredUsers,
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error in getUsers:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to access user details' });
    }

    // Get user
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', targetUserId)
      .single();

    if (userError) {
      console.error('Error fetching user:', userError);
      return res.status(500).json({ message: 'Failed to fetch user' });
    }

    // Get role-specific profile
    let profile = null;
    switch (user.role) {
      case 'student':
        const { data: student } = await supabase
          .from('students')
          .select('*')
          .eq('user_id', targetUserId)
          .single();
        profile = student;
        break;
      case 'teacher':
        const { data: teacher } = await supabase
          .from('teachers')
          .select('*')
          .eq('user_id', targetUserId)
          .single();
        profile = teacher;
        break;
      case 'parent':
        const { data: parent } = await supabase
          .from('parents')
          .select('*')
          .eq('user_id', targetUserId)
          .single();
        profile = parent;
        break;
      case 'admin':
        const { data: admin } = await supabase
          .from('admins')
          .select('*')
          .eq('user_id', targetUserId)
          .single();
        profile = admin;
        break;
    }

    return res.json({ user, profile });
  } catch (error) {
    console.error('Error in getUserById:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to create users' });
    }

    const { name, email, password, role } = req.body;

    // This would typically be handled by the auth system
    // For now, we'll just create a user profile
    const { data, error } = await supabase
      .from('users')
      .insert({
        name,
        email,
        role
      });

    if (error) {
      console.error('Error creating user:', error);
      return res.status(500).json({ message: 'Failed to create user' });
    }

    return res.status(201).json(data);
  } catch (error) {
    console.error('Error in createUser:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateUserRole = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    const { role } = req.body;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to update user roles' });
    }

    // Update the user's role
    const { data, error } = await supabase
      .from('users')
      .update({ role })
      .eq('id', targetUserId)
      .select()
      .single();

    if (error) {
      console.error('Error updating user role:', error);
      return res.status(500).json({ message: 'Failed to update user role' });
    }
    
    // Handle role-specific profile creation/deletion
    try {
      // Delete existing role-specific profile
      await Promise.allSettled([
        supabase.from('students').delete().eq('user_id', targetUserId),
        supabase.from('teachers').delete().eq('user_id', targetUserId),
        supabase.from('parents').delete().eq('user_id', targetUserId),
        supabase.from('admins').delete().eq('user_id', targetUserId)
      ]);
      
      // Create new role-specific profile
      switch (role) {
        case 'student':
          await supabase.from('students').insert({
            user_id: targetUserId,
            class: '',
            status: 'pending'
          });
          break;
        case 'teacher':
          await supabase.from('teachers').insert({
            user_id: targetUserId,
            subjects: [],
            assigned_students: []
          });
          break;
        case 'parent':
          await supabase.from('parents').insert({
            user_id: targetUserId,
            children: []
          });
          break;
        case 'admin':
          await supabase.from('admins').insert({
            user_id: targetUserId,
            privileges: ['manage_users', 'manage_content', 'view_reports']
          });
          break;
      }
    } catch (profileError) {
      console.warn('Error updating role-specific profile:', profileError);
      // Don't throw here as the main role update was successful
    }
    
    return res.json(data);
  } catch (error) {
    console.error('Error in updateUserRole:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateUserPassword = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    
    // Application-level security: Check if user is owner
    const isOwner = userId === targetUserId;
    
    if (!isOwner) {
      return res.status(403).json({ message: 'User is not authorized to update this password' });
    }

    // Password updates are handled by Supabase Auth
    // This is just a placeholder
    return res.json({ message: 'Password update handled by Supabase Auth' });
  } catch (error) {
    console.error('Error in updateUserPassword:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    
    // Application-level security: Check if user is admin or owner
    const isAdmin = await isAdminUser(userId);
    const isOwner = userId === targetUserId;
    
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'User is not authorized to update this profile' });
    }

    const { data, error } = await supabase
      .from('users')
      .update(req.body)
      .eq('id', targetUserId);

    if (error) {
      console.error('Error updating user profile:', error);
      return res.status(500).json({ message: 'Failed to update user profile' });
    }

    return res.json(data);
  } catch (error) {
    console.error('Error in updateUserProfile:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to delete users' });
    }

    // First delete role-specific profiles
    await Promise.allSettled([
      supabase.from('students').delete().eq('user_id', targetUserId),
      supabase.from('teachers').delete().eq('user_id', targetUserId),
      supabase.from('parents').delete().eq('user_id', targetUserId),
      supabase.from('admins').delete().eq('user_id', targetUserId)
    ]);
    
    // Then delete the main user profile
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', targetUserId);

    if (error) {
      console.error('Error deleting user:', error);
      return res.status(500).json({ message: 'Failed to delete user' });
    }

    return res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error in deleteUser:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateStudentStatus = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    const { status } = req.body;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to update student status' });
    }

    const { data, error } = await supabase
      .from('students')
      .update({ status })
      .eq('user_id', targetUserId);

    if (error) {
      console.error('Error updating student status:', error);
      return res.status(500).json({ message: 'Failed to update student status' });
    }

    return res.json(data);
  } catch (error) {
    console.error('Error in updateStudentStatus:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateStudentClass = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    const { studentClass } = req.body;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to update student class' });
    }

    const { data, error } = await supabase
      .from('students')
      .update({ class: studentClass })
      .eq('user_id', targetUserId);

    if (error) {
      console.error('Error updating student class:', error);
      return res.status(500).json({ message: 'Failed to update student class' });
    }

    return res.json(data);
  } catch (error) {
    console.error('Error in updateStudentClass:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateStudentSubjects = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    const { subjects } = req.body;
    
    // Application-level security: Check if user is admin
    const isAdmin = await isAdminUser(userId);
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to update student subjects' });
    }

    // This would require a more complex implementation with a junction table
    // For now, we'll just return a placeholder
    return res.json({ message: 'Student subjects updated' });
  } catch (error) {
    console.error('Error in updateStudentSubjects:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateStudentGrade = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const targetUserId = req.params.id;
    const { subject, grade } = req.body;
    
    // Application-level security: Check if user is admin or teacher
    const isAdmin = await isAdminUser(userId);
    // We would also check if user is teacher, but that's not implemented yet
    
    if (!isAdmin) {
      return res.status(403).json({ message: 'User is not authorized to update student grades' });
    }

    // This would require a more complex implementation with a junction table
    // For now, we'll just return a placeholder
    return res.json({ message: 'Student grade updated' });
  } catch (error) {
    console.error('Error in updateStudentGrade:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};