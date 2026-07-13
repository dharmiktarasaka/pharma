import React from "react";
import { Link } from "react-router-dom";
import { Activity, Phone, Mail, MapPin, ChevronRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Machines", path: "/machines" },
    { name: "Industries", path: "/industries" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Contact", path: "/contact" },
  ];

  const machines = [
    { name: "Tablet Press", path: "/machines" },
    { name: "Capsule Filler", path: "/machines" },
    { name: "Blister Packer", path: "/machines" },
    { name: "Liquid Filling Line", path: "/machines" },
    { name: "Tube Filling Unit", path: "/machines" },
  ];

  const targetCities = [
    { name: "Ahmedabad Hub", path: "/cities/ahmedabad" },
    { name: "Mumbai Region", path: "/cities/mumbai" },
    { name: "Hyderabad Pharma City", path: "/cities/hyderabad" },
    { name: "Pune Bio-Tech", path: "/cities/pune" },
    { name: "Vadodara Cluster", path: "/cities/vadodara" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading text-md font-extrabold tracking-tight block text-white">
                  MEDI<span className="text-secondary font-bold">TECH</span>
                </span>
                <span className="text-[8px] uppercase tracking-widest font-semibold block text-slate-400 -mt-1">
                  Pharma Machinery
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pt-2">
              Advanced pharmaceutical machinery built for precision manufacturing. Serving global compliance standards (cGMP, FDA) from Ahmedabad, Gujarat.
            </p>
            <div className="flex items-center space-x-3 pt-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-primary transition-colors flex items-center justify-center text-slate-400 hover:text-white"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-primary transition-colors flex items-center justify-center text-slate-400 hover:text-white"
                aria-label="Facebook Page"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-primary transition-colors flex items-center justify-center text-slate-400 hover:text-white"
                aria-label="Instagram Account"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading text-white font-semibold text-[15px] tracking-wider uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-secondary flex items-center gap-1 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Industrial Cities Column */}
          <div>
            <h3 className="font-heading text-white font-semibold text-[15px] tracking-wider uppercase mb-5">
              Industrial Hubs
            </h3>
            <ul className="space-y-3">
              {targetCities.map((city) => (
                <li key={city.name}>
                  <Link
                    to={city.path}
                    className="text-sm text-slate-400 hover:text-secondary flex items-center gap-1 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>{city.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h3 className="font-heading text-white font-semibold text-[15px] tracking-wider uppercase mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400 leading-relaxed">
                  Changodar GIDC Industrial Estate, Ahmedabad, Gujarat, India - 382213
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <div className="text-sm text-slate-400">
                  <a href="tel:+917600583156" className="hover:text-white block">
                    +91 7600 583 156
                  </a>
                  <a href="tel:+919016289684" className="hover:text-white block">
                    +91 90162 89684
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                <a href="mailto:info@tarasaka.com" className="text-sm text-slate-400 hover:text-white transition-colors">
                  info@tarasaka.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center md:text-left">
          <p>© {currentYear} All Rights Reserved by Tarasaka Digital Solutions.</p>
          <p className="flex items-center gap-1 justify-center md:justify-end">
            <span>Developed by</span>
            <a
              href="https://tarasaka.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-secondary font-medium transition-colors"
            >
              Tarasaka Digital Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
