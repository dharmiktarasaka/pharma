import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle,
  Building,
  Clock,
  ExternalLink
} from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const whatsappUrl = "https://wa.me/917600583156?text=Hi%20MediTech,%20I%20have%20a%20sales/technical%20inquiry.";

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      errs.phone = "Invalid phone format";
    }
    if (!formData.message.trim()) errs.message = "Message cannot be empty";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Optional: Store contact lead in localStorage to link with CRM
      const existingLeads = JSON.parse(localStorage.getItem("meditech_leads") || "[]");
      const newLead = {
        id: `lead-${Date.now()}`,
        companyName: formData.company || "Direct Inquiry",
        contactPerson: formData.name,
        phone: formData.phone,
        email: formData.email,
        machineInterested: "General Inquiry",
        status: "New",
        date: new Date().toISOString().split("T")[0],
        city: "Ahmedabad",
        message: formData.message
      };
      localStorage.setItem("meditech_leads", JSON.stringify([newLead, ...existingLeads]));
      
      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        message: ""
      });
    }
  };

  return (
    <>
      <SEO 
        title="Contact Sales & Technical Support"
        description="Get in touch with MediTech Pharma Machinery in Ahmedabad. Call +91 7600 583 156, message on WhatsApp, or send an email inquiry."
        path="/contact"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Connect With Us</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Contact Sales & Engineering HQ
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Connect directly with our qualification departments or sales representatives for instant response.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Contact details */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Detailed Contact Cards */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-6">
                <h3 className="font-heading font-bold text-slate-900 text-lg">HQ Communication Center</h3>
                
                <ul className="space-y-6">
                  {/* Address */}
                  <li className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-slate-50 text-primary flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-400 uppercase tracking-wider block">Office & Factory Location</strong>
                      <span className="text-slate-700 text-sm sm:text-base leading-relaxed mt-1 block">
                        Changodar GIDC Industrial Estate, Ahmedabad, Gujarat, India - 382213
                      </span>
                    </div>
                  </li>

                  {/* Phone */}
                  <li className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-slate-50 text-secondary flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-400 uppercase tracking-wider block">Phone Contacts</strong>
                      <div className="text-slate-700 text-sm sm:text-base mt-1 space-y-1">
                        <a href="tel:+917600583156" className="hover:text-primary block font-medium">
                          +91 7600 583 156
                        </a>
                        <a href="tel:+919016289684" className="hover:text-primary block font-medium">
                          +91 90162 89684
                        </a>
                      </div>
                    </div>
                  </li>

                  {/* Email */}
                  <li className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-slate-50 text-accent flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-400 uppercase tracking-wider block">Email Address</strong>
                      <a href="mailto:info@tarasaka.com" className="text-slate-700 hover:text-primary text-sm sm:text-base mt-1 block font-medium">
                        info@tarasaka.com
                      </a>
                    </div>
                  </li>

                  {/* Hours */}
                  <li className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-slate-50 text-slate-500 flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-400 uppercase tracking-wider block">Business Hours</strong>
                      <span className="text-slate-700 text-sm mt-1 block leading-relaxed">
                        Monday - Saturday: 09:00 AM to 06:00 PM <br />
                        <span className="text-xs text-slate-400">Technical helpline open 24/7 for active contract clients</span>
                      </span>
                    </div>
                  </li>
                </ul>

                {/* Instant CTA buttons */}
                <div className="pt-6 border-t border-gray-100 grid grid-cols-2 gap-3">
                  <a
                    href="tel:+917600583156"
                    className="py-3 px-2 rounded-xl bg-primary text-white hover:bg-primary-dark font-heading font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors text-center"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Sales</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-heading font-semibold text-xs flex items-center justify-center gap-1.5 border border-emerald-200/50 transition-colors text-center"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>

              </div>

              {/* Google Map Placeholder */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4.5 h-4.5 text-primary" />
                    <span>Location Map</span>
                  </span>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary font-bold flex items-center gap-0.5 hover:underline"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="aspect-[4/3] rounded-2xl bg-slate-100 border border-gray-200 flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden">
                  {/* Styled mock vector background */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent"></div>
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary relative shadow-sm">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <div className="z-10 space-y-1">
                    <h4 className="font-heading font-bold text-slate-900 text-sm">Changodar Industrial Zone, Ahmedabad</h4>
                    <p className="text-slate-500 text-[10px] sm:text-xs">Plot 45-B, GIDC Phase III, Sanand-Changodar Link Highway, Gujarat</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-6">
                <h3 className="font-heading font-bold text-slate-900 text-lg">Leave a Message</h3>
                
                {isSubmitted ? (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center space-y-4 py-12">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-heading font-bold text-emerald-900 text-lg">Message Transmitted Successfully</h4>
                      <p className="text-emerald-700 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                        Thank you for contacting MediTech. A process automation representative will call you back within 2 business hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-semibold text-xs shadow-sm transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Your Name *</label>
                        <input
                          type="text"
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.name ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="Dr. Rajesh Patel"
                        />
                        {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="company" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Company Name</label>
                        <input
                          type="text"
                          id="company"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                          placeholder="Generic Pharma Labs"
                        />
                      </div>
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.phone ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="+91 98765 43210"
                        />
                        {errors.phone && <span className="text-[10px] text-red-500 font-semibold">{errors.phone}</span>}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.email ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="r.patel@pharma.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-500 font-semibold">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Inquiry Description *</label>
                      <textarea
                        id="message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                          errors.message ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                        }`}
                        placeholder="Please write details about your tablet press or capsule filling line requirements, batch speed expectations, and compliance protocols..."
                      ></textarea>
                      {errors.message && <span className="text-[10px] text-red-500 font-semibold">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-primary/10 transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </section>

      </div>
    </>
  );
};

export default Contact;
