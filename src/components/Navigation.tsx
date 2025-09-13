import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  FileText, 
  Search, 
  MapPin, 
  Users, 
  Phone, 
  Shield,
  Menu,
  X,
  Zap
} from "lucide-react";
import { useState } from "react";
import NotificationCenter from "./NotificationCenter";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navigationItems = [
    { path: "/", label: "Home", icon: Shield },
    { path: "/raise-complaint", label: "Raise Complaint", icon: FileText },
    { path: "/track-complaint", label: "Track Status", icon: Search },
    { path: "/scheme-advisor", label: "Scheme Advisor", icon: Zap },
    { path: "/browse-issues", label: "Browse Issues", icon: MapPin },
    { path: "/volunteer", label: "Join as Volunteer", icon: Users },
    { path: "/contact", label: "Contact", icon: Phone },
  ];

  return (
    <nav className="bg-white border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="font-bold text-xl text-primary">PeoplePower.in</div>
              <div className="text-xs text-muted-foreground">Voice of the People</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    className={cn(
                      "flex items-center space-x-2 hover-scale transition-all duration-200",
                      isActive(item.path) && "bg-primary text-primary-foreground shadow-md"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
            <NotificationCenter />
            <Button size="sm" className="ml-2 hover-scale">
              <Zap className="h-4 w-4 mr-1" />
              Emergency
            </Button>
            <Link to="/admin/login">
              <Button size="sm" variant="outline" className="ml-2 hover-scale">
                <Shield className="h-4 w-4 mr-1" />
                Admin
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 bg-white/95 backdrop-blur-sm">
            <div className="flex flex-col space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.path) ? "default" : "ghost"}
                      className={cn(
                        "w-full justify-start flex items-center space-x-3 text-left py-3 px-4",
                        isActive(item.path) && "bg-primary text-primary-foreground"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-base">{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
              
              {/* Mobile notification and admin controls */}
              <div className="flex items-center justify-between px-4 pt-2 border-t border-border mt-2">
                <NotificationCenter />
                <div className="flex gap-2">
                  <Button size="sm" className="hover-scale">
                    <Zap className="h-4 w-4 mr-1" />
                    Emergency
                  </Button>
                  <Link to="/admin/login">
                    <Button size="sm" variant="outline" className="hover-scale">
                      <Shield className="h-4 w-4 mr-1" />
                      Admin
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;