import React, { useState, useEffect } from "react";
import { useSearchParams, Link as RouterLink } from "react-router-dom";
import { 
  FileText, 
  Send, 
  CheckCircle, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import { machinesData } from "../data/machinesData";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const RequestQuote = () => {
  const [searchParams] = useSearchParams();
  const machineQuery = searchParams.get("machine");

  const [formData, setFormData] = useState({
    companyName: "",
    name: "",
    phone: "",
    email: "",
    machineInterested: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Preselect machine if query param exists
  useEffect(() => {
    if (machineQuery) {
      const match = machinesData.find(
        (m) => m.name.toLowerCase() === decodeURIComponent(machineQuery).toLowerCase()
      );
      if (match) {
        setFormData((prev) => ({ ...prev, machineInterested: match.name }));
      } else {
        setFormData((prev) => ({ ...prev, machineInterested: decodeURIComponent(machineQuery) }));
      }
    }
  }, [machineQuery]);

  const validate = () => {
    let errs = {};
    if (!formData.companyName.trim()) errs.companyName = "Company name is required";
    if (!formData.name.trim()) errs.name = "Contact person name is required";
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
    if (!formData.machineInterested) errs.machineInterested = "Please select a machine model";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Save lead to localStorage for CRM demo
      const existingLeads = JSON.parse(localStorage.getItem("meditech_leads") || "[]");
      const newLead = {
        id: `lead-${Date.now()}`,
        companyName: formData.companyName,
        contactPerson: formData.name,
        phone: formData.phone,
        email: formData.email,
        machineInterested: formData.machineInterested,
        status: "New",
        date: new Date().toISOString().split("T")[0],
        city: "Ahmedabad", // default mock city
        message: formData.message || `Interested in buying a ${formData.machineInterested}.`
      };
      
      // Update local storage leads list
      localStorage.setItem("meditech_leads", JSON.stringify([newLead, ...existingLeads]));

      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      companyName: "",
      name: "",
      phone: "",
      email: "",
      machineInterested: "",
      message: ""
    });
    setIsSubmitted(false);
  };

  return (
    <>
      <SEO 
        title="Request Quote | Premium cGMP Machinery Pricing"
        description="Submit a quote request for pharmaceutical tablet presses, capsule filler systems, blister packing, or vial filling. Compliance-certified setups."
        path="/request-quote"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Pricing & Config</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Request a Machinery Price Quote
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Provide your plant capacity details below. Our technical sales team will compile a customized cost estimate and floor-layout plan.
              </p>
            </div>
          </div>
        </section>

        {/* Form area */}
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
                      <h2 className="font-heading font-extrabold text-slate-900 text-2xl">Quote Request Sent!</h2>
                      <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                        We have recorded your interest in the <span className="font-bold text-primary">{formData.machineInterested}</span>. A technical manager has been assigned to Zen-estimate your custom engineering cost.
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-center gap-4">
                      <button
                        onClick={handleReset}
                        className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs shadow-sm transition-colors cursor-pointer"
                      >
                        Request Another Quote
                      </button>
                      <RouterLink
                        to="/crm-demo"
                        className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-xs transition-colors flex items-center gap-1"
                      >
                        <span>Open CRM Lead Demo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </RouterLink>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-heading font-bold text-slate-900 text-lg">Equipment Specification Form</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Company Name */}
                      <div className="space-y-1">
                        <label htmlFor="companyName" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Company Name *</label>
                        <input
                          type="text"
                          id="companyName"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.companyName ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="Acme Biotech Labs Ltd"
                        />
                        {errors.companyName && <span className="text-[10px] text-red-500 font-semibold">{errors.companyName}</span>}
                      </div>

                      {/* Contact Person */}
                      <div className="space-y-1">
                        <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Contact Person Name *</label>
                        <input
                          type="text"
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                            errors.name ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                          }`}
                          placeholder="Dr. K. R. Sen"
                        />
                        {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>}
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
                          placeholder="+91 90162 89684"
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
                          placeholder="k.sen@acmebiotech.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-500 font-semibold">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Machine Dropdown */}
                    <div className="space-y-1">
                      <label htmlFor="machine" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Equipment Model of Interest *</label>
                      <select
                        id="machine"
                        value={formData.machineInterested}
                        onChange={(e) => setFormData({ ...formData, machineInterested: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                          errors.machineInterested ? "border-red-300 focus:ring-red-100" : "border-gray-200 focus:ring-primary/10 focus:border-primary"
                        }`}
                      >
                        <option value="">-- Choose Machine --</option>
                        {machinesData.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name} ({m.category})
                          </option>
                        ))}
                      </select>
                      {errors.machineInterested && <span className="text-[10px] text-red-500 font-semibold">{errors.machineInterested}</span>}
                    </div>

                    {/* Additional Message */}
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Additional Specifications / Project Context</label>
                      <textarea
                        id="message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                        placeholder="Mention cleanroom layout size, expected batch throughput/hour, validation requirements (orbital weld mapping log, standard dossiers), or custom voltage limits..."
                      ></textarea>
                    </div>

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-primary/10 transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Quote Request</span>
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Trust parameters */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-6">
                <h3 className="font-heading font-bold text-slate-900 text-base">MediTech Quotation Standards</h3>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">cGMP Layout Engineering</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        Our drawings include full clearance layouts suitable for cleanroom certification.
                      </span>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">Validation Dossier standard</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        IQ, OQ protocol dossier templates are mapped to all pricing proposals.
                      </span>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-slate-800 block">Fast Response Target</strong>
                      <span className="text-slate-500 leading-normal block mt-0.5">
                        We target full technical specification responses within 2 business hours.
                      </span>
                    </div>
                  </li>
                </ul>

                <div className="p-4 rounded-2xl bg-slate-50 border border-gray-100 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold block uppercase">Direct Sales hotline</span>
                  <a href="tel:+917600583156" className="text-sm font-bold text-primary hover:underline block mt-0.5">
                    +91 7600 583 156
                  </a>
                </div>
              </div>

            </div>

          </div>
        </section>

      </div>
    </>
  );
};

export default RequestQuote;
