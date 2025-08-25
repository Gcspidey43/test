import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Award } from 'lucide-react';
import { studentApi } from '@/lib/supabaseApi';  // Changed from '@/lib/api' to '@/lib/supabaseApi'
import StudentPortalLayout from '@/components/StudentPortalLayout';

const StudentGrades = () => {
  const [grades, setGrades] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        setLoading(true);
        const data = await studentApi.getGrades();  // This now uses Supabase API
        setGrades(data.subjects);  // Changed from data.grades to data.subjects to match Supabase API structure
      } catch (err: any) {
        console.error('Error fetching grades:', err);
        setError('Failed to load grades: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  if (loading) {
    return (
      <StudentPortalLayout title="My Grades">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </StudentPortalLayout>
    );
  }

  if (error) {
    return (
      <StudentPortalLayout title="My Grades">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="text-red-500 font-medium">{error}</div>
            <button 
              className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </div>
      </StudentPortalLayout>
    );
  }

  if (!grades) {
    return (
      <StudentPortalLayout title="My Grades">
        <div className="flex justify-center items-center h-64">
          <div>No grades available</div>
        </div>
      </StudentPortalLayout>
    );
  }

  // Calculate average grade from the new structure
  const gradesArray = grades.map((subject: any) => [subject.name, subject.grade]);
  const averageGrade = gradesArray.length > 0 
    ? (gradesArray.reduce((sum: number, [_, grade]: [string, number]) => sum + Number(grade), 0) / gradesArray.length).toFixed(1)
    : '0';

  return (
    <StudentPortalLayout title="My Grades">
      <div className="space-y-6">
        {/* Header card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Award className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">My Grades</h2>
                  <p className="text-gray-600">View your academic performance</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-emerald-600">{averageGrade}%</div>
                <div className="text-gray-500">Average Grade</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Grades list */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Grades</CardTitle>
          </CardHeader>
          <CardContent>
            {gradesArray.length > 0 ? (
              <div className="space-y-4">
                {gradesArray.map(([subject, grade]: [string, number]) => (
                  <div key={subject} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium text-lg">{subject}</h3>
                      <Badge variant="secondary" className="text-lg">
                        {String(grade)}%
                      </Badge>
                    </div>
                    <Progress value={Number(grade)} className="h-3" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No grades available yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default StudentGrades;