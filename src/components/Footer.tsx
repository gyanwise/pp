import { Link } from "react-router-dom";
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Mission */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-bold text-xl text-primary">PeoplePower.in</div>
                <div className="text-sm text-muted-foreground">Voice of the People</div>
              </div>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Empowering citizens to raise their voice for a better India. Connect directly with 
              government departments, track your complaints, and be part of the solution.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
              <Youtube className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/raise-complaint" className="block text-muted-foreground hover:text-primary">
                File a Complaint
              </Link>
              <Link to="/track-complaint" className="block text-muted-foreground hover:text-primary">
                Track Status
              </Link>
              <Link to="/scheme-advisor" className="block text-muted-foreground hover:text-primary">
                Government Scheme Advisor
              </Link>
              <Link to="/browse-issues" className="block text-muted-foreground hover:text-primary">
                Browse Issues
              </Link>
              <Link to="/volunteer" className="block text-muted-foreground hover:text-primary">
                Become Volunteer
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>help@peoplepower.in</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm">
                © 2024 PeoplePower.in - Powered by CitizenConnect India. All rights reserved.
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                Project by{" "}
                <span className="text-primary font-semibold hover:text-primary-dark transition-colors">
                  GyanWise by Harshad Dhawale
                </span>
              </p>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;