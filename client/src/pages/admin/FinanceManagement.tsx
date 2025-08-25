import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard,
  Download,
  Filter,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  PieChart
} from 'lucide-react';
import AdminPortalLayout from '@/components/AdminPortalLayout';

const FinanceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('last-month');

  // Mock data for payments
  const payments = [
    {
      id: 1,
      studentName: 'Ahmed Khan',
      studentId: 'STU001',
      amount: 15000,
      currency: 'PKR',
      date: '2023-06-15',
      dueDate: '2023-06-30',
      status: 'paid',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN123456'
    },
    {
      id: 2,
      studentName: 'Fatima Ahmed',
      studentId: 'STU002',
      amount: 15000,
      currency: 'PKR',
      date: '2023-06-10',
      dueDate: '2023-06-30',
      status: 'paid',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN123457'
    },
    {
      id: 3,
      studentName: 'Ali Raza',
      studentId: 'STU003',
      amount: 15000,
      currency: 'PKR',
      date: '',
      dueDate: '2023-06-30',
      status: 'pending',
      paymentMethod: '',
      transactionId: ''
    },
    {
      id: 4,
      studentName: 'Sana Malik',
      studentId: 'STU004',
      amount: 15000,
      currency: 'PKR',
      date: '2023-06-05',
      dueDate: '2023-06-30',
      status: 'paid',
      paymentMethod: 'Cash',
      transactionId: 'TXN123458'
    },
    {
      id: 5,
      studentName: 'Usman Shah',
      studentId: 'STU005',
      amount: 15000,
      currency: 'PKR',
      date: '',
      dueDate: '2023-06-30',
      status: 'overdue',
      paymentMethod: '',
      transactionId: ''
    }
  ];

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          payment.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = paymentStatus === 'all' || payment.status === paymentStatus;
    return matchesSearch && matchesStatus;
  });

  const processPayment = (id: number) => {
    console.log(`Processing payment ${id}`);
  };

  const refundPayment = (id: number) => {
    console.log(`Refunding payment ${id}`);
  };

  const viewPayment = (id: number) => {
    console.log(`Viewing payment ${id}`);
  };

  const editPayment = (id: number) => {
    console.log(`Editing payment ${id}`);
  };

  const deletePayment = (id: number) => {
    console.log(`Deleting payment ${id}`);
  };

  const exportFinancialReport = () => {
    console.log('Exporting financial report');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <TrendingUp className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <TrendingDown className="h-4 w-4" />;
      case 'refunded': return <DollarSign className="h-4 w-4" />;
      default: return <DollarSign className="h-4 w-4" />;
    }
  };

  // Calculate financial metrics
  const totalRevenue = payments
    .filter(p => p.status === 'paid')
    .reduce((sum, payment) => sum + payment.amount, 0);
    
  const pendingPayments = payments.filter(p => p.status === 'pending').length;
  const overduePayments = payments.filter(p => p.status === 'overdue').length;

  return (
    <AdminPortalLayout title="Finance Management">
      <div className="space-y-6">
        {/* Header with Actions */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Finance Management</h2>
                <p className="text-gray-600">Track payments, refunds, and financial reports</p>
              </div>
              <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                <Button onClick={exportFinancialReport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Payment
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₨{totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Current period</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingPayments}</div>
              <p className="text-xs text-muted-foreground">Awaiting payment</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Payments</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{overduePayments}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search payments..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={paymentStatus} onValueChange={setPaymentStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Payment Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Time Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-week">Last Week</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="last-quarter">Last Quarter</SelectItem>
                  <SelectItem value="last-year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-emerald-600" />
                Revenue Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Revenue distribution chart</p>
                  <p className="text-sm text-gray-400 mt-1">By payment method and status</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-emerald-600" />
                Monthly Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Revenue trend visualization</p>
                  <p className="text-sm text-gray-400 mt-1">Monthly revenue growth</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Payments ({filteredPayments.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Student</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Due Date</th>
                    <th className="text-left py-3 px-4">Payment Date</th>
                    <th className="text-left py-3 px-4">Payment Method</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{payment.studentName}</div>
                          <div className="text-sm text-gray-500">{payment.studentId}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium">₨{payment.amount.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{payment.currency}</div>
                      </td>
                      <td className="py-3 px-4">
                        {new Date(payment.dueDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        {payment.date ? new Date(payment.date).toLocaleDateString() : '-'}
                      </td>
                      <td className="py-3 px-4">
                        {payment.paymentMethod || '-'}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(payment.status)}>
                          {getStatusIcon(payment.status)}
                          <span className="ml-1 capitalize">{payment.status}</span>
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {payment.status === 'pending' && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => processPayment(payment.id)}
                            >
                              <CreditCard className="h-4 w-4" />
                            </Button>
                          )}
                          {payment.status === 'paid' && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => refundPayment(payment.id)}
                            >
                              <DollarSign className="h-4 w-4" />
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => viewPayment(payment.id)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => editPayment(payment.id)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => deletePayment(payment.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Discount & Refund Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-emerald-600" />
              Discount & Refund Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Apply Discount</h3>
                <div className="space-y-3">
                  <Input placeholder="Student ID or Name" />
                  <Input placeholder="Discount Amount (%)" type="number" />
                  <Input placeholder="Reason for discount" />
                  <Button className="w-full">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Apply Discount
                  </Button>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Process Refund</h3>
                <div className="space-y-3">
                  <Input placeholder="Transaction ID" />
                  <Input placeholder="Refund Amount" type="number" />
                  <Input placeholder="Reason for refund" />
                  <Button variant="destructive" className="w-full">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Process Refund
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminPortalLayout>
  );
};

export default FinanceManagement;