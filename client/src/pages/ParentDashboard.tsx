import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Award, BookOpen, TrendingUp } from 'lucide-react';
import { parentApi } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

const ParentDashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardRes, childrenRes] = await Promise.all([
          parentApi.getDashboard(),
          parentApi.getChildren()
        ]);
        
        setDashboardData(dashboardRes.parent);
        setChildren(childrenRes.children);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Parent Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Parent Dashboard">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="text-red-500 font-medium">{error}</div>
            <button 
              className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!dashboardData) {
    return (
      <DashboardLayout title="Parent Dashboard">
        <div className="flex justify-center items-center h-64">
          <div>No data available</div>
        </div>
      </DashboardLayout>
    );
  }

  const { name, childrenCount } = dashboardData;

  return (
    <DashboardLayout title="Parent Dashboard">
      <div className="space-y-6">
        {/* Welcome card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Welcome back, {name}!</h2>
                <p className="text-gray-600">Here's your children's progress overview</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Children</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{childrenCount}</div>
              <p className="text-xs text-muted-foreground">Children enrolled</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {children.length > 0 
                  ? `${(children.reduce((sum, child) => sum + parseFloat(child.averageGrade), 0) / children.length).toFixed(1)}%` 
                  : '0%'}
              </div>
              <p className="text-xs text-muted-foreground">Average of all children</p>
            </CardContent>
          </Card>
        </div>

        {/* Children progress */}
        <Card>
          <CardHeader>
            <CardTitle>Children Progress</CardTitle>
          </CardHeader>
          <CardContent>
            {children.length > 0 ? (
              <div className="space-y-4">
                {children.map((child) => (
                  <div 
                    key={child.id} 
                    className="p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Users className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                          <div className="font-medium">{child.name}</div>
                          <div className="text-sm text-gray-500">{child.class || 'Not assigned'}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{child.averageGrade}%</div>
                        <div className="text-sm text-gray-500">Average</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {child.subjects.map((subject: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {subject}: {child.grades[subject] || 'N/A'}%
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No children enrolled yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ParentDashboard;