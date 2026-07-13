import React, { useState, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  RefreshCw, 
  Activity, 
  CheckCircle,
  Clock,
  ArrowRight,
  TrendingUp,
  User,
  Building
} from "lucide-react";
import { initialLeads } from "../data/crmData";
import SEO from "../components/SEO";

const CRMDemo = () => {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState(null);

  // Load leads from localStorage or initialize from mock crmData
  useEffect(() => {
    const savedLeads = localStorage.getItem("meditech_leads");
    if (savedLeads) {
      const parsed = JSON.parse(savedLeads);
      setLeads(parsed);
      if (parsed.length > 0) setSelectedLead(parsed[0]);
    } else {
      localStorage.setItem("meditech_leads", JSON.stringify(initialLeads));
      setLeads(initialLeads);
      if (initialLeads.length > 0) setSelectedLead(initialLeads[0]);
    }
  }, []);

  const handleStatusChange = (leadId, newStatus) => {
    const updated = leads.map((lead) => {
      if (lead.id === leadId) {
        const updatedLead = { ...lead, status: newStatus };
        if (selectedLead?.id === leadId) {
          setSelectedLead(updatedLead);
        }
        return updatedLead;
      }
      return lead;
    });
    setLeads(updated);
    localStorage.setItem("meditech_leads", JSON.stringify(updated));
  };

  const handleReset = () => {
    localStorage.setItem("meditech_leads", JSON.stringify(initialLeads));
    setLeads(initialLeads);
    if (initialLeads.length > 0) setSelectedLead(initialLeads[0]);
    setSearchTerm("");
    setStatusFilter("All");
  };

  // Filter leads list
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.machineInterested.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-50 text-blue-700 border-blue-100";
      case "Contacted":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Proposal Sent":
        return "bg-purple-50 text-purple-700 border-purple-100";
      case "Demo Scheduled":
        return "bg-cyan-50 text-cyan-700 border-cyan-100";
      case "Closed Won":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <>
      <SEO 
        title="CRM Portal Demo | Lead Pipelines"
        description="Demo lead tracking portal. View incoming requests, change quote pipelines, filter and search fictional sales lead pipelines."
        path="/crm-demo"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        
        {/* Portal Header */}
        <section className="bg-white border-b border-gray-100 py-6 mb-8 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Simulation Dashboard</span>
              <h1 className="text-2xl font-heading font-extrabold text-slate-900 flex items-center gap-2 mt-0.5">
                <Activity className="w-5 h-5 text-primary" />
                <span>MediTech Sales CRM Portal</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-50 hover:bg-slate-100 border border-gray-200 text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset to initial seed lead data"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Pipeline Data</span>
              </button>
              <RouterLink
                to="/dashboard-demo"
                className="px-4 py-2 text-xs font-heading font-bold rounded-xl bg-primary hover:bg-primary-dark text-white shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <span>Analytics Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </div>
        </section>

        {/* Core Layout Split */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Lead List & Filters */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Search & Filters */}
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search company, person, machine..."
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl bg-slate-50 text-xs sm:text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
                  />
                </div>

                {/* Filter Selector */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-semibold text-slate-500 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span>Status Filter:</span>
                  </span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-gray-200 bg-white rounded-lg px-2.5 py-1 text-slate-600 focus:outline-none focus:ring-1 focus:ring-primary/15"
                  >
                    <option value="All">All Pipelines</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Demo Scheduled">Demo Scheduled</option>
                    <option value="Closed Won">Closed Won</option>
                  </select>
                </div>
              </div>

              {/* Lead Cards List */}
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {filteredLeads.length === 0 ? (
                  <div className="p-8 text-center bg-white border border-gray-100 rounded-2xl text-slate-400 text-xs">
                    No leads found matching current criteria.
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                        selectedLead?.id === lead.id
                          ? "bg-primary/5 border-primary shadow-sm ring-1 ring-primary/20"
                          : "bg-white border-gray-100 hover:border-gray-200 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-heading font-bold text-slate-900 text-sm sm:text-base leading-tight">
                            {lead.companyName}
                          </h3>
                          <span className="text-[10px] text-slate-500 block mt-0.5">{lead.contactPerson}</span>
                        </div>
                        <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full border ${getStatusColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[10px] sm:text-xs text-slate-400 pt-2 border-t border-gray-100/50">
                        <span className="truncate max-w-[150px]">{lead.machineInterested}</span>
                        <span className="font-mono">{lead.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Column: Lead Details panel */}
            <div className="lg:col-span-7">
              {selectedLead ? (
                <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm space-y-6">
                  
                  {/* Company Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                    <div className="space-y-1">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[9px] font-mono tracking-widest uppercase">
                        ID: {selectedLead.id}
                      </span>
                      <h2 className="font-heading font-extrabold text-slate-900 text-xl sm:text-2xl mt-1">
                        {selectedLead.companyName}
                      </h2>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>Hub Area: {selectedLead.city}, India</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 flex flex-col items-start sm:items-end">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase">Pipeline Status:</span>
                      <select
                        value={selectedLead.status}
                        onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                        className={`px-3 py-1.5 text-xs rounded-xl font-bold border cursor-pointer focus:outline-none ${getStatusColor(selectedLead.status)}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Proposal Sent">Proposal Sent</option>
                        <option value="Demo Scheduled">Demo Scheduled</option>
                        <option value="Closed Won">Closed Won</option>
                      </select>
                    </div>
                  </div>

                  {/* Core Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                    
                    {/* Contact details */}
                    <div className="space-y-4">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">Contact Details</h4>
                      
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                          <User className="w-4 h-4 text-slate-400" />
                          <span>{selectedLead.contactPerson}</span>
                        </li>
                        <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                          <Phone className="w-4 h-4 text-slate-400" />
                          <a href={`tel:${selectedLead.phone}`} className="hover:underline hover:text-primary">
                            {selectedLead.phone}
                          </a>
                        </li>
                        <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                          <Mail className="w-4 h-4 text-slate-400" />
                          <a href={`mailto:${selectedLead.email}`} className="hover:underline hover:text-primary">
                            {selectedLead.email}
                          </a>
                        </li>
                      </ul>
                    </div>

                    {/* Interest details */}
                    <div className="space-y-4">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">Inquiry Context</h4>
                      
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-normal">
                          <Building className="w-4 h-4 text-slate-400 mt-0.5" />
                          <span><strong>Equipment:</strong> <br /> {selectedLead.machineInterested}</span>
                        </li>
                        <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span><strong>Date Filed:</strong> {selectedLead.date}</span>
                        </li>
                      </ul>
                    </div>

                  </div>

                  {/* Message body */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-gray-100 space-y-2">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">Message / Request Description</h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                      {selectedLead.message}
                    </p>
                  </div>

                  {/* Operational Guide Action checklist */}
                  <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-[11px] text-slate-400">
                      <span>Submitted via website contact/quote triggers.</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${selectedLead.phone}`}
                        className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-gray-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Place Call</span>
                      </a>
                      <a
                        href={`mailto:${selectedLead.email}?subject=MediTech%20Machinery%20Inquiry`}
                        className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-semibold text-xs shadow-sm transition-colors flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Email</span>
                      </a>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm text-center text-slate-400 py-32">
                  Select a lead from the panel pipeline list to display detailed analytics logs.
                </div>
              )}
            </div>

          </div>
        </section>

      </div>
    </>
  );
};

export default CRMDemo;
