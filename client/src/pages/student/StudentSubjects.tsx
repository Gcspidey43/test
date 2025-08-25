import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { BookOpen, Plus } from 'lucide-react';
import { studentApi } from '@/lib/api';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const StudentSubjects = () => {
  const [subjects, setSubjects] = useState<string[]>([]);
  const [availableSubjects] = useState<string[]>([
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Urdu', 
    'Islamic Studies', 'Computer Science', 'Pak Studies', 'History', 'Geography'
  ]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [subjectGrades, setSubjectGrades] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [hasSelectedSubjects, setHasSelectedSubjects] = useState<boolean>(false);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        const data = await studentApi.getDashboard();
        setSubjects(data.student.subjects || []);
        setSelectedSubjects(data.student.subjects || []);
        setSubjectGrades(data.student.grades || {});
        setHasSelectedSubjects(data.student.subjects && data.student.subjects.length > 0);
      } catch (err: any) {
        console.error('Failed to load subjects:', err);
        setError('Failed to load subjects: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  const handleSubjectSelection = async () => {
    try {
      // Students can only select subjects once
      if (hasSelectedSubjects) {
        setError('You have already selected your subjects. Please contact admin to make changes.');
        return;
      }

      if (selectedSubjects.length === 0) {
        setError('Please select at least one subject.');
        return;
      }

      // In a real implementation, this would call an API to update subjects
      // For now, we'll just update the local state
      setSubjects(selectedSubjects);
      setHasSelectedSubjects(true);
      setSuccessMessage('Subjects selected successfully. Changes will be reviewed by admin.');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setError('Failed to select subjects: ' + (err.message || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <StudentPortalLayout title="My Subjects">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </StudentPortalLayout>
    );
  }

  if (error) {
    return (
      <StudentPortalLayout title="My Subjects">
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

  return (
    <StudentPortalLayout title="My Subjects">
      <div className="space-y-6">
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

        {/* Subject Selection Card - Only available for initial selection */}
        {!hasSelectedSubjects && (
          <Card>
            <CardHeader>
              <CardTitle>Select Your Subjects</CardTitle>
              <p className="text-sm text-gray-500">Note: You can only select subjects once. Contact admin for changes.</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label>Available Subjects</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                    {availableSubjects.map((subject) => (
                      <div key={subject} className="flex items-center space-x-2 p-2 border rounded-lg">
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
                          disabled={hasSelectedSubjects}
                        />
                        <label htmlFor={`subject-${subject}`} className="text-sm">
                          {subject}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  onClick={handleSubjectSelection}
                  disabled={selectedSubjects.length === 0 || hasSelectedSubjects}
                  className="mt-4"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Select My Subjects
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Current Subjects */}
        <Card>
          <CardHeader>
            <CardTitle>My Current Subjects</CardTitle>
            {hasSelectedSubjects && (
              <p className="text-sm text-gray-500">Contact admin to modify your subjects.</p>
            )}
          </CardHeader>
          <CardContent>
            {subjects.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject, index) => (
                  <Badge key={index} variant="secondary" className="text-base py-2 px-4">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {subject}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You haven't selected any subjects yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Grade Display (Read-only for students) */}
        <Card>
          <CardHeader>
            <CardTitle>My Grades</CardTitle>
            <p className="text-sm text-gray-500">Grades are updated by teachers and admins.</p>
          </CardHeader>
          <CardContent>
            {subjects.length > 0 ? (
              <div className="space-y-4">
                {subjects.map((subject) => (
                  <div key={subject} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium">{subject}</span>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold">
                        {subjectGrades[subject] || 'N/A'}
                      </span>
                      <span className="text-gray-500">%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Select subjects first to view your grades.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default StudentSubjects;