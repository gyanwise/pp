import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, XCircle, Search, Plus, Edit, Eye, Users, FileCheck, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface PendingReview {
  id: string;
  citizenName: string;
  schemeId: string;
  schemeName: string;
  matchType: 'high' | 'partial';
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  aiReason: string;
}

// Sample data for admin review
const sampleReviews: PendingReview[] = [
  {
    id: '1',
    citizenName: 'Ramesh Kumar',
    schemeId: '1',
    schemeName: 'PM-KISAN',
    matchType: 'high',
    submittedAt: '2024-01-15',
    status: 'pending',
    aiReason: 'Farmer with 1.5 hectare land, income below ₹2 lakh'
  },
  {
    id: '2',
    citizenName: 'Sunita Devi',
    schemeId: '3',
    schemeName: 'PMAY',
    matchType: 'partial',
    submittedAt: '2024-01-14',
    status: 'pending',
    aiReason: 'Income eligible but land ownership unclear'
  },
  {
    id: '3',
    citizenName: 'Arjun Patil',
    schemeId: '2',
    schemeName: 'MGNREGA',
    matchType: 'high',
    submittedAt: '2024-01-13',
    status: 'approved',
    aiReason: 'Rural resident, below poverty line, adult'
  }
];

const AdminSchemeReview = () => {
  const [reviews, setReviews] = useState<PendingReview[]>(sampleReviews);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('reviews');

  const handleApprove = (reviewId: string) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, status: 'approved' as const }
        : review
    ));
    toast.success('Scheme recommendation approved');
  };

  const handleReject = (reviewId: string) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, status: 'rejected' as const }
        : review
    ));
    toast.success('Scheme recommendation rejected');
  };

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.citizenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.schemeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="status-pending">Pending</Badge>;
      case 'approved':
        return <Badge className="status-resolved">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMatchBadge = (matchType: string) => {
    switch (matchType) {
      case 'high':
        return <Badge className="status-resolved">High Match</Badge>;
      case 'partial':
        return <Badge className="status-pending">Partial Match</Badge>;
      default:
        return <Badge variant="outline">{matchType}</Badge>;
    }
  };

  const stats = {
    total: reviews.length,
    pending: reviews.filter(r => r.status === 'pending').length,
    approved: reviews.filter(r => r.status === 'approved').length,
    rejected: reviews.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="reviews" className="flex items-center gap-2">
            <FileCheck className="h-4 w-4" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="schemes" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Schemes
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{stats.total}</div>
                <div className="text-sm text-muted-foreground">Total Reviews</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-warning">{stats.pending}</div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-success">{stats.approved}</div>
                <div className="text-sm text-muted-foreground">Approved</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-error">{stats.rejected}</div>
                <div className="text-sm text-muted-foreground">Rejected</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Scheme Recommendations Review</CardTitle>
              <CardDescription>
                Review AI-generated scheme recommendations for citizens
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search by citizen name or scheme..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Reviews Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Citizen</TableHead>
                      <TableHead>Scheme</TableHead>
                      <TableHead>Match Type</TableHead>
                      <TableHead>AI Reason</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReviews.map((review) => (
                      <TableRow key={review.id}>
                        <TableCell className="font-medium">
                          {review.citizenName}
                        </TableCell>
                        <TableCell>{review.schemeName}</TableCell>
                        <TableCell>
                          {getMatchBadge(review.matchType)}
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <div className="truncate" title={review.aiReason}>
                            {review.aiReason}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(review.status)}
                        </TableCell>
                        <TableCell>{review.submittedAt}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {review.status === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="bg-success hover:bg-success/90"
                                  onClick={() => handleApprove(review.id)}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  onClick={() => handleReject(review.id)}
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schemes" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Scheme Management</CardTitle>
                  <CardDescription>
                    Manage government schemes and eligibility criteria
                  </CardDescription>
                </div>
                <Button className="btn-government">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Scheme
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Scheme Management Coming Soon</h3>
                <p className="text-muted-foreground">
                  Full scheme CRUD operations will be available in future updates
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scheme Analytics</CardTitle>
              <CardDescription>
                Usage statistics and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Analytics Dashboard Coming Soon</h3>
                <p className="text-muted-foreground">
                  Detailed analytics and reporting will be available with backend integration
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSchemeReview;