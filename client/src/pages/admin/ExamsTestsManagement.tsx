import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Plus,
  Edit,
  Trash2,
  Eye,
  Copy,
  Calendar,
  Clock,
  BookOpen,
  Users,
  Search,
  Filter,
  Play,
  Pause,
  Square
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const ExamsTestsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [examType, setExamType] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');

  // Mock data for exams
  const exams = [
    {
      id: 1,
      title: 'Algebra Final Exam',
      type: 'final',
      subject: 'Mathematics',
      grade: '9th Grade',
      date: '2023-06-20',
      time: '10:00',
      duration: 120,
      totalMarks: 100,
      studentsEnrolled: 120,
      status: 'scheduled',
      createdBy: 'Dr. Smith'
    },
    {
      id: 2,
      title: 'Physics Midterm',
      type: 'midterm',
      subject: 'Physics',
      grade: '9th Grade',
      date: '2023-06-22',
      time: '14:00',
      duration: 180,
      totalMarks: 100,
      studentsEnrolled: 115,
      status: 'scheduled',
      createdBy: 'Prof. Johnson'
    },
    {
      id: 3,
      title: 'Chemistry Quiz',
      type: 'quiz',
      subject: 'Chemistry',
      grade: '9th Grade',
      date: '2023-06-18',
      time: '09:00',
      duration: 60,
      totalMarks: 50,
      studentsEnrolled: 125,
      status: 'completed',
      createdBy: 'Dr. Williams'
    },
    {
      id: 4,
      title: 'Biology Practical Test',
      type: 'practical',
      subject: 'Biology',
      grade: '9th Grade',
      date: '2023-06-25',
      time: '11:00',
      duration: 150,
      totalMarks: 100,
      studentsEnrolled: 130,
      status: 'scheduled',
      createdBy: 'Dr. Brown'
    },
    {
      id: 5,
      title: 'Trigonometry Test',
      type: 'test',
      subject: 'Mathematics',
      grade: '10th Grade',
      date: '2023-06-15',
      time: '10:00',
      duration: 90,
      totalMarks: 75,
      studentsEnrolled: 110,
      status: 'ongoing',
      createdBy: 'Dr. Smith'
    }
  ];

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          exam.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = examType === 'all' || exam.type === examType;
    const matchesSubject = selectedSubject === 'all' || exam.subject === selectedSubject;
    return matchesSearch && matchesType && matchesSubject;
  });

  const createExam = () => {
    console.log('Creating new exam');
  };

  const editExam = (id: number) => {
    console.log(`Editing exam ${id}`);
  };

  const deleteExam = (id: number) => {
    console.log(`Deleting exam ${id}`);
  };

  const viewExam = (id: number) => {
    console.log(`Viewing exam ${id}`);
  };

  const cloneExam = (id: number) => {
    console.log(`Cloning exam ${id}`);
  };

  const startExam = (id: number) => {
    console.log(`Starting exam ${id}`);
  };

  const pauseExam = (id: number) => {
    console.log(`Pausing exam ${id}`);
  };

  const endExam = (id: number) => {
    console.log(`Ending exam ${id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="h-4 w-4" />;
      case 'ongoing': return <Play className="h-4 w-4" />;
      case 'completed': return <Square className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <AdminPortalLayout title="Exams & Tests Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Exams & Tests Management</h2>
                <p className="text-gray-600">Create, manage, and monitor exams and tests</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button onClick={createExam}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Exam
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search exams..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={examType} onValueChange={setExamType}>
                <SelectTrigger>
                  <SelectValue placeholder="Exam Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="test">Test</SelectItem>
                  <SelectItem value="midterm">Midterm</SelectItem>
                  <SelectItem value="final">Final Exam</SelectItem>
                  <SelectItem value="practical">Practical</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Exams Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Exams & Tests ({filteredExams.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => (
                <Card key={exam.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold">{exam.title}</h3>
                        <p className="text-sm text-gray-500">{exam.subject} • {exam.grade}</p>
                      </div>
                      <Badge className={getStatusColor(exam.status)}>
                        {getStatusIcon(exam.status)}
                        <span className="ml-1 capitalize">{exam.status}</span>
                      </Badge>
                    </div>
                    
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                        <span>{new Date(exam.date).toLocaleDateString()} at {exam.time}</span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <Clock className="h-4 w-4 mr-2 text-gray-500" />
                        <span>{exam.duration} minutes • {exam.totalMarks} marks</span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-2 text-gray-500" />
                        <span>{exam.studentsEnrolled} students enrolled</span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <BookOpen className="h-4 w-4 mr-2 text-gray-500" />
                        <span>Created by {exam.createdBy}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => viewExam(exam.id)}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => editExam(exam.id)}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => cloneExam(exam.id)}>
                        <Copy className="h-4 w-4 mr-1" />
                        Clone
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => deleteExam(exam.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {exam.status === 'scheduled' && (
                      <div className="mt-4">
                        <Button className="w-full" onClick={() => startExam(exam.id)}>
                          <Play className="h-4 w-4 mr-2" />
                          Start Exam
                        </Button>
                      </div>
                    )}
                    
                    {exam.status === 'ongoing' && (
                      <div className="mt-4 flex space-x-2">
                        <Button className="flex-1" onClick={() => pauseExam(exam.id)}>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </Button>
                        <Button className="flex-1" variant="destructive" onClick={() => endExam(exam.id)}>
                          <Square className="h-4 w-4 mr-2" />
                          End
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Exams Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Exams & Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Exam</th>
                    <th className="text-left py-3 px-4">Type</th>
                    <th className="text-left py-3 px-4">Subject</th>
                    <th className="text-left py-3 px-4">Grade</th>
                    <th className="text-left py-3 px-4">Date & Time</th>
                    <th className="text-left py-3 px-4">Duration</th>
                    <th className="text-left py-3 px-4">Students</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExams.map((exam) => (
                    <tr key={exam.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{exam.title}</div>
                          <div className="text-sm text-gray-500">by {exam.createdBy}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className="capitalize">{exam.type}</Badge>
                      </td>
                      <td className="py-3 px-4">{exam.subject}</td>
                      <td className="py-3 px-4">{exam.grade}</td>
                      <td className="py-3 px-4">
                        <div>
                          <div>{new Date(exam.date).toLocaleDateString()}</div>
                          <div className="text-sm text-gray-500">{exam.time}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">{exam.duration} min</td>
                      <td className="py-3 px-4">{exam.studentsEnrolled}</td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(exam.status)}>
                          {getStatusIcon(exam.status)}
                          <span className="ml-1 capitalize">{exam.status}</span>
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          <Button variant="outline" size="sm" onClick={() => viewExam(exam.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => editExam(exam.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => cloneExam(exam.id)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => deleteExam(exam.id)}>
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

export default ExamsTestsManagement;