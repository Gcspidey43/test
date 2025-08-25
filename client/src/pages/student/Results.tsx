import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Award, 
  BookOpen, 
  TrendingUp, 
  BarChart3,
  Eye,
  Download,
  Trophy
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const Results = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [viewMode, setViewMode] = useState('summary'); // 'summary' or 'detailed'

  // Mock results data
  const subjects = [
    { id: 'math', name: 'Mathematics' },
    { id: 'physics', name: 'Physics' },
    { id: 'chemistry', name: 'Chemistry' },
    { id: 'biology', name: 'Biology' },
  ];

  const results = [
    {
      id: 1,
      subject: 'math',
      testName: 'Algebra Midterm',
      score: 85,
      total: 100,
      grade: 'A',
      rank: 5,
      totalStudents: 30,
      date: '2023-05-15',
      feedback: 'Good understanding of algebraic concepts. Work on word problems.',
      answerSheetAvailable: true,
    },
    {
      id: 2,
      subject: 'math',
      testName: 'Trigonometry Quiz',
      score: 92,
      total: 100,
      grade: 'A+',
      rank: 2,
      totalStudents: 30,
      date: '2023-05-20',
      feedback: 'Excellent performance. Keep up the good work!',
      answerSheetAvailable: true,
    },
    {
      id: 3,
      subject: 'physics',
      testName: 'Mechanics Test',
      score: 78,
      total: 100,
      grade: 'B+',
      rank: 12,
      totalStudents: 28,
      date: '2023-05-25',
      feedback: 'Good grasp of concepts but needs improvement in problem-solving speed.',
      answerSheetAvailable: true,
    },
    {
      id: 4,
      subject: 'chemistry',
      testName: 'Chemical Reactions Exam',
      score: 88,
      total: 100,
      grade: 'A',
      rank: 7,
      totalStudents: 26,
      date: '2023-06-01',
      feedback: 'Strong performance. Pay attention to balancing equations.',
      answerSheetAvailable: false,
    },
  ];

  // Filter results based on selected subject
  const filteredResults = selectedSubject === 'all' 
    ? results 
    : results.filter(result => result.subject === selectedSubject);

  // Calculate overall statistics
  const overallStats = {
    averageScore: filteredResults.length > 0 
      ? (filteredResults.reduce((sum, result) => sum + result.score, 0) / filteredResults.length).toFixed(1)
      : 0,
    bestScore: filteredResults.length > 0 
      ? Math.max(...filteredResults.map(r => r.score))
      : 0,
    worstScore: filteredResults.length > 0 
      ? Math.min(...filteredResults.map(r => r.score))
      : 0,
  };

  // Group results by subject
  const groupedResults = filteredResults.reduce((acc, result) => {
    const subject = subjects.find(s => s.id === result.subject)?.name || result.subject;
    if (!acc[subject]) {
      acc[subject] = [];
    }
    acc[subject].push(result);
    return acc;
  }, {} as Record<string, typeof results>);

  const viewAnswerSheet = (id: number) => {
    // In a real app, this would open the answer sheet viewer
    console.log(`Viewing answer sheet for result ${id}`);
  };

  const downloadCertificate = (id: number) => {
    // In a real app, this would generate and download a certificate
    console.log(`Downloading certificate for result ${id}`);
  };

  return (
    <StudentPortalLayout title="Results">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Results</h2>
                <p className="text-gray-600">View your test results and performance analytics</p>
              </div>
              <div className="mt-4 md:mt-0 flex space-x-2">
                <Button 
                  variant={viewMode === 'summary' ? 'default' : 'outline'}
                  onClick={() => setViewMode('summary')}
                >
                  Summary
                </Button>
                <Button 
                  variant={viewMode === 'detailed' ? 'default' : 'outline'}
                  onClick={() => setViewMode('detailed')}
                >
                  Detailed
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-full md:w-48">
                <select
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  <option value="all">All Subjects</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {viewMode === 'summary' && (
          <>
            {/* Overall Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-emerald-600" />
                  Overall Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-emerald-600">{overallStats.averageScore}%</div>
                    <p className="text-gray-500">Average Score</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">{overallStats.bestScore}%</div>
                    <p className="text-gray-500">Best Score</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">{overallStats.worstScore}%</div>
                    <p className="text-gray-500">Lowest Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Subject-wise Results */}
            {Object.entries(groupedResults).map(([subject, subjectResults]) => (
              <Card key={subject}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-emerald-600" />
                    {subject}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subjectResults.map(result => (
                      <div key={result.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">{result.testName}</h3>
                            <p className="text-sm text-gray-500">{result.date}</p>
                          </div>
                          <Badge variant="secondary" className="text-lg">
                            {result.score}/{result.total}
                          </Badge>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Score:</span>
                            <Progress value={result.score} className="flex-1 h-2" />
                            <span className="text-sm font-medium">{result.score}%</span>
                            <Badge>{result.grade}</Badge>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <Trophy className="h-4 w-4 mr-1" />
                              Rank: {result.rank}/{result.totalStudents}
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <BarChart3 className="h-4 w-4 mr-1" />
                              Percentile: {Math.round(((result.totalStudents - result.rank) / result.totalStudents) * 100)}%
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {result.answerSheetAvailable && (
                              <Button variant="outline" size="sm" onClick={() => viewAnswerSheet(result.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Sheet
                              </Button>
                            )}
                            <Button variant="outline" size="sm" onClick={() => downloadCertificate(result.id)}>
                              <Download className="h-4 w-4 mr-1" />
                              Certificate
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </>
        )}

        {viewMode === 'detailed' && (
          <Card>
            <CardHeader>
              <CardTitle>Detailed Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Test Name</th>
                      <th className="text-left py-3 px-4">Subject</th>
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Score</th>
                      <th className="text-left py-3 px-4">Grade</th>
                      <th className="text-left py-3 px-4">Rank</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map(result => (
                      <tr key={result.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">{result.testName}</td>
                        <td className="py-3 px-4">
                          {subjects.find(s => s.id === result.subject)?.name || result.subject}
                        </td>
                        <td className="py-3 px-4">{result.date}</td>
                        <td className="py-3 px-4">
                          <Badge variant="secondary">
                            {result.score}/{result.total}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge>{result.grade}</Badge>
                        </td>
                        <td className="py-3 px-4">
                          {result.rank}/{result.totalStudents}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            {result.answerSheetAvailable && (
                              <Button variant="outline" size="sm" onClick={() => viewAnswerSheet(result.id)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                            )}
                            <Button variant="outline" size="sm" onClick={() => downloadCertificate(result.id)}>
                              <Download className="h-4 w-4" />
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
        )}

        {filteredResults.length === 0 && (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-500">No results found for the selected criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </StudentPortalLayout>
  );
};

export default Results;