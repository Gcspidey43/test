import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  User, 
  Trash2, 
  Plus, 
  Eye, 
  CheckCircle, 
  XCircle, 
  AlertCircle 
} from 'lucide-react';
import { adminApi } from '@/lib/supabaseApi';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const AdminUsers = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await adminApi.getUsers(currentPage, 10, searchTerm, roleFilter, statusFilter);
        if (data && data.users) {
          setUsers(data.users);
          setTotalPages(data.pagination?.pages || 1);
        } else {
          setUsers([]);
          setTotalPages(1);
        }
      } catch (err: any) {
        console.error('Failed to load users:', err);
        setError('Failed to load users: ' + (err.message || 'Unknown error'));
        setUsers([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentPage, searchTerm, roleFilter, statusFilter]);

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await adminApi.deleteUser(userId);
        // Remove user from state
        setUsers(users.filter(user => user.id !== userId));
      } catch (err: any) {
        console.error('Failed to delete user:', err);
        alert('Failed to delete user: ' + (err.message || 'Unknown error'));
      }
    }
  };

  const handleUpdateRole = async (userId: string, newRole: string) => {
    try {
      await adminApi.updateUserRole(userId, newRole);
      // Update user role in state
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
    } catch (err: any) {
      console.error('Failed to update user role:', err);
      alert('Failed to update user role: ' + (err.message || 'Unknown error'));
    }
  };

  const handleApproveUser = async (userId: string) => {
    try {
      await adminApi.updateStudentStatus(userId, 'approved');
      // Update user status in state
      setUsers(users.map(user => {
        if (user.id === userId && user.role === 'student') {
          return { 
            ...user, 
            profile: user.profile ? { ...user.profile, status: 'approved' } : { status: 'approved' }
          };
        }
        return user;
      }));
      alert('User approved successfully');
    } catch (err: any) {
      console.error('Failed to approve user:', err);
      alert('Failed to approve user: ' + (err.message || 'Unknown error'));
    }
  };

  const handleRejectUser = async (userId: string) => {
    try {
      await adminApi.updateStudentStatus(userId, 'rejected');
      // Update user status in state
      setUsers(users.map(user => {
        if (user.id === userId && user.role === 'student') {
          return { 
            ...user, 
            profile: user.profile ? { ...user.profile, status: 'rejected' } : { status: 'rejected' }
          };
        }
        return user;
      }));
      alert('User rejected successfully');
    } catch (err: any) {
      console.error('Failed to reject user:', err);
      alert('Failed to reject user: ' + (err.message || 'Unknown error'));
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (user.role === 'student' && user.profile?.status === statusFilter) ||
                         (user.role !== 'student' && statusFilter === 'all');
    return matchesSearch && matchesRole && matchesStatus;
  });

  if (loading) {
    return (
      <AdminPortalLayout title="User Management">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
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

  return (
    <AdminPortalLayout title="User Management">
      <div className="space-y-6">
        {/* Header with Create User button */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
            <p className="text-gray-600">Manage all users in the system</p>
          </div>
          <Button onClick={() => setLocation('/admin/users/create')}>
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>

        {/* Search and filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="w-full md:w-48">
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-48">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users table */}
        <Card>
          <CardHeader>
            <CardTitle>Users ({filteredUsers.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredUsers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">User</th>
                      <th className="text-left py-3 px-4">Role</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                              <User className="h-5 w-5 text-emerald-600" />
                            </div>
                            <div>
                              <div className="font-medium">{user.name || 'Unnamed User'}</div>
                              <div className="text-sm text-gray-500">{user.email || 'No email'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="secondary" className="capitalize">
                            {user.role || 'unknown'}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          {user.role === 'student' ? (
                            <Badge 
                              variant={
                                user.profile?.status === 'approved' ? 'default' : 
                                user.profile?.status === 'pending' ? 'secondary' : 
                                user.profile?.status === 'rejected' ? 'destructive' : 'outline'
                              }
                              className="capitalize"
                            >
                              {user.profile?.status === 'approved' ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : user.profile?.status === 'rejected' ? (
                                <XCircle className="h-3 w-3 mr-1" />
                              ) : user.profile?.status === 'pending' ? (
                                <AlertCircle className="h-3 w-3 mr-1" />
                              ) : null}
                              {user.profile?.status || 'Not set'}
                            </Badge>
                          ) : (
                            <Badge variant="outline">N/A</Badge>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {user.role === 'student' && (
                              <>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  onClick={() => handleApproveUser(user.id)}
                                  title="Approve User"
                                  disabled={user.profile?.status === 'approved'}
                                >
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  onClick={() => handleRejectUser(user.id)}
                                  title="Reject User"
                                  disabled={user.profile?.status === 'rejected'}
                                >
                                  <XCircle className="h-4 w-4 text-red-500" />
                                </Button>
                              </>
                            )}
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setLocation(`/admin/users/${user.id}`)}
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Select 
                              value={user.role || 'student'} 
                              onValueChange={(newRole) => handleUpdateRole(user.id, newRole)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="teacher">Teacher</SelectItem>
                                <SelectItem value="parent">Parent</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                              </SelectContent>
                            </Select>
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
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No users found</p>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center space-x-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span className="flex items-center px-4">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </AdminPortalLayout>
  );
};

export default AdminUsers;