import { Request, Response } from 'express';
import { supabase } from '../supabaseClient';

// Get all content with optional filters
export const getContent = async (req: Request, res: Response) => {
  try {
    console.log('getContent called with query:', req.query);
    const { page = 1, limit = 10, search = '', type = '', subject = '', grade = '' } = req.query;
    
    // First check if content table exists by trying a simple query
    try {
      const { error: tableError } = await supabase
        .from('content')
        .select('id')
        .limit(1);
        
      if (tableError && tableError.message.includes('does not exist')) {
        // Table doesn't exist, return empty result
        console.log('Content table does not exist, returning empty result');
        return res.json({
          content: [],
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total: 0,
            totalPages: 0
          }
        });
      }
    } catch (tableCheckError) {
      console.log('Error checking if content table exists:', tableCheckError);
      // Continue with the main query
    }
    
    let query = supabase
      .from('content')
      .select('*', { count: 'exact' });
    
    // Apply filters
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%,subject.ilike.%${search}%`);
    }
    
    if (type) {
      query = query.eq('type', type);
    }
    
    if (subject) {
      query = query.eq('subject', subject);
    }
    
    if (grade) {
      query = query.eq('grade', grade);
    }
    
    // Apply pagination
    const from = (Number(page) - 1) * Number(limit);
    const to = from + Number(limit) - 1;
    
    console.log('Executing query with range:', from, to);
    const { data, error, count } = await query
      .range(from, to)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Database error:', error);
      // If table doesn't exist, return empty result
      if (error.message.includes('does not exist')) {
        return res.json({
          content: [],
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total: 0,
            totalPages: 0
          }
        });
      }
      return res.status(500).json({ message: 'Error fetching content', error: error.message });
    }
    
    console.log('Query successful, returning', data?.length || 0, 'items');
    res.json({
      content: data,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count,
        totalPages: Math.ceil(count! / Number(limit))
      }
    });
  } catch (error: any) {
    console.error('Unexpected error in getContent:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get content by ID
export const getContentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // First check if content table exists
    try {
      const { error: tableError } = await supabase
        .from('content')
        .select('id')
        .limit(1);
        
      if (tableError && tableError.message.includes('does not exist')) {
        return res.status(404).json({ message: 'Content not found' });
      }
    } catch (tableCheckError) {
      // Continue with the main query
    }
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      if (error.message.includes('does not exist')) {
        return res.status(404).json({ message: 'Content not found' });
      }
      return res.status(404).json({ message: 'Content not found', error: error.message });
    }
    
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create new content
export const createContent = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      type,
      category,
      subject,
      grade,
      chapter,
      class: className,
      teacher,
      filePath,
      youtubeUrl,
      accessLevel,
      tags
    } = req.body;
    
    // First check if content table exists
    try {
      const { error: tableError } = await supabase
        .from('content')
        .select('id')
        .limit(1);
        
      if (tableError && tableError.message.includes('does not exist')) {
        return res.status(500).json({ message: 'Content management not available yet' });
      }
    } catch (tableCheckError) {
      // Continue with the main query
    }
    
    const { data, error } = await supabase
      .from('content')
      .insert({
        title,
        description,
        type,
        category,
        subject,
        grade,
        chapter,
        class: className,
        teacher,
        filePath,
        youtubeUrl,
        accessLevel,
        tags
      })
      .select()
      .single();
    
    if (error) {
      if (error.message.includes('does not exist')) {
        return res.status(500).json({ message: 'Content management not available yet' });
      }
      return res.status(500).json({ message: 'Error creating content', error: error.message });
    }
    
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update content
export const updateContent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      type,
      category,
      subject,
      grade,
      chapter,
      class: className,
      teacher,
      filePath,
      youtubeUrl,
      accessLevel,
      tags
    } = req.body;
    
    const { data, error } = await supabase
      .from('content')
      .update({
        title,
        description,
        type,
        category,
        subject,
        grade,
        chapter,
        class: className,
        teacher,
        filePath,
        youtubeUrl,
        accessLevel,
        tags,
        updated_at: new Date()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      return res.status(500).json({ message: 'Error updating content', error: error.message });
    }
    
    if (!data) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete content
export const deleteContent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('content')
      .delete()
      .eq('id', id);
    
    if (error) {
      return res.status(500).json({ message: 'Error deleting content', error: error.message });
    }
    
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Increment download count
export const incrementDownloadCount = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('content')
      .select('downloads')
      .eq('id', id)
      .single();
    
    if (error) {
      return res.status(404).json({ message: 'Content not found', error: error.message });
    }
    
    const { data: updatedData, error: updateError } = await supabase
      .from('content')
      .update({ downloads: data.downloads + 1 })
      .eq('id', id)
      .select()
      .single();
    
    if (updateError) {
      return res.status(500).json({ message: 'Error updating download count', error: updateError.message });
    }
    
    res.json(updatedData);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get content by subject
export const getContentBySubject = async (req: Request, res: Response) => {
  try {
    const { subject, grade } = req.params;
    
    let query = supabase
      .from('content')
      .select('*')
      .eq('subject', subject);
    
    if (grade) {
      query = query.eq('grade', grade);
    }
    
    const { data, error } = await query
      .order('created_at', { ascending: false });
    
    if (error) {
      return res.status(500).json({ message: 'Error fetching content', error: error.message });
    }
    
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get popular content
export const getPopularContent = async (req: Request, res: Response) => {
  try {
    const { limit = 10 } = req.query;
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .order('views', { ascending: false })
      .limit(Number(limit));
    
    if (error) {
      return res.status(500).json({ message: 'Error fetching popular content', error: error.message });
    }
    
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};