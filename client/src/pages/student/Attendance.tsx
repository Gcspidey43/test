import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  UserCheck, 
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const Attendance = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [kycStatus, setKycStatus] = useState<'completed' | 'pending'>('completed');
  const [attendanceStatus, setAttendanceStatus] = useState<'not-started' | 'in-progress' | 'completed'>('not-started');
  const [cameraActive, setCameraActive] = useState(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock class schedule
  const todaysClasses = [
    {
      id: 1,
      subject: 'Mathematics',
      chapter: 'Algebra',
      teacher: 'Dr. Smith',
      startTime: '09:00',
      endTime: '10:30',
      status: 'upcoming',
    },
    {
      id: 2,
      subject: 'Physics',
      chapter: 'Mechanics',
      teacher: 'Prof. Johnson',
      startTime: '11:00',
      endTime: '12:30',
      status: 'in-progress',
    },
    {
      id: 3,
      subject: 'Chemistry',
      chapter: 'Organic Chemistry',
      teacher: 'Dr. Williams',
      startTime: '14:00',
      endTime: '15:30',
      status: 'upcoming',
    },
  ];

  const startAttendance = () => {
    setAttendanceStatus('in-progress');
    setCameraActive(true);
  };

  const markAttendance = () => {
    // In a real app, this would process the facial recognition
    console.log('Marking attendance with facial recognition...');
    setTimeout(() => {
      setAttendanceStatus('completed');
      setCameraActive(false);
    }, 2000);
  };

  const getCurrentClass = () => {
    return todaysClasses.find(classItem => classItem.status === 'in-progress');
  };

  const currentClass = getCurrentClass();

  return (
    <StudentPortalLayout title="Mark Attendance">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Mark Attendance</h2>
                <p className="text-gray-600">Use facial recognition to mark your attendance</p>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-800">
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="text-gray-500">
                    {currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KYC Status */}
        {kycStatus === 'pending' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-600">
                <AlertCircle className="h-5 w-5 mr-2" />
                KYC Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Please complete your Face KYC to enable facial recognition attendance tracking.
              </p>
              <Button onClick={() => window.location.href = '/student/face-kyc'}>
                <UserCheck className="h-4 w-4 mr-2" />
                Complete Face KYC
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Current Class */}
        {currentClass && attendanceStatus !== 'completed' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-blue-600">
                <Clock className="h-5 w-5 mr-2" />
                Current Class in Session
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Class Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{currentClass.subject}</h3>
                  <p className="text-gray-600 mb-4">{currentClass.chapter}</p>
                  
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center">
                      <UserCheck className="h-4 w-4 mr-2 text-gray-500" />
                      <span>Teacher: {currentClass.teacher}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-gray-500" />
                      <span>Time: {currentClass.startTime} - {currentClass.endTime}</span>
                    </div>
                  </div>

                  {attendanceStatus === 'not-started' && (
                    <div className="mt-6">
                      <Button onClick={startAttendance} size="lg">
                        <Camera className="h-4 w-4 mr-2" />
                        Start Attendance
                      </Button>
                    </div>
                  )}
                </div>

                {/* Camera Preview */}
                <div>
                  {attendanceStatus === 'in-progress' ? (
                    <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center relative">
                      {cameraActive ? (
                        <div className="text-white text-center">
                          <div className="w-16 h-16 border-4 border-white rounded-full animate-ping mx-auto mb-4"></div>
                          <p>Camera Active - Position your face in the frame</p>
                        </div>
                      ) : (
                        <div className="text-gray-400 text-center">
                          <Camera className="h-16 w-16 mx-auto mb-4" />
                          <p>Camera Initializing...</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-gray-200 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">Camera will activate when you start attendance</p>
                      </div>
                    </div>
                  )}

                  {attendanceStatus === 'in-progress' && (
                    <div className="mt-4">
                      <Button onClick={markAttendance} size="lg" className="w-full">
                        <UserCheck className="h-4 w-4 mr-2" />
                        Mark Attendance
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Attendance Success */}
        {attendanceStatus === 'completed' && currentClass && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                Attendance Marked Successfully
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Attendance Recorded!</h3>
                <p className="text-gray-600 mb-2">
                  Your attendance for <strong>{currentClass.subject}</strong> has been successfully recorded.
                </p>
                <p className="text-gray-500 text-sm mb-6">
                  Recorded at {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                <Button onClick={() => window.location.href = '/student/attendance-overview'}>
                  <UserCheck className="h-4 w-4 mr-2" />
                  View Attendance Overview
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Current Class */}
        {!currentClass && attendanceStatus !== 'completed' && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Class in Session</h3>
              <p className="text-gray-600 mb-6">
                There are no classes currently in session. Check back during class hours.
              </p>
              <Button onClick={() => window.location.href = '/student/attendance-overview'}>
                <UserCheck className="h-4 w-4 mr-2" />
                View Attendance Overview
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysClasses.map((classItem) => (
                <div key={classItem.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{classItem.subject}</h4>
                    <p className="text-sm text-gray-500">{classItem.chapter}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {classItem.startTime} - {classItem.endTime}
                      </div>
                      <span className="text-sm text-gray-500">by {classItem.teacher}</span>
                    </div>
                  </div>
                  <Badge 
                    variant={
                      classItem.status === 'in-progress' 
                        ? 'default' 
                        : classItem.status === 'completed' 
                          ? 'secondary' 
                          : 'outline'
                    }
                  >
                    {classItem.status === 'in-progress' ? 'In Progress' : 
                     classItem.status === 'completed' ? 'Completed' : 'Upcoming'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default Attendance;