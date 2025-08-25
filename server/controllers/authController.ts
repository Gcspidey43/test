import { Request, Response } from 'express'
import { supabase } from '../supabaseClient'
import { USER_ROLES } from '@shared/constants'

// Signup controller
export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body
    // Only allow student signup
    const role = USER_ROLES.STUDENT

    // Sign up user with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role
        }
      }
    })

    if (error) {
      return res.status(400).json({ message: error.message })
    }

    if (!data.user) {
      return res.status(500).json({ message: 'Failed to create user' })
    }

    // Create user profile in users table
    const { error: profileError } = await supabase
      .from('users')
      .insert({
        id: data.user.id,
        name,
        email,
        role
      })

    if (profileError) {
      // If profile creation fails, delete the auth user
      await supabase.auth.admin.deleteUser(data.user.id)
      return res.status(500).json({ message: 'Error creating user profile', error: profileError.message })
    }

    // Create student profile
    const { error: studentError } = await supabase
      .from('students')
      .insert({
        user_id: data.user.id,
        class: '9th Grade',
        subjects: [],
        grades: {}
      })

    if (studentError) {
      // If student profile creation fails, delete the auth user and profile
      await supabase.auth.admin.deleteUser(data.user.id)
      await supabase.from('users').delete().eq('id', data.user.id)
      return res.status(500).json({ message: 'Error creating student profile', error: studentError.message })
    }

    // Generate token (Supabase handles this automatically)
    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: data.user.id,
        name,
        email,
        role
      }
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ message: 'Server error during signup' })
  }
}

// Login controller
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    // Sign in with Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      return res.status(400).json({ message: error.message })
    }

    if (!data.user) {
      return res.status(400).json({ message: 'Invalid email or password.' })
    }

    // Get user profile
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('name, role')
      .eq('id', data.user.id)
      .single()

    if (profileError) {
      return res.status(500).json({ message: 'Error fetching user profile', error: profileError.message })
    }

    // Send response
    res.json({
      message: 'Login successful',
      user: {
        id: data.user.id,
        name: userProfile.name,
        email: data.user.email,
        role: userProfile.role
      },
      session: data.session
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Server error during login' })
  }
}

// Get user profile
export const getProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    // Get user profile
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('name, email, role')
      .eq('id', req.user.id)
      .single()

    if (profileError) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({
      user: {
        id: req.user.id,
        name: userProfile.name,
        email: userProfile.email,
        role: userProfile.role
      }
    })
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ message: 'Server error while fetching profile' })
  }
}

// Logout controller
export const logout = async (req: Request, res: Response) => {
  try {
    // Sign out with Supabase Auth
    const { error } = await supabase.auth.signOut()

    if (error) {
      return res.status(500).json({ message: 'Error during logout', error: error.message })
    }

    res.json({ message: 'Logged out successfully' })
  } catch (error) {
    console.error('Logout error:', error)
    res.status(500).json({ message: 'Server error during logout' })
  }
}