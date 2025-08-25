import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus,
  Edit,
  Trash2,
  BookOpen,
  Search,
  Filter,
  Users,
  Clock
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';
import { apiCall } from '@/lib/api';

interface Class {
  id: string;
  name: string;
  teacher_id?: string;
  teacher?: {
    name?: string;
  };
  students?: any[];
  schedule?: any[];
  created_at: string;
  updated_at: string;
}

const ClassSubjectManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalClasses, setTotalClasses] = useState(0);

  // Fetch classes from API
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Build query parameters
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: '10',
          search: searchTerm
        });
        
        console.log('Fetching classes with params:', params.toString());
        const data = await apiCall(`/api/admin/classes?${params.toString()}`);
        console.log('Received data:', data);
        setClasses(data.classes || []);
        setTotalPages(data.pagination?.pages || 1);
        setTotalClasses(data.pagination?.total || 0);
      } catch (err: any) {
        console.error('Fetch classes error:', err);
        setError('Failed to load classes: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, [currentPage, searchTerm]);

  const createClass = async () => {
    try {
      // Create a new class with only the fields that exist in the database
      const newClassData = {
        name: 'New Class'
      };

      const response = await apiCall('/api/admin/classes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newClassData),
      });
      
      console.log('Class created:', response);
      
      // Refresh the classes list
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        search: searchTerm
      });
      
      const data = await apiCall(`/api/admin/classes?${params.toString()}`);
      setClasses(data.classes || []);
      
      alert('Class created successfully');
    } catch (err: any) {
      console.error('Create class error:', err);
      alert('Failed to create class: ' + (err.message || 'Unknown error'));
    }
  };

  const editClass = async (id: string) => {
    try {
      // In a real implementation, this would open a modal to edit class details
      console.log(`Editing class ${id}`);
      alert(`Edit functionality for class ${id} would open a modal to edit class details`);
    } catch (err: any) {
      console.error('Edit class error:', err);
      alert('Failed to edit class: ' + (err.message || 'Unknown error'));
    }
  };

  const deleteClass = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this class? This action cannot be undone.')) {
      try {
        await apiCall(`/api/admin/classes/${id}`, {
          method: 'DELETE',
        });
        
        // Remove class from state
        setClasses(classes.filter(cls => cls.id !== id));
        
        alert('Class deleted successfully');
      } catch (err: any) {
        console.error('Delete class error:', err);
        alert('Failed to delete class: ' + (err.message || 'Unknown error'));
      }
    }
  };

  const assignSubject = (classId: string) => {
    console.log(`Assigning subject to class ${classId}`);
    alert(`Assign subject functionality for class ${classId} would open a modal to assign subjects`);
  };

  const createSubject = () => {
    console.log('Creating new subject');
    alert('Create subject functionality would open a modal to create a new subject');
  };

  const editSubject = (id: number) => {
    console.log(`Editing subject ${id}`);
    alert(`Edit functionality for subject ${id} would open a modal to edit subject details`);
  };

  const deleteSubject = (id: number) => {
    console.log(`Deleting subject ${id}`);
    alert(`Delete functionality for subject ${id} would delete the subject`);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (loading) {
    return (
      <AdminPortalLayout title="Class & Subject Management">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
    return (
      <AdminPortalLayout title="Class & Subject Management">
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
    <AdminPortalLayout title="Class & Subject Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Class & Subject Management</h2>
                <p className="text-gray-600">Manage classes, subjects, and timetables</p>
              </div>
              <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                <Button onClick={createClass}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Class
                </Button>
                <Button variant="outline" onClick={createSubject}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subject
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search classes..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Classes Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-emerald-600" />
              Classes ({totalClasses})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {classes.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No classes found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Get started by creating a new class.
                </p>
                <div className="mt-6">
                  <Button onClick={createClass}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Class
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classes.map((cls) => (
                  <Card key={cls.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold">{cls.name}</h3>
                          <p className="text-sm text-gray-500">
                            {cls.teacher?.name || 'No teacher assigned'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center text-sm">
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          <span>
                            {cls.students?.length || 0} students
                          </span>
                        </div>
                        
                        <div className="flex items-center text-sm">
                          <Clock className="h-4 w-4 mr-2 text-gray-500" />
                          <span>
                            {cls.schedule?.length > 0 
                              ? `${cls.schedule.length} schedule items` 
                              : 'No schedule'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-6 flex justify-between">
                        <Button variant="outline" size="sm" onClick={() => editClass(cls.id)}>
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => assignSubject(cls.id)}
                        >
                          <BookOpen className="h-4 w-4 mr-1" />
                          Assign
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => deleteClass(cls.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            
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

        {/* Subjects Section - Mock Data */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-emerald-600" />
              Subjects (6)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Subject</th>
                    <th className="text-left py-3 px-4">Code</th>
                    <th className="text-left py-3 px-4">Credits</th>
                    <th className="text-left py-3 px-4">Teacher</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 1, name: 'Mathematics', code: 'MATH101', credits: 3, teacher: 'Dr. Smith' },
                    { id: 2, name: 'Physics', code: 'PHYS101', credits: 4, teacher: 'Prof. Johnson' },
                    { id: 3, name: 'Chemistry', code: 'CHEM101', credits: 4, teacher: 'Dr. Williams' },
                    { id: 4, name: 'Biology', code: 'BIO101', credits: 3, teacher: 'Dr. Brown' },
                    { id: 5, name: 'English', code: 'ENG101', credits: 3, teacher: 'Ms. Davis' },
                    { id: 6, name: 'Urdu', code: 'URDU101', credits: 2, teacher: 'Mr. Khan' }
                  ].map((subject) => (
                    <tr key={subject.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-medium">{subject.name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary">{subject.code}</Badge>
                      </td>
                      <td className="py-3 px-4">{subject.credits}</td>
                      <td className="py-3 px-4">{subject.teacher}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => editSubject(subject.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => deleteSubject(subject.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminPortalLayout>
  );
};

export default ClassSubjectManagement;