
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, MapPin, Clock, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';

interface SimilarComplaint {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  upvotes: number;
  timeAgo: string;
  distance: string;
}

interface ComplaintSimilarityProps {
  description: string;
  location: string;
  category: string;
  onSimilarFound: (similar: SimilarComplaint[]) => void;
}

const ComplaintSimilarity = ({ description, location, category, onSimilarFound }: ComplaintSimilarityProps) => {
  const [similarComplaints, setSimilarComplaints] = useState<SimilarComplaint[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  // Mock similar complaints data
  const mockSimilarComplaints: SimilarComplaint[] = [
    {
      id: 'PPI12345679',
      title: 'Large pothole on main road',
      description: 'Deep pothole causing vehicle damage near traffic light',
      location: 'MG Road, Mumbai',
      category: 'Roads & Infrastructure',
      status: 'In Progress',
      upvotes: 23,
      timeAgo: '2 days ago',
      distance: '0.8 km away'
    },
    {
      id: 'PPI12345680',
      title: 'Road repair needed urgently',
      description: 'Multiple potholes and broken road surface',
      location: 'Link Road, Mumbai',
      category: 'Roads & Infrastructure',
      status: 'Resolved',
      upvotes: 15,
      timeAgo: '1 week ago',
      distance: '1.2 km away'
    },
    {
      id: 'PPI12345681',
      title: 'Street light not working',
      description: 'Main road street light broken for 3 days',
      location: 'SV Road, Mumbai',
      category: 'Electricity & Power',
      status: 'Pending',
      upvotes: 8,
      timeAgo: '1 day ago',
      distance: '2.1 km away'
    }
  ];

  const checkSimilarity = () => {
    if (!description || description.length < 10) return;

    setIsChecking(true);
    
    // Simulate AI similarity check
    setTimeout(() => {
      const keywords = description.toLowerCase().split(' ');
      const relevant = mockSimilarComplaints.filter(complaint => {
        const matchesCategory = complaint.category === category;
        const matchesKeywords = keywords.some(keyword => 
          complaint.description.toLowerCase().includes(keyword) ||
          complaint.title.toLowerCase().includes(keyword)
        );
        return matchesCategory || matchesKeywords;
      });

      setSimilarComplaints(relevant);
      onSimilarFound(relevant);
      setIsChecking(false);

      if (relevant.length > 0) {
        toast.info(`Found ${relevant.length} similar complaint(s) nearby`);
      }
    }, 1500);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkSimilarity();
    }, 2000);

    return () => clearTimeout(timer);
  }, [description, category, location]);

  const handleUpvote = (complaintId: string) => {
    setSimilarComplaints(prev => 
      prev.map(complaint => 
        complaint.id === complaintId 
          ? { ...complaint, upvotes: complaint.upvotes + 1 }
          : complaint
      )
    );
    toast.success('Upvote added to similar complaint');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-success text-success-foreground';
      case 'In Progress': return 'bg-primary text-primary-foreground';
      default: return 'bg-warning text-warning-foreground';
    }
  };

  if (isChecking) {
    return (
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-yellow-700">Checking for similar complaints...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (similarComplaints.length === 0) return null;

  return (
    <Card className="border-orange-200 bg-orange-50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center space-x-2 text-orange-800">
          <AlertTriangle className="h-5 w-5" />
          <span>Similar Complaints Found</span>
        </CardTitle>
        <p className="text-sm text-orange-700">
          {similarComplaints.length} similar issue(s) reported nearby. Consider upvoting existing complaints.
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {similarComplaints.map((complaint) => (
          <div key={complaint.id} className="bg-white p-3 rounded-lg border">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-foreground">{complaint.title}</h4>
                <p className="text-sm text-muted-foreground">{complaint.description}</p>
              </div>
              <Badge className={getStatusColor(complaint.status)}>
                {complaint.status}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{complaint.distance}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{complaint.timeAgo}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleUpvote(complaint.id)}
                  className="h-7 px-2"
                >
                  <ThumbsUp className="h-3 w-3 mr-1" />
                  {complaint.upvotes}
                </Button>
                <span className="text-xs">ID: {complaint.id}</span>
              </div>
            </div>
          </div>
        ))}
        
        <div className="text-xs text-orange-700 bg-orange-100 p-2 rounded">
          💡 <strong>Tip:</strong> Upvoting similar complaints helps prioritize resolution. You can still file a new complaint if your issue is different.
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplaintSimilarity;
