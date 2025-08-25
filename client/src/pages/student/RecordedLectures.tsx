import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  BookOpen, 
  Search, 
  Filter,
  Bookmark,
  Clock,
  CheckCircle,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const RecordedLectures = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [lectures, setLectures] = useState<any[]>([]);

  // Subjects for 9th and 10th class
  const subjects = [
    { id: 'physics', name: 'Physics' },
    { id: 'math', name: 'Math' },
    { id: 'english', name: 'English' },
    { id: 'urdu', name: 'Urdu' },
    { id: 'islamic-studies', name: 'Islamic Studies' },
    { id: 'tarjuma-quran', name: 'Tarjuma Quran' },
    { id: 'chemistry', name: 'Chemistry' },
    { id: 'bio', name: 'Bio' },
    { id: 'computer', name: 'Computer' },
    { id: 'pak-studies', name: 'Pak Studies' },
  ];

  // Chapters and topics for each subject
  const subjectChapters = {
    physics: [
      { 
        name: 'Chapter 1: Physical Quantities and Measurement', 
        topics: [
          'Introduction to Physics',
          'Physical Quantities',
          'International System of Units',
          'Significant Figures',
          'Scientific Notation'
        ]
      },
      { 
        name: 'Chapter 2: Kinematics', 
        topics: [
          'Rest and Motion',
          'Types of Motion',
          'Scalars and Vectors',
          'Distance and Displacement',
          'Speed and Velocity'
        ]
      },
      { 
        name: 'Chapter 3: Dynamics', 
        topics: [
          'Force, Inertia and Momentum',
          'Newton\'s Laws of Motion',
          'Mass and Weight',
          'Friction',
          'Centripetal Force'
        ]
      }
    ],
    math: [
      { 
        name: 'Chapter 1: Matrices and Determinants', 
        topics: [
          'Matrix Introduction',
          'Types of Matrices',
          'Addition and Subtraction of Matrices',
          'Multiplication of Matrices',
          'Determinants'
        ]
      },
      { 
        name: 'Chapter 2: Real and Complex Numbers', 
        topics: [
          'Real Numbers',
          'Properties of Real Numbers',
          'Radicals and Radicands',
          'Complex Numbers',
          'Properties of Complex Numbers'
        ]
      }
    ],
    english: [
      { 
        name: 'Chapter 1: The Hostile Witness', 
        topics: [
          'Summary of the Story',
          'Character Analysis',
          'Themes and Messages',
          'Language Points',
          'Grammar Practice'
        ]
      }
    ],
    chemistry: [
      { 
        name: 'Chapter 1: Fundamentals of Chemistry', 
        topics: [
          'Branches of Chemistry',
          'Molecular and Formula Mass',
          'Avogadro\'s Number',
          'Chemical Calculations',
          'Empirical and Molecular Formula'
        ]
      }
    ],
    bio: [
      { 
        name: 'Chapter 1: Introduction to Biology', 
        topics: [
          'What is Biology?',
          'Branches of Biology',
          'Biological Method',
          'Data Organization and Analysis',
          'Mathematics in Biology'
        ]
      }
    ]
  };

  // Mock lecture data
  const mockLectures = [
    {
      id: 1,
      subject: 'physics',
      chapter: 'Chapter 1: Physical Quantities and Measurement',
      topic: 'Introduction to Physics',
      title: 'Introduction to Physics - Basic Concepts',
      duration: '45:30',
      watched: 75,
      date: '2023-05-15',
      bookmarked: true,
    },
    {
      id: 2,
      subject: 'physics',
      chapter: 'Chapter 1: Physical Quantities and Measurement',
      topic: 'Physical Quantities',
      title: 'Understanding Physical Quantities',
      duration: '52:15',
      watched: 100,
      date: '2023-05-18',
      bookmarked: false,
    },
    {
      id: 3,
      subject: 'math',
      chapter: 'Chapter 1: Matrices and Determinants',
      topic: 'Matrix Introduction',
      title: 'Introduction to Matrices',
      duration: '48:20',
      watched: 30,
      date: '2023-05-20',
      bookmarked: true,
    },
    {
      id: 4,
      subject: 'chemistry',
      chapter: 'Chapter 1: Fundamentals of Chemistry',
      topic: 'Branches of Chemistry',
      title: 'Different Branches of Chemistry Explained',
      duration: '55:10',
      watched: 0,
      date: '2023-05-22',
      bookmarked: false,
    },
    {
      id: 5,
      subject: 'bio',
      chapter: 'Chapter 1: Introduction to Biology',
      topic: 'What is Biology?',
      title: 'Introduction to Biology and Its Importance',
      duration: '42:45',
      watched: 100,
      date: '2023-05-25',
      bookmarked: false,
    },
  ];

  useEffect(() => {
    // Simulate API call
    setLectures(mockLectures);
  }, []);

  // Filter lectures based on search and subject
  const filteredLectures = lectures.filter(lecture => {
    const matchesSearch = lecture.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lecture.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lecture.chapter.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || lecture.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // Group lectures by subject and chapter
  const groupedLectures = filteredLectures.reduce((acc, lecture) => {
    if (!acc[lecture.subject]) {
      acc[lecture.subject] = {};
    }
    if (!acc[lecture.subject][lecture.chapter]) {
      acc[lecture.subject][lecture.chapter] = [];
    }
    acc[lecture.subject][lecture.chapter].push(lecture);
    return acc;
  }, {} as Record<string, Record<string, typeof mockLectures>>);

  const toggleBookmark = (id: number) => {
    // In a real app, this would update the backend
    console.log(`Toggled bookmark for lecture ${id}`);
  };

  const playLecture = (id: number) => {
    // In a real app, this would open the video player
    console.log(`Playing lecture ${id}`);
  };

  const toggleChapter = (chapterKey: string) => {
    setExpandedChapters(prev => ({
      ...prev,
      [chapterKey]: !prev[chapterKey]
    }));
  };

  return (
    <StudentPortalLayout title="Recorded Lectures">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Recorded Lectures</h2>
                <p className="text-gray-600">Access your recorded classes anytime</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  {filteredLectures.length} Videos
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search topics or chapters..."
                  className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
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

        {/* Subject Cards */}
        {subjects
          .filter(subject => selectedSubject === 'all' || subject.id === selectedSubject)
          .map(subject => (
            <Card key={subject.id}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-emerald-600" />
                  {subject.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {subjectChapters[subject.id as keyof typeof subjectChapters] ? (
                  <div className="space-y-4">
                    {subjectChapters[subject.id as keyof typeof subjectChapters].map((chapter, chapterIndex) => {
                      const chapterKey = `${subject.id}-${chapterIndex}`;
                      const isExpanded = expandedChapters[chapterKey];
                      const chapterLectures = groupedLectures[subject.id]?.[chapter.name] || [];
                      
                      return (
                        <div key={chapterIndex} className="border rounded-lg">
                          <div 
                            className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
                            onClick={() => toggleChapter(chapterKey)}
                          >
                            <div className="flex items-center">
                              {isExpanded ? (
                                <ChevronDown className="h-5 w-5 text-gray-500 mr-2" />
                              ) : (
                                <ChevronRight className="h-5 w-5 text-gray-500 mr-2" />
                              )}
                              <h3 className="font-medium">{chapter.name}</h3>
                              <Badge variant="secondary" className="ml-2">
                                {chapterLectures.length} videos
                              </Badge>
                            </div>
                          </div>
                          
                          {isExpanded && (
                            <div className="px-4 pb-4">
                              {chapterLectures.length > 0 ? (
                                <div className="space-y-3">
                                  {chapterLectures.map((lecture: any) => (
                                    <div key={lecture.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                      <div className="flex items-center space-x-4">
                                        <div className="relative">
                                          <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center">
                                            <Play className="h-6 w-6 text-emerald-600" />
                                          </div>
                                          {lecture.watched === 100 && (
                                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                                              <CheckCircle className="h-4 w-4 text-white" />
                                            </div>
                                          )}
                                        </div>
                                        <div>
                                          <h4 className="font-medium">{lecture.title}</h4>
                                          <p className="text-sm text-gray-500">{lecture.topic}</p>
                                          <div className="flex items-center space-x-4 mt-1">
                                            <div className="flex items-center text-sm text-gray-500">
                                              <Clock className="h-4 w-4 mr-1" />
                                              {lecture.duration}
                                            </div>
                                            <span className="text-sm text-gray-500">{lecture.date}</span>
                                          </div>
                                          <div className="mt-2">
                                            <div className="flex items-center space-x-2">
                                              <span className="text-sm text-gray-500">Progress:</span>
                                              <Progress value={lecture.watched} className="w-32 h-2" />
                                              <span className="text-sm text-gray-500">{lecture.watched}%</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Button
                                          variant="outline"
                                          size="icon"
                                          onClick={() => toggleBookmark(lecture.id)}
                                        >
                                          <Bookmark 
                                            className={`h-4 w-4 ${lecture.bookmarked ? 'fill-current text-emerald-600' : ''}`} 
                                          />
                                        </Button>
                                        <Button onClick={() => playLecture(lecture.id)}>
                                          <Play className="h-4 w-4 mr-2" />
                                          Play
                                        </Button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-gray-500 text-center py-4">No lectures available for this chapter</p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500">No chapters available for this subject</p>
                )}
              </CardContent>
            </Card>
          ))}

        {filteredLectures.length === 0 && selectedSubject !== 'all' && (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-500">No lectures found matching your criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </StudentPortalLayout>
  );
};

export default RecordedLectures;