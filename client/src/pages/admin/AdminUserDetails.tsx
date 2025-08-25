import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Calendar, Edit, Key, Save, X, Trash2, BookOpen, UserCheck, UserX } from 'lucide-react';
import { adminApi } from '@/lib/supabaseApi';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const AdminUserDetails = () => {
  console.log('AdminUserDetails component initializing');
  
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [roleForm, setRoleForm] = useState({ role: '' });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [classes, setClasses] = useState<any[]>([]);
  const [availableClasses, setAvailableClasses] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [studentClassForm, setStudentClassForm] = useState({ class: '' });
  const [availableSubjects, setAvailableSubjects] = useState<string[]>([
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Urdu', 'Islamic Studies', 'Computer Science', 'Pak Studies'
  ]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [subjectGrades, setSubjectGrades] = useState<Record<string, number>>({});
  
  const params = useParams();
  const id = params.id;
  const [, setLocation] = useLocation();
  
  console.log('User ID from useParams:', id);

  useEffect(() => {
    console.log('User details effect triggered, user ID:', id);
    
    const fetchUserDetails = async () => {
      try {
        // Validate ID before making API call
        if (!id || id === 'undefined') {
          console.error('Invalid user ID:', id);
          setError('Invalid user ID');
          setLoading(false);
          return;
        }
        
        setLoading(true);
        setError(null);
        console.log('Fetching user details for ID:', id);
        const data = await adminApi.getUserById(id);
        console.log('Received user data:', data);
        
        setUser(data.user || { 
          _id: id, 
          name: 'User Name', 
          email: 'user@example.com', 
          role: 'student',
          createdAt: new Date().toISOString()
        });
        setProfile(data.profile || { 
          class: 'Not assigned', 
          subjects: [], 
          grades: {} 
        });
        setEditForm({ name: (data.user?.name || 'User Name'), email: (data.user?.email || 'user@example.com') });
        setRoleForm({ role: (data.user?.role || 'student') });
        
        // Initialize selected subjects and grades
        if (data.profile?.subjects) {
          setSelectedSubjects(data.profile.subjects);
        }
        if (data.profile?.grades) {
          setSubjectGrades(data.profile.grades);
        }
        
        // If user is a student, set student class form
        if ((data.user?.role || 'student') === 'student') {
          setStudentClassForm({ class: (data.profile?.class || '') });
        }
      } catch (err: any) {
        console.error('Failed to load user details:', err);
        // Provide fallback data on error
        setUser({ 
          _id: id, 
          name: 'User Name', 
          email: 'user@example.com', 
          role: 'student',
          createdAt: new Date().toISOString()
        });
        setProfile({ 
          class: 'Not assigned', 
          subjects: [], 
          grades: {} 
        });
        setEditForm({ name: 'User Name', email: 'user@example.com' });
        setRoleForm({ role: 'student' });
        setError('Failed to load user details: ' + (err.message || 'Unknown error') + '. Showing fallback data.');
      } finally {
        setLoading(false);
        console.log('Finished loading user details');
      }
    };

    fetchUserDetails();
    
    return () => {
      console.log('AdminUserDetails component unmounting');
    };
  }, [id]);

  const handleUpdateProfile = async () => {
    try {
      // Validate ID before making API call
      if (!id || id === 'undefined') {
        setError('Invalid user ID');
        return;
      }
      
      const data = await adminApi.updateUserProfile(id, editForm);
      if (data && (data as any).user) {
        setUser((data as any).user);
      }
      setIsEditing(false);
      setSuccessMessage('Profile updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to update profile:', err);
      setError('Failed to update profile: ' + (err.message || 'Unknown error'));
    }
  };

  const handleUpdatePassword = async () => {
    try {
      // Validate ID before making API call
      if (!id || id === 'undefined') {
        setError('Invalid user ID');
        return;
      }
      
      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        setError('New passwords do not match');
        return;
      }
      
      if (passwordForm.newPassword.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }
      
      await adminApi.updateUserPassword(id, {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setSuccessMessage('Password updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to update password:', err);
      setError('Failed to update password: ' + (err.message || 'Unknown error'));
    }
  };

  const handleUpdateRole = async () => {
    try {
      // Validate ID before making API call
      if (!id || id === 'undefined') {
        setError('Invalid user ID');
        return;
      }
      
      const data = await adminApi.updateUserRole(id, roleForm.role);
      if (data && (data as any).user) {
        setUser((data as any).user);
      }
      setSuccessMessage('User role updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
      
      // Refresh profile data
      const refreshData = await adminApi.getUserById(id);
      if (refreshData) {
        setProfile(refreshData.profile);
      }
      setRoleForm({ role: (data as any)?.user?.role || roleForm.role });
    } catch (err: any) {
      console.error('Failed to update role:', err);
      setError('Failed to update role: ' + (err.message || 'Unknown error'));
    }
  };

  const handleDeleteUser = async () => {
    // Validate ID before making API call
    if (!id || id === 'undefined') {
      setError('Invalid user ID');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await adminApi.deleteUser(id);
        setLocation('/admin/users');
      } catch (err: any) {
        console.error('Failed to delete user:', err);
        setError('Failed to delete user: ' + (err.message || 'Unknown error'));
      }
    }
  };

  const handleUpdateStudentClass = async () => {
    try {
      // Validate ID before making API call
      if (!id || id === 'undefined') {
        setError('Invalid user ID');
        return;
      }
      
      // Call API to update student class
      const response = await adminApi.updateStudentClass(id, studentClassForm.class);
      
      // Update local state
      setProfile({ ...profile, class: studentClassForm.class });
      setSuccessMessage('Student class updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to update student class:', err);
      setError('Failed to update student class: ' + (err.message || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <AdminPortalLayout title="User Details">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
    return (
      <AdminPortalLayout title="User Details">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="text-red-500 font-medium">{error}</div>
            <Button 
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
          </div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (!user) {
    return (
      <AdminPortalLayout title="User Details">
        <div className="flex justify-center items-center h-64">
          <div>User not found</div>
        </div>
      </AdminPortalLayout>
    );
  }

  return (
    <AdminPortalLayout title="User Details">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">User Details</h1>
            <p className="text-gray-600">View and manage user information</p>
          </div>
          <Button variant="destructive" onClick={handleDeleteUser}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete User
          </Button>
        </div>

        {successMessage && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg">
            {error}
          </div>
        )}

        {/* User Info Card */}
        <Card>
          <CardHeader>
            <CardTitle>User Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <User className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">
                      Joined {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <Badge variant="secondary" className="text-lg py-2 px-4 capitalize">
                  {user.role}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="profile" onValueChange={(value) => console.log('Tab changed to:', value)}>
          <TabsList>
            <TabsTrigger value="profile" onClick={() => console.log('Profile tab clicked')}>Profile</TabsTrigger>
            <TabsTrigger value="password" onClick={() => console.log('Password tab clicked')}>Password</TabsTrigger>
            <TabsTrigger value="role" onClick={() => console.log('Role Management tab clicked')}>Role Management</TabsTrigger>
            <TabsTrigger value="details" onClick={() => {
              console.log('Role Details tab clicked');
              console.log('Current user data:', user);
              console.log('Current profile data:', profile);
              console.log('Current user role:', user?.role);
            }}>Role Details</TabsTrigger>
            {user?.role === 'student' && <TabsTrigger value="status" onClick={() => console.log('Access Status tab clicked')}>Access Status</TabsTrigger>}
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Update Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    ) : (
                      <p className="text-gray-800">{user.name}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      />
                    ) : (
                      <p className="text-gray-800">{user.email}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    {isEditing ? (
                      <>
                        <Button onClick={handleUpdateProfile}>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditing(true)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Password Tab */}
          <TabsContent value="password" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    />
                  </div>
                  <Button onClick={handleUpdatePassword}>
                    <Key className="h-4 w-4 mr-2" />
                    Update Password
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Role Management Tab */}
          <TabsContent value="role" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Role Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="role">User Role</Label>
                    <Select value={roleForm.role} onValueChange={(value) => setRoleForm({ ...roleForm, role: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="teacher">Teacher</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleUpdateRole}>
                    Update Role
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Role Details Tab */}
          <TabsContent value="details" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Role-Specific Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {(() => {
                    console.log('Rendering role details content');
                    console.log('User data:', user);
                    console.log('Profile data:', profile);
                    console.log('User role:', user?.role);
                    
                    // Student Role Details
                    if (user?.role === 'student') {
                      console.log('Rendering student role details');
                      return (
                        <div className="space-y-4">
                          <div>
                            <Label>Class</Label>
                            <p className="text-gray-800">
                              {profile?.class || 'Not assigned'}
                            </p>
                          </div>
                          
                          <Card>
                            <CardHeader>
                              <CardTitle>Assign Class</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div>
                                  <Label htmlFor="studentClass">Select Class</Label>
                                  <Select 
                                    value={studentClassForm?.class || "__no_class__"} 
                                    onValueChange={(value) => {
                                      // Handle the special "no class" value
                                      const actualValue = value === "__no_class__" ? "" : value;
                                      setStudentClassForm({ ...studentClassForm, class: actualValue });
                                    }}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                                                      <SelectContent>
                                    <SelectItem value="__no_class__">No class assigned</SelectItem>
                                    <SelectItem value="Class 9">Class 9</SelectItem>
                                    <SelectItem value="Class 10">Class 10</SelectItem>
                                  </SelectContent>
                                  </Select>
                                </div>
                                <Button onClick={handleUpdateStudentClass}>
                                  <BookOpen className="h-4 w-4 mr-2" />
                                  Assign Class
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                          
                          <div>
                            <Label>Subjects</Label>
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-2 mb-4">
                                {profile?.subjects && profile.subjects.length > 0 ? (
                                  profile.subjects.map((subject: string, index: number) => (
                                    <Badge key={index} variant="secondary">
                                      {subject}
                                    </Badge>
                                  ))
                                ) : (
                                  <p className="text-gray-500">No subjects assigned</p>
                                )}
                              </div>
                              
                              {/* Subject Selection */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg">Assign Subjects</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="space-y-4">
                                    <div>
                                      <Label>Select Subjects</Label>
                                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                                        {availableSubjects.map((subject) => (
                                          <div key={subject} className="flex items-center space-x-2">
                                            <input
                                              type="checkbox"
                                              id={`subject-${subject}`}
                                              checked={selectedSubjects.includes(subject)}
                                              onChange={(e) => {
                                                if (e.target.checked) {
                                                  setSelectedSubjects([...selectedSubjects, subject]);
                                                } else {
                                                  setSelectedSubjects(selectedSubjects.filter(s => s !== subject));
                                                }
                                              }}
                                              className="h-4 w-4 text-emerald-600 rounded"
                                            />
                                            <label htmlFor={`subject-${subject}`} className="text-sm">
                                              {subject}
                                            </label>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                    
                                    <Button 
                                      onClick={async () => {
                                        try {
                                          // Validate ID before making API call
                                          if (!id || id === 'undefined') {
                                            setError('Invalid user ID');
                                            return;
                                          }
                                          
                                          // Call API to update subjects
                                          await adminApi.updateStudentSubjects(id, selectedSubjects);
                                          const updatedProfile = {
                                            ...profile,
                                            subjects: selectedSubjects
                                          };
                                          setProfile(updatedProfile);
                                          setSuccessMessage('Subjects updated successfully');
                                          setTimeout(() => setSuccessMessage(null), 3000);
                                        } catch (err: any) {
                                          setError('Failed to update subjects: ' + (err.message || 'Unknown error'));
                                        }
                                      }}
                                      disabled={selectedSubjects.length === 0}
                                    >
                                      Assign Selected Subjects
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                          
                          <div>
                            <Label>Grades</Label>
                            <div className="mt-2">
                              {profile?.subjects && profile.subjects.length > 0 ? (
                                <div className="space-y-4">
                                  {profile.subjects.map((subject: string) => (
                                    <div key={subject} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                      <span className="font-medium">{subject}</span>
                                      <div className="flex items-center space-x-2">
                                        <Input
                                          type="number"
                                          min="0"
                                          max="100"
                                          value={subjectGrades[subject] || profile.grades?.[subject] || ''}
                                          onChange={(e) => {
                                            const value = e.target.value === '' ? '' : Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                                            setSubjectGrades({
                                              ...subjectGrades,
                                              [subject]: value as number
                                            });
                                          }}
                                          className="w-20"
                                          placeholder="Grade"
                                        />
                                        <span className="text-gray-500">%</span>
                                        <Button 
                                          size="sm"
                                          onClick={async () => {
                                            try {
                                              // Validate ID before making API call
                                              if (!id || id === 'undefined') {
                                                setError('Invalid user ID');
                                                return;
                                              }
                                              
                                              // Call API to update grades
                                              const gradeValue = subjectGrades[subject];
                                              if (gradeValue !== undefined && gradeValue !== null) {
                                                await adminApi.updateStudentGrade(id, subject, gradeValue);
                                                const updatedProfile = {
                                                  ...profile,
                                                  grades: {
                                                    ...profile.grades,
                                                    [subject]: gradeValue
                                                  }
                                                };
                                                setProfile(updatedProfile);
                                                setSuccessMessage(`Grade for ${subject} updated successfully`);
                                                setTimeout(() => setSuccessMessage(null), 3000);
                                              }
                                            } catch (err: any) {
                                              setError('Failed to update grade: ' + (err.message || 'Unknown error'));
                                            }
                                          }}
                                        >
                                          Save
                                        </Button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-gray-500">No subjects assigned. Assign subjects first to manage grades.</p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    }
                    
                    // Teacher Role Details
                    if (user?.role === 'teacher') {
                      console.log('Rendering teacher role details');
                      return (
                        <div className="space-y-4">
                          <div>
                            <Label>Subjects</Label>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {profile?.subjects && profile.subjects.length > 0 ? (
                                profile.subjects.map((subject: string, index: number) => (
                                  <Badge key={index} variant="secondary">
                                    {subject}
                                  </Badge>
                                ))
                              ) : (
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="secondary">Mathematics</Badge>
                                  <Badge variant="secondary">Physics</Badge>
                                  <Badge variant="secondary">Chemistry</Badge>
                                </div>
                              )}
                              <p className="text-gray-500 text-sm w-full mt-2">
                                {profile?.subjects && profile.subjects.length > 0 
                                  ? 'Current subjects' 
                                  : 'Default subjects (no specific assignment)'}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <Label>Assigned Students</Label>
                            <p className="text-gray-800">
                              {profile?.assignedStudents ? profile.assignedStudents.length : 0} students
                            </p>
                          </div>
                        </div>
                      );
                    }
                    
                    // Parent Role Details
                    if (user?.role === 'parent') {
                      console.log('Rendering parent role details');
                      return (
                        <div className="space-y-4">
                          <div>
                            <Label>Children</Label>
                            <p className="text-gray-800">
                              {profile?.children ? profile.children.length : 0} children
                            </p>
                          </div>
                          
                          <div>
                            <Label>Parenting Plan</Label>
                            <p className="text-gray-500">No parenting plan assigned</p>
                          </div>
                        </div>
                      );
                    }
                    
                    // Admin Role Details
                    if (user?.role === 'admin') {
                      console.log('Rendering admin role details');
                      return (
                        <div className="space-y-4">
                          <div>
                            <Label>Privileges</Label>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {profile?.privileges && profile.privileges.length > 0 ? (
                                profile.privileges.map((privilege: string, index: number) => (
                                  <Badge key={index} variant="secondary">
                                    {privilege}
                                  </Badge>
                                ))
                              ) : (
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="secondary">User Management</Badge>
                                  <Badge variant="secondary">Content Management</Badge>
                                </div>
                              )}
                              <p className="text-gray-500 text-sm w-full mt-2">
                                {profile?.privileges && profile.privileges.length > 0 
                                  ? 'Current privileges' 
                                  : 'Default privileges (no specific assignment)'}
                              </p>
                            </div>
                          </div>
                          
                          <div>
                            <Label>Department</Label>
                            <p className="text-gray-500">Not assigned</p>
                          </div>
                        </div>
                      );
                    }
                    
                    // Fallback for unknown roles
                    if (user && !['student', 'teacher', 'parent', 'admin'].includes(user.role)) {
                      console.log('Rendering unknown role details');
                      return (
                        <div className="text-center py-8">
                          <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-500">Role Details</h3>
                          <p className="text-gray-400 mt-2">No specific details configured for this role type.</p>
                        </div>
                      );
                    }
                    
                    // Fallback when user is not loaded
                    console.log('Rendering loading state');
                    return (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                        <p className="text-gray-500">Loading role details...</p>
                      </div>
                    );
                  })()}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Status Management Tab for Students */}
          {user.role === 'student' && profile && (
            <TabsContent value="status" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Access Status Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <Label>Current Status</Label>
                      <div className="mt-2">
                        <Badge 
                          variant={
                            profile.status === 'approved' ? 'default' : 
                            profile.status === 'pending' ? 'secondary' : 
                            profile.status === 'rejected' ? 'destructive' : 'outline'
                          }
                          className="text-lg py-2 px-4 capitalize"
                        >
                          {profile.status === 'approved' ? (
                            <UserCheck className="h-4 w-4 mr-1" />
                          ) : profile.status === 'rejected' ? (
                            <UserX className="h-4 w-4 mr-1" />
                          ) : profile.status === 'pending' ? (
                            <User className="h-4 w-4 mr-1" />
                          ) : null}
                          {profile.status || 'Not set'}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <Label>Update Access Status</Label>
                      <p className="text-sm text-gray-500 mt-1">
                        Change the student's access status to the platform
                      </p>
                      
                      <div className="flex flex-wrap gap-4 mt-4">
                        <Button 
                          variant={profile.status === 'approved' ? 'default' : 'outline'}
                          onClick={async () => {
                            if (!id) {
                              setError('Invalid user ID');
                              return;
                            }
                            try {
                              await adminApi.updateStudentStatus(id, 'approved');
                              setProfile({ ...profile, status: 'approved' });
                              setSuccessMessage('Student access approved successfully');
                              setTimeout(() => setSuccessMessage(null), 3000);
                            } catch (err: any) {
                              setError('Failed to approve student: ' + (err.message || 'Unknown error'));
                            }
                          }}
                        >
                          <UserCheck className="h-4 w-4 mr-2" />
                          Approve Access
                        </Button>
                        
                        <Button 
                          variant={profile.status === 'pending' ? 'default' : 'outline'}
                          onClick={async () => {
                            if (!id) {
                              setError('Invalid user ID');
                              return;
                            }
                            try {
                              await adminApi.updateStudentStatus(id, 'pending');
                              setProfile({ ...profile, status: 'pending' });
                              setSuccessMessage('Student access set to pending');
                              setTimeout(() => setSuccessMessage(null), 3000);
                            } catch (err: any) {
                              setError('Failed to set student to pending: ' + (err.message || 'Unknown error'));
                            }
                          }}
                        >
                          <User className="h-4 w-4 mr-2" />
                          Set to Pending
                        </Button>
                        
                        <Button 
                          variant={profile.status === 'rejected' ? 'destructive' : 'outline'}
                          onClick={async () => {
                            if (!id) {
                              setError('Invalid user ID');
                              return;
                            }
                            try {
                              await adminApi.updateStudentStatus(id, 'rejected');
                              setProfile({ ...profile, status: 'rejected' });
                              setSuccessMessage('Student access rejected');
                              setTimeout(() => setSuccessMessage(null), 3000);
                            } catch (err: any) {
                              setError('Failed to reject student: ' + (err.message || 'Unknown error'));
                            }
                          }}
                        >
                          <UserX className="h-4 w-4 mr-2" />
                          Reject Access
                        </Button>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <h3 className="font-medium text-gray-800">Status Information</h3>
                      <ul className="mt-2 space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <UserCheck className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span><strong>Approved:</strong> Student has full access to the platform</span>
                        </li>
                        <li className="flex items-start">
                          <User className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span><strong>Pending:</strong> Student has limited access, waiting for approval</span>
                        </li>
                        <li className="flex items-start">
                          <UserX className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span><strong>Rejected:</strong> Student access is blocked</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </AdminPortalLayout>
  );
};

export default AdminUserDetails;