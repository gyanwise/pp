import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Upload, 
  MapPin, 
  Camera, 
  FileText, 
  Phone, 
  User, 
  Mail,
  Shield,
  AlertCircle,
  Bot,
  Mic,
  CheckCircle
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VoiceToText from "@/components/VoiceToText";
import ComplaintSimilarity from "@/components/ComplaintSimilarity";
import QRCodeGenerator from "@/components/QRCodeGenerator";
import SimpleLiveCamera from "@/components/SimpleLiveCamera";
import ComplaintMap from "@/components/ComplaintMap";
import SimpleLocationPicker from "@/components/SimpleLocationPicker";

const RaiseComplaint = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    category: "",
    description: "",
    location: "",
    latitude: null as number | null,
    longitude: null as number | null,
    address: "",
    anonymous: false,
    agreeTerms: false,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [showMitra, setShowMitra] = useState(true);
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [similarComplaints, setSimilarComplaints] = useState([]);
  const [generatedComplaintId, setGeneratedComplaintId] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [livePhotos, setLivePhotos] = useState<any[]>([]);
  const [showMap, setShowMap] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState<any>(null);

  const departmentMapping = {
    "Roads & Infrastructure": {
      dept: "Public Works Department (PWD)",
      sla: "72 hours",
      priority: "High",
      contact: "pwd@gov.in"
    },
    "Electricity & Power": {
      dept: "State Electricity Board",
      sla: "48 hours",
      priority: "High",
      contact: "electricity@gov.in"
    },
    "Water Supply & Sanitation": {
      dept: "Water Works Department",
      sla: "72 hours",
      priority: "High",
      contact: "water@gov.in"
    },
    "Healthcare Services": {
      dept: "Health & Family Welfare Department",
      sla: "24 hours",
      priority: "Critical",
      contact: "health@gov.in"
    },
    "Women Safety": {
      dept: "Women & Child Development",
      sla: "12 hours",
      priority: "Critical",
      contact: "women@gov.in"
    },
    "Police & Emergency": {
      dept: "Police Department",
      sla: "6 hours",
      priority: "Critical",
      contact: "police@gov.in"
    },
    "Education & Schools": {
      dept: "Education Department",
      sla: "96 hours",
      priority: "Medium",
      contact: "education@gov.in"
    },
    "Government Service Delay": {
      dept: "Administrative Reform Department",
      sla: "120 hours",
      priority: "Medium",
      contact: "admin@gov.in"
    },
    "Housing & Construction": {
      dept: "Housing & Urban Development",
      sla: "168 hours",
      priority: "Medium",
      contact: "housing@gov.in"
    },
    "Mental Health Support": {
      dept: "Health & Mental Wellness Department",
      sla: "24 hours",
      priority: "High",
      contact: "mental@gov.in"
    },
    "Environmental Issues": {
      dept: "Environment & Forest Department",
      sla: "96 hours",
      priority: "Medium",
      contact: "environment@gov.in"
    },
    "RTI & Information Access": {
      dept: "RTI Cell - Information Commission",
      sla: "720 hours",
      priority: "Low",
      contact: "rti@gov.in"
    }
  };

  const categories = Object.keys(departmentMapping);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(event.target.files || []);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const generateComplaintId = () => {
    return `PPI${Date.now().toString().slice(-8)}`;
  };

  const handleVoiceTranscript = (transcript: string) => {
    setFormData(prev => ({
      ...prev,
      description: transcript
    }));
  };

  const handleSimilarFound = (similar: any[]) => {
    setSimilarComplaints(similar);
  };

  const handleLivePhotoCapture = (photo: any) => {
    setLivePhotos(prev => [...prev, photo]);
  };

  const removeLivePhoto = (index: number) => {
    setLivePhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleLocationSelect = (location: {
    latitude: number;
    longitude: number;
    address?: string;
  }) => {
    setFormData(prev => ({
      ...prev,
      latitude: location.latitude,
      longitude: location.longitude,
      address: location.address || '',
      location: `${location.latitude}, ${location.longitude}`
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeTerms) {
      toast.error("Please agree to terms and conditions");
      return;
    }

    if (!formData.category || !formData.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const complaintId = generateComplaintId();
    setGeneratedComplaintId(complaintId);
    const selectedDept = departmentMapping[formData.category as keyof typeof departmentMapping];
    
    // Calculate expected resolution time
    const currentDate = new Date();
    const resolutionHours = parseInt(selectedDept.sla.split(' ')[0]);
    const expectedResolution = new Date(currentDate.getTime() + (resolutionHours * 60 * 60 * 1000));
    
    // Create complaint object for map display - prioritize form location over live photo location
    const lat = formData.latitude || (livePhotos.length > 0 && livePhotos[0].location ? livePhotos[0].location.latitude : null);
    const lng = formData.longitude || (livePhotos.length > 0 && livePhotos[0].location ? livePhotos[0].location.longitude : null);
    const address = formData.address || (livePhotos.length > 0 && livePhotos[0].location ? livePhotos[0].location.address : null);
    
    if (lat && lng) {
      setSubmittedComplaint({
        id: complaintId,
        title: formData.description.substring(0, 50) + '...',
        description: formData.description,
        category: formData.category,
        latitude: lat,
        longitude: lng,
        timestamp: Date.now(),
        address: address || 'Address not available',
        status: 'Pending',
        priority: selectedDept.priority
      });
    }
    
    // Auto-forward complaint to department
    toast.success(`Complaint filed successfully! Your ID: ${complaintId}`, {
      description: `Auto-forwarded to ${selectedDept.dept}. Expected resolution: ${expectedResolution.toLocaleDateString()}`
    });

    // Show success state
    setShowSuccess(true);

    // Show department assignment details
    setTimeout(() => {
      toast.info(`Department Assignment`, {
        description: `${selectedDept.dept} will resolve within ${selectedDept.sla} (${selectedDept.priority} priority)`
      });
    }, 2000);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          handleLocationSelect({
            latitude,
            longitude,
            address: 'Current location detected'
          });
          toast.success("Current location detected successfully");
        },
        () => {
          toast.error("Unable to detect location. Please use the map to select manually.");
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    }
  };

  if (showSuccess) {
    const trackingUrl = `${window.location.origin}/track-complaint?id=${generatedComplaintId}`;
    
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-success-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Complaint Filed Successfully!
              </h1>
              <p className="text-xl text-muted-foreground">
                Your complaint ID: <strong className="text-primary">{generatedComplaintId}</strong>
              </p>
            </div>

            <div className="space-y-6">
              <QRCodeGenerator 
                complaintId={generatedComplaintId}
                trackingUrl={trackingUrl}
              />

              <Card>
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">1</div>
                    <div>
                      <div className="font-medium">Department Assignment</div>
                      <div className="text-sm text-muted-foreground">Your complaint has been automatically forwarded to the relevant department</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">2</div>
                    <div>
                      <div className="font-medium">Officer Assignment</div>
                      <div className="text-sm text-muted-foreground">An officer will be assigned within 24 hours</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">3</div>
                    <div>
                      <div className="font-medium">Resolution</div>
                      <div className="text-sm text-muted-foreground">Expected resolution within 72 hours</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex space-x-4">
                <Button 
                  onClick={() => window.location.href = `/track-complaint?id=${generatedComplaintId}`}
                  className="flex-1"
                >
                  Track Complaint
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setShowSuccess(false);
                    setFormData({
                      name: "",
                      mobile: "",
                      email: "",
                      category: "",
                      description: "",
                      location: "",
                      latitude: null,
                      longitude: null,
                      address: "",
                      anonymous: false,
                      agreeTerms: false,
                    });
                    setFiles([]);
                    setGeneratedComplaintId('');
                  }}
                  className="flex-1"
                >
                  File Another
                </Button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Mitra AI Assistant */}
      {showMitra && (
        <div className="bg-primary text-white p-4">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Hi! I'm Mitra, your AI assistant</div>
                <div className="text-sm text-blue-100">I'll help you file your complaint step by step</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white hover:bg-white/10"
                onClick={() => setShowVoiceInput(!showVoiceInput)}
              >
                <Mic className="h-4 w-4 mr-1" />
                Voice
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white hover:bg-white/10"
                onClick={() => setShowMitra(false)}
              >
                ×
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              File Your Complaint
            </h1>
            <p className="text-xl text-muted-foreground">
              Let your voice be heard. We'll forward your complaint to the right department.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Voice Input */}
              <VoiceToText 
                onTranscript={handleVoiceTranscript}
                isActive={showVoiceInput}
              />

              {/* Live Camera Component */}
              <SimpleLiveCamera 
                onPhotoCapture={handleLivePhotoCapture}
                disabled={!formData.category}
              />

              {/* Live Photos Display */}
              {livePhotos.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>GPS Verified Evidence ({livePhotos.length})</CardTitle>
                    <CardDescription>Photos captured with location verification</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {livePhotos.map((photo, index) => (
                        <div key={index} className="relative group">
                          <img 
                            src={photo.preview} 
                            alt={`Evidence ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => removeLivePhoto(index)}
                            className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                          <div className="absolute bottom-2 left-2 right-2">
                            <Badge className="text-xs bg-success text-success-foreground">
                              GPS: {photo.location.latitude.toFixed(4)}, {photo.location.longitude.toFixed(4)}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Complaint Details</span>
                  </CardTitle>
                  <CardDescription>
                    Fill in the details below. Fields marked with * are required.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center space-x-2">
                        <User className="h-5 w-5" />
                        <span>Personal Information</span>
                      </h3>
                      
                      <div className="flex items-center space-x-2 mb-4">
                        <Checkbox
                          id="anonymous"
                          checked={formData.anonymous}
                          onCheckedChange={(checked) => handleInputChange("anonymous", checked)}
                        />
                        <Label htmlFor="anonymous" className="text-sm">
                          Submit anonymously (your details will be kept confidential)
                        </Label>
                      </div>

                      {!formData.anonymous && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => handleInputChange("name", e.target.value)}
                              placeholder="Enter your full name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                              placeholder="your.email@example.com"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <Label htmlFor="mobile">Mobile Number *</Label>
                        <Input
                          id="mobile"
                          value={formData.mobile}
                          onChange={(e) => handleInputChange("mobile", e.target.value)}
                          placeholder="+91 9876543210"
                          required
                        />
                      </div>
                    </div>

                    {/* Complaint Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Complaint Information</h3>
                      
                       <div>
                         <Label htmlFor="category">Category *</Label>
                         <Select onValueChange={(value) => handleInputChange("category", value)}>
                           <SelectTrigger>
                             <SelectValue placeholder="Select complaint category" />
                           </SelectTrigger>
                           <SelectContent>
                             {categories.map((category) => (
                               <SelectItem key={category} value={category}>
                                 <div className="flex justify-between items-center w-full">
                                   <span>{category}</span>
                                   <Badge variant="outline" className="ml-2 text-xs">
                                     {departmentMapping[category as keyof typeof departmentMapping].priority}
                                   </Badge>
                                 </div>
                               </SelectItem>
                             ))}
                           </SelectContent>
                         </Select>
                         {formData.category && (
                           <div className="mt-2 p-3 bg-muted rounded-md text-sm">
                             <div className="font-semibold text-primary">
                               Will be forwarded to: {departmentMapping[formData.category as keyof typeof departmentMapping].dept}
                             </div>
                             <div className="text-muted-foreground">
                               Expected Resolution: {departmentMapping[formData.category as keyof typeof departmentMapping].sla} 
                               ({departmentMapping[formData.category as keyof typeof departmentMapping].priority} Priority)
                             </div>
                           </div>
                         )}
                       </div>

                      <div>
                        <Label htmlFor="description">Description of Problem *</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => handleInputChange("description", e.target.value)}
                          placeholder="Describe your complaint in detail. Include what happened, when, and any other relevant information..."
                          rows={5}
                          required
                        />
                      </div>

                       <div>
                         <Label htmlFor="location">Location (Manual Entry)</Label>
                         <div className="flex space-x-2">
                           <Input
                             id="location"
                             value={formData.location}
                             onChange={(e) => handleInputChange("location", e.target.value)}
                             placeholder="Enter address or coordinates"
                           />
                           <Button
                             type="button"
                             variant="outline"
                             onClick={getCurrentLocation}
                             className="shrink-0"
                           >
                             <MapPin className="h-4 w-4" />
                           </Button>
                         </div>
                         {formData.latitude && formData.longitude && (
                           <div className="mt-2 text-sm text-muted-foreground">
                             📍 Map location: {formData.latitude.toFixed(6)}, {formData.longitude.toFixed(6)}
                             {formData.address && <div>Address: {formData.address}</div>}
                           </div>
                         )}
                       </div>
                     </div>

                     {/* Interactive Location Map */}
                     <div className="space-y-4">
                       <h3 className="text-lg font-semibold flex items-center space-x-2">
                         <MapPin className="h-5 w-5" />
                         <span>Interactive Location Picker</span>
                       </h3>
                       <SimpleLocationPicker
                         onLocationSelect={handleLocationSelect}
                         initialLocation={formData.latitude && formData.longitude ? {
                           latitude: formData.latitude,
                           longitude: formData.longitude
                         } : undefined}
                         disabled={!formData.category}
                       />
                     </div>

                     {/* Similarity Check */}
                    {formData.description && formData.category && (
                      <ComplaintSimilarity
                        description={formData.description}
                        location={formData.location}
                        category={formData.category}
                        onSimilarFound={handleSimilarFound}
                      />
                    )}

                    {/* Additional File Upload (Legacy) */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center space-x-2">
                        <Upload className="h-5 w-5" />
                        <span>Additional Documents</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Use Live Camera above for evidence photos. This section is for additional documents only.
                      </p>
                      
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center opacity-50">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-muted-foreground mb-2">
                          Upload documents (PDF, DOC) - Max 5 files, 5MB each
                        </p>
                        <Input
                          type="file"
                          multiple
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileUpload}
                          className="max-w-xs mx-auto"
                        />
                      </div>

                      {files.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {files.map((file, index) => (
                            <Badge key={index} variant="secondary" className="px-3 py-1">
                              {file.name}
                              <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="ml-2 text-red-500 hover:text-red-700"
                              >
                                ×
                              </button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Terms and Submit */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="agreeTerms"
                          checked={formData.agreeTerms}
                          onCheckedChange={(checked) => handleInputChange("agreeTerms", checked)}
                          required
                        />
                        <Label htmlFor="agreeTerms" className="text-sm">
                          I agree to the Terms and Conditions and Privacy Policy. I understand that 
                          providing false information is punishable under law.
                        </Label>
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        <FileText className="h-5 w-5 mr-2" />
                        Submit Complaint
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Help Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Need Help?</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Phone className="h-4 w-4 mt-1 text-primary" />
                    <div>
                      <div className="font-semibold">Helpline</div>
                      <div className="text-sm text-muted-foreground">1800-123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Mail className="h-4 w-4 mt-1 text-primary" />
                    <div>
                      <div className="font-semibold">Email Support</div>
                      <div className="text-sm text-muted-foreground">help@peoplepower.in</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tips Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertCircle className="h-5 w-5" />
                    <span>Filing Tips</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>• Be specific about the location and time</li>
                    <li>• Upload clear photos as evidence</li>
                    <li>• Choose the correct category for faster resolution</li>
                    <li>• Keep your complaint ID safe for tracking</li>
                    <li>• You'll receive SMS/Email updates automatically</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Live Map Toggle */}
              <Card>
                <CardHeader>
                  <CardTitle>Live Complaint Map</CardTitle>
                  <CardDescription>View all complaints in your area</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    onClick={() => setShowMap(!showMap)}
                    variant="outline"
                    className="w-full"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    {showMap ? 'Hide Map' : 'Show Live Map'}
                  </Button>
                </CardContent>
              </Card>

              {/* Emergency Numbers */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">Emergency Numbers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Police</span>
                    <span className="font-semibold">100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fire</span>
                    <span className="font-semibold">101</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ambulance</span>
                    <span className="font-semibold">108</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Women Helpline</span>
                    <span className="font-semibold">1091</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Live Map Section */}
          {showMap && (
            <div className="mt-8">
              <ComplaintMap 
                newComplaint={submittedComplaint}
                height="600px"
              />
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RaiseComplaint;
