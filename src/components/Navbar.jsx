import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Activity, PhoneCall } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCitiesOpen, setIsCitiesOpen] = useState(false);
  const location = useLocation();

  const cities = [
    { name: "Ahmedabad", path: "/cities/ahmedabad" },
    { name: "Mumbai", path: "/cities/mumbai" },
    { name: "Hyderabad", path: "/cities/hyderabad" },
    { name: "Pune", path: "/cities/pune" },
    { name: "Vadodara", path: "/cities/vadodara" },
  ];

  const mainNav = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Machines", path: "/machines" },
    { name: "Industries", path: "/industries" },
    { name: "Case Studies", path: "/case-studies" },
  ];

  // Track scroll position to change background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setIsOpen(false);
    setIsCitiesOpen(false);
    // Scroll to top on navigation change
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-md shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
              <Activity className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className={`font-heading text-lg font-extrabold tracking-tight block ${isScrolled ? "text-primary-dark" : "text-primary-dark"}`}>
                MEDI<span className="text-secondary font-bold">TECH</span>
              </span>
              <span className={`text-[9px] uppercase tracking-widest font-semibold block -mt-1 ${isScrolled ? "text-gray-400" : "text-gray-400/80"}`}>
                Pharma Machinery
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7">
            {mainNav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium text-[15px] transition-colors relative py-2 ${
                  location.pathname === item.path
                    ? "text-primary font-semibold"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}

            {/* Cities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsCitiesOpen(true)}
              onMouseLeave={() => setIsCitiesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 font-medium text-[15px] transition-colors py-2 text-gray-600 hover:text-primary ${
                  location.pathname.startsWith("/cities") ? "text-primary font-semibold" : ""
                }`}
              >
                <span>Target Cities</span>
                <ChevronDown className={`w-4.5 h-4.5 transition-transform duration-200 ${isCitiesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isCitiesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                  >
                    {cities.map((city) => (
                      <Link
                        key={city.path}
                        to={city.path}
                        className={`block px-4 py-2 text-[14px] transition-colors ${
                          location.pathname === city.path
                            ? "bg-gray-50 text-primary font-semibold border-l-4 border-primary"
                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                        }`}
                      >
                        {city.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className={`font-medium text-[15px] transition-colors ${
                location.pathname === "/contact" ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Call to Action */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/request-quote"
              className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-heading font-semibold text-[14px] shadow-md shadow-primary/10 transition-all hover:scale-102 flex items-center gap-1.5"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {mainNav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? "bg-primary/5 text-primary font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Cities Submenu */}
              <div className="pt-2 border-t border-gray-100">
                <div className="px-3 py-1 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Target Industrial Cities
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1.5 px-3">
                  {cities.map((city) => (
                    <Link
                      key={city.path}
                      to={city.path}
                      className={`py-2 px-3 text-[14px] rounded-md transition-colors block ${
                        location.pathname === city.path
                          ? "bg-secondary/5 text-secondary font-bold"
                          : "text-gray-500 hover:bg-gray-50 hover:text-primary"
                      }`}
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-3">
                <Link
                  to="/contact"
                  className={`block px-3 py-2 rounded-lg text-base font-medium ${
                    location.pathname === "/contact"
                      ? "bg-primary/5 text-primary font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                  }`}
                >
                  Contact
                </Link>
                <div className="grid grid-cols-1 gap-2 pt-1 px-3">
                  <Link
                    to="/request-quote"
                    className="w-full py-3 text-center rounded-xl bg-primary text-white font-heading font-semibold text-[14px] shadow-sm flex items-center justify-center gap-1.5"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
