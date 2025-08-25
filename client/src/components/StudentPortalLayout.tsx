import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  FileText, 
  BarChart3, 
  CreditCard, 
  Bell, 
  Settings,
  Menu,
  X,
  User,
  LogOut,
  Shield,
  Video,
  Clock,
  Award,
  HelpCircle,
  ChevronDown,
  Search,
  Home,
  UserCheck,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { USER_ROLES } from '@/../../shared/constants';

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'alert' | 'success';
  link?: string;
}

interface StudentPortalLayoutProps {
  children: React.ReactNode;
  title: string;
}

const StudentPortalLayout = ({ children, title }: StudentPortalLayoutProps) => {
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Assignment Posted',
      message: 'Mathematics assignment for Chapter 5 is now available',
      time: '2 hours ago',
      read: false,
      type: 'info',
      link: '/dashboard'
    },
    {
      id: 2,
      title: 'Class Reminder',
      message: 'Physics class starts in 30 minutes',
      time: '1 hour ago',
      read: false,
      type: 'alert',
      link: '/student/live-lectures'
    },
    {
      id: 3,
      title: 'Grade Updated',
      message: 'Your Chemistry quiz results are now available',
      time: '3 hours ago',
      read: true,
      type: 'success',
      link: '/student/results'
    },
    {
      id: 4,
      title: 'New Recorded Lecture',
      message: 'Chemistry lecture on Organic Chemistry is now available',
      time: '5 hours ago',
      read: false,
      type: 'info',
      link: '/student/recorded-lectures'
    },
    {
      id: 5,
      title: 'Attendance Reminder',
      message: 'Don\'t forget to mark your attendance for today\'s classes',
      time: '1 day ago',
      read: true,
      type: 'alert',
      link: '/student/attendance'
    }
  ]);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Recorded Lectures', href: '/student/recorded-lectures', icon: Video },
    { name: 'Live Lectures', href: '/student/live-lectures', icon: Clock },
    { name: 'Teacher Notes', href: '/student/notes', icon: FileText },
    { name: 'Attendance', href: '/student/attendance', icon: Calendar },
    { name: 'Results', href: '/student/results', icon: Award },
    { name: 'Support', href: '/student/support', icon: HelpCircle },
  ];

  const handleLogout = async () => {
    try {
      // Use the signOut function from AuthContext
      await signOut();
      // Redirect to sign in page
      window.location.href = '/signin';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.link) {
      setLocation(notification.link);
      setNotificationsOpen(false);
    }
  };

  const viewAllNotifications = () => {
    // For now, we'll just close the dropdown
    // In a more advanced implementation, this could navigate to a dedicated notifications page
    setNotificationsOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`bg-white shadow-md transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              {sidebarOpen && (
                <span className="ml-2 text-xl font-bold text-gray-800 whitespace-nowrap overflow-hidden">
                  StudyWise
                </span>
              )}
            </div>
            <div className="flex-shrink-0">
              <Button 
                variant="ghost" 
                size="icon"
                className="-m-2 p-2 rounded-full"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <li key={item.name}>
                    <Link href={item.href}>
                      <div className={`flex items-center rounded-lg px-3 py-2 cursor-pointer transition-colors ${
                        isActive 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}>
                        <Icon className="h-5 w-5" />
                        {sidebarOpen && (
                          <span className="ml-3 font-medium">{item.name}</span>
                        )}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-emerald-600" />
              </div>
              {sidebarOpen && (
                <div className="ml-3 min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {getAuthData()?.user?.name || 'Student'}
                  </p>
                  <div className="flex-shrink-0">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="-ml-2 p-1 rounded-full text-xs text-gray-500 hover:text-gray-700"
                      onClick={handleLogout}
                    >
                      Sign out
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm relative">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notifications Dropdown */}
              <div className="relative flex-shrink-0">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="-m-2 p-2 rounded-full"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                >
                  <Bell className="h-5 w-5 text-gray-500" />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </Button>
                
                {/* Notifications Dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50">
                    <div className="p-4 border-b">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Notifications</h3>
                        <div className="flex space-x-2">
                          {unreadNotifications > 0 && (
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-6 text-xs"
                              onClick={markAllAsRead}
                            >
                              Mark all as read
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={() => setNotificationsOpen(false)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        <div className="divide-y">
                          {notifications.map((notification) => (
                            <div 
                              key={notification.id} 
                              className={`p-4 hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
                              onClick={() => handleNotificationClick(notification)}
                            >
                              <div className="flex items-start">
                                <div className="flex-shrink-0 mt-1">
                                  {notification.type === 'alert' ? (
                                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                                  ) : notification.type === 'success' ? (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                  ) : (
                                    <Info className="h-5 w-5 text-blue-500" />
                                  )}
                                </div>
                                <div className="ml-3 flex-1">
                                  <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                                  <p className="text-sm text-gray-500 mt-1">{notification.message}</p>
                                  <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                                </div>
                                {!notification.read && (
                                  <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                )}
                              </div>
                              {notification.link && (
                                <div className="ml-8 mt-2 flex items-center text-xs text-blue-600">
                                  <ExternalLink className="h-3 w-3 mr-1" />
                                  Go to page
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center">
                          <Bell className="h-12 w-12 text-gray-300 mx-auto" />
                          <p className="mt-2 text-gray-500">No notifications</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4 border-t text-center">
                      <Button variant="ghost" size="sm" onClick={viewAllNotifications}>
                        View all notifications
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="-m-2 p-2 rounded-full"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5 text-gray-500" />
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentPortalLayout;