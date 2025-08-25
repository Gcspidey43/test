import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3,
  PieChart,
  TrendingUp,
  Download,
  Calendar,
  Filter,
  Users,
  BookOpen,
  Award,
  Clock
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const ReportsAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('last-month');
  const [reportType, setReportType] = useState('performance');

  // Mock data for student performance
  const studentPerformance = [
    { id: 1, name: 'Ahmed Khan', class: '9th Grade A', avgScore: 85, attendance: 92, subjects: 5 },
    { id: 2, name: 'Fatima Ahmed', class: '9th Grade B', avgScore: 92, attendance: 88, subjects: 5 },
    { id: 3, name: 'Ali Raza', class: '9th Grade A', avgScore: 78, attendance: 95, subjects: 5 },
    { id: 4, name: 'Sana Malik', class: '10th Grade A', avgScore: 88, attendance: 90, subjects: 4 },
    { id: 5, name: 'Usman Shah', class: '9th Grade B', avgScore: 82, attendance: 85, subjects: 5 }
  ];

  // Mock data for teacher performance
  const teacherPerformance = [
    { id: 1, name: 'Dr. Smith', subject: 'Mathematics', classes: 3, avgRating: 4.8, students: 95 },
    { id: 2, name: 'Prof. Johnson', subject: 'Physics', classes: 2, avgRating: 4.6, students: 75 },
    { id: 3, name: 'Dr. Williams', subject: 'Chemistry', classes: 2, avgRating: 4.9, students: 85 },
    { id: 4, name: 'Dr. Brown', subject: 'Biology', classes: 2, avgRating: 4.7, students: 90 },
    { id: 5, name: 'Ms. Davis', subject: 'English', classes: 3, avgRating: 4.5, students: 110 }
  ];

  // Mock data for attendance statistics
  const attendanceStats = [
    { month: 'January', attendance: 85, absent: 15 },
    { month: 'February', attendance: 88, absent: 12 },
    { month: 'March', attendance: 90, absent: 10 },
    { month: 'April', attendance: 87, absent: 13 },
    { month: 'May', attendance: 92, absent: 8 }
  ];

  // Mock data for parent engagement
  const parentEngagement = [
    { id: 1, name: 'Parent of Ahmed Khan', children: 1, lastActivity: '2023-06-15', engagement: 'High' },
    { id: 2, name: 'Parent of Fatima Ahmed', children: 1, lastActivity: '2023-06-10', engagement: 'Medium' },
    { id: 3, name: 'Parent of Ali Raza', children: 1, lastActivity: '2023-06-18', engagement: 'High' },
    { id: 4, name: 'Parent of Sana Malik', children: 1, lastActivity: '2023-06-05', engagement: 'Low' },
    { id: 5, name: 'Parent of Usman Shah', children: 1, lastActivity: '2023-06-12', engagement: 'Medium' }
  ];

  const exportReport = () => {
    console.log('Exporting report');
  };

  const generateReport = () => {
    console.log('Generating report');
  };

  return (
    <AdminPortalLayout title="Reports & Analytics">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Reports & Analytics</h2>
                <p className="text-gray-600">Comprehensive insights and performance metrics</p>
              </div>
              <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                <Button onClick={generateReport}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" onClick={exportReport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Time Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-week">Last Week</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="last-quarter">Last Quarter</SelectItem>
                  <SelectItem value="last-year">Last Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Report Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="performance">Performance</SelectItem>
                  <SelectItem value="attendance">Attendance</SelectItem>
                  <SelectItem value="engagement">Parent Engagement</SelectItem>
                  <SelectItem value="financial">Financial</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Performance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Student Score</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">↑ 2.5% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Attendance</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89%</div>
              <p className="text-xs text-muted-foreground">↑ 1.2% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,240</div>
              <p className="text-xs text-muted-foreground">+12 new this month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Parent Engagement</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">↑ 3.1% from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Student Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-emerald-600" />
                Student Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Performance chart visualization</p>
                  <p className="text-sm text-gray-400 mt-1">Top performing students by average score</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Statistics Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-emerald-600" />
                Attendance Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Attendance distribution chart</p>
                  <p className="text-sm text-gray-400 mt-1">Monthly attendance trends</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Student Performance Details */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentPerformance.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium">{student.name}</h3>
                      <p className="text-sm text-gray-500">{student.class}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{student.avgScore}%</p>
                        <p className="text-xs text-gray-500">Avg. Score</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{student.attendance}%</p>
                        <p className="text-xs text-gray-500">Attendance</p>
                      </div>
                      <Badge variant="secondary">{student.subjects} subjects</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Teacher Performance Details */}
          <Card>
            <CardHeader>
              <CardTitle>Teacher Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teacherPerformance.map((teacher) => (
                  <div key={teacher.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium">{teacher.name}</h3>
                      <p className="text-sm text-gray-500">{teacher.subject}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{teacher.avgRating}</p>
                        <p className="text-xs text-gray-500">Avg. Rating</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{teacher.students}</p>
                        <p className="text-xs text-gray-500">Students</p>
                      </div>
                      <Badge variant="secondary">{teacher.classes} classes</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Attendance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attendanceStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{stat.month}</span>
                    <div className="flex items-center space-x-2 w-3/5">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-emerald-600 h-2 rounded-full" 
                          style={{ width: `${stat.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-12">{stat.attendance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Parent Engagement */}
          <Card>
            <CardHeader>
              <CardTitle>Parent Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {parentEngagement.map((parent) => (
                  <div key={parent.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium">{parent.name}</h3>
                      <p className="text-sm text-gray-500">
                        Last activity: {new Date(parent.lastActivity).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          parent.engagement === 'High' ? 'default' : 
                          parent.engagement === 'Medium' ? 'secondary' : 'destructive'
                        }
                      >
                        {parent.engagement}
                      </Badge>
                      <span className="text-sm text-gray-500">{parent.children} child</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminPortalLayout>
  );
};

export default ReportsAnalytics;