import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  FileText, 
  Search, 
  Users, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Shield,
  Heart,
  MapPin,
  Zap,
  Phone,
  Building,
  User,
  ThumbsUp
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import QuickActions from "@/components/QuickActions";
import LiveStats from "@/components/LiveStats";
import EmergencyButton from "@/components/EmergencyButton";
import heroImage from "@/assets/hero-image.jpg";
import AdvancedChatBot from "@/components/AdvancedChatBot";

const Home = () => {
  const stats = [
    { icon: FileText, label: "Complaints Filed", value: "15,847", color: "text-primary" },
    { icon: CheckCircle, label: "Issues Resolved", value: "12,932", color: "text-success" },
    { icon: Clock, label: "Avg Resolution Time", value: "2.8 days", color: "text-warning" },
    { icon: Users, label: "72-Hour Target", value: "89.3%", color: "text-primary" },
  ];

  const categories = [
    { icon: MapPin, name: "Roads & Infrastructure", count: "2,341", color: "bg-blue-100 text-blue-600" },
    { icon: Zap, name: "Electricity", count: "1,827", color: "bg-yellow-100 text-yellow-600" },
    { icon: Heart, name: "Healthcare", count: "1,156", color: "bg-red-100 text-red-600" },
    { icon: Shield, name: "Women Safety", count: "891", color: "bg-purple-100 text-purple-600" },
    { icon: Phone, name: "Emergency Services", count: "654", color: "bg-green-100 text-green-600" },
    { icon: Building, name: "Government Services", count: "543", color: "bg-gray-100 text-gray-600" },
  ];

  const successStories = [
    {
      title: "Pothole Fixed in 3 Days",
      description: "Major pothole on MG Road causing accidents was fixed after citizen complaint.",
      location: "Mumbai, Maharashtra",
      status: "Resolved",
    },
    {
      title: "Street Lights Restored",
      description: "Dark street causing safety concerns now has proper lighting installed.",
      location: "Delhi, Delhi",
      status: "Resolved",
    },
    {
      title: "Water Supply Issue Solved",
      description: "Colony water shortage resolved with new pipeline installation.",
      location: "Pune, Maharashtra",
      status: "Resolved",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative hero-gradient text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Citizens using PeoplePower.in" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Raise Your Voice for a <span className="text-yellow-300">Better India</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Connect directly with government departments. File complaints, track progress, 
            and be the change you want to see.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/raise-complaint">
              <Button 
                size="xl" 
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-red-500 hover:to-orange-500 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-10 py-5 text-lg font-bold border-2 border-white/20"
              >
                <FileText className="h-6 w-6 mr-3" />
                File a Complaint Now
              </Button>
            </Link>
            <Link to="/track-complaint">
              <Button 
                size="xl" 
                variant="outline" 
                className="border-2 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-10 py-5 text-lg font-bold"
              >
                <Search className="h-6 w-6 mr-3" />
                Track Your Status
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <LiveStats />
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-6">Quick Actions</h2>
          <QuickActions />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center professional-card government-fade-in hover-scale group">
                  <CardContent className="pt-6">
                    <Icon className={`h-8 w-8 mx-auto mb-2 ${stat.color} group-hover:scale-110 transition-transform duration-200`} />
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                    {stat.label === "72-Hour Target" && (
                      <Badge className="mt-2 bg-success text-success-foreground text-xs">
                        SLA Compliant
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How PeoplePower.in Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and effective complaint resolution process powered by AI
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-scale group">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <FileText className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. File Your Complaint</h3>
                <p className="text-muted-foreground">
                  Submit your issue with photos, voice input, or text. Our AI assistant Mitra guides you through the process and checks for similar complaints.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale group">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <TrendingUp className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Smart Auto-Routing</h3>
                <p className="text-muted-foreground">
                  AI automatically categorizes and forwards your complaint to the exact government department based on content and location.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale group">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <CheckCircle className="h-8 w-8 text-success-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Track & Resolve</h3>
                <p className="text-muted-foreground">
                  Get real-time updates via SMS/Email. Track progress with QR codes, share publicly, and get resolution within 72 hours.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular Complaint Categories
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose from various categories to file your complaint
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link key={index} to="/raise-complaint" className="block">
                  <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer group hover-scale">
                    <CardContent className="pt-6">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${category.color} group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h4 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">{category.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {category.count} issues
                      </Badge>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Real Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              See how citizens are making a difference in their communities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <Link key={index} to="/browse-issues" className="block">
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover-scale">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-success text-success-foreground">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {story.status}
                      </Badge>
                      <ThumbsUp className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">{story.title}</CardTitle>
                    <CardDescription className="text-muted-foreground text-sm">
                      {story.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{story.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of citizens already using PeoplePower.in to improve their communities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/raise-complaint">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-3">
                Start Filing Complaints
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3">
                Become a Volunteer
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <AdvancedChatBot />
      <EmergencyButton />
    </div>
  );
};

export default Home;
