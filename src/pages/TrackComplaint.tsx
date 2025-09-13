import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  MapPin,
  Calendar,
  User,
  Phone
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const TrackComplaint = () => {
  const [complaintId, setComplaintId] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for demonstration with enhanced tracking
  const mockComplaints = {
    "PPI12345678": {
      id: "PPI12345678",
      title: "Broken Street Light on MG Road",
      category: "Electricity & Power",
      description: "Street light near bus stop has been non-functional for 2 weeks causing safety concerns",
      status: "In Progress",
      priority: "High",
      location: "MG Road, Sector 15, Mumbai, Maharashtra",
      submittedDate: "2024-01-15",
      submittedTime: "14:30",
      expectedResolution: "2024-01-17 14:30",
      slaHours: 72,
      timeRemaining: "18 hours 30 minutes",
      assignedDepartment: "State Electricity Board - Mumbai Division",
      assignedOfficer: "Rajesh Kumar",
      officerContact: "+91 9876543210",
      citizenRating: null,
      escalationLevel: 1,
      updates: [
        {
          date: "2024-01-15",
          time: "14:30",
          status: "Submitted",
          message: "Complaint received and auto-forwarded to State Electricity Board",
          officer: "System Auto-Routing",
          slaTimer: "72 hours SLA activated"
        },
        {
          date: "2024-01-15",
          time: "15:45",
          status: "Acknowledged",
          message: "Complaint acknowledged by State Electricity Board. Case ID: SEB-2024-0156",
          officer: "Amit Sharma (Duty Officer)",
          slaTimer: "70 hours 45 minutes remaining"
        },
        {
          date: "2024-01-16",
          time: "09:30",
          status: "In Progress",
          message: "Technical team assigned. Site inspection scheduled within 6 hours.",
          officer: "Rajesh Kumar (Field Engineer)",
          slaTimer: "53 hours 0 minutes remaining"
        },
        {
          date: "2024-01-16",
          time: "16:15",
          status: "Site Inspection",
          message: "Site inspected. Faulty transformer identified. High priority issue confirmed.",
          officer: "Rajesh Kumar",
          slaTimer: "46 hours 15 minutes remaining"
        },
        {
          date: "2024-01-17",
          time: "08:00",
          status: "Parts Procurement",
          message: "Replacement parts ordered. Installation scheduled today by 2 PM.",
          officer: "Rajesh Kumar",
          slaTimer: "30 hours 30 minutes remaining"
        }
      ]
    },
    "PWD87654321": {
      id: "PWD87654321",
      title: "Pothole on NH-48 Highway",
      category: "Roads & Infrastructure",
      description: "Large pothole causing vehicle damage near toll plaza. Multiple accidents reported.",
      status: "Resolved",
      priority: "Critical",
      location: "NH-48, KM 45, Gurgaon, Haryana",
      submittedDate: "2024-01-10",
      submittedTime: "09:15",
      expectedResolution: "2024-01-13 09:15",
      slaHours: 72,
      timeRemaining: "Completed",
      assignedDepartment: "Public Works Department - Gurgaon Division",
      assignedOfficer: "Suresh Patel",
      officerContact: "+91 9123456789",
      citizenRating: 5,
      escalationLevel: 0,
      updates: [
        {
          date: "2024-01-10",
          time: "09:15",
          status: "Submitted",
          message: "Critical road safety complaint received and forwarded to PWD",
          officer: "System Auto-Routing",
          slaTimer: "72 hours SLA activated"
        },
        {
          date: "2024-01-10",
          time: "11:30",
          status: "Acknowledged",
          message: "Priority complaint acknowledged. Emergency repair team dispatched.",
          officer: "Suresh Patel (Division Engineer)",
          slaTimer: "69 hours 45 minutes remaining"
        },
        {
          date: "2024-01-10",
          time: "14:00",
          status: "Site Inspection",
          message: "Site inspected. Confirmed large pothole requiring immediate repair.",
          officer: "Suresh Patel",
          slaTimer: "67 hours 15 minutes remaining"
        },
        {
          date: "2024-01-11",
          time: "08:00",
          status: "Work Started",
          message: "Road repair work commenced. Expected completion by evening.",
          officer: "Suresh Patel",
          slaTimer: "49 hours 15 minutes remaining"
        },
        {
          date: "2024-01-11",
          time: "18:30",
          status: "Resolved",
          message: "Pothole filled and road surface restored. Quality check completed.",
          officer: "Suresh Patel",
          slaTimer: "Resolved within SLA"
        }
      ]
    },
    "WTR11223344": {
      id: "WTR11223344",
      title: "No Water Supply in Residential Area",
      category: "Water Supply",
      description: "No water supply for 3 days in entire colony. Affecting 200+ families.",
      status: "Under Review",
      priority: "High",
      location: "Shastri Nagar, Block-C, Delhi",
      submittedDate: "2024-01-18",
      submittedTime: "07:00",
      expectedResolution: "2024-01-21 07:00",
      slaHours: 72,
      timeRemaining: "65 hours 45 minutes",
      assignedDepartment: "Delhi Jal Board - Central Division",
      assignedOfficer: "Priya Sharma",
      officerContact: "+91 9876512345",
      citizenRating: null,
      escalationLevel: 0,
      updates: [
        {
          date: "2024-01-18",
          time: "07:00",
          status: "Submitted",
          message: "Water supply complaint received and forwarded to Delhi Jal Board",
          officer: "System Auto-Routing",
          slaTimer: "72 hours SLA activated"
        },
        {
          date: "2024-01-18",
          time: "09:30",
          status: "Acknowledged",
          message: "Complaint acknowledged. Technical team assigned for investigation.",
          officer: "Priya Sharma (Executive Engineer)",
          slaTimer: "69 hours 30 minutes remaining"
        },
        {
          date: "2024-01-18",
          time: "14:15",
          status: "Under Review",
          message: "Pipeline inspection ongoing. Possible main line blockage identified.",
          officer: "Priya Sharma",
          slaTimer: "64 hours 45 minutes remaining"
        }
      ]
    },
    "POL55667788": {
      id: "POL55667788",
      title: "Illegal Parking Blocking Traffic",
      category: "Traffic & Transport",
      description: "Cars parked illegally blocking main road during peak hours daily",
      status: "Overdue",
      priority: "Medium",
      location: "Commercial Street, Bangalore, Karnataka",
      submittedDate: "2024-01-12",
      submittedTime: "16:45",
      expectedResolution: "2024-01-15 16:45",
      slaHours: 72,
      timeRemaining: "Overdue by 24 hours",
      assignedDepartment: "Bangalore Traffic Police - Commercial Street Station",
      assignedOfficer: "Inspector Venkatesh",
      officerContact: "+91 9845123456",
      citizenRating: null,
      escalationLevel: 2,
      updates: [
        {
          date: "2024-01-12",
          time: "16:45",
          status: "Submitted",
          message: "Traffic complaint received and forwarded to Traffic Police",
          officer: "System Auto-Routing",
          slaTimer: "72 hours SLA activated"
        },
        {
          date: "2024-01-13",
          time: "10:30",
          status: "Acknowledged",
          message: "Complaint acknowledged. Beat constable assigned for verification.",
          officer: "Inspector Venkatesh",
          slaTimer: "54 hours 15 minutes remaining"
        },
        {
          date: "2024-01-16",
          time: "18:00",
          status: "Escalated",
          message: "Case escalated to ACP office due to SLA breach. Immediate action required.",
          officer: "System Auto-Escalation",
          slaTimer: "Overdue - Escalated to higher authority"
        }
      ]
    },
    "SAN99887766": {
      id: "SAN99887766",
      title: "Garbage Not Collected for Week",
      category: "Sanitation & Cleanliness",
      description: "Garbage collection stopped in our area for past 7 days. Health hazard created.",
      status: "In Progress",
      priority: "High",
      location: "Model Town, Phase-2, Ludhiana, Punjab",
      submittedDate: "2024-01-16",
      submittedTime: "11:20",
      expectedResolution: "2024-01-19 11:20",
      slaHours: 72,
      timeRemaining: "42 hours 15 minutes",
      assignedDepartment: "Municipal Corporation Ludhiana - Sanitation Wing",
      assignedOfficer: "Harpreet Singh",
      officerContact: "+91 9878123456",
      citizenRating: null,
      escalationLevel: 0,
      updates: [
        {
          date: "2024-01-16",
          time: "11:20",
          status: "Submitted",
          message: "Sanitation complaint received and forwarded to Municipal Corporation",
          officer: "System Auto-Routing",
          slaTimer: "72 hours SLA activated"
        },
        {
          date: "2024-01-16",
          time: "13:45",
          status: "Acknowledged",
          message: "Complaint verified. Garbage collection vehicle breakdown reported.",
          officer: "Harpreet Singh (Sanitation Inspector)",
          slaTimer: "69 hours 35 minutes remaining"
        },
        {
          date: "2024-01-17",
          time: "09:00",
          status: "In Progress",
          message: "Backup collection vehicle arranged. Collection to resume today.",
          officer: "Harpreet Singh",
          slaTimer: "50 hours 20 minutes remaining"
        }
      ]
    }
  };

  const handleSearch = async () => {
    if (!complaintId.trim()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const foundComplaint = mockComplaints[complaintId.toUpperCase()];
      if (foundComplaint) {
        setSearchResult(foundComplaint);
      } else {
        setSearchResult(null);
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "submitted":
      case "acknowledged":
        return "bg-blue-100 text-blue-800";
      case "in progress":
      case "under review":
        return "bg-yellow-100 text-yellow-800";
      case "resolved":
      case "completed":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status.toLowerCase()) {
      case "submitted":
        return 25;
      case "acknowledged":
        return 40;
      case "in progress":
      case "under review":
        return 70;
      case "resolved":
      case "completed":
        return 100;
      default:
        return 0;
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Track Your Complaint
            </h1>
            <p className="text-xl text-muted-foreground">
              Enter your complaint ID to check the current status and progress
            </p>
          </div>

          {/* Search Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Find Your Complaint</span>
              </CardTitle>
              <CardDescription>
                Enter your complaint ID to track status
              </CardDescription>
              <div className="mt-3 p-3 bg-muted rounded-lg">
                <div className="text-sm font-semibold text-muted-foreground mb-2">Test with these Demo IDs:</div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  <button 
                    onClick={() => setComplaintId("PPI12345678")}
                    className="bg-background px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    PPI12345678
                  </button>
                  <button 
                    onClick={() => setComplaintId("PWD87654321")}
                    className="bg-background px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    PWD87654321
                  </button>
                  <button 
                    onClick={() => setComplaintId("WTR11223344")}
                    className="bg-background px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    WTR11223344
                  </button>
                  <button 
                    onClick={() => setComplaintId("POL55667788")}
                    className="bg-background px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    POL55667788
                  </button>
                  <button 
                    onClick={() => setComplaintId("SAN99887766")}
                    className="bg-background px-2 py-1 rounded hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    SAN99887766
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Label htmlFor="complaintId">Complaint ID</Label>
                  <Input
                    id="complaintId"
                    value={complaintId}
                    onChange={(e) => setComplaintId(e.target.value)}
                    placeholder="Enter your complaint ID (e.g., PPI12345678)"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <div className="self-end">
                  <Button onClick={handleSearch} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Clock className="h-4 w-4 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="h-4 w-4 mr-2" />
                        Track Status
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {searchResult && (
            <div className="space-y-6">
              {/* Complaint Overview */}
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-5 w-5" />
                        <span>{searchResult.title}</span>
                      </CardTitle>
                      <CardDescription>
                        Complaint ID: {searchResult.id}
                      </CardDescription>
                    </div>
                    <div className="flex flex-col md:items-end space-y-2 mt-4 md:mt-0">
                      <Badge className={getStatusColor(searchResult.status)}>
                        {searchResult.status}
                      </Badge>
                      <Badge className={getPriorityColor(searchResult.priority)}>
                        {searchResult.priority} Priority
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{getProgressPercentage(searchResult.status)}%</span>
                      </div>
                      <Progress value={getProgressPercentage(searchResult.status)} className="h-2" />
                    </div>

                     {/* Live Timer & SLA */}
                     <div className="bg-primary/5 border-l-4 border-primary p-4 rounded mb-4">
                       <div className="flex items-center justify-between">
                         <div>
                           <div className="text-sm font-semibold text-primary">72-Hour Resolution Target</div>
                           <div className="text-lg font-bold text-foreground">{searchResult.timeRemaining}</div>
                           <div className="text-sm text-muted-foreground">Time remaining to resolve</div>
                         </div>
                         <div className="text-right">
                           <div className="text-sm font-semibold text-muted-foreground">SLA Compliance</div>
                           <div className="text-lg font-bold text-success">On Track</div>
                           <div className="text-sm text-muted-foreground">Priority: {searchResult.priority}</div>
                         </div>
                       </div>
                     </div>

                     {/* Details Grid */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-3">
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Category</div>
                           <div>{searchResult.category}</div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Submitted</div>
                           <div className="flex items-center space-x-1">
                             <Calendar className="h-4 w-4" />
                             <span>{searchResult.submittedDate} at {searchResult.submittedTime}</span>
                           </div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Target Resolution</div>
                           <div className="flex items-center space-x-1">
                             <Clock className="h-4 w-4" />
                             <span className="text-primary font-semibold">{searchResult.expectedResolution}</span>
                           </div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Escalation Level</div>
                           <Badge variant={searchResult.escalationLevel > 1 ? "destructive" : "secondary"}>
                             Level {searchResult.escalationLevel}
                           </Badge>
                         </div>
                       </div>
                       <div className="space-y-3">
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Location</div>
                           <div className="flex items-start space-x-1">
                             <MapPin className="h-4 w-4 mt-0.5" />
                             <span>{searchResult.location}</span>
                           </div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Department</div>
                           <div className="font-medium text-primary">{searchResult.assignedDepartment}</div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Field Officer</div>
                           <div className="flex items-center space-x-1">
                             <User className="h-4 w-4" />
                             <span className="font-medium">{searchResult.assignedOfficer}</span>
                           </div>
                         </div>
                         <div>
                           <div className="text-sm font-semibold text-muted-foreground">Direct Contact</div>
                           <div className="flex items-center space-x-1">
                             <Phone className="h-4 w-4" />
                             <span className="text-primary font-medium">{searchResult.officerContact}</span>
                           </div>
                         </div>
                       </div>
                     </div>

                    {/* Description */}
                    <div>
                      <div className="text-sm font-semibold text-muted-foreground mb-2">Description</div>
                      <p className="text-sm bg-muted p-3 rounded">{searchResult.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Status Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Status Timeline</span>
                  </CardTitle>
                  <CardDescription>
                    Track the progress of your complaint from submission to resolution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="space-y-4">
                     {searchResult.updates.map((update: any, index: number) => (
                       <div key={index} className="flex space-x-4">
                         <div className="flex flex-col items-center">
                           <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                             index === 0 ? 'bg-primary text-white' : 'bg-muted-foreground text-white'
                           }`}>
                             <div className="w-2 h-2 rounded-full bg-current" />
                           </div>
                           {index < searchResult.updates.length - 1 && (
                             <div className="w-px h-12 bg-muted-foreground/30 mt-2" />
                           )}
                         </div>
                         <div className="flex-1 pb-4 border-l-2 border-transparent pl-4">
                           <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                             <div className="flex items-center space-x-2">
                               <Badge className={getStatusColor(update.status)} variant="secondary">
                                 {update.status}
                               </Badge>
                               {update.slaTimer && (
                                 <Badge variant="outline" className="text-xs text-primary">
                                   {update.slaTimer}
                                 </Badge>
                               )}
                             </div>
                             <span className="text-sm text-muted-foreground">
                               {update.date} • {update.time}
                             </span>
                           </div>
                           <p className="text-sm mb-2 text-foreground font-medium">{update.message}</p>
                           <div className="flex items-center space-x-2">
                             <User className="h-3 w-3 text-muted-foreground" />
                             <p className="text-xs text-muted-foreground">{update.officer}</p>
                           </div>
                         </div>
                       </div>
                     ))}
                   </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Phone className="h-5 w-5" />
                    <span>Contact Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-semibold text-muted-foreground">Assigned Officer</div>
                      <div>{searchResult.assignedOfficer}</div>
                      <div className="text-sm text-muted-foreground">{searchResult.officerContact}</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-muted-foreground">Department</div>
                      <div>{searchResult.assignedDepartment}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {searchResult === null && complaintId && !isLoading && (
            <Card>
              <CardContent className="text-center py-8">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Complaint Not Found</h3>
                <p className="text-muted-foreground mb-4">
                  No complaint found with ID: {complaintId}
                </p>
                <p className="text-sm text-muted-foreground">
                  Please check your complaint ID and try again. If you continue to face issues, 
                  contact our support team.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Help Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <Phone className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">Call Support</div>
                  <div className="text-sm text-muted-foreground">1800-123-4567</div>
                </div>
                <div>
                  <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">Email Support</div>
                  <div className="text-sm text-muted-foreground">help@peoplepower.in</div>
                </div>
                <div>
                  <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">Response Time</div>
                  <div className="text-sm text-muted-foreground">Within 24 hours</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TrackComplaint;