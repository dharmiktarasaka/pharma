import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { 
  Calendar, 
  Clock, 
  FileText, 
  Send, 
  CheckCircle, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Video,
  ArrowRight
} from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const BookConsultation = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Your name is required";
    if (!formData.company.trim()) errs.company = "Company name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      errs.phone = "Invalid phone number format";
    }
    if (!formData.preferredDate) errs.preferredDate = "Please choose a date";
    if (!formData.preferredTime) errs.preferredTime = "Please choose a time slot";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Save consultation to localStorage for dashboard counts
      const existingBookings = JSON.parse(localStorage.getItem("meditech_bookings") || "[]");
      const newBooking = {
        id: `book-${Date.now()}`,
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email,
        date: formData.preferredDate,
        time: formData.preferredTime,
        message: formData.message,
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem("meditech_bookings", JSON.stringify([newBooking, ...existingBookings]));

      // Add to CRM leads as well so the user can see it in lead management
      const existingLeads = JSON.parse(localStorage.getItem("meditech_leads") || "[]");
      const leadFromBooking = {
        id: `lead-book-${Date.now()}`,
        companyName: formData.company,
        contactPerson: formData.name,
        phone: formData.phone,
        email: formData.email,
        machineInterested: "Technical Consultation",
        status: "Demo Scheduled",
        date: new Date().toISOString().split("T")[0],
        city: "Ahmedabad",
        message: `Consultation Booked for ${formData.preferredDate} at ${formData.preferredTime}. Notes: ${formData.message}`
      };
      localStorage.setItem("meditech_leads", JSON.stringify([leadFromBooking, ...existingLeads]));

      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      preferredDate: "",
      preferredTime: "",
      message: ""
    });
    setIsSubmitted(false);
  };

  return (
    <>
      <SEO 
        title="Book Technical Consultation | cGMP Machinery Diagnostics"
        description="Schedule a 1-on-1 virtual video conference or plant inspection request with MediTech machinery qualification engineers."
        path="/book-consultation"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Technical Guidance</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Book a cGMP Calibration Consultation
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Connect with our validation specialists via a MS Teams / Zoom conference to map your formulation dosing parameters.
              </p>
            </div>
          </div>
        </section>

        {/* Form and info */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form Column */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-6">
                
                {isSubmitted ? (
                  <div className="p-8 text-center space-y-5 py-16 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-9 h-9" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-heading font-extrabold text-slate-900 text-2xl">Consultation Scheduled!</h2>
                      <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                        We have booked a meeting for <span className="font-bold text-primary">{formData.preferredDate}</span> at <span className="font-bold text-primary">{formData.preferredTime}</span>. A calendar invitation with video call coordinates has been emailed to you.
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-center gap-4">
                      <button
                        onClick={handleReset}
                        className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs shadow-sm transition-colors cursor-pointer"
                      >
                        Book Another Session
                      </button>
                      <RouterLink
                        to="/dashboard-demo"
                        className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-xs transition-colors flex items-center gap-1"
                      >
                        <span>Open Dashboard Demo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </RouterLink>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-heading font-bold text-slate-900 text-lg">Consultation Scheduler</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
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
                          placeholder="Dr. Sunil Joshi"
                        />
                        {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>}
                      </div>

                      {/* Company */}
                      <div className="space-y-1">
                        <label htmlFor="company" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Company Name *</label>
                        <input
                          type="text"
                          id="company"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.company ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="Joshi Formulations Pvt Ltd"
                        />
                        {errors.company && <span className="text-[10px] text-red-500 font-semibold">{errors.company}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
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

                      {/* Email */}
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
                          placeholder="s.joshi@joshiform.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-500 font-semibold">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Preferred Date */}
                      <div className="space-y-1">
                        <label htmlFor="preferredDate" className="text-xs font-bold text-slate-500 uppercase tracking-wider block flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>Preferred Date *</span>
                        </label>
                        <input
                          type="date"
                          id="preferredDate"
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.preferredDate ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                        />
                        {errors.preferredDate && <span className="text-[10px] text-red-500 font-semibold">{errors.preferredDate}</span>}
                      </div>

                      {/* Time Slots */}
                      <div className="space-y-1">
                        <label htmlFor="preferredTime" className="text-xs font-bold text-slate-500 uppercase tracking-wider block flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>Preferred Time Slot *</span>
                        </label>
                        <select
                          id="preferredTime"
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.preferredTime ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                        >
                          <option value="">-- Choose Slot --</option>
                          <option value="10:00 AM - 11:00 AM IST">10:00 AM - 11:00 AM IST</option>
                          <option value="11:30 AM - 12:30 PM IST">11:30 AM - 12:30 PM IST</option>
                          <option value="02:30 PM - 03:30 PM IST">02:30 PM - 03:30 PM IST</option>
                          <option value="04:00 PM - 05:00 PM IST">04:00 PM - 05:00 PM IST</option>
                        </select>
                        {errors.preferredTime && <span className="text-[10px] text-red-500 font-semibold">{errors.preferredTime}</span>}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Description of formulation or plant scale</label>
                      <textarea
                        id="message"
                        rows="3"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                        placeholder="Mention any custom specifications, current OEE challenges, or calibration validation targets..."
                      ></textarea>
                    </div>

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-primary/10 transition-colors cursor-pointer"
                      >
                        <Video className="w-4 h-4 text-white" />
                        <span>Schedule Technical Call</span>
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Why Consultation */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-6">
                <h3 className="font-heading font-bold text-slate-900 text-base">Session Agenda</h3>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">Formulation Feasibility</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        Our experts assess if your powder or liquid characteristics match standard tamping pins or peristaltic rates.
                      </span>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">Regulatory Scoping</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        Define software audit trail levels (21 CFR Part 11) or weld mapping reports required for compliance validation.
                      </span>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">Preventative maintenance</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        Establish custom AMC schedules or diagnostic training templates for your site operators.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </section>

      </div>
    </>
  );
};

export default BookConsultation;
