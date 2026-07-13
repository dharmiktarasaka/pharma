import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const whatsappUrl = "https://wa.me/917600583156?text=Hi%20MediTech,%20I%20am%20interested%20in%20your%20pharmaceutical%20machinery.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-40 bottom-20 right-5 lg:bottom-8 lg:right-8 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform duration-300 group cursor-pointer"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp with MediTech support"
    >
      {/* Pulse Rings */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping -z-10 group-hover:animate-none"></span>
      <MessageCircle className="w-7 h-7 fill-white text-emerald-500" />
    </a>
  );
};

export default WhatsAppButton;
