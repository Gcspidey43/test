import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Plus, Save } from 'lucide-react';
import { teacherApi } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

const TeacherSubjects = () => {
  const [subjects, setSubjects] = useState<string[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedStudent, setSelectedStudent] = useState<string>('');
  const [examName, setExamName] = useState<string>('');
  const [grade, setGrade] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        setLoading(true);
        // In a real implementation, this would fetch teacher's subjects and students
        setSubjects(['Mathematics', 'Physics', 'Chemistry', 'Biology']);
        setStudents([
          { id: '1', name: 'Ahmed Khan', class: 'Class 9' },
          { id: '2', name: 'Fatima Ali', class: 'Class 9' },
          { id: '3', name: 'Usman Siddiqui', class: 'Class 10' },
          { id: '4', name: 'Ayesha Malik', class: 'Class 10' }
        ]);
      } catch (err: any) {
        console.error('Failed to load teacher data:', err);
        setError('Failed to load data: ' + (err.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchTeacherData();
  }, []);

  const handleAddGrade = async () => {
    try {
      if (!selectedSubject || !selectedStudent || !examName || !grade) {
        setError('Please fill in all fields');
        return;
      }

      // In a real implementation, this would call an API to add the grade
      // teacherApi.addStudentGrade(selectedStudent, selectedSubject, examName, parseInt(grade));
      
      setSuccessMessage(`Grade added successfully for ${examName}`);
      setExamName('');
      setGrade('');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setError('Failed to add grade: ' + (err.message || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Manage Grades">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Manage Grades">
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
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Manage Grades">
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

        {/* Add Grade Form */}
        <Card>
          <CardHeader>
            <CardTitle>Add Exam Result</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Subject</Label>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Student</Label>
                  <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select student" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name} ({student.class})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Exam Name</Label>
                  <Input
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    placeholder="e.g., Midterm Exam, Final Exam"
                  />
                </div>
                
                <div>
                  <Label>Grade (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="Enter grade"
                  />
                </div>
              </div>
              
              <Button 
                onClick={handleAddGrade}
                disabled={!selectedSubject || !selectedStudent || !examName || !grade}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Grade
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Teacher's Subjects */}
        <Card>
          <CardHeader>
            <CardTitle>My Subjects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {subjects.map((subject, index) => (
                <Badge key={index} variant="secondary" className="text-base py-2 px-4">
                  <BookOpen className="h-4 w-4 mr-2" />
                  {subject}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Assigned Students */}
        <Card>
          <CardHeader>
            <CardTitle>My Students</CardTitle>
          </CardHeader>
          <CardContent>
            {students.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.class}</div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Grades
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You don't have any assigned students yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default TeacherSubjects;