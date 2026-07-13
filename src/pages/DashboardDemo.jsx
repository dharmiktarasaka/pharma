import React, { useState, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie, 
  Legend 
} from "recharts";
import { 
  Users, 
  FileText, 
  Calendar, 
  Percent, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  ArrowRight,
  RefreshCw,
  Clock
} from "lucide-react";
import { initialLeads } from "../data/crmData";
import SEO from "../components/SEO";

const DashboardDemo = () => {
  const [leadStats, setLeadStats] = useState({
    total: 0,
    quotes: 0,
    bookings: 0,
    conversion: "0%"
  });

  const [topMachinesData, setTopMachinesData] = useState([]);
  const [cityDistributionData, setCityDistributionData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  // Trend data over months (Jan - Jul 2026)
  const leadTrendData = [
    { name: "Jan", leads: 42, quotes: 15 },
    { name: "Feb", leads: 56, quotes: 28 },
    { name: "Mar", leads: 68, quotes: 34 },
    { name: "Apr", leads: 82, quotes: 40 },
    { name: "May", leads: 74, quotes: 48 },
    { name: "Jun", leads: 95, quotes: 60 },
    { name: "Jul", leads: 110, quotes: 72 }
  ];

  // Recharts color palettes
  const colors = ["#0F4C81", "#1A936F", "#00A8E8", "#F59E0B", "#EF4444"];

  useEffect(() => {
    // 1. Read leads
    const savedLeads = localStorage.getItem("meditech_leads");
    const leads = savedLeads ? JSON.parse(savedLeads) : initialLeads;

    // 2. Read bookings
    const savedBookings = localStorage.getItem("meditech_bookings");
    const bookings = savedBookings ? JSON.parse(savedBookings) : [];

    // Calculate core metrics
    const totalLeads = leads.length;
    const quoteRequestsCount = leads.filter((l) => l.machineInterested !== "Technical Consultation" && l.machineInterested !== "General Inquiry").length;
    const totalBookingsCount = bookings.length + leads.filter((l) => l.machineInterested === "Technical Consultation").length;
    
    const closedWonCount = leads.filter((l) => l.status === "Closed Won").length;
    const conversionPercentage = totalLeads > 0 ? `${Math.round((closedWonCount / totalLeads) * 100)}%` : "0%";

    setLeadStats({
      total: totalLeads,
      quotes: quoteRequestsCount,
      bookings: totalBookingsCount || 4, // Fallback to 4 for styling if empty
      conversion: conversionPercentage
    });

    // Compute machinery interest distribution
    const machineCounts = {};
    leads.forEach((l) => {
      const machine = l.machineInterested || "General Inquiry";
      machineCounts[machine] = (machineCounts[machine] || 0) + 1;
    });

    const parsedMachines = Object.entries(machineCounts)
      .map(([name, value]) => ({ name: name.split(" Machine")[0], value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
    setTopMachinesData(parsedMachines);

    // Compute city distribution
    const cityCounts = {};
    leads.forEach((l) => {
      const city = l.city || "Ahmedabad";
      cityCounts[city] = (cityCounts[city] || 0) + 1;
    });

    const parsedCities = Object.entries(cityCounts).map(([name, value]) => ({
      name,
      value
    }));
    setCityDistributionData(parsedCities);

    // Generate recent activity feeds based on leads data
    const activities = leads.slice(0, 5).map((l) => {
      let action = "Inquiry filed";
      if (l.status === "Closed Won") action = "Deal signed";
      if (l.status === "Demo Scheduled") action = "Consultation booked";
      
      return {
        id: l.id,
        action,
        company: l.companyName,
        detail: l.machineInterested,
        date: l.date
      };
    });
    setRecentActivities(activities);

  }, []);

  const handleReset = () => {
    localStorage.removeItem("meditech_leads");
    localStorage.removeItem("meditech_bookings");
    window.location.reload();
  };

  return (
    <>
      <SEO 
        title="Business Analytics Dashboard | Corporate Yield"
        description="Demo business analytics dashboard visualizing lead generation, machine interest breakdowns, and regional city distributions."
        path="/dashboard-demo"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        
        {/* Portal Header */}
        <section className="bg-white border-b border-gray-100 py-6 mb-8 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">Executive Analytics</span>
              <h1 className="text-2xl font-heading font-extrabold text-slate-900 flex items-center gap-2 mt-0.5">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <span>MediTech Business Analytics</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-50 hover:bg-slate-100 border border-gray-200 text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset local storage values"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Simulation</span>
              </button>
              <RouterLink
                to="/crm-demo"
                className="px-4 py-2 text-xs font-heading font-bold rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-sm flex items-center gap-1.5 transition-colors"
              >
                <span>Lead List Pipeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Card Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Leads */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Leads</span>
                <span className="text-3xl font-heading font-extrabold text-slate-900 block">{leadStats.total}</span>
                <span className="text-[10px] text-emerald-600 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  <span>+12.4% this month</span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary shadow-inner">
                <Users className="w-6 h-6" />
              </div>
            </div>

            {/* Quote Requests */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Quote Requests</span>
                <span className="text-3xl font-heading font-extrabold text-slate-900 block">{leadStats.quotes}</span>
                <span className="text-[10px] text-emerald-600 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  <span>+8.2% this week</span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-secondary shadow-inner">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            {/* Bookings */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Bookings</span>
                <span className="text-3xl font-heading font-extrabold text-slate-900 block">{leadStats.bookings}</span>
                <span className="text-[10px] text-amber-500 flex items-center gap-0.5">
                  <Clock className="w-3 h-3" />
                  <span>Pending scheduling calls</span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-accent shadow-inner">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            {/* Conversion rate */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Conversion Rate</span>
                <span className="text-3xl font-heading font-extrabold text-slate-900 block">{leadStats.conversion}</span>
                <span className="text-[10px] text-slate-400 block">Ratio of Closed Won status</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-700 shadow-inner">
                <Percent className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Lead generation trend */}
            <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-slate-900 text-lg">Lead Generation Trend</h3>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">Simulation H1 2026</span>
              </div>
              <div className="h-72 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={leadTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0F4C81" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorQuotes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1A936F" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#1A936F" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip />
                    <Area type="monotone" dataKey="leads" stroke="#0F4C81" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" name="Total Leads" />
                    <Area type="monotone" dataKey="quotes" stroke="#1A936F" strokeWidth={2} fillOpacity={1} fill="url(#colorQuotes)" name="Price Quotes" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* City Distribution (Pie chart) */}
            <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-slate-900 text-lg">Lead share by City</h3>
              <div className="h-72 w-full text-xs relative flex flex-col justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={cityDistributionData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {cityDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Top Machinery Interests (Bar chart) */}
            <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-slate-900 text-lg">Top Machinery Interest</h3>
              <div className="h-72 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topMachinesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip />
                    <Bar dataKey="value" fill="#00A8E8" radius={[4, 4, 0, 0]} name="Inquiries">
                      {topMachinesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent activity feeds */}
            <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-slate-900 text-lg">Recent Activities</h3>
                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-secondary" />
                  <span>Live updates</span>
                </span>
              </div>

              <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                {recentActivities.map((act) => (
                  <div key={act.id} className="flex items-start justify-between text-xs py-3 border-b border-gray-100 last:border-0">
                    <div className="space-y-1 text-left">
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-600 uppercase text-[9px]">
                        {act.action}
                      </span>
                      <p className="font-semibold text-slate-800 text-sm mt-1">{act.company}</p>
                      <p className="text-slate-500 text-xs">{act.detail}</p>
                    </div>
                    <span className="font-mono text-slate-400 font-semibold">{act.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </section>

      </div>
    </>
  );
};

export default DashboardDemo;
