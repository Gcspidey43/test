import { Request, Response } from 'express'
import { supabase } from '../supabaseClient'

// Get student dashboard data
export const getDashboard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    // Get student profile
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id, class, subjects, grades')
      .eq('user_id', req.user.id)
      .single()

    if (studentError) {
      // If student profile doesn't exist, create a default one
      const { data: newUser, error: insertError } = await supabase
        .from('students')
        .insert({
          user_id: req.user.id,
          class: '9th Grade',
          subjects: ['Physics', 'Math', 'English', 'Urdu', 'Islamic Studies', 'Chemistry', 'Biology', 'Computer Science', 'Pak Studies'],
          grades: {}
        } as any)
        .select()
        .single()

      if (insertError) {
        return res.status(500).json({ message: 'Error creating student profile', error: insertError.message })
      }

      return res.json({
        student: {
          id: newUser?.id,
          class: newUser?.class,
          subjects: newUser?.subjects,
          grades: newUser?.grades || {},
          averageGrade: 0
        }
      })
    }

    // Calculate average grade
    let averageGrade = 0
    if (student?.grades && Object.keys(student.grades).length > 0) {
      const gradesArray = Object.values(student.grades) as number[]
      const sum = gradesArray.reduce((acc: number, grade: number) => acc + grade, 0)
      averageGrade = sum / gradesArray.length
    }

    res.json({
      student: {
        id: student?.id,
        class: student?.class,
        subjects: student?.subjects || [],
        grades: student?.grades || {},
        averageGrade: averageGrade.toFixed(2)
      }
    })
  } catch (error: any) {
    console.error('Get student dashboard error:', error)
    res.status(500).json({ message: 'Server error while fetching dashboard' })
  }
}

// Get student grades
export const getGrades = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    // Get student profile
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('grades')
      .eq('user_id', req.user.id)
      .single()

    if (studentError) {
      return res.status(404).json({ message: 'Student profile not found' })
    }

    res.json({
      grades: student?.grades || {}
    })
  } catch (error: any) {
    console.error('Get student grades error:', error)
    res.status(500).json({ message: 'Server error while fetching grades' })
  }
}