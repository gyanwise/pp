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
  Users, 
  Heart, 
  Award, 
  Clock, 
  CheckCircle, 
  UserPlus,
  GraduationCap,
  Scale,
  Stethoscope,
  Shield,
  Building,
  MapPin,
  Mail,
  Phone
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    city: "",
    profession: "",
    expertise: [],
    experience: "",
    availability: "",
    motivation: "",
    agreeTerms: false,
  });

  const expertiseAreas = [
    { id: "legal", label: "Legal Advice", icon: Scale, color: "bg-blue-100 text-blue-600" },
    { id: "healthcare", label: "Healthcare", icon: Stethoscope, color: "bg-red-100 text-red-600" },
    { id: "engineering", label: "Civil Engineering", icon: Building, color: "bg-gray-100 text-gray-600" },
    { id: "education", label: "Education", icon: GraduationCap, color: "bg-green-100 text-green-600" },
    { id: "safety", label: "Safety & Security", icon: Shield, color: "bg-purple-100 text-purple-600" },
    { id: "social", label: "Social Work", icon: Heart, color: "bg-pink-100 text-pink-600" },
  ];

  const volunteerStats = [
    { icon: Users, label: "Active Volunteers", value: "2,847", color: "text-primary" },
    { icon: Award, label: "Cases Resolved", value: "5,632", color: "text-success" },
    { icon: Clock, label: "Avg Response Time", value: "4 hours", color: "text-warning" },
    { icon: CheckCircle, label: "Success Rate", value: "94%", color: "text-success" },
  ];

  const volunteerTypes = [
    {
      title: "Legal Expert",
      description: "Help citizens understand their rights and provide legal guidance",
      requirements: ["Law degree", "2+ years experience", "Good communication skills"],
      commitment: "5-10 hours/week",
      icon: Scale,
    },
    {
      title: "Technical Advisor",
      description: "Review infrastructure complaints and provide technical solutions",
      requirements: ["Engineering background", "Field experience", "Problem-solving skills"],
      commitment: "3-8 hours/week",
      icon: Building,
    },
    {
      title: "Community Coordinator",
      description: "Help coordinate between citizens and government departments",
      requirements: ["Local knowledge", "Communication skills", "Time availability"],
      commitment: "10-15 hours/week",
      icon: Users,
    },
    {
      title: "Healthcare Volunteer",
      description: "Assist with health-related complaints and medical guidance",
      requirements: ["Medical background", "Valid license", "Empathy"],
      commitment: "6-12 hours/week",
      icon: Stethoscope,
    },
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleExpertiseChange = (expertiseId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      expertise: checked 
        ? [...prev.expertise, expertiseId]
        : prev.expertise.filter(id => id !== expertiseId)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeTerms) {
      toast.error("Please agree to terms and conditions");
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate form submission
    toast.success("Volunteer application submitted successfully!", {
      description: "We'll review your application and contact you within 48 hours"
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      age: "",
      city: "",
      profession: "",
      expertise: [],
      experience: "",
      availability: "",
      motivation: "",
      agreeTerms: false,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Join as a Volunteer
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Be the bridge between citizens and solutions. Help your community by volunteering 
              your expertise and time to resolve complaints and improve lives.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {volunteerStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <Icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Volunteer Types */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">How You Can Help</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {volunteerTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Icon className="h-6 w-6 text-primary" />
                        <span>{type.title}</span>
                      </CardTitle>
                      <CardDescription>{type.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm font-semibold text-muted-foreground">Requirements:</div>
                          <ul className="text-sm text-muted-foreground list-disc list-inside">
                            {type.requirements.map((req, i) => (
                              <li key={i}>{req}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-muted-foreground">Time Commitment:</div>
                          <div className="text-sm text-muted-foreground">{type.commitment}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <UserPlus className="h-5 w-5" />
                    <span>Volunteer Application</span>
                  </CardTitle>
                  <CardDescription>
                    Fill in your details to join our volunteer community
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Personal Information</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your.email@example.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="+91 9876543210"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="age">Age</Label>
                          <Input
                            id="age"
                            value={formData.age}
                            onChange={(e) => handleInputChange("age", e.target.value)}
                            placeholder="25"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => handleInputChange("city", e.target.value)}
                            placeholder="Mumbai"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="profession">Current Profession</Label>
                        <Input
                          id="profession"
                          value={formData.profession}
                          onChange={(e) => handleInputChange("profession", e.target.value)}
                          placeholder="Software Engineer, Lawyer, Doctor, etc."
                        />
                      </div>
                    </div>

                    {/* Expertise Areas */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Areas of Expertise</h3>
                      <p className="text-sm text-muted-foreground">
                        Select the areas where you can provide volunteer support
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {expertiseAreas.map((area) => {
                          const Icon = area.icon;
                          return (
                            <div key={area.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={area.id}
                                checked={formData.expertise.includes(area.id)}
                                onCheckedChange={(checked) => handleExpertiseChange(area.id, checked as boolean)}
                              />
                              <Label htmlFor={area.id} className="flex items-center space-x-2 cursor-pointer">
                                <div className={`w-6 h-6 rounded flex items-center justify-center ${area.color}`}>
                                  <Icon className="h-3 w-3" />
                                </div>
                                <span className="text-sm">{area.label}</span>
                              </Label>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Experience & Availability */}
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="experience">Relevant Experience</Label>
                        <Textarea
                          id="experience"
                          value={formData.experience}
                          onChange={(e) => handleInputChange("experience", e.target.value)}
                          placeholder="Describe your relevant experience, qualifications, and skills..."
                          rows={3}
                        />
                      </div>

                      <div>
                        <Label htmlFor="availability">Time Availability</Label>
                        <Select onValueChange={(value) => handleInputChange("availability", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your availability" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-5 hours/week">1-5 hours per week</SelectItem>
                            <SelectItem value="5-10 hours/week">5-10 hours per week</SelectItem>
                            <SelectItem value="10-15 hours/week">10-15 hours per week</SelectItem>
                            <SelectItem value="15+ hours/week">15+ hours per week</SelectItem>
                            <SelectItem value="flexible">Flexible schedule</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="motivation">Why do you want to volunteer?</Label>
                        <Textarea
                          id="motivation"
                          value={formData.motivation}
                          onChange={(e) => handleInputChange("motivation", e.target.value)}
                          placeholder="Share your motivation to volunteer with PeoplePower.in..."
                          rows={3}
                        />
                      </div>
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
                          I agree to the Volunteer Terms and Conditions and commit to 
                          maintaining confidentiality and professionalism while helping citizens.
                        </Label>
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        <UserPlus className="h-5 w-5 mr-2" />
                        Submit Volunteer Application
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Benefits Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5" />
                    <span>Volunteer Benefits</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Certificate of Recognition</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Skill Development Opportunities</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Community Impact Metrics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Networking with Experts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Flexible Working Hours</span>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Phone className="h-5 w-5" />
                    <span>Have Questions?</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Mail className="h-4 w-4 mt-1 text-primary" />
                    <div>
                      <div className="font-semibold">Volunteer Coordinator</div>
                      <div className="text-sm text-muted-foreground">volunteers@peoplepower.in</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Phone className="h-4 w-4 mt-1 text-primary" />
                    <div>
                      <div className="font-semibold">Support Helpline</div>
                      <div className="text-sm text-muted-foreground">1800-123-4567</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Process Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Selection Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">1</div>
                      <span>Application Review (24-48 hours)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">2</div>
                      <span>Background Verification</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">3</div>
                      <span>Orientation & Training</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-success text-white rounded-full flex items-center justify-center text-xs">4</div>
                      <span>Start Volunteering!</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Volunteer;