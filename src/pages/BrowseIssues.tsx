import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Filter, 
  Search, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Eye,
  ThumbsUp,
  MessageSquare,
  Calendar,
  Zap,
  Heart,
  Shield,
  Phone,
  Building
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const BrowseIssues = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  const categories = [
    "All Categories",
    "Roads & Infrastructure", 
    "Electricity & Power",
    "Water Supply",
    "Healthcare",
    "Women Safety",
    "Police & Emergency",
    "Education",
    "Government Services"
  ];

  const statuses = ["All Status", "Pending", "In Progress", "Resolved"];
  const locations = ["All Locations", "Mumbai", "Delhi", "Pune", "Bangalore", "Chennai"];

  const mockIssues = [
    {
      id: "PPI12345678",
      title: "Broken Street Light on MG Road",
      category: "Electricity & Power",
      description: "Street light near bus stop has been non-functional for 2 weeks causing safety concerns for pedestrians",
      location: "MG Road, Sector 15, Mumbai",
      status: "In Progress",
      priority: "High",
      submittedDate: "2024-01-15",
      upvotes: 23,
      comments: 5,
      views: 142,
      submittedBy: "Anonymous"
    },
    {
      id: "PPI12345679",
      title: "Pothole Causing Vehicle Damage",
      category: "Roads & Infrastructure",
      description: "Large pothole on highway causing vehicle damage. Multiple accidents reported in the area.",
      location: "Highway NH-48, Pune",
      status: "Resolved",
      priority: "High",
      submittedDate: "2024-01-10",
      upvotes: 45,
      comments: 12,
      views: 267,
      submittedBy: "Rajesh Kumar"
    },
    {
      id: "PPI12345680",
      title: "Water Supply Shortage in Colony",
      category: "Water Supply",
      description: "Residential colony facing water shortage for the past week. Tanker supply is irregular.",
      location: "Greenfield Colony, Delhi",
      status: "Pending",
      priority: "Medium",
      submittedDate: "2024-01-18",
      upvotes: 31,
      comments: 8,
      views: 89,
      submittedBy: "Priya Sharma"
    },
    {
      id: "PPI12345681",
      title: "Unsafe Bus Stop Area",
      category: "Women Safety",
      description: "Bus stop area lacks proper lighting and security. Women feel unsafe waiting here in the evening.",
      location: "Central Bus Stand, Bangalore",
      status: "In Progress",
      priority: "High",
      submittedDate: "2024-01-16",
      upvotes: 67,
      comments: 15,
      views: 234,
      submittedBy: "Women Safety Group"
    },
    {
      id: "PPI12345682",
      title: "Delayed Passport Services",
      category: "Government Services",
      description: "Passport office processing is extremely slow. Appointments are not available for months.",
      location: "Passport Office, Chennai",
      status: "Pending",
      priority: "Medium",
      submittedDate: "2024-01-12",
      upvotes: 19,
      comments: 7,
      views: 156,
      submittedBy: "Vikram Singh"
    },
    {
      id: "PPI12345683",
      title: "Hospital Emergency Ward Issues",
      category: "Healthcare",
      description: "Government hospital emergency ward is understaffed and equipment is not working properly.",
      location: "Civil Hospital, Mumbai",
      status: "In Progress",
      priority: "High",
      submittedDate: "2024-01-14",
      upvotes: 89,
      comments: 23,
      views: 445,
      submittedBy: "Dr. Amit Patel"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Roads & Infrastructure": return MapPin;
      case "Electricity & Power": return Zap;
      case "Water Supply": return Building;
      case "Healthcare": return Heart;
      case "Women Safety": return Shield;
      case "Police & Emergency": return Phone;
      default: return AlertCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in progress":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredIssues = mockIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === "All Categories" || 
                           issue.category === selectedCategory;
    const matchesStatus = !selectedStatus || selectedStatus === "All Status" || 
                         issue.status === selectedStatus;
    const matchesLocation = !selectedLocation || selectedLocation === "All Locations" ||
                           issue.location.includes(selectedLocation);
    
    return matchesSearch && matchesCategory && matchesStatus && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Browse Community Issues
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover issues in your area and show your support by voting
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5" />
                <span>Filter Issues</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <Input
                    placeholder="Search issues..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary">{filteredIssues.length}</div>
                <div className="text-sm text-muted-foreground">Total Issues</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-success">
                  {filteredIssues.filter(i => i.status === "Resolved").length}
                </div>
                <div className="text-sm text-muted-foreground">Resolved</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-warning">
                  {filteredIssues.filter(i => i.status === "In Progress").length}
                </div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-error">
                  {filteredIssues.filter(i => i.status === "Pending").length}
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </CardContent>
            </Card>
          </div>

          {/* Issues List */}
          <div className="space-y-6">
            {filteredIssues.map((issue) => {
              const CategoryIcon = getCategoryIcon(issue.category);
              return (
                <Card key={issue.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CategoryIcon className="h-5 w-5 text-primary" />
                          <Badge variant="secondary">{issue.category}</Badge>
                          <Badge className={getStatusColor(issue.status)}>
                            {issue.status}
                          </Badge>
                          <Badge className={getPriorityColor(issue.priority)}>
                            {issue.priority}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl mb-2">{issue.title}</CardTitle>
                        <CardDescription className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{issue.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{issue.submittedDate}</span>
                          </span>
                          <span>By: {issue.submittedBy}</span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2 mt-4 md:mt-0">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          {issue.views}
                        </Button>
                        <Button variant="outline" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {issue.upvotes}
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          {issue.comments}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{issue.description}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button variant="outline" size="sm" className="hover-scale">
                        <ThumbsUp className="h-4 w-4 mr-2" />
                        Support This Issue
                      </Button>
                      <Button variant="outline" size="sm" className="hover-scale">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Add Comment
                      </Button>
                      <Link to="/track-complaint">
                        <Button variant="outline" size="sm" className="hover-scale">
                          <Search className="h-4 w-4 mr-2" />
                          Track Progress
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredIssues.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Issues Found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search criteria or browse all issues
                </p>
                <Button variant="outline" onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("");
                  setSelectedStatus("");
                  setSelectedLocation("");
                }}>
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Call to Action */}
          <Card className="mt-8 bg-primary text-white">
            <CardContent className="text-center py-8">
              <h3 className="text-2xl font-bold mb-4">Don't See Your Issue?</h3>
              <p className="text-blue-100 mb-6">
                File a new complaint and let your community know about problems in your area
              </p>
              <Link to="/raise-complaint">
                <Button variant="secondary" size="lg" className="hover-scale">
                  File New Complaint
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrowseIssues;