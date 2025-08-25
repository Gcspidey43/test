import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  UserCheck, 
  Calendar, 
  BookOpen, 
  CreditCard, 
  TrendingUp, 
  Clock,
  Plus,
  Eye,
  AlertCircle
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';
import { adminApi } from '@/lib/supabaseApi';
import { useAuth } from '@/contexts/AuthContext';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [upcomingClasses, setUpcomingClasses] = useState<any[]>([]);
  const [upcomingExams, setUpcomingExams] = useState<any[]>([]);
  const [paymentStats, setPaymentStats] = useState<any>({
    totalRevenue: 0,
    pendingPayments: 0,
    overduePayments: 0
  });
  const [loadingStates, setLoadingStates] = useState({
    dashboard: true,
    classes: true,
    exams: true,
    payments: true
  });
  const [error, setError] = useState<string | null>(null);
  const { user, profile } = useAuth();

  useEffect(() => {
    // Check if we have cached data that's less than 5 minutes old
    const cachedData = localStorage.getItem('adminDashboardData');
    const cacheTimestamp = localStorage.getItem('adminDashboardDataTimestamp');
    
    if (cachedData && cacheTimestamp) {
      const timestamp = parseInt(cacheTimestamp);
      const now = Date.now();
      const fiveMinutes = 5 * 60 * 1000; // 5 minutes in milliseconds
      
      if (now - timestamp < fiveMinutes) {
        try {
          const parsedData = JSON.parse(cachedData);
          setDashboardData(parsedData.dashboard);
          setUpcomingClasses(parsedData.classes);
          setUpcomingExams(parsedData.exams);
          setPaymentStats(parsedData.payments);
          setLoadingStates({
            dashboard: false,
            classes: false,
            exams: false,
            payments: false
          });
          // Still fetch fresh data in background
          fetchFreshData();
          return;
        } catch (e) {
          console.error('Error parsing cached data:', e);
        }
      }
    }
    
    // If no valid cache, fetch data normally
    fetchFreshData();
  }, []);

  const fetchFreshData = async () => {
    try {
      setError(null);
      
      // Fetch dashboard data
      const dashboard = await adminApi.getDashboard();
      setDashboardData(dashboard);
      setLoadingStates(prev => ({ ...prev, dashboard: false }));
      
      // Fetch other data in parallel
      Promise.allSettled([
        adminApi.getUpcomingClasses(),
        adminApi.getUpcomingExams(),
        adminApi.getPaymentStatistics()
      ]).then(([classesResult, examsResult, paymentsResult]) => {
        const newData = {
          dashboard,
          classes: [],
          exams: [],
          payments: {
            totalRevenue: 0,
            pendingPayments: 0,
            overduePayments: 0
          }
        };
        
        if (classesResult.status === 'fulfilled') {
          setUpcomingClasses(classesResult.value);
          newData.classes = classesResult.value;
          setLoadingStates(prev => ({ ...prev, classes: false }));
        }
        
        if (examsResult.status === 'fulfilled') {
          setUpcomingExams(examsResult.value);
          newData.exams = examsResult.value;
          setLoadingStates(prev => ({ ...prev, exams: false }));
        }
        
        if (paymentsResult.status === 'fulfilled') {
          setPaymentStats(paymentsResult.value);
          newData.payments = paymentsResult.value;
          setLoadingStates(prev => ({ ...prev, payments: false }));
        }
        
        // Cache the data
        localStorage.setItem('adminDashboardData', JSON.stringify(newData));
        localStorage.setItem('adminDashboardDataTimestamp', Date.now().toString());
      });
    } catch (err: any) {
      console.error('Dashboard error:', err);
      setError('Failed to load dashboard data: ' + (err.message || 'Unknown error'));
      setLoadingStates({
        dashboard: false,
        classes: false,
        exams: false,
        payments: false
      });
    }
  };

  // Show loading state only for critical dashboard data
  if (loadingStates.dashboard) {
    return (
      <AdminPortalLayout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (error) {
    return (
      <AdminPortalLayout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="text-red-500 font-medium">{error}</div>
            <div className="mt-4 space-x-2">
              <Button 
                onClick={() => window.location.reload()}
              >
                Retry
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  // Clear cache and reload
                  localStorage.removeItem('adminDashboardData');
                  localStorage.removeItem('adminDashboardDataTimestamp');
                  window.location.reload();
                }}
              >
                Clear Cache & Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminPortalLayout>
    );
  }

  if (!dashboardData) {
    return (
      <AdminPortalLayout title="Dashboard">
        <div className="flex justify-center items-center h-64">
          <div>Failed to load dashboard data. Please try again later.</div>
        </div>
      </AdminPortalLayout>
    );
  }

  const { admin, userCounts } = dashboardData;

  const studentStatusStats = {
    approved: userCounts.kycApproved,
    pending: userCounts.kycPending,
    rejected: userCounts.kycRejected
  };

  return (
    <AdminPortalLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Users className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Welcome back, {profile?.name || user?.user_metadata?.name || user?.email || 'Admin'}!
                  </h2>
                  <p className="text-gray-600">Here's your learning platform overview</p>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge variant="secondary" className="text-lg py-2 px-4">
                  Administrator
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userCounts.total}</div>
              <p className="text-xs text-muted-foreground">All registered users</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Students</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userCounts.students}</div>
              <p className="text-xs text-muted-foreground">Registered students</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Teachers</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userCounts.teachers}</div>
              <p className="text-xs text-muted-foreground">Active teachers</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Parents</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userCounts.parents}</div>
              <p className="text-xs text-muted-foreground">Registered parents</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts and lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User distribution chart */}
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Students</span>
                    <span>{userCounts.students} ({userCounts.total > 0 ? Math.round((userCounts.students / userCounts.total) * 100) : 0}%)</span>
                  </div>
                  <Progress value={userCounts.total > 0 ? (userCounts.students / userCounts.total) * 100 : 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Teachers</span>
                    <span>{userCounts.teachers} ({userCounts.total > 0 ? Math.round((userCounts.teachers / userCounts.total) * 100) : 0}%)</span>
                  </div>
                  <Progress value={userCounts.total > 0 ? (userCounts.teachers / userCounts.total) * 100 : 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Parents</span>
                    <span>{userCounts.parents} ({userCounts.total > 0 ? Math.round((userCounts.parents / userCounts.total) * 100) : 0}%)</span>
                  </div>
                  <Progress value={userCounts.total > 0 ? (userCounts.parents / userCounts.total) * 100 : 0} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Student Status */}
          <Card>
            <CardHeader>
              <CardTitle>Student Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Approved</span>
                    <span>{studentStatusStats.approved}</span>
                  </div>
                  <Progress value={userCounts.students > 0 ? (studentStatusStats.approved / userCounts.students) * 100 : 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Pending</span>
                    <span>{studentStatusStats.pending}</span>
                  </div>
                  <Progress value={userCounts.students > 0 ? (studentStatusStats.pending / userCounts.students) * 100 : 0} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Rejected</span>
                    <span>{studentStatusStats.rejected}</span>
                  </div>
                  <Progress value={userCounts.students > 0 ? (studentStatusStats.rejected / userCounts.students) * 100 : 0} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming classes */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Classes</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingStates.classes ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg animate-pulse">
                      <div>
                        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-16"></div>
                      </div>
                      <div className="text-right">
                        <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-12"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : upcomingClasses.length > 0 ? (
                <div className="space-y-3">
                  {upcomingClasses.map((classItem: any) => (
                    <div key={classItem.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium">{classItem.subject}</h3>
                        <p className="text-sm text-gray-500">{classItem.teacher}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{classItem.date}</span>
                        </div>
                        <div className="text-sm text-gray-500">{classItem.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No upcoming classes</p>
              )}
            </CardContent>
          </Card>

          {/* Upcoming exams */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Exams</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingStates.exams ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg animate-pulse">
                      <div>
                        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-16"></div>
                      </div>
                      <div className="text-right">
                        <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-12"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : upcomingExams.length > 0 ? (
                <div className="space-y-3">
                  {upcomingExams.map((exam: any) => (
                    <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium">{exam.subject}</h3>
                        <p className="text-sm text-gray-500">{exam.class}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{exam.date}</span>
                        </div>
                        <div className="text-sm text-gray-500">{exam.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No upcoming exams</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Payment stats */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            {loadingStates.payments ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="text-center animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-24 mx-auto mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">₨{paymentStats.totalRevenue.toLocaleString()}</div>
                  <div className="text-gray-500">Total Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">₨{paymentStats.pendingPayments.toLocaleString()}</div>
                  <div className="text-gray-500">Pending Payments</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">₨{paymentStats.overduePayments.toLocaleString()}</div>
                  <div className="text-gray-500">Overdue Payments</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminPortalLayout>
  );
};

export default AdminDashboard;