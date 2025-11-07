import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold">
              <Sparkles className="h-6 w-6" />
              <span>CleanNet</span>
            </div>
            <p className="text-footer-foreground/80 text-sm">
              Empowering local cleaners while delivering spotless homes across the community.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/plans" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Plans
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Cleaners */}
          <div>
            <h3 className="font-semibold mb-4">For Cleaners</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/join" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Join as Cleaner
                </Link>
              </li>
              <li>
                <a href="#" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Cleaner Resources
                </a>
              </li>
              <li>
                <a href="#" className="text-footer-foreground/80 hover:text-accent transition-colors">
                  Training & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="text-footer-foreground/80">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="text-footer-foreground/80">hello@cleannet.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="text-footer-foreground/80">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-footer-foreground/20 mt-8 pt-8 text-center text-sm text-footer-foreground/60">
          <p>&copy; {new Date().getFullYear()} CleanNet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
