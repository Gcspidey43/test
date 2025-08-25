import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Bell,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Send,
  Calendar,
  Users,
  Globe,
  Clock
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const AnnouncementsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [announcementType, setAnnouncementType] = useState('all');
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    audience: 'all',
    priority: 'normal',
    expirationDate: ''
  });

  // Mock data for announcements
  const announcements = [
    {
      id: 1,
      title: 'Summer Break Schedule',
      content: 'The summer break will begin on July 1st and end on August 31st. All classes will resume on September 1st.',
      audience: 'all',
      priority: 'high',
      publishDate: '2023-06-01',
      expirationDate: '2023-07-31',
      status: 'published',
      author: 'Admin Team',
      views: 1240,
      shares: 85
    },
    {
      id: 2,
      title: 'New Library Hours',
      content: 'The school library will extend its hours during exam week. Open from 8 AM to 10 PM daily.',
      audience: 'students',
      priority: 'medium',
      publishDate: '2023-05-28',
      expirationDate: '2023-06-30',
      status: 'published',
      author: 'Library Admin',
      views: 890,
      shares: 42
    },
    {
      id: 3,
      title: 'Science Fair Registration',
      content: 'Registration for the annual science fair is now open. Deadline for submissions is June 15th.',
      audience: 'students',
      priority: 'normal',
      publishDate: '2023-05-25',
      expirationDate: '2023-06-15',
      status: 'draft',
      author: 'Science Department',
      views: 0,
      shares: 0
    },
    {
      id: 4,
      title: 'Parent-Teacher Meeting',
      content: 'Scheduled parent-teacher meetings for 9th grade students on June 10th. Please book your slot.',
      audience: 'parents',
      priority: 'high',
      publishDate: '2023-06-05',
      expirationDate: '2023-06-10',
      status: 'published',
      author: 'Academic Office',
      views: 420,
      shares: 28
    },
    {
      id: 5,
      title: 'Exam Schedule Update',
      content: 'Updated exam schedule for midterms is now available. Please check your respective class notices.',
      audience: 'students',
      priority: 'high',
      publishDate: '2023-06-08',
      expirationDate: '2023-06-20',
      status: 'published',
      author: 'Examination Dept',
      views: 1150,
      shares: 76
    }
  ];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          announcement.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = announcementType === 'all' || announcement.audience === announcementType;
    const matchesPriority = selectedAudience === 'all' || announcement.priority === selectedAudience;
    return matchesSearch && matchesType && matchesPriority;
  });

  const createAnnouncement = () => {
    console.log('Creating new announcement:', newAnnouncement);
    setShowCreateForm(false);
    setNewAnnouncement({
      title: '',
      content: '',
      audience: 'all',
      priority: 'normal',
      expirationDate: ''
    });
  };

  const editAnnouncement = (id: number) => {
    console.log(`Editing announcement ${id}`);
  };

  const deleteAnnouncement = (id: number) => {
    console.log(`Deleting announcement ${id}`);
  };

  const viewAnnouncement = (id: number) => {
    console.log(`Viewing announcement ${id}`);
  };

  const publishAnnouncement = (id: number) => {
    console.log(`Publishing announcement ${id}`);
  };

  const unpublishAnnouncement = (id: number) => {
    console.log(`Unpublishing announcement ${id}`);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'normal': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AdminPortalLayout title="Announcements Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Announcements Management</h2>
                <p className="text-gray-600">Create and manage global announcements</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                  <Plus className="h-4 w-4 mr-2" />
                  {showCreateForm ? 'Cancel' : 'Create Announcement'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Create Announcement Form */}
        {showCreateForm && (
          <Card>
            <CardHeader>
              <CardTitle>Create New Announcement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <Input
                    placeholder="Enter announcement title"
                    value={newAnnouncement.title}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Content</label>
                  <Textarea
                    placeholder="Enter announcement content"
                    rows={4}
                    value={newAnnouncement.content}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Audience</label>
                    <Select 
                      value={newAnnouncement.audience} 
                      onValueChange={(value) => setNewAnnouncement({...newAnnouncement, audience: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="students">Students Only</SelectItem>
                        <SelectItem value="teachers">Teachers Only</SelectItem>
                        <SelectItem value="parents">Parents Only</SelectItem>
                        <SelectItem value="admins">Admins Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Priority</label>
                    <Select 
                      value={newAnnouncement.priority} 
                      onValueChange={(value) => setNewAnnouncement({...newAnnouncement, priority: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Expiration Date</label>
                    <Input
                      type="date"
                      value={newAnnouncement.expirationDate}
                      onChange={(e) => setNewAnnouncement({...newAnnouncement, expirationDate: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                    Cancel
                  </Button>
                  <Button onClick={createAnnouncement}>
                    <Send className="h-4 w-4 mr-2" />
                    Publish Announcement
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search announcements..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={announcementType} onValueChange={setAnnouncementType}>
                <SelectTrigger>
                  <SelectValue placeholder="Announcement Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="all">Global</SelectItem>
                  <SelectItem value="students">Students Only</SelectItem>
                  <SelectItem value="teachers">Teachers Only</SelectItem>
                  <SelectItem value="parents">Parents Only</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedAudience} onValueChange={setSelectedAudience}>
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="normal">Normal Priority</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Announcements Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Announcements ({filteredAnnouncements.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold">{announcement.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">by {announcement.author}</p>
                      </div>
                      <div className="flex space-x-1">
                        <Badge className={getPriorityColor(announcement.priority)}>
                          {announcement.priority}
                        </Badge>
                        <Badge className={getStatusColor(announcement.status)}>
                          {announcement.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="mt-3 text-gray-600 line-clamp-3">
                      {announcement.content}
                    </p>
                    
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="capitalize">{announcement.audience}</span>
                      <Globe className="h-4 w-4 ml-3 mr-1" />
                      <span>{announcement.views} views</span>
                      <Bell className="h-4 w-4 ml-3 mr-1" />
                      <span>{announcement.shares} shares</span>
                    </div>
                    
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Published: {new Date(announcement.publishDate).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>Expires: {new Date(announcement.expirationDate).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => viewAnnouncement(announcement.id)}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => editAnnouncement(announcement.id)}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      {announcement.status === 'published' ? (
                        <Button variant="outline" size="sm" onClick={() => unpublishAnnouncement(announcement.id)}>
                          Unpublish
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => publishAnnouncement(announcement.id)}>
                          <Send className="h-4 w-4 mr-1" />
                          Publish
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={() => deleteAnnouncement(announcement.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Announcements Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Announcement</th>
                    <th className="text-left py-3 px-4">Audience</th>
                    <th className="text-left py-3 px-4">Priority</th>
                    <th className="text-left py-3 px-4">Publish Date</th>
                    <th className="text-left py-3 px-4">Expiration</th>
                    <th className="text-left py-3 px-4">Views</th>
                    <th className="text-left py-3 px-4">Shares</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAnnouncements.map((announcement) => (
                    <tr key={announcement.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{announcement.title}</div>
                          <div className="text-sm text-gray-500 line-clamp-2">{announcement.content}</div>
                          <div className="text-xs text-gray-400 mt-1">by {announcement.author}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className="capitalize">
                          {announcement.audience}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getPriorityColor(announcement.priority)}>
                          {announcement.priority}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        {new Date(announcement.publishDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        {new Date(announcement.expirationDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">{announcement.views}</td>
                      <td className="py-3 px-4">{announcement.shares}</td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(announcement.status)}>
                          {announcement.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          <Button variant="outline" size="sm" onClick={() => viewAnnouncement(announcement.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => editAnnouncement(announcement.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          {announcement.status === 'published' ? (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => unpublishAnnouncement(announcement.id)}
                            >
                              Unpublish
                            </Button>
                          ) : (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => publishAnnouncement(announcement.id)}
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => deleteAnnouncement(announcement.id)}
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
          </CardContent>
        </Card>
      </div>
    </AdminPortalLayout>
  );
};

export default AnnouncementsManagement;