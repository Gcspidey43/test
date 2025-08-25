import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Video, 
  Clock, 
  Calendar,
  Users,
  Bell,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const LiveLectures = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [joinedClasses, setJoinedClasses] = useState<number[]>([]);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Mock data for live lectures
  const lectures = [
    {
      id: 1,
      subject: 'Mathematics',
      chapter: 'Algebra',
      title: 'Quadratic Equations',
      teacher: 'Dr. Smith',
      date: '2023-06-15',
      startTime: '10:00',
      endTime: '11:30',
      link: 'https://meet.google.com/abc-defg-hij',
      linkAvailable: true,
      attendees: 24,
    },
    {
      id: 2,
      subject: 'Physics',
      chapter: 'Mechanics',
      title: 'Newton\'s Laws of Motion',
      teacher: 'Prof. Johnson',
      date: '2023-06-15',
      startTime: '14:00',
      endTime: '15:30',
      link: '',
      linkAvailable: false,
      attendees: 28,
    },
    {
      id: 3,
      subject: 'Chemistry',
      chapter: 'Organic Chemistry',
      title: 'Hydrocarbons',
      teacher: 'Dr. Williams',
      date: '2023-06-16',
      startTime: '09:00',
      endTime: '10:30',
      link: '',
      linkAvailable: false,
      attendees: 26,
    },
    {
      id: 4,
      subject: 'Biology',
      chapter: 'Genetics',
      title: 'DNA Structure',
      teacher: 'Dr. Brown',
      date: '2023-06-16',
      startTime: '11:00',
      endTime: '12:30',
      link: '',
      linkAvailable: false,
      attendees: 30,
    },
  ];

  // Function to check if class is happening now
  const isClassHappening = (lecture: typeof lectures[0]) => {
    const lectureDate = new Date(`${lecture.date}T${lecture.startTime}`);
    const lectureEndDate = new Date(`${lecture.date}T${lecture.endTime}`);
    return currentTime >= lectureDate && currentTime <= lectureEndDate;
  };

  // Function to check if class link is available (5 minutes before start)
  const isLinkAvailable = (lecture: typeof lectures[0]) => {
    if (lecture.linkAvailable) return true;
    
    const lectureDate = new Date(`${lecture.date}T${lecture.startTime}`);
    const fiveMinutesBefore = new Date(lectureDate.getTime() - 5 * 60000);
    return currentTime >= fiveMinutesBefore && currentTime <= lectureDate;
  };

  // Function to join class
  const joinClass = (id: number, link: string) => {
    // In a real app, this would log attendance and open the link
    setJoinedClasses([...joinedClasses, id]);
    window.open(link, '_blank');
  };

  // Group lectures by date
  const groupedLectures = lectures.reduce((acc, lecture) => {
    if (!acc[lecture.date]) {
      acc[lecture.date] = [];
    }
    acc[lecture.date].push(lecture);
    return acc;
  }, {} as Record<string, typeof lectures>);

  return (
    <StudentPortalLayout title="Live Lectures">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Live Lectures</h2>
                <p className="text-gray-600">Join your live classes</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-emerald-600" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lectures.filter(l => l.date === currentTime.toISOString().split('T')[0]).length > 0 ? (
              <div className="space-y-4">
                {lectures
                  .filter(l => l.date === currentTime.toISOString().split('T')[0])
                  .map(lecture => {
                    const happeningNow = isClassHappening(lecture);
                    const linkAvailable = isLinkAvailable(lecture);
                    const hasJoined = joinedClasses.includes(lecture.id);
                    
                    return (
                      <div key={lecture.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            happeningNow 
                              ? 'bg-emerald-100' 
                              : linkAvailable 
                                ? 'bg-yellow-100' 
                                : 'bg-gray-100'
                          }`}>
                            {happeningNow ? (
                              <Video className={`h-6 w-6 ${
                                happeningNow ? 'text-emerald-600' : 'text-gray-500'
                              }`} />
                            ) : linkAvailable ? (
                              <AlertCircle className="h-6 w-6 text-yellow-600" />
                            ) : (
                              <Clock className="h-6 w-6 text-gray-500" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium">{lecture.title}</h4>
                            <p className="text-sm text-gray-500">{lecture.subject} - {lecture.chapter}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <div className="flex items-center text-sm text-gray-500">
                                <Clock className="h-4 w-4 mr-1" />
                                {lecture.startTime} - {lecture.endTime}
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <Users className="h-4 w-4 mr-1" />
                                {lecture.attendees} students
                              </div>
                              <span className="text-sm text-gray-500">by {lecture.teacher}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {happeningNow ? (
                            hasJoined ? (
                              <Badge variant="secondary">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Joined
                              </Badge>
                            ) : (
                              <Button onClick={() => joinClass(lecture.id, lecture.link)}>
                                <Video className="h-4 w-4 mr-2" />
                                Join Class
                              </Button>
                            )
                          ) : linkAvailable ? (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                              <AlertCircle className="h-4 w-4 mr-1" />
                              Link Available
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              Starts at {lecture.startTime}
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No classes scheduled for today</p>
            )}
          </CardContent>
        </Card>

        {/* Weekly Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-emerald-600" />
              Weekly Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(groupedLectures).map(([date, dateLectures]) => (
              <div key={date} className="mb-6 last:mb-0">
                <h3 className="text-lg font-semibold mb-3">
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </h3>
                <div className="space-y-3">
                  {dateLectures.map(lecture => (
                    <div key={lecture.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{lecture.title}</h4>
                        <p className="text-sm text-gray-500">{lecture.subject} - {lecture.chapter}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="h-4 w-4 mr-1" />
                            {lecture.startTime} - {lecture.endTime}
                          </div>
                          <span className="text-sm text-gray-500">by {lecture.teacher}</span>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {new Date(`${lecture.date}T${lecture.startTime}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default LiveLectures;