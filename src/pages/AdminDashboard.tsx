import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Users, 
  TrendingUp, 
  Download, 
  Filter,
  LogOut,
  Shield,
  Settings,
  FileText,
  Building
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import MobileAdminSidebar from '@/components/MobileAdminSidebar';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    navigate('/admin/login');
  };

  // Dummy data
  const dashboardStats = {
    totalComplaints: 2847,
    resolved: 2156,
    pending: 534,
    escalated: 157
  };

  const weeklyData = [
    { day: 'Mon', complaints: 45 },
    { day: 'Tue', complaints: 52 },
    { day: 'Wed', complaints: 38 },
    { day: 'Thu', complaints: 61 },
    { day: 'Fri', complaints: 48 },
    { day: 'Sat', complaints: 35 },
    { day: 'Sun', complaints: 29 }
  ];

  const complaintData = [
    { id: 'CM001', userName: 'Rajesh Kumar', category: 'Roads', department: 'PWD', status: 'Resolved', officer: 'A.K. Sharma', lastUpdated: '2024-01-25' },
    { id: 'CM002', userName: 'Priya Singh', category: 'Water', department: 'Water Board', status: 'In Progress', officer: 'M.P. Gupta', lastUpdated: '2024-01-24' },
    { id: 'CM003', userName: 'Suresh Patil', category: 'Garbage', department: 'Sanitation', status: 'Escalated', officer: 'R.K. Joshi', lastUpdated: '2024-01-23' },
    { id: 'CM004', userName: 'Anita Verma', category: 'Electricity', department: 'Power Board', status: 'Pending', officer: 'S.L. Yadav', lastUpdated: '2024-01-22' },
    { id: 'CM005', userName: 'Vikash Thakur', category: 'Roads', department: 'PWD', status: 'Resolved', officer: 'A.K. Sharma', lastUpdated: '2024-01-21' }
  ];

  const departmentData = [
    { department: 'PWD', total: 856, resolved: 672, pending: 138, escalated: 46 },
    { department: 'Water Board', total: 623, resolved: 468, pending: 121, escalated: 34 },
    { department: 'Sanitation', total: 534, resolved: 389, pending: 108, escalated: 37 },
    { department: 'Power Board', total: 412, resolved: 298, pending: 84, escalated: 30 },
    { department: 'Health Dept', total: 298, resolved: 234, pending: 52, escalated: 12 },
    { department: 'Education', total: 124, resolved: 95, pending: 21, escalated: 8 }
  ];

  const statusData = [
    { name: 'Resolved', value: 2156, color: 'hsl(var(--success))' },
    { name: 'In Progress', value: 534, color: 'hsl(var(--primary))' },
    { name: 'Escalated', value: 157, color: 'hsl(var(--warning))' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <Badge className="status-resolved">Resolved</Badge>;
      case 'In Progress':
        return <Badge className="status-progress">In Progress</Badge>;
      case 'Escalated':
        return <Badge className="status-pending">Escalated</Badge>;
      case 'Pending':
        return <Badge variant="outline">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(complaintData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Complaints");
    XLSX.writeFile(wb, `complaints_report_${new Date().toISOString().split('T')[0]}.xlsx`);
    toast({
      title: "Export Successful",
      description: "Complaints data exported to Excel file",
    });
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('PeoplePower.in - Complaints Report', 20, 20);
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
    // Table data
    const tableData = complaintData.map(complaint => [
      complaint.id,
      complaint.userName,
      complaint.category,
      complaint.department,
      complaint.status,
      complaint.officer,
      complaint.lastUpdated
    ]);
    
    // Add table
    (doc as any).autoTable({
      head: [['ID', 'User', 'Category', 'Department', 'Status', 'Officer', 'Last Updated']],
      body: tableData,
      startY: 40,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [59, 130, 246] }
    });
    
    doc.save(`complaints_report_${new Date().toISOString().split('T')[0]}.pdf`);
    toast({
      title: "Export Successful", 
      description: "Complaints data exported to PDF file",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">PeoplePower.in Admin</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">Master Control Panel</p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-sm text-muted-foreground">Welcome, Admin</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      
      {/* Mobile Admin Sidebar */}
      <MobileAdminSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        stats={dashboardStats}
      />

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
            <TabsTrigger value="dashboard" className="text-xs sm:text-sm px-2 py-2">Dashboard</TabsTrigger>
            <TabsTrigger value="complaints" className="text-xs sm:text-sm px-2 py-2">Complaints</TabsTrigger>
            <TabsTrigger value="departments" className="text-xs sm:text-sm px-2 py-2">Departments</TabsTrigger>
            <TabsTrigger value="controls" className="text-xs sm:text-sm px-2 py-2">Controls</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="trust-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{dashboardStats.totalComplaints.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 inline mr-1" />
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="trust-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Resolved</CardTitle>
                  <CheckCircle className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">{dashboardStats.resolved.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((dashboardStats.resolved / dashboardStats.totalComplaints) * 100)}% resolution rate
                  </p>
                </CardContent>
              </Card>

              <Card className="trust-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending</CardTitle>
                  <Clock className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{dashboardStats.pending.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    Within 72hr SLA
                  </p>
                </CardContent>
              </Card>

              <Card className="trust-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Escalated</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-warning">{dashboardStats.escalated.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    Requires attention
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Weekly Trends Chart */}
            <Card className="trust-card">
              <CardHeader>
                <CardTitle>Weekly Complaint Trends</CardTitle>
                <CardDescription>Complaints received over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="complaints" fill="hsl(var(--primary))" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Complaints Management Tab */}
          <TabsContent value="complaints" className="space-y-6">
            <Card className="trust-card">
              <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <CardTitle>Complaint Management</CardTitle>
                      <CardDescription>Filter and manage all complaints</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={exportToExcel} className="btn-government flex-1 sm:flex-none">
                        <Download className="h-4 w-4 mr-2" />
                        Excel
                      </Button>
                      <Button onClick={exportToPDF} variant="outline" className="flex-1 sm:flex-none">
                        <Download className="h-4 w-4 mr-2" />
                        PDF
                      </Button>
                    </div>
                  </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <Input
                    placeholder="Search complaints..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="sm:max-w-xs"
                  />
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="sm:w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="escalated">Escalated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Complaints Table */}
                <div className="border rounded-lg overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[80px]">ID</TableHead>
                        <TableHead className="min-w-[120px]">User</TableHead>
                        <TableHead className="min-w-[100px]">Category</TableHead>
                        <TableHead className="min-w-[120px] hidden sm:table-cell">Department</TableHead>
                        <TableHead className="min-w-[100px]">Status</TableHead>
                        <TableHead className="min-w-[120px] hidden md:table-cell">Officer</TableHead>
                        <TableHead className="min-w-[100px] hidden lg:table-cell">Updated</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {complaintData.map((complaint) => (
                        <TableRow key={complaint.id}>
                          <TableCell className="font-medium text-xs sm:text-sm">{complaint.id}</TableCell>
                          <TableCell className="text-xs sm:text-sm">{complaint.userName}</TableCell>
                          <TableCell className="text-xs sm:text-sm">{complaint.category}</TableCell>
                          <TableCell className="text-xs sm:text-sm hidden sm:table-cell">{complaint.department}</TableCell>
                          <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                          <TableCell className="text-xs sm:text-sm hidden md:table-cell">{complaint.officer}</TableCell>
                          <TableCell className="text-xs sm:text-sm hidden lg:table-cell">{complaint.lastUpdated}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Department Insights Tab */}
          <TabsContent value="departments" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Department Performance Table */}
              <Card className="trust-card">
                <CardHeader>
                  <CardTitle>Department Performance</CardTitle>
                  <CardDescription>Complaint statistics by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Department</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Resolved</TableHead>
                        <TableHead>Rate</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {departmentData.map((dept) => (
                        <TableRow key={dept.department}>
                          <TableCell className="font-medium">{dept.department}</TableCell>
                          <TableCell>{dept.total}</TableCell>
                          <TableCell>{dept.resolved}</TableCell>
                          <TableCell>
                            <Badge variant={
                              (dept.resolved / dept.total) > 0.8 ? "default" : 
                              (dept.resolved / dept.total) > 0.6 ? "secondary" : "outline"
                            }>
                              {Math.round((dept.resolved / dept.total) * 100)}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Status Distribution Pie Chart */}
              <Card className="trust-card">
                <CardHeader>
                  <CardTitle>Status Distribution</CardTitle>
                  <CardDescription>Overall complaint status breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Admin Controls Tab */}
          <TabsContent value="controls" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="trust-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    User Management
                  </CardTitle>
                  <CardDescription>Manage demo users and test accounts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full btn-government">
                    Add Demo User
                  </Button>
                  <Button variant="outline" className="w-full">
                    Remove Test Users
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    Current demo users: 25 active
                  </div>
                </CardContent>
              </Card>

              <Card className="trust-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    System Controls
                  </CardTitle>
                  <CardDescription>Platform configuration and testing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Test Mode</span>
                    <Badge variant="outline">Enabled</Badge>
                  </div>
                  <Button variant="outline" className="w-full">
                    Toggle Test Mode
                  </Button>
                  <Button variant="destructive" className="w-full">
                    Reset All Test Data
                  </Button>
                </CardContent>
              </Card>

              <Card className="trust-card lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Reports & Export
                  </CardTitle>
                  <CardDescription>Generate and download system reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Button variant="outline" className="btn-trust">
                      <FileText className="h-4 w-4 mr-2" />
                      Monthly Report
                    </Button>
                    <Button variant="outline" className="btn-trust">
                      <Building className="h-4 w-4 mr-2" />
                      Department Analytics
                    </Button>
                    <Button variant="outline" className="btn-trust">
                      <Users className="h-4 w-4 mr-2" />
                      User Activity Log
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;