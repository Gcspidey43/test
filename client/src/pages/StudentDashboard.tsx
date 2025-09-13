import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Trophy, 
  Users, 
  Monitor, 
  Play, 
  FileText, 
  Bell, 
  RefreshCw
} from 'lucide-react';
import { useComponentPerformance } from '@/lib/adminPerformanceMonitor';
import { studentApi, clearRoleCache } from '@/lib/supabaseApi'; // Use consolidated API
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabaseClient';

// Simple in-memory cache with TTL
class InMemoryCache {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private defaultTTL: number = 10 * 60 * 1000; // 10 minutes

  set(key: string, data: any, ttl?: number) {
    const expiration = ttl !== undefined ? ttl : this.defaultTTL;
    this.cache.set(key, {
      data,
      timestamp: Date.now() + expiration
    });
  }

  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;

    // Check if item has expired
    if (Date.now() > item.timestamp) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  clear() {
    this.cache.clear();
  }

  delete(key: string) {
    this.cache.delete(key);
  }
}

const dashboardCache = new InMemoryCache();

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [sectionsLoading, setSectionsLoading] = useState({
    stats: true,
    classes: true,
    exams: true,
    announcements: true
  });
  
  const subscriptionRef = useRef<any>(null);
  
  // Initialize performance monitoring
  const performance = useComponentPerformance('StudentDashboard');

  // Memoized fetch function to prevent unnecessary re-renders
  const fetchData = useCallback(async (isRefresh = false) => {
    try {
      if (!isRefresh) {
        setLoading(true);
      }
      setError(null);
      
      // Check cache first for dashboard data
      const cacheKey = 'student_dashboard_main';
      const cachedData = dashboardCache.get(cacheKey);
      let dashboardRes;
      
      if (cachedData && !isRefresh) {
        dashboardRes = cachedData;
      } else {
        // Fetch only essential dashboard data first
        dashboardRes = await studentApi.getDashboard();
        // Cache the result for 5 minutes
        dashboardCache.set(cacheKey, dashboardRes, 5 * 60 * 1000);
      }
      
      // Process dashboard data
      if (dashboardRes?.student) {
        setDashboardData(dashboardRes.student);
        // Update stats loading state
        setSectionsLoading(prev => ({ ...prev, stats: false }));
      }

      if (!isRefresh) {
        setLoading(false);
      }
      
      // Fetch additional data in parallel after essential data is loaded
      try {
        // Check cache for each section
        const classesCacheKey = 'student_dashboard_classes';
        const examsCacheKey = 'student_dashboard_exams';
        const announcementsCacheKey = 'student_dashboard_announcements';
        
        const cachedClasses = dashboardCache.get(classesCacheKey);
        const cachedExams = dashboardCache.get(examsCacheKey);
        const cachedAnnouncements = dashboardCache.get(announcementsCacheKey);
        
        // Only fetch data that's not cached
        const fetchPromises: Array<Promise<any>> = [];
        const promiseKeys: string[] = [];
        
        if (!cachedClasses || isRefresh) {
          fetchPromises.push(studentApi.getClasses());
          promiseKeys.push('classes');
        }
        
        if (!cachedExams || isRefresh) {
          fetchPromises.push(studentApi.getExams());
          promiseKeys.push('exams');
        }
        
        if (!cachedAnnouncements || isRefresh) {
          fetchPromises.push(studentApi.getAnnouncements());
          promiseKeys.push('announcements');
        }
        
        // Fetch all data in parallel
        if (fetchPromises.length > 0) {
          const results = await Promise.all(fetchPromises);
          
          let classesData = cachedClasses || [];
          let examsData = cachedExams || [];
          let announcementsData = cachedAnnouncements || [];
          
          // Process results
          results.forEach((data, index) => {
            const key = promiseKeys[index];
            switch (key) {
              case 'classes':
                classesData = data;
                // Cache for 10 minutes
                dashboardCache.set(classesCacheKey, classesData, 10 * 60 * 1000);
                setSectionsLoading(prev => ({ ...prev, classes: false }));
                break;
              case 'exams':
                examsData = data;
                // Cache for 10 minutes
                dashboardCache.set(examsCacheKey, examsData, 10 * 60 * 1000);
                setSectionsLoading(prev => ({ ...prev, exams: false }));
                break;
              case 'announcements':
                announcementsData = data;
                // Cache for 15 minutes
                dashboardCache.set(announcementsCacheKey, announcementsData, 15 * 60 * 1000);
                setSectionsLoading(prev => ({ ...prev, announcements: false }));
                break;
            }
          });
          
          // Update dashboard data with the fetched additional data
          setDashboardData(prevData => ({
            ...prevData,
            upcomingClasses: classesData || [],
            upcomingExams: examsData || [],
            latestAnnouncements: announcementsData || []
          }));
        } else {
          // All data was cached, update loading states
          setSectionsLoading(prev => ({ 
            ...prev, 
            classes: false, 
            exams: false, 
            announcements: false 
          }));
          
          // Update dashboard data with cached data
          setDashboardData(prevData => ({
            ...prevData,
            upcomingClasses: cachedClasses || [],
            upcomingExams: cachedExams || [],
            latestAnnouncements: cachedAnnouncements || []
          }));
        }
      } catch (err) {
        console.error('Error fetching additional dashboard data:', err);
        // Set all sections as loaded even if there was an error
        setSectionsLoading(prev => ({ 
          ...prev, 
          classes: false, 
          exams: false, 
          announcements: false 
        }));
      }
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please try again later.');
      if (!isRefresh) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    performance.startTiming('Dashboard Data Fetch');
    fetchData();
    setupRealTimeSubscriptions();
    
    // Cleanup function to unsubscribe when component unmounts
    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe();
      }
    };
  }, [fetchData]);

  const setupRealTimeSubscriptions = () => {
    // Clean up existing subscription if any
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
    }
    
    // Subscribe to changes in student_subjects table
    subscriptionRef.current = supabase
      .channel('student-dashboard-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'student_subjects'
        },
        () => {
          // Refresh classes data when a new enrollment is added
          handleRefresh();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'student_subjects'
        },
        () => {
          // Refresh classes data when an enrollment is removed
          handleRefresh();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'subjects'
        },
        () => {
          // Refresh classes data when subject information is updated
          handleRefresh();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'subjects'
        },
        () => {
          // Refresh classes data when a new subject is added (in case student gets enrolled)
          handleRefresh();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'results'
        },
        () => {
          // Refresh grades data when results are updated
          handleRefresh();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'announcements'
        },
        () => {
          // Refresh announcements when new ones are added
          handleRefresh();
        }
      )
      .subscribe();
  };

  // Function to refresh data
  const handleRefresh = async () => {
    try {
      performance.startTiming('Dashboard Refresh');
      setRefreshing(true);
      // Clear cache before refreshing
      dashboardCache.clear();
      await fetchData(true); // Pass true to indicate refresh
      performance.endTiming('Dashboard Refresh');
    } catch (err: any) {
      setError('Failed to refresh dashboard data: ' + (err.message || 'Unknown error'));
      console.error('Error refreshing dashboard data:', err);
      performance.endTiming('Dashboard Refresh');
    } finally {
      setRefreshing(false);
    }
  };

  // Function to render a loading skeleton for a section
  const renderLoadingSkeleton = (count = 3) => (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
            <div>
              <div className="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
              <div className="h-3 bg-gray-200 rounded w-16 animate-pulse"></div>
            </div>
          </div>
          <div className="h-8 w-20 bg-gray-200 rounded animate-pulse"></div>
        </div>
      ))}
    </div>
  );

  // Memoize the dashboard content to prevent unnecessary re-renders
  const dashboardContent = useMemo(() => {
    if (loading && !dashboardData) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="text-red-500 font-medium">{error}</div>
            <button 
              className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg"
              onClick={handleRefresh}
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    if (!dashboardData) {
      return (
        <div className="flex justify-center items-center h-64">
          <div>No data available</div>
        </div>
      );
    }

    const { name, subjects, averageGrade, attendance, upcomingClasses = [], upcomingExams = [], latestAnnouncements = [] } = dashboardData || {};

    return (
      <div className="space-y-6">
        {/* Welcome card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Welcome back, {name || 'Student'}!</h2>
                  <p className="text-gray-600">Here's your learning overview</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {sectionsLoading.stats ? (
                <div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                <>
                  <div className="text-2xl font-bold">{averageGrade || 0}%</div>
                  <p className="text-xs text-muted-foreground">Overall performance</p>
                </>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {sectionsLoading.stats ? (
                <div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                <>
                  <div className="text-2xl font-bold">{attendance || 0}%</div>
                  <p className="text-xs text-muted-foreground">This semester</p>
                </>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Subjects</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {sectionsLoading.stats ? (
                <div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                <>
                  <div className="text-2xl font-bold">{subjects?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">Enrolled subjects</p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Classes */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Classes</CardTitle>
          </CardHeader>
          <CardContent>
            {sectionsLoading.classes ? (
              renderLoadingSkeleton(3)
            ) : upcomingClasses && upcomingClasses.length > 0 ? (
              <div className="space-y-3">
                {upcomingClasses.map((classItem: any) => (
                  <div 
                    key={classItem.id} 
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        classItem.type === 'recorded' ? 'bg-blue-100' : 'bg-emerald-100'
                      }`}>
                        {classItem.type === 'recorded' ? (
                          <Monitor className="h-5 w-5 text-blue-600" />
                        ) : (
                          <Play className="h-5 w-5 text-emerald-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{classItem.name}</div>
                        <div className="text-sm text-gray-500">
                          {classItem.teacher} • {classItem.schedule && classItem.schedule.length > 0 
                            ? 'Scheduled' 
                            : 'No schedule'}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Join Class
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming classes</p>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Exams</CardTitle>
          </CardHeader>
          <CardContent>
            {sectionsLoading.exams ? (
              renderLoadingSkeleton(3)
            ) : upcomingExams && upcomingExams.length > 0 ? (
              <div className="space-y-3">
                {upcomingExams.map((exam: any) => (
                  <div 
                    key={exam.id} 
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="font-medium">{exam.name}</div>
                        <div className="text-sm text-gray-500">
                          {exam.subject_name || exam.class_name || 'General Exam'}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">
                        {exam.date ? new Date(exam.date).toLocaleDateString() : 'TBD'}
                      </div>
                      {exam.start_time && (
                        <div className="text-sm text-gray-500">
                          {exam.start_time}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming exams</p>
            )}
          </CardContent>
        </Card>

        {/* Latest Announcements */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            {sectionsLoading.announcements ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="h-4 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
                      <div className="h-4 w-4 bg-gray-200 rounded-full animate-pulse"></div>
                    </div>
                    <div className="mt-2 space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-full animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="h-3 bg-gray-200 rounded w-16 animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded w-16 animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : latestAnnouncements && latestAnnouncements.length > 0 ? (
              <div className="space-y-4">
                {latestAnnouncements.map((announcement: any) => (
                  <div 
                    key={announcement.id} 
                    className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-medium text-gray-800">{announcement.title}</h3>
                      <Bell className="h-4 w-4 text-gray-400" />
                    </div>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {announcement.content}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {announcement.author || 'Admin'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {announcement.created_at 
                          ? new Date(announcement.created_at).toLocaleDateString() 
                          : 'Unknown date'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No recent announcements</p>
            )}
          </CardContent>
        </Card>

        {/* Quick Shortcuts */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button 
                onClick={() => window.location.href = '/classes'}
                className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Play className="h-6 w-6 text-emerald-600 mb-2" />
                <span className="font-medium">Join Class</span>
              </button>
              <button 
                onClick={() => window.location.href = '/exams'}
                className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FileText className="h-6 w-6 text-amber-600 mb-2" />
                <span className="font-medium">View Exams</span>
              </button>
              <button 
                onClick={() => window.location.href = '/results'}
                className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Trophy className="h-6 w-6 text-blue-600 mb-2" />
                <span className="font-medium">My Results</span>
              </button>
              <button 
                onClick={() => window.location.href = '/subjects'}
                className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <BookOpen className="h-6 w-6 text-purple-600 mb-2" />
                <span className="font-medium">My Subjects</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }, [loading, dashboardData, error, sectionsLoading, refreshing, handleRefresh]);

  return (
    <DashboardLayout title="Student Dashboard">
      {dashboardContent}
    </DashboardLayout>
  );
};

export default StudentDashboard;
