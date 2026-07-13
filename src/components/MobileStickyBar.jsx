import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageSquare, FileText } from "lucide-react";

const MobileStickyBar = () => {
  const whatsappUrl = "https://wa.me/917600583156?text=Hi%20MediTech,%20I%20am%20interested%20in%20your%20pharmaceutical%20machinery.";
  const primaryPhone = "tel:+917600583156";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/90 backdrop-blur-md border-t border-gray-100 shadow-lg px-4 py-2.5 flex items-center justify-between gap-3">
      {/* Call Button */}
      <a
        href={primaryPhone}
        className="flex-1 py-3 px-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-slate-700 font-heading font-semibold text-xs flex items-center justify-center gap-1.5 border border-gray-200 transition-colors"
      >
        <Phone className="w-4 h-4 text-primary" />
        <span>Call</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-3 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-heading font-semibold text-xs flex items-center justify-center gap-1.5 border border-emerald-200/50 transition-colors"
      >
        <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-600" />
        <span>WhatsApp</span>
      </a>

      {/* Request Quote Button */}
      <Link
        to="/request-quote"
        className="flex-[1.5] py-3 px-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-primary/10 transition-colors"
      >
        <FileText className="w-4 h-4 text-white" />
        <span>Request Quote</span>
      </Link>
    </div>
  );
};

export default MobileStickyBar;
