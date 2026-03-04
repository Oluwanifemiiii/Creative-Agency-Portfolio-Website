import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-primary mb-4">Merakief</h3>
            <p className="text-background/70 mb-4">
              A multi-disciplinary creative agency specializing in UI/UX Design and Software Development.
            </p>
           
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-background mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-background mb-4">Contact</h4>
            <ul className="space-y-2 text-background/70">
              <li>merakief@outlook.com</li>
              <li>+234 (0) 916 642 5408</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20 text-center text-background/70">
          <p>&copy; {new Date().getFullYear()} Merakief. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
