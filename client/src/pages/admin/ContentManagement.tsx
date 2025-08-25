import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Plus,
  Upload,
  Edit,
  Trash2,
  Eye,
  Download,
  BookOpen,
  FileText,
  Video,
  Search,
  Filter,
  FolderOpen,
  Lock,
  Unlock,
  AlertCircle,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';
import { adminContentApi } from '@/lib/adminApi';
import { toast } from 'sonner';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  type: string;
  category: string;
  subject: string;
  grade: string;
  chapter: string;
  class: string;
  teacher: string;
  filePath: string;
  youtubeUrl: string;
  accessLevel: string;
  tags: string[];
  views: number;
  downloads: number;
  createdAt: string;
  updatedAt: string;
}

const ContentManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [contentType, setContentType] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [filteredContent, setFilteredContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load content from API
  useEffect(() => {
    loadContent();
  }, []);

  // Apply filters when content or filter values change
  useEffect(() => {
    applyFilters();
  }, [contentItems, searchTerm, contentType, selectedSubject, selectedGrade]);

  const loadContent = async () => {
    try {
      setLoading(true);
      const data = await adminContentApi.getContent();
      // Handle case where API is not implemented yet
      if (data && data.message && data.message.includes('Not implemented')) {
        // Use sample data for demonstration
        setContentItems(getSampleContent());
        setError(null);
        toast.info('Showing sample content for demonstration');
      } else {
        const contentData = data.content || data || [];
        setContentItems(contentData);
        setError(null);
        // If we have no content, show sample data for demonstration
        if (contentData.length === 0) {
          setContentItems(getSampleContent());
          toast.info('Showing sample content for demonstration');
        }
      }
    } catch (err: any) {
      console.error('Error loading content:', err);
      // Handle 501 Not Implemented specifically
      if (err.message && (err.message.includes('501') || err.message.includes('Not implemented'))) {
        // Use sample data for demonstration
        setContentItems(getSampleContent());
        setError(null);
        toast.info('Showing sample content for demonstration');
      } else {
        setError('Failed to load content. Please try again later.');
        toast.error('Failed to load content');
      }
    } finally {
      setLoading(false);
    }
  };

  const getSampleContent = (): ContentItem[] => {
    return [
      {
        id: '1',
        title: 'Algebra Basics',
        description: 'Introduction to algebraic concepts and equations',
        type: 'video',
        category: 'Mathematics',
        subject: 'Mathematics',
        grade: '9th Grade',
        chapter: 'Chapter 1',
        class: '9A',
        teacher: 'Dr. Smith',
        filePath: '',
        youtubeUrl: '',
        accessLevel: 'public',
        tags: ['algebra', 'equations', 'math'],
        views: 1240,
        downloads: 890,
        createdAt: '2023-05-15T00:00:00Z',
        updatedAt: '2023-05-15T00:00:00Z'
      },
      {
        id: '2',
        title: 'Newton\'s Laws of Motion',
        description: 'Understanding the fundamental laws of physics',
        type: 'pdf',
        category: 'Physics',
        subject: 'Physics',
        grade: '9th Grade',
        chapter: 'Chapter 2',
        class: '9A',
        teacher: 'Prof. Johnson',
        filePath: '',
        youtubeUrl: '',
        accessLevel: 'restricted',
        tags: ['physics', 'motion', 'newton'],
        views: 980,
        downloads: 750,
        createdAt: '2023-05-18T00:00:00Z',
        updatedAt: '2023-05-18T00:00:00Z'
      },
      {
        id: '3',
        title: 'Chemical Reactions Notes',
        description: 'Detailed notes on different types of chemical reactions',
        type: 'document',
        category: 'Chemistry',
        subject: 'Chemistry',
        grade: '9th Grade',
        chapter: 'Chapter 3',
        class: '9A',
        teacher: 'Dr. Williams',
        filePath: '',
        youtubeUrl: '',
        accessLevel: 'public',
        tags: ['chemistry', 'reactions', 'notes'],
        views: 1120,
        downloads: 920,
        createdAt: '2023-05-20T00:00:00Z',
        updatedAt: '2023-05-20T00:00:00Z'
      },
      {
        id: '4',
        title: 'Trigonometry Functions',
        description: 'Comprehensive guide to trigonometric functions',
        type: 'video',
        category: 'Mathematics',
        subject: 'Mathematics',
        grade: '10th Grade',
        chapter: 'Chapter 4',
        class: '10A',
        teacher: 'Dr. Smith',
        filePath: '',
        youtubeUrl: '',
        accessLevel: 'public',
        tags: ['math', 'trigonometry', 'functions'],
        views: 870,
        downloads: 650,
        createdAt: '2023-05-22T00:00:00Z',
        updatedAt: '2023-05-22T00:00:00Z'
      },
      {
        id: '5',
        title: 'Cell Biology Presentation',
        description: 'Interactive presentation on cell structure and function',
        type: 'presentation',
        category: 'Biology',
        subject: 'Biology',
        grade: '9th Grade',
        chapter: 'Chapter 1',
        class: '9A',
        teacher: 'Dr. Brown',
        filePath: '',
        youtubeUrl: '',
        accessLevel: 'restricted',
        tags: ['biology', 'cells', 'presentation'],
        views: 750,
        downloads: 580,
        createdAt: '2023-05-25T00:00:00Z',
        updatedAt: '2023-05-25T00:00:00Z'
      }
    ];
  };

  const applyFilters = () => {
    const filtered = contentItems.filter(item => {
      const matchesSearch = searchTerm === '' || 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.chapter.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = contentType === 'all' || item.type === contentType;
      const matchesSubject = selectedSubject === 'all' || item.subject === selectedSubject;
      const matchesGrade = selectedGrade === 'all' || item.grade === selectedGrade;
      
      return matchesSearch && matchesType && matchesSubject && matchesGrade;
    });
    
    setFilteredContent(filtered);
  };

  const handleUploadContent = () => {
    // For now, show a toast. In a real implementation, this would open a modal or navigate to upload page
    toast.info('Upload functionality will be available soon');
  };

  const handleEditContent = (id: string) => {
    // For now, show a toast. In a real implementation, this would open an edit modal or navigate to edit page
    toast.info(`Edit functionality for content ${id} will be available soon`);
  };

  const handleDeleteContent = async (id: string) => {
    // For now, show a toast. In a real implementation, this would delete the content
    toast.info('Delete functionality will be available soon');
  };

  const handleViewContent = (id: string) => {
    // For now, show a toast. In a real implementation, this would open a preview modal or navigate to view page
    toast.info(`View functionality for content ${id} will be available soon`);
  };

  const handleDownloadContent = async (id: string) => {
    // For now, show a toast. In a real implementation, this would download the content
    toast.info('Download functionality will be available soon');
  };

  const handleToggleAccess = async (id: string, currentAccess: string) => {
    // For now, show a toast. In a real implementation, this would toggle the access level
    toast.info('Access toggle functionality will be available soon');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'pdf': return <FileText className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      case 'presentation': return <FileText className="h-4 w-4" />;
      default: return <FolderOpen className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-blue-100 text-blue-800';
      case 'pdf': return 'bg-red-100 text-red-800';
      case 'document': return 'bg-green-100 text-green-800';
      case 'presentation': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getGradeOptions = () => {
    const grades = [...new Set(contentItems.map(item => item.grade))];
    return grades.map(grade => (
      <SelectItem key={grade} value={grade}>{grade}</SelectItem>
    ));
  };

  const getSubjectOptions = () => {
    const subjects = [...new Set(contentItems.map(item => item.subject))];
    return subjects.map(subject => (
      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
    ));
  };

  if (loading) {
    return (
      <AdminPortalLayout title="Content Management">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
    return (
      <AdminPortalLayout title="Content Management">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center p-4 text-orange-500">
              <AlertCircle className="h-6 w-6 mr-2" />
              <span>{error}</span>
            </div>
            <div className="text-center mt-4 text-gray-600">
              <p>The content management system is currently being set up.</p>
              <p className="mt-2">Please check back later or contact your system administrator.</p>
            </div>
            <div className="flex justify-center mt-6">
              <Button onClick={loadContent} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      </AdminPortalLayout>
    );
  }

  return (
    <AdminPortalLayout title="Content Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Content Management</h2>
                <p className="text-gray-600">Upload, organize, and manage educational content</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button onClick={handleUploadContent}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Content
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search content..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={contentType} onValueChange={setContentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Content Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="video">Videos</SelectItem>
                  <SelectItem value="pdf">PDFs</SelectItem>
                  <SelectItem value="document">Documents</SelectItem>
                  <SelectItem value="presentation">Presentations</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  {getSubjectOptions()}
                </SelectContent>
              </Select>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger>
                  <SelectValue placeholder="Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  {getGradeOptions()}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={applyFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Summary */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-blue-800 font-bold text-2xl">{contentItems.length}</div>
                <div className="text-blue-600 text-sm">Total Content</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-green-800 font-bold text-2xl">
                  {contentItems.filter(item => item.accessLevel === 'public').length}
                </div>
                <div className="text-green-600 text-sm">Public Content</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-purple-800 font-bold text-2xl">
                  {contentItems.filter(item => item.type === 'video').length}
                </div>
                <div className="text-purple-600 text-sm">Videos</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-orange-800 font-bold text-2xl">
                  {contentItems.reduce((sum, item) => sum + item.downloads, 0)}
                </div>
                <div className="text-orange-600 text-sm">Total Downloads</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Content Library ({filteredContent.length} items)</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredContent.length === 0 ? (
              <div className="text-center py-12">
                <FolderOpen className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No content found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter to find what you're looking for.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredContent.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                          {getTypeIcon(item.type)}
                        </div>
                        <Badge variant={item.accessLevel === 'public' ? 'default' : 'secondary'}>
                          {item.accessLevel === 'public' ? (
                            <Unlock className="h-3 w-3 mr-1" />
                          ) : (
                            <Lock className="h-3 w-3 mr-1" />
                          )}
                          {item.accessLevel}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-bold mt-4 mb-2">{item.title}</h3>
                      
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-2" />
                          <span>{item.subject} - {item.chapter}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{item.grade}</span>
                        </div>
                        <div className="flex items-center">
                          <span>Uploaded: {new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center">
                          <span>by {item.teacher}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <div className="flex items-center space-x-3 text-xs text-gray-500">
                          <span>{item.views} views</span>
                          <span>{item.downloads} downloads</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between mt-4 space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleViewContent(item.id)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditContent(item.id)}>
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleToggleAccess(item.id, item.accessLevel)}>
                          {item.accessLevel === 'public' ? (
                            <Lock className="h-4 w-4" />
                          ) : (
                            <Unlock className="h-4 w-4" />
                          )}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteContent(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Content Table View */}
        <Card>
          <CardHeader>
            <CardTitle>All Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Content</th>
                    <th className="text-left py-3 px-4">Type</th>
                    <th className="text-left py-3 px-4">Subject</th>
                    <th className="text-left py-3 px-4">Grade</th>
                    <th className="text-left py-3 px-4">Views</th>
                    <th className="text-left py-3 px-4">Downloads</th>
                    <th className="text-left py-3 px-4">Access</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContent.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-gray-500">
                            {item.chapter} • {new Date(item.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className={`${getTypeColor(item.type)} border-0`}>
                          {getTypeIcon(item.type)}
                          <span className="ml-1 capitalize">{item.type}</span>
                        </Badge>
                      </td>
                      <td className="py-3 px-4">{item.subject}</td>
                      <td className="py-3 px-4">{item.grade}</td>
                      <td className="py-3 px-4">{item.views}</td>
                      <td className="py-3 px-4">{item.downloads}</td>
                      <td className="py-3 px-4">
                        <Badge variant={item.accessLevel === 'public' ? 'default' : 'secondary'}>
                          {item.accessLevel}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewContent(item.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleEditContent(item.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadContent(item.id)}>
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleToggleAccess(item.id, item.accessLevel)}>
                            {item.accessLevel === 'public' ? (
                              <Lock className="h-4 w-4" />
                            ) : (
                              <Unlock className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDeleteContent(item.id)}>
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

export default ContentManagement;