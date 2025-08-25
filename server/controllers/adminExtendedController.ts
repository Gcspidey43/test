import { Request, Response } from 'express';
import { supabase } from '../supabaseClient';

// Health check
export const dbHealthCheck = async (req: Request, res: Response) => {
  console.log('Health check endpoint hit');
  try {
    console.log('Database health check called');
    // Try to query the classes table to verify connection
    const { data, error } = await supabase
      .from('classes')
      .select('count', { count: 'exact' });
    
    console.log('Health check result:', { data, error });
    
    if (error) {
      console.error('Database health check failed:', error);
      return res.status(500).json({ 
        status: 'error', 
        message: 'Database connection failed',
        error: error.message 
      });
    }
    
    return res.json({ 
      status: 'ok', 
      message: 'Database connection successful',
      tableCount: data 
    });
  } catch (error) {
    console.error('Health check error:', error);
    return res.status(500).json({ 
      status: 'error', 
      message: 'Health check failed',
      error: error.message 
    });
  }
};

// Class management
export const getClasses = async (req: Request, res: Response) => {
  console.log('getClasses endpoint hit');
  try {
    console.log('getClasses called with params:', req.query);
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    
    const offset = (page - 1) * limit;
    
    console.log('Building query with params:', { page, limit, search, offset });
    
    // Build the query
    let query = supabase
      .from('classes')
      .select('*', { count: 'exact' });
    
    console.log('Base query built');
    
    // Apply search filter on class name
    if (search) {
      console.log('Applying search filter:', search);
      query = query.ilike('name', `%${search}%`);
    }
    
    // Apply pagination
    console.log('Applying pagination:', { offset, limit });
    const { data, count, error } = await query
      .range(offset, offset + limit - 1);
    
    console.log('Query result:', { 
      data: data?.slice(0, 2), // Log only first 2 items to avoid verbose output
      count, 
      error 
    });
    
    if (error) {
      console.error('Database query error:', error);
      return res.status(500).json({ 
        message: 'Failed to fetch classes',
        error: error.message 
      });
    }
    
    // Transform the data to match frontend expectations
    console.log('Transforming data for response');
    const transformedClasses = data?.map(cls => ({
      id: cls.id,
      name: cls.name,
      teacher_id: cls.teacher_id,
      students: [], // We'll need to fetch this separately if needed
      schedule: cls.schedule,
      created_at: cls.created_at,
      updated_at: cls.updated_at
    })) || [];
    
    console.log('Sending response with classes count:', transformedClasses.length);
    return res.json({
      classes: transformedClasses,
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching classes:', error);
    return res.status(500).json({ 
      message: 'Failed to fetch classes', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

export const getClassById = async (req: Request, res: Response) => {
  try {
    console.log('getClassById called');
    const { id } = req.params;
    
    console.log('Querying classes table by id:', id);
    const { data, error } = await supabase
      .from('classes')
      .select('*')
      .eq('id', id)
      .single();
    
    console.log('Query result:', { data, error });
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching class:', error);
    return res.status(500).json({ message: 'Failed to fetch class' });  
  }
};

export const createClass = async (req: Request, res: Response) => {
  try {
    console.log('createClass called with data:', req.body);
    const classData = req.body;
    
    // Validate required fields
    if (!classData.name) {
      return res.status(400).json({ message: 'Class name is required' });
    }
    
    // Prepare data for insertion (only include fields that exist in the schema)
    const insertData: any = {
      name: classData.name,
      schedule: classData.schedule || null,
      teacher_id: classData.teacher_id || null
    };
    
    console.log('Inserting class data:', insertData);
    const { data, error } = await supabase
      .from('classes')
      .insert(insertData)
      .select()
      .single();
    
    console.log('Insert result:', { data, error });
    
    if (error) {
      console.error('Database insert error:', error);
      return res.status(500).json({ 
        message: 'Failed to create class',
        error: error.message 
      });
    }
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating class:', error);
    return res.status(500).json({ 
      message: 'Failed to create class', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

export const updateClass = async (req: Request, res: Response) => {
  try {
    console.log('updateClass called');
    const { id } = req.params;
    const classData = req.body;
    
    console.log('Updating class with id:', id, 'data:', classData);
    const { data, error } = await supabase
      .from('classes')
      .update(classData)
      .eq('id', id)
      .select()
      .single();
    
    console.log('Update result:', { data, error });
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating class:', error);
    return res.status(500).json({ message: 'Failed to update class' });
  }
};

export const deleteClass = async (req: Request, res: Response) => {
  try {
    console.log('deleteClass called with id:', req.params.id);
    const { id } = req.params;
    
    // First delete related student_class entries
    const { error: studentClassError } = await supabase
      .from('student_classes')
      .delete()
      .eq('class_id', id);
    
    if (studentClassError) {
      console.error('Error deleting student classes:', studentClassError);
      return res.status(500).json({ 
        message: 'Failed to delete class enrollments',
        error: studentClassError.message 
      });
    }
    
    // Then delete the class itself
    const { error } = await supabase
      .from('classes')
      .delete()
      .eq('id', id);
    
    console.log('Delete result:', { error });
    
    if (error) {
      console.error('Database delete error:', error);
      return res.status(500).json({ 
        message: 'Failed to delete class',
        error: error.message 
      });
    }
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting class:', error);
    return res.status(500).json({ 
      message: 'Failed to delete class', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// Student management for classes
export const addStudentToClass = async (req: Request, res: Response) => {
  try {
    console.log('addStudentToClass called');
    const { id } = req.params;
    const { studentId } = req.body;
    
    console.log('Adding student to class:', { classId: id, studentId });
    
    // Check if student exists
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', studentId)
      .single();
    
    console.log('Student query result:', { student, studentError });
    
    if (studentError) throw studentError;
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    // Check if class exists
    const { data: cls, error: classError } = await supabase
      .from('classes')
      .select('id')
      .eq('id', id)
      .single();
    
    console.log('Class query result:', { cls, classError });
    
    if (classError) throw classError;
    if (!cls) {
      return res.status(404).json({ message: 'Class not found' });
    }
    
    // Check if student is already in class
    const { data: existing, error: existingError } = await supabase
      .from('student_classes')
      .select('id')
      .eq('student_id', student.id)
      .eq('class_id', id)
      .maybeSingle();
    
    console.log('Existing enrollment query result:', { existing, existingError });
    
    if (existingError) throw existingError;
    if (existing) {
      return res.status(400).json({ message: 'Student is already in this class' });
    }
    
    // Add student to class
    const { data, error } = await supabase
      .from('student_classes')
      .insert({
        student_id: student.id,
        class_id: id
      })
      .select()
      .single();
    
    console.log('Insert enrollment result:', { data, error });
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error adding student to class:', error);
    return res.status(500).json({ message: 'Failed to add student to class' });
  }
};

export const removeStudentFromClass = async (req: Request, res: Response) => {
  try {
    console.log('removeStudentFromClass called');
    const { id } = req.params;
    const { studentId } = req.body;
    
    console.log('Removing student from class:', { classId: id, studentId });
    
    // Check if student exists
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', studentId)
      .single();
    
    console.log('Student query result:', { student, studentError });
    
    if (studentError) throw studentError;
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    // Remove student from class
    const { error } = await supabase
      .from('student_classes')
      .delete()
      .eq('student_id', student.id)
      .eq('class_id', id);
    
    console.log('Delete enrollment result:', { error });
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error removing student from class:', error);
    return res.status(500).json({ message: 'Failed to remove student from class' });
  }
};

// Content management
export const getContent = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const type = req.query.type as string || '';
    const subject = req.query.subject as string || '';
    const grade = req.query.grade as string || '';
    
    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('content')
      .select('*', { count: 'exact' });
    
    // Apply search filter
    if (search) {
      query = query.ilike('title', `%${search}%`);
    }
    
    // Apply type filter
    if (type) {
      query = query.eq('type', type);
    }
    
    // Apply subject filter
    if (subject) {
      query = query.eq('subject', subject);
    }
    
    // Apply grade filter
    if (grade) {
      query = query.eq('grade', grade);
    }
    
    // Apply pagination
    const { data, count, error } = await query
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      content: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    return res.status(500).json({ message: 'Failed to fetch content' });
  }
};

export const getContentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching content:', error);
    return res.status(500).json({ message: 'Failed to fetch content' });
  }
};

export const createContent = async (req: Request, res: Response) => {
  try {
    const contentData = req.body;
    
    const { data, error } = await supabase
      .from('content')
      .insert(contentData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating content:', error);
    return res.status(500).json({ message: 'Failed to create content' });
  }
};

export const updateContent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const contentData = req.body;
    
    const { data, error } = await supabase
      .from('content')
      .update(contentData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating content:', error);
    return res.status(500).json({ message: 'Failed to update content' });
  }
};

export const deleteContent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('content')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting content:', error);
    return res.status(500).json({ message: 'Failed to delete content' });
  }
};

export const incrementDownloadCount = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('content')
      .select('download_count')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    const { error: updateError } = await supabase
      .from('content')
      .update({ download_count: (data.download_count || 0) + 1 })
      .eq('id', id);
    
    if (updateError) throw updateError;
    
    return res.status(200).json({ message: 'Download count incremented' });
  } catch (error) {
    console.error('Error incrementing download count:', error);
    return res.status(500).json({ message: 'Failed to increment download count' });
  }
};

// Exam management
export const getExams = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const subject = req.query.subject as string || '';
    const grade = req.query.grade as string || '';
    const status = req.query.status as string || '';
    
    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('exams')
      .select('*', { count: 'exact' });
    
    // Apply search filter
    if (search) {
      query = query.ilike('title', `%${search}%`);
    }
    
    // Apply subject filter
    if (subject) {
      query = query.eq('subject', subject);
    }
    
    // Apply grade filter
    if (grade) {
      query = query.eq('grade', grade);
    }
    
    // Apply status filter
    if (status) {
      query = query.eq('status', status);
    }
    
    // Apply pagination
    const { data, count, error } = await query
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      exams: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching exams:', error);
    return res.status(500).json({ message: 'Failed to fetch exams' });
  }
};

export const getExamById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching exam:', error);
    return res.status(500).json({ message: 'Failed to fetch exam' });
  }
};

export const createExam = async (req: Request, res: Response) => {
  try {
    const examData = req.body;
    
    const { data, error } = await supabase
      .from('exams')
      .insert(examData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating exam:', error);
    return res.status(500).json({ message: 'Failed to create exam' });
  }
};

export const updateExam = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const examData = req.body;
    
    const { data, error } = await supabase
      .from('exams')
      .update(examData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating exam:', error);
    return res.status(500).json({ message: 'Failed to update exam' });
  }
};

export const deleteExam = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('exams')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting exam:', error);
    return res.status(500).json({ message: 'Failed to delete exam' });
  }
};

export const updateExamStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const { data, error } = await supabase
      .from('exams')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating exam status:', error);
    return res.status(500).json({ message: 'Failed to update exam status' });
  }
};

// Announcement management
export const getAnnouncements = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const audience = req.query.audience as string || '';
    const priority = req.query.priority as string || '';
    const status = req.query.status as string || '';
    
    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('announcements')
      .select('*', { count: 'exact' });
    
    // Apply search filter
    if (search) {
      query = query.ilike('title', `%${search}%`);
    }
    
    // Apply audience filter
    if (audience) {
      query = query.eq('audience', audience);
    }
    
    // Apply priority filter
    if (priority) {
      query = query.eq('priority', priority);
    }
    
    // Apply status filter
    if (status) {
      query = query.eq('status', status);
    }
    
    // Apply pagination
    const { data, count, error } = await query
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      announcements: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return res.status(500).json({ message: 'Failed to fetch announcements' });
  }
};

export const getAnnouncementById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching announcement:', error);
    return res.status(500).json({ message: 'Failed to fetch announcement' });
  }
};

export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const announcementData = req.body;
    
    const { data, error } = await supabase
      .from('announcements')
      .insert(announcementData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating announcement:', error);
    return res.status(500).json({ message: 'Failed to create announcement' });
  }
};

export const updateAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const announcementData = req.body;
    
    const { data, error } = await supabase
      .from('announcements')
      .update(announcementData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating announcement:', error);
    return res.status(500).json({ message: 'Failed to update announcement' });
  }
};

export const deleteAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting announcement:', error);
    return res.status(500).json({ message: 'Failed to delete announcement' });
  }
};

export const publishAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('announcements')
      .update({ status: 'published' })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error publishing announcement:', error);
    return res.status(500).json({ message: 'Failed to publish announcement' });
  }
};

export const archiveAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('announcements')
      .update({ status: 'archived' })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error archiving announcement:', error);
    return res.status(500).json({ message: 'Failed to archive announcement' });
  }
};

// Payment management
export const getPayments = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const status = req.query.status as string || '';
    
    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('payments')
      .select(`
        *,
        student:users(name)
      `, { count: 'exact' });
    
    // Apply search filter
    if (search) {
      query = query.ilike('description', `%${search}%`);
    }
    
    // Apply status filter
    if (status) {
      query = query.eq('status', status);
    }
    
    // Apply pagination
    const { data, count, error } = await query
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      payments: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching payments:', error);
    return res.status(500).json({ message: 'Failed to fetch payments' });
  }
};

export const getPaymentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('payments')
      .select(`
        *,
        student:users(name)
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching payment:', error);
    return res.status(500).json({ message: 'Failed to fetch payment' });
  }
};

export const createPayment = async (req: Request, res: Response) => {
  try {
    const paymentData = req.body;
    
    const { data, error } = await supabase
      .from('payments')
      .insert(paymentData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating payment:', error);
    return res.status(500).json({ message: 'Failed to create payment' });
  }
};

export const updatePayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const paymentData = req.body;
    
    const { data, error } = await supabase
      .from('payments')
      .update(paymentData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating payment:', error);
    return res.status(500).json({ message: 'Failed to update payment' });
  }
};

export const deletePayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('payments')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting payment:', error);
    return res.status(500).json({ message: 'Failed to delete payment' });
  }
};

export const processPayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { transactionId, paymentDate } = req.body;
    
    const { data, error } = await supabase
      .from('payments')
      .update({ 
        status: 'completed',
        transaction_id: transactionId,
        payment_date: paymentDate
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error processing payment:', error);
    return res.status(500).json({ message: 'Failed to process payment' });
  }
};

export const refundPayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { refundedAmount, refundReason } = req.body;
    
    const { data, error } = await supabase
      .from('payments')
      .update({ 
        status: 'refunded',
        refunded_amount: refundedAmount,
        refund_reason: refundReason
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error refunding payment:', error);
    return res.status(500).json({ message: 'Failed to refund payment' });
  }
};

// Attendance management
export const getAttendance = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const offset = (page - 1) * limit;
    
    const { data, count, error } = await supabase
      .from('attendance')
      .select(`
        *,
        student:users(name),
        class:classes(name)
      `, { count: 'exact' })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      attendance: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return res.status(500).json({ message: 'Failed to fetch attendance' });
  }
};

export const getAttendanceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        student:users(name),
        class:classes(name)
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return res.status(500).json({ message: 'Failed to fetch attendance' });
  }
};

export const recordAttendance = async (req: Request, res: Response) => {
  try {
    const attendanceData = req.body;
    
    const { data, error } = await supabase
      .from('attendance')
      .insert(attendanceData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error recording attendance:', error);
    return res.status(500).json({ message: 'Failed to record attendance' });
  }
};

export const updateAttendance = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const attendanceData = req.body;
    
    const { data, error } = await supabase
      .from('attendance')
      .update(attendanceData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating attendance:', error);
    return res.status(500).json({ message: 'Failed to update attendance' });
  }
};

export const deleteAttendance = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('attendance')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting attendance:', error);
    return res.status(500).json({ message: 'Failed to delete attendance' });
  }
};

export const getAttendanceSummary = async (req: Request, res: Response) => {
  try {
    const period = req.query.period as string || 'last-month';
    
    // This is a simplified implementation
    // In a real application, you would calculate attendance summaries based on the period
    const { data, error } = await supabase
      .from('attendance')
      .select('student_id, status, created_at');
    
    if (error) throw error;
    
    return res.json({
      period,
      summary: data || []
    });
  } catch (error) {
    console.error('Error fetching attendance summary:', error);
    return res.status(500).json({ message: 'Failed to fetch attendance summary' });
  }
};

// Settings management
export const getSettings = async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*');
    
    if (error) throw error;
    
    return res.json(data || []);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return res.status(500).json({ message: 'Failed to fetch settings' });
  }
};

export const getSettingByKey = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('key', key)
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error fetching setting:', error);
    return res.status(500).json({ message: 'Failed to fetch setting' });
  }
};

export const updateSetting = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    const settingData = req.body;
    
    const { data, error } = await supabase
      .from('settings')
      .update(settingData)
      .eq('key', key)
      .select()
      .single();
    
    if (error) {
      // If setting doesn't exist, create it
      const { data: newData, error: insertError } = await supabase
        .from('settings')
        .insert({ key, ...settingData })
        .select()
        .single();
      
      if (insertError) throw insertError;
      return res.json(newData);
    }
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating setting:', error);
    return res.status(500).json({ message: 'Failed to update setting' });
  }
};

export const deleteSetting = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    
    const { error } = await supabase
      .from('settings')
      .delete()
      .eq('key', key);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting setting:', error);
    return res.status(500).json({ message: 'Failed to delete setting' });
  }
};

export const getSettingsByCategory = async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('category', category);
    
    if (error) throw error;
    
    return res.json(data || []);
  } catch (error) {
    console.error('Error fetching settings by category:', error);
    return res.status(500).json({ message: 'Failed to fetch settings by category' });
  }
};

// Notification management
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const offset = (page - 1) * limit;
    
    const { data, count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact' })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    
    return res.json({
      notifications: data || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return res.status(500).json({ message: 'Failed to fetch notifications' });
  }
};

export const createNotification = async (req: Request, res: Response) => {
  try {
    const notificationData = req.body;
    
    const { data, error } = await supabase
      .from('notifications')
      .insert(notificationData)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.status(201).json(data);
  } catch (error) {
    console.error('Error creating notification:', error);
    return res.status(500).json({ message: 'Failed to create notification' });
  }
};

export const updateNotificationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const { data, error } = await supabase
      .from('notifications')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return res.json(data);
  } catch (error) {
    console.error('Error updating notification status:', error);
    return res.status(500).json({ message: 'Failed to update notification status' });
  }
};

export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    return res.status(204).send();
  } catch (error) {
    console.error('Error deleting notification:', error);
    return res.status(500).json({ message: 'Failed to delete notification' });
  }
};

export const markAllNotificationsAsRead = async (req: Request, res: Response) => {
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ status: 'read' })
      .eq('status', 'unread');
    
    if (error) throw error;
    
    return res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Error marking notifications as read:', error);
    return res.status(500).json({ message: 'Failed to mark notifications as read' });
  }
};