import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Search, 
  Users as UsersIcon, 
  Plus as UserPlus, 
  Edit, 
  Trash2, 
  Eye, 
  UserCheck, 
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  UserX
} from 'lucide-react';
import { adminApi } from '@/lib/supabaseApi';
import { USER_ROLES } from '@/../../shared/constants';
import { useAuth } from '@/contexts/AuthContext';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const UserManagement = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { profile } = useAuth();

  const usersPerPage = 10;

  console.log('UserManagement component rendered');

  const handleAddUser = (role: string) => {
    console.log('handleAddUser called with role:', role);
    // Redirect to add user page with role parameter
    window.location.href = `/admin/users/add?role=${role}`;
  };

  const handleEditUser = (id: string) => {
    console.log('handleEditUser called with id:', id);
    // Redirect to user details page
    window.location.href = `/admin/users/${id}`;
  };

  const handleDeleteUser = async (id: string) => {
    console.log('handleDeleteUser called with id:', id);
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await adminApi.deleteUser(id);
        // Remove user from state
        setUsers(users.filter(user => user.id !== id));
        setFilteredUsers(filteredUsers.filter(user => user.id !== id));
        // Update total users count
        setTotalUsers(totalUsers - 1);
        // Show success message
        alert('User deleted successfully');
      } catch (err: any) {
        console.error('Delete user error:', err);
        alert('Failed to delete user: ' + (err.message || 'Unknown error'));
      }
    }
  };

  const handleResetPassword = async (id: string) => {
    console.log('handleResetPassword called with id:', id);
    // In a real implementation, this would open a modal to reset password
    const newPassword = prompt('Enter new password:');
    if (newPassword) {
      try {
        await adminApi.updateUserPassword(id, {
          currentPassword: 'temp_password', // This would be handled differently in a real app
          newPassword: newPassword
        });
        alert('Password reset successfully');
      } catch (err: any) {
        console.error('Reset password error:', err);
        alert('Failed to reset password: ' + (err.message || 'Unknown error'));
      }
    }
  };

  const handleApproveUser = async (id: string) => {
    console.log('handleApproveUser called with id:', id);
    // Update the user's status
    try {
      console.log('Approving user status:', id);
      const response = await adminApi.updateStudentStatus(id, 'approved');
      console.log('Approval response:', response);
      
      // Update the user in state immediately for UI feedback
      const updatedUsers = users.map(user => {
        if (user.id === id && user.role === 'student') {
          console.log('Updating user in state:', { 
            userId: id,
            oldProfile: user.profile, 
            newProfile: user.profile ? { ...user.profile, status: 'approved' } : { status: 'approved' }
          });
          return { 
            ...user, 
            profile: user.profile ? { ...user.profile, status: 'approved' } : { status: 'approved' }
          };
        }
        return user;
      });
      
      console.log('Updated users array:', updatedUsers);
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      
      alert('User approved successfully');
    } catch (err: any) {
      console.error('Approve user error:', err);
      alert('Failed to approve user: ' + (err.message || 'Unknown error'));
      // Refresh the user list to ensure consistency in case of error
      handleRefresh();
    }
  };

  const handleRejectUser = async (id: string) => {
    console.log('handleRejectUser called with id:', id);
    // Update the user's status
    try {
      console.log('Rejecting user status:', id);
      const response = await adminApi.updateStudentStatus(id, 'rejected');
      console.log('Rejection response:', response);
      
      // Update the user in state immediately for UI feedback
      const updatedUsers = users.map(user => {
        if (user.id === id && user.role === 'student') {
          console.log('Updating user in state:', { 
            userId: id,
            oldProfile: user.profile, 
            newProfile: user.profile ? { ...user.profile, status: 'rejected' } : { status: 'rejected' }
          });
          return { 
            ...user, 
            profile: user.profile ? { ...user.profile, status: 'rejected' } : { status: 'rejected' }
          };
        }
        return user;
      });
      
      console.log('Updated users array:', updatedUsers);
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      
      alert('User rejected successfully');
    } catch (err: any) {
      console.error('Reject user error:', err);
      alert('Failed to reject user: ' + (err.message || 'Unknown error'));
      // Refresh the user list to ensure consistency in case of error
      handleRefresh();
    }
  };

  const handlePageChange = (newPage: number) => {
    console.log('handlePageChange called with newPage:', newPage);
    setCurrentPage(newPage);
  };

  const handleRefresh = async () => {
    console.log('handleRefresh called');
    try {
      setLoading(true);
      const response = await adminApi.getUsers(currentPage, usersPerPage, searchTerm, roleFilter, statusFilter);
      console.log('Refreshed users response:', response);
      if (response.users) {
        console.log('Refreshed users array:', response.users);
        response.users.forEach((user, index) => {
          console.log(`Refreshed User ${index}:`, user);
        });
      }
      setUsers(response.users || []);
      setFilteredUsers(response.users || []); // Also update filteredUsers
      setTotalUsers(response.pagination?.total || 0);
      setTotalPages(response.pagination?.pages || 1);
      setLoading(false);
    } catch (err: any) {
      console.error('Refresh users error:', err);
      setError(err.message || 'Failed to refresh users');
      setLoading(false);
    }
  };

  // Update filtered users when filters or users change
  useEffect(() => {
    console.log('Filter effect triggered with users:', users, 'searchTerm:', searchTerm, 'roleFilter:', roleFilter, 'statusFilter:', statusFilter);
    let result = [...users];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply role filter
    if (roleFilter && roleFilter !== 'all') {
      result = result.filter(user => user.role === roleFilter);
    }
    
    // Apply status filter
    if (statusFilter && statusFilter !== 'all') {
      result = result.filter(user => {
        // For students, filter by profile status
        if (user.role === 'student') {
          return user.profile?.status === statusFilter;
        }
        // For other roles, we don't filter by status
        return true;
      });
    }
    
    console.log('Filtered users result:', result);
    setFilteredUsers(result);
  }, [users, searchTerm, roleFilter, statusFilter]);

  useEffect(() => {
    console.log('Fetch users effect triggered');
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await adminApi.getUsers(currentPage, usersPerPage, searchTerm, roleFilter, statusFilter);
        console.log('Fetched users response:', response);
        if (response.users) {
          console.log('Users array:', response.users);
          response.users.forEach((user, index) => {
            console.log(`User ${index}:`, user);
            console.log(`User ${index} profile:`, user.profile);
          });
        }
        setUsers(response.users || []);
        setFilteredUsers(response.users || []); // Also update filteredUsers
        setTotalUsers(response.pagination?.total || 0);
        setTotalPages(response.pagination?.pages || 1);
        setLoading(false);
      } catch (err: any) {
        console.error('Fetch users error:', err);
        setError(err.message || 'Failed to fetch users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentPage, usersPerPage, searchTerm, roleFilter, statusFilter]);

  console.log('Current state - users:', users, 'filteredUsers:', filteredUsers);
  console.log('Filtered users length:', filteredUsers.length);

  useEffect(() => {
    console.log('Users state updated:', users);
  }, [users]);
  
  useEffect(() => {
    console.log('FilteredUsers state updated:', filteredUsers);
  }, [filteredUsers]);

  if (loading) {
    console.log('Rendering loading state');
    return (
      <AdminPortalLayout title="User Management">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
    console.log('Rendering error state with error:', error);
    return (
      <AdminPortalLayout title="User Management">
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

  console.log('Rendering main content with', filteredUsers.length, 'filtered users');
  console.log('Filtered users data:', filteredUsers);

  return (
    <AdminPortalLayout title="User Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
                <p className="text-gray-600">Manage all users in the system</p>
              </div>
              <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                <Button onClick={() => handleAddUser('')}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New User
                </Button>
                <Button variant="outline" onClick={handleRefresh}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button variant="outline" onClick={() => console.log('Users:', users, 'Filtered Users:', filteredUsers)}>
                  <Eye className="h-4 w-4 mr-2" />
                  Debug
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => {
                    console.log('Search term changed to:', e.target.value);
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // Reset to first page when searching
                  }}
                />
              </div>
              <Select value={roleFilter} onValueChange={(value) => {
                console.log('Role filter changed to:', value);
                setRoleFilter(value);
                setCurrentPage(1); // Reset to first page when filtering
              }}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={(value) => {
                console.log('Status filter changed to:', value);
                setStatusFilter(value);
                setCurrentPage(1); // Reset to first page when filtering
              }}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle>Users ({totalUsers})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">User</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Class/Subject</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Join Date</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                                <tbody>
                  {console.log('Rendering table body with filteredUsers:', filteredUsers)}
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => {
                      console.log('Rendering user row:', user);
                      return (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="secondary" className="capitalize">
                              {user.role}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            {console.log('Rendering class/subject for user:', user.id, 'role:', user.role, 'profile:', user.profile)}
                            {user.role === 'student' ? (user.profile?.class || 'Not assigned') : 
                             user.role === 'teacher' ? (user.profile?.subjects?.length ? `${user.profile.subjects.length} subjects` : 'No subjects') : 
                             user.role === 'parent' ? `${user.profile?.children?.length || 0} children` : 
                             user.role === 'admin' ? 'System Administrator' : 'N/A'}
                          </td>
                          <td className="py-3 px-4">
                            <Badge 
                              variant={
                                user.profile?.status === 'approved' ? 'default' : 
                                user.profile?.status === 'pending' ? 'secondary' : 
                                user.profile?.status === 'rejected' ? 'destructive' : 'outline'
                              }
                              className="capitalize"
                            >
                              {console.log('Rendering status for user:', user.id, 'role:', user.role, 'profile:', user.profile, 'status:', user.profile?.status)}
                              {user.profile?.status === 'approved' ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : user.profile?.status === 'rejected' ? (
                                <XCircle className="h-3 w-3 mr-1" />
                              ) : user.profile?.status === 'pending' ? (
                                <AlertCircle className="h-3 w-3 mr-1" />
                              ) : null}
                              {user.profile?.status || (user.role === 'student' ? 'Not set' : 'N/A')}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            {user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1">
                              {console.log('Rendering buttons for user:', user.id, 'role:', user.role, 'profile:', user.profile)}
                              {user.role === 'student' && (
                                <>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => handleApproveUser(user.id)}
                                    title="Approve User"
                                  >
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => handleRejectUser(user.id)}
                                    title="Reject User"
                                  >
                                    <XCircle className="h-4 w-4 text-red-500" />
                                  </Button>
                                </>
                              )}
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleEditUser(user.id)}
                                title="Edit User"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleResetPassword(user.id)}
                                title="Reset Password"
                              >
                                <RefreshCw className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleDeleteUser(user.id)}
                                title="Delete User"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-gray-500">
                        No users found matching your criteria
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-500">
                  Showing page {currentPage} of {totalPages}
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminPortalLayout>
  );
};

export default UserManagement;