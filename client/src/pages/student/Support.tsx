import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { 
  HelpCircle, 
  MessageCircle, 
  Paperclip, 
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  User
} from 'lucide-react';
import StudentPortalLayout from '@/components/StudentPortalLayout';

const Support = () => {
  const [tickets, setTickets] = useState([
    {
      id: 1,
      subject: 'Technical Issue',
      description: 'Unable to access recorded lectures',
      status: 'open',
      priority: 'high',
      date: '2023-06-15',
      replies: 2,
    },
    {
      id: 2,
      subject: 'Academic Query',
      description: 'Need clarification on Trigonometry assignment',
      status: 'resolved',
      priority: 'medium',
      date: '2023-06-10',
      replies: 1,
    },
  ]);
  
  const [newTicket, setNewTicket] = useState({
    subject: '',
    description: '',
    priority: 'medium',
    attachment: null as File | null,
  });
  
  const [attachmentName, setAttachmentName] = useState('');

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicket.subject || !newTicket.description) return;
    
    const ticket = {
      id: tickets.length + 1,
      subject: newTicket.subject,
      description: newTicket.description,
      status: 'open',
      priority: newTicket.priority,
      date: new Date().toISOString().split('T')[0],
      replies: 0,
    };
    
    setTickets([ticket, ...tickets]);
    setNewTicket({
      subject: '',
      description: '',
      priority: 'medium',
      attachment: null,
    });
    setAttachmentName('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewTicket({
        ...newTicket,
        attachment: e.target.files[0],
      });
      setAttachmentName(e.target.files[0].name);
    }
  };

  const viewTicket = (id: number) => {
    // In a real app, this would open the ticket details
    console.log(`Viewing ticket ${id}`);
  };

  return (
    <StudentPortalLayout title="Support">
      <div className="space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Support Center</h2>
                <p className="text-gray-600">Get help with technical issues, academic queries, and more</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  {tickets.filter(t => t.status === 'open').length} Open Tickets
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Raise New Ticket */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HelpCircle className="h-5 w-5 mr-2 text-emerald-600" />
                  Raise New Ticket
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitTicket} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <Input
                      type="text"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <Textarea
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                      placeholder="Please provide detailed information about your issue"
                      rows={4}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Priority
                    </label>
                    <select
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({...newTicket, priority: e.target.value as any})}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Attach File
                    </label>
                    <div className="flex items-center space-x-2">
                      <Input
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                      >
                        {attachmentName || 'Choose file...'}
                      </label>
                      <Button variant="outline" size="icon" asChild>
                        <label htmlFor="file-upload">
                          <Paperclip className="h-4 w-4" />
                        </label>
                      </Button>
                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Ticket
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Ticket List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2 text-emerald-600" />
                  Your Tickets
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tickets.length > 0 ? (
                  <div className="space-y-4">
                    {tickets.map(ticket => (
                      <div key={ticket.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">{ticket.subject}</h3>
                            <p className="text-sm text-gray-500 mt-1">{ticket.description}</p>
                          </div>
                          <Badge 
                            variant={
                              ticket.status === 'open' 
                                ? 'destructive' 
                                : ticket.status === 'resolved' 
                                  ? 'secondary' 
                                  : 'outline'
                            }
                          >
                            {ticket.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              {ticket.date}
                            </div>
                            <Badge 
                              variant={
                                ticket.priority === 'high' || ticket.priority === 'urgent' 
                                  ? 'destructive' 
                                  : ticket.priority === 'medium' 
                                    ? 'secondary' 
                                    : 'outline'
                              }
                            >
                              {ticket.priority}
                            </Badge>
                            {ticket.replies > 0 && (
                              <div className="flex items-center text-sm text-gray-500">
                                <MessageCircle className="h-4 w-4 mr-1" />
                                {ticket.replies} replies
                              </div>
                            )}
                          </div>
                          
                          <Button variant="outline" size="sm" onClick={() => viewTicket(ticket.id)}>
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No tickets found</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium">How do I access recorded lectures?</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Go to the "Recorded Lectures" section in your dashboard. All lectures are organized 
                  by subject and chapter for easy access.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium">What should I do if I miss a live class?</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Don't worry! All live classes are recorded and made available in the "Recorded Lectures" 
                  section within 24 hours of the class.
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium">How can I improve my grades?</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Regular attendance, completing assignments on time, and practicing with quizzes 
                  can significantly improve your performance. You can also raise a support ticket 
                  for personalized academic guidance.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentPortalLayout>
  );
};

export default Support;