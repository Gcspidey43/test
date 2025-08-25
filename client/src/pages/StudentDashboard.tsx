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
  Clock
} from 'lucide-react';
import { studentApi } from '@/lib/api';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await studentApi.getDashboard();
        setDashboardData(data.student);
      } catch (err: any) {
        setError('Failed to load dashboard data: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <StudentPortalLayout title="Student Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </StudentPortalLayout>
    );
  }

  if (error) {
    return (
      <StudentPortalLayout title="Student Dashboard">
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
      <StudentPortalLayout title="Student Dashboard">
        <div className="flex justify-center items-center h-64">
          <div>No data available</div>
        </div>
      </StudentPortalLayout>
    );
  }

  const { name, class: studentClass, subjects, grades, averageGrade } = dashboardData;

  return (
    <StudentPortalLayout title="Student Dashboard">
      <div className="space-y-6">
        {/* Welcome card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Welcome back, {name}!</h2>
                <p className="text-gray-600">Here's your learning progress overview</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Class</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentClass || 'Not assigned'}</div>
              <p className="text-xs text-muted-foreground">Your current class</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Subjects</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{subjects.length}</div>
              <p className="text-xs text-muted-foreground">Enrolled subjects</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageGrade}%</div>
              <p className="text-xs text-muted-foreground">Overall performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Subjects and grades */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subjects */}
          <Card>
            <CardHeader>
              <CardTitle>My Subjects</CardTitle>
            </CardHeader>
            <CardContent>
              {subjects.length > 0 ? (
                <div className="space-y-3">
                  {subjects.map((subject: string, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{subject}</span>
                      <Badge variant="secondary">{grades[subject] ? `${grades[subject]}%` : 'No grade'}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No subjects enrolled yet</p>
              )}
            </CardContent>
          </Card>

          {/* Grade progress */}
          <Card>
            <CardHeader>
              <CardTitle>Grade Progress</CardTitle>
            </CardHeader>
            <CardContent>
              {Object.keys(grades).length > 0 ? (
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