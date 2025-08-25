import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  UserCheck, 
  TrendingUp, 
  Award,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const AttendanceOverview = () => {
  const [attendanceData, setAttendanceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [kycStatus, setKycStatus] = useState<'completed' | 'pending'>('pending');

  // Mock attendance data
  const mockAttendanceData = {
    overallAttendance: 85,
    subjectAttendance: [
      { subject: 'Math', attendance: 90, total: 20, present: 18 },
      { subject: 'Physics', attendance: 80, total: 15, present: 12 },
      { subject: 'Chemistry', attendance: 75, total: 16, present: 12 },
      { subject: 'Bio', attendance: 95, total: 20, present: 19 },
      { subject: 'English', attendance: 88, total: 18, present: 16 },
    ],
    monthlyAttendance: [
      { month: 'January', attendance: 80 },
      { month: 'February', attendance: 85 },
      { month: 'March', attendance: 90 },
      { month: 'April', attendance: 88 },
      { month: 'May', attendance: 85 },
      { month: 'June', attendance: 82 },
    ],
    recentAttendance: [
      { date: '2023-06-15', subject: 'Math', status: 'present' },
      { date: '2023-06-14', subject: 'Physics', status: 'present' },
      { date: '2023-06-13', subject: 'Chemistry', status: 'absent' },
      { date: '2023-06-12', subject: 'Bio', status: 'present' },
      { date: '2023-06-11', subject: 'Math', status: 'present' },
      { date: '2023-06-10', subject: 'English', status: 'present' },
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAttendanceData(mockAttendanceData);
      // Check if KYC is completed (in a real app, this would come from the backend)
      setKycStatus('completed'); // For demo purposes, assume KYC is completed
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <StudentPortalLayout title="Attendance Overview">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </StudentPortalLayout>
    );
  }

  return (
    <StudentPortalLayout title="Attendance Overview">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Attendance Overview</h2>
                <p className="text-gray-600">Track your attendance and participation</p>
              </div>
              <div className="mt-4 md:mt-0 flex space-x-2">
                <Badge 
                  variant={kycStatus === 'completed' ? 'secondary' : 'destructive'}
                  className="text-lg py-2 px-4"
                >
                  {kycStatus === 'completed' ? 'KYC Completed' : 'KYC Pending'}
                </Badge>
                {kycStatus === 'pending' && (
                  <Button onClick={() => window.location.href = '/student/face-kyc'}>
                    <UserCheck className="h-4 w-4 mr-2" />
                    Complete KYC
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overall Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-emerald-600" />
              Overall Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-emerald-600">{attendanceData?.overallAttendance || 0}%</div>
                <p className="text-gray-500">Attendance Rate</p>
              </div>
              <div className="w-32">
                <Progress value={attendanceData?.overallAttendance || 0} className="h-4" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject-wise Attendance */}
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceData?.subjectAttendance.map((subject: any, index: number) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{subject.subject}</h3>
                      <Badge variant="secondary">{subject.attendance}%</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={subject.attendance} className="flex-1 h-2" />
                      <span className="text-sm text-gray-500">
                        {subject.present}/{subject.total}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attendanceData?.monthlyAttendance.map((month: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-600">{month.month}</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={month.attendance} className="w-32 h-2" />
                      <span className="text-sm font-medium">{month.attendance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-emerald-600" />
              Recent Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceData?.recentAttendance.map((attendance: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{attendance.subject}</h4>
                    <p className="text-sm text-gray-500">
                      {new Date(attendance.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge 
                    variant={attendance.status === 'present' ? 'secondary' : 'destructive'}
                    className="flex items-center"
                  >
                    {attendance.status === 'present' ? (
                      <CheckCircle className="h-4 w-4 mr-1" />
                    ) : (
                      <XCircle className="h-4 w-4 mr-1" />
                    )}
                    {attendance.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2 text-emerald-600" />
              Attendance Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">
                  {attendanceData?.recentAttendance.filter((a: any) => a.status === 'present').length || 0}
                </div>
                <p className="text-gray-500">Classes Attended</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {Math.round((attendanceData?.recentAttendance.filter((a: any) => a.status === 'present').length / 
                    (attendanceData?.recentAttendance.length || 1)) * 100) || 0}%
                </div>
                <p className="text-gray-500">Attendance Rate</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">
                  {attendanceData?.recentAttendance.filter((a: any) => a.status === 'absent').length || 0}
                </div>
                <p className="text-gray-500">Classes Missed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default AttendanceOverview;