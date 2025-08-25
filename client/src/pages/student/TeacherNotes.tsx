import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  BookOpen, 
  Search, 
  Download,
  Eye,
  Bookmark,
  Share2
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const TeacherNotes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [bookmarkedNotes, setBookmarkedNotes] = useState<number[]>([]);

  // Mock data for teacher notes
  const subjects = [
    { id: 'math', name: 'Mathematics' },
    { id: 'physics', name: 'Physics' },
    { id: 'chemistry', name: 'Chemistry' },
    { id: 'biology', name: 'Biology' },
  ];

  const notes = [
    {
      id: 1,
      title: 'Algebra Formulas',
      subject: 'math',
      chapter: 'Chapter 1',
      type: 'PDF',
      pages: 12,
      date: '2023-05-15',
      bookmarked: true,
    },
    {
      id: 2,
      title: 'Trigonometry Identities',
      subject: 'math',
      chapter: 'Chapter 2',
      type: 'Google Drive',
      pages: 8,
      date: '2023-05-18',
      bookmarked: false,
    },
    {
      id: 3,
      title: 'Newton\'s Laws Summary',
      subject: 'physics',
      chapter: 'Chapter 1',
      type: 'PDF',
      pages: 6,
      date: '2023-05-20',
      bookmarked: true,
    },
    {
      id: 4,
      title: 'Thermodynamics Equations',
      subject: 'physics',
      chapter: 'Chapter 2',
      type: 'Google Drive',
      pages: 10,
      date: '2023-05-22',
      bookmarked: false,
    },
    {
      id: 5,
      title: 'Chemical Reactions Notes',
      subject: 'chemistry',
      chapter: 'Chapter 1',
      type: 'PDF',
      pages: 15,
      date: '2023-05-25',
      bookmarked: false,
    },
  ];

  // Filter notes based on search and filters
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.chapter.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // Group notes by subject and chapter
  const groupedNotes = filteredNotes.reduce((acc, note) => {
    const subject = subjects.find(s => s.id === note.subject)?.name || note.subject;
    if (!acc[subject]) {
      acc[subject] = {};
    }
    if (!acc[subject][note.chapter]) {
      acc[subject][note.chapter] = [];
    }
    acc[subject][note.chapter].push(note);
    return acc;
  }, {} as Record<string, Record<string, typeof notes>>);

  const toggleBookmark = (id: number) => {
    if (bookmarkedNotes.includes(id)) {
      setBookmarkedNotes(bookmarkedNotes.filter(noteId => noteId !== id));
    } else {
      setBookmarkedNotes([...bookmarkedNotes, id]);
    }
  };

  const viewNote = (id: number, type: string) => {
    // In a real app, this would open the PDF viewer or Google Drive link
    console.log(`Viewing ${type} note ${id}`);
  };

  const shareNote = (id: number) => {
    // In a real app, this would handle sharing within the platform
    console.log(`Sharing note ${id}`);
  };

  return (
    <StudentPortalLayout title="Teacher Notes">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Teacher Notes</h2>
                <p className="text-gray-600">Access your teacher's notes and resources</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  {filteredNotes.length} Documents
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
                  placeholder="Search notes..."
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

        {/* Notes organized by subject and chapter */}
        {Object.entries(groupedNotes).map(([subject, chapters]) => (
          <div key={subject} className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-emerald-600" />
              {subject}
            </h3>
            {Object.entries(chapters).map(([chapter, chapterNotes]) => (
              <Card key={chapter}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <span className="text-lg">{chapter}</span>
                    <Badge variant="secondary" className="ml-2">
                      {chapterNotes.length} documents
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {chapterNotes.map(note => (
                      <div key={note.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <FileText className="h-6 w-6 text-emerald-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">{note.title}</h4>
                            <div className="flex items-center space-x-4 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {note.type}
                              </Badge>
                              <span className="text-sm text-gray-500">{note.pages} pages</span>
                              <span className="text-sm text-gray-500">{note.date}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => toggleBookmark(note.id)}
                          >
                            <Bookmark 
                              className={`h-4 w-4 ${note.bookmarked || bookmarkedNotes.includes(note.id) ? 'fill-current text-emerald-600' : ''}`} 
                            />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => shareNote(note.id)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button onClick={() => viewNote(note.id, note.type)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ))}

        {filteredNotes.length === 0 && (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-500">No notes found matching your criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </StudentPortalLayout>
  );
};

export default TeacherNotes;