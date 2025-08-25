import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Award, 
  GraduationCap, 
  Video, 
  FileText, 
  Calendar,
  Bell,
  TrendingUp,
  Target,
  Clock,
  HelpCircle
} from 'lucide-react';
import { studentApi } from '@/lib/supabaseApi';  // Changed from '@/lib/api' to '@/lib/supabaseApi'
import StudentPortalLayout from '@/components/StudentPortalLayout';

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const data = await studentApi.getDashboard();  // This now uses Supabase API
        setDashboardData(data.student);
      } catch (err: any) {
        console.error('Dashboard error:', err);
        setError('Failed to load dashboard data: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <StudentPortalLayout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </StudentPortalLayout>
    );
  }

  if (error) {
    return (
      <StudentPortalLayout title="Dashboard">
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
      </StudentPortalLayout>
    );
  }

  if (!dashboardData) {
    return (
      <StudentPortalLayout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div>Failed to load dashboard data. Please try again later.</div>
        </div>
      </StudentPortalLayout>
    );
  }

  const { name, class: studentClass, subjects, grades, averageGrade } = dashboardData;

  // Mock data for pending assignments and announcements
  const pendingAssignments = [
    { id: 1, subject: 'Mathematics', title: 'Chapter 5 Exercises', dueDate: '2023-06-15' },
    { id: 2, subject: 'Physics', title: 'Lab Report', dueDate: '2023-06-18' },
    { id: 3, subject: 'Chemistry', title: 'Periodic Table Quiz', dueDate: '2023-06-20' },
  ];

  const announcements = [
    { id: 1, title: 'Summer Break Schedule', date: '2023-06-01', priority: 'high' },
    { id: 2, title: 'New Library Hours', date: '2023-05-28', priority: 'medium' },
    { id: 3, title: 'Science Fair Registration', date: '2023-05-25', priority: 'low' },
  ];

  // Quick shortcuts
  const shortcuts = [
    { name: 'Join Class', href: '/student/live-lectures', icon: Video, color: 'bg-blue-100 text-blue-600' },
    { name: 'View Notes', href: '/student/notes', icon: FileText, color: 'bg-green-100 text-green-600' },
    { name: 'Results', href: '/student/results', icon: Award, color: 'bg-purple-100 text-purple-600' },
    { name: 'Support', href: '/student/support', icon: HelpCircle, color: 'bg-orange-100 text-orange-600' },
  ];

  // Get time of day for greeting
  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <StudentPortalLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome card with personalized greeting */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {getCurrentGreeting()}, {name || 'Student'}!
                  </h2>
                  <p className="text-gray-600">Here's your learning progress overview</p>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  Class {studentClass || '9th Grade'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{subjects?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Active courses</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageGrade || 0}%</div>
              <p className="text-xs text-muted-foreground">Overall performance</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingAssignments.length}</div>
              <p className="text-xs text-muted-foreground">Assignments & quizzes</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick shortcuts */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Shortcuts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {shortcuts.map((shortcut) => {
                const Icon = shortcut.icon;
                return (
                  <Button
                    key={shortcut.name}
                    variant="outline"
                    className="h-auto py-4 flex flex-col items-center justify-center"
                    onClick={() => (window.location.href = shortcut.href)}
                  >
                    <div className={`w-10 h-10 rounded-full ${shortcut.color} flex items-center justify-center mb-2`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium">{shortcut.name}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enrolled courses */}
          <Card>
            <CardHeader>
              <CardTitle>Enrolled Courses</CardTitle>
            </CardHeader>
            <CardContent>
              {subjects && subjects.length > 0 ? (
                <div className="space-y-3">
                  {subjects.map((subject: string, index: number) => {
                    const grade = grades?.[subject] || 0;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-emerald-600" />
                          </div>
                          <span className="font-medium">{subject}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">{grade}%</Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No subjects enrolled yet</p>
              )}
            </CardContent>
          </Card>

          {/* Pending assignments & quizzes */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Assignments & Quizzes</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingAssignments.length > 0 ? (
                <div className="space-y-3">
                  {pendingAssignments.map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium">{assignment.title}</h3>
                        <p className="text-sm text-gray-500">{assignment.subject}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-500">{assignment.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No pending assignments</p>
              )}
            </CardContent>
          </Card>

          {/* Latest announcements */}
          <Card>
            <CardHeader>
              <CardTitle>Latest Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              {announcements.length > 0 ? (
                <div className="space-y-3">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{announcement.title}</h3>
                        <Badge 
                          variant={announcement.priority === 'high' ? 'destructive' : announcement.priority === 'medium' ? 'secondary' : 'outline'}
                        >
                          {announcement.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{announcement.date}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No announcements</p>
              )}
            </CardContent>
          </Card>

          {/* Performance snapshot */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Snapshot</CardTitle>
            </CardHeader>
            <CardContent>
              {grades && Object.keys(grades).length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(grades).map(([subject, grade]) => (
                    <div key={subject}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{subject}</span>
                        <span>{String(grade)}%</span>
                      </div>
                      <Progress value={Number(grade)} className="h-2" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No grades available yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </StudentPortalLayout>
  );
};

export default StudentDashboard;