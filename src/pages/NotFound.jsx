import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { ShieldAlert, Home, Phone } from "lucide-react";
import SEO from "../components/SEO";

const NotFound = () => {
  return (
    <>
      <SEO 
        title="404 Page Not Found"
        description="The requested pharmaceutical engineering machinery route could not be found."
        path="/404"
      />

      <div className="pt-20 bg-background min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          {/* Top border strip */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-accent"></div>

          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto shadow-inner">
            <ShieldAlert className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-slate-900 text-3xl">404 - Route Unresolved</h1>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              The requested pharmaceutical machinery file or local city page does not exist. It may have been moved or validation constraints were triggered.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
            <RouterLink
              to="/"
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </RouterLink>
            
            <RouterLink
              to="/contact"
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-4 h-4 text-slate-400" />
              <span>Sales Contacts</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
