import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Building2, 
  Target, 
  Eye, 
  Award, 
  FileCheck2, 
  Users, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Binary
} from "lucide-react";
import CountUp from "../components/CountUp";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const About = () => {
  const stats = [
    { to: "18", suffix: "+", label: "Years in Operation" },
    { to: "1450", suffix: "+", label: "Machines Deployed" },
    { to: "42", suffix: "+", label: "Global Destinations" },
    { to: "99", suffix: ".8%", label: "First-Time Qualification Rate" }
  ];

  const leaders = [
    {
      name: "Dr. K. R. Suryavanshi",
      role: "Founder & Chief Executive Officer",
      bio: "Over 25 years of pharmaceutical process engineering experience. Ex-technical director for multinational formulation majors.",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&fit=crop&q=80"
    },
    {
      name: "Eng. Marc Van Der Berg",
      role: "Director of R&D and Engineering",
      bio: "Formerly senior automation engineer at European machinery firms. Specialist in Siemens PLC integrations and clean-in-place (CIP) dynamics.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&fit=crop&q=80"
    },
    {
      name: "Dr. Deepali Mehta",
      role: "VP of Quality Control & Regulatory Compliance",
      bio: "Leads the FAT, SAT, and validation dossier processes. Expert on GAMP5 and US FDA 21 CFR Part 11 software standards.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&fit=crop&q=80"
    }
  ];

  return (
    <>
      <SEO 
        title="About Us | Precision Pharmaceutical Engineering"
        description="Learn about MediTech Pharma Machinery. Founded in Ahmedabad, Gujarat, we supply high-performance cGMP machines to global vaccine and solid-dosage makers."
        path="/about"
      />

      <div className="pt-20 bg-background min-h-screen">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Our Profile</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Engineered for Safety. Built for Life.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Since our founding in Ahmedabad, we have combined precision mechanical design with state-of-the-art automation systems to power global pharmaceutical production lines.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
                  <Building2 className="w-5.5 h-5.5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                  Our Journey: Ahmedabad to the World
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  MediTech Pharma Machinery began as a specialized engineering workshop in Gujarat, catering to the regional generic manufacturing clusters. Through continuous dedication to quality materials (using exclusively SS316L contact parts) and standardizing software workflows, we earned the trust of international formulation exporters.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Today, we operate from a modern manufacturing plant, exporting integrated blister lines, capsule fillers, liquid dosing lines, and visual checkers to over 40 countries, including highly regulated markets in North America and Europe.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative p-2 bg-slate-50 border border-gray-100 rounded-3xl overflow-hidden shadow-sm aspect-video">
                  <img 
                    src="/assets/images/hero_pharma_line.png" 
                    alt="MediTech Manufacturing Facility" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl"></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <section className="py-20 bg-slate-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Mission Card */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-secondary">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-slate-900 text-xl">Our Mission</h3>
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                    To supply global pharmaceutical and biological producers with high-efficiency, contamination-free processing and packaging machinery. We focus on enhancing product yield, securing absolute dosage repeatability, and streamlining regulatory qualifications (FAT/SAT).
                  </p>
                </div>
                <div className="border-t border-gray-50 pt-5 mt-6 flex items-center gap-2 text-xs font-semibold text-secondary">
                  <Sparkles className="w-4 h-4" />
                  <span>Precision Solid and Liquid Dosing Systems</span>
                </div>
              </div>

              {/* Vision Card */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-accent">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-slate-900 text-xl">Our Vision</h3>
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                    To define the international benchmark for pharmaceutical production automation by integrating machine learning vision systems, IoT preventive monitoring, and carbon-neutral drive tech. We aim to enable zero-waste, zero-contamination biological manufacturing lines globally.
                  </p>
                </div>
                <div className="border-t border-gray-50 pt-5 mt-6 flex items-center gap-2 text-xs font-semibold text-accent">
                  <Sparkles className="w-4 h-4" />
                  <span>Smart Connected Production Lines</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest block mb-12">Performance in Numbers</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-gray-100">
                  <span className="text-4xl font-heading font-extrabold text-slate-900 block mb-1">
                    <CountUp to={stat.to} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team Section */}
        <section className="py-24 bg-slate-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block">Executive Panel</span>
              <h2 className="text-3xl font-heading font-extrabold text-slate-900">
                Meet Our Leadership
              </h2>
              <p className="text-slate-500 text-sm">
                Combining mechanical mastery with compliance engineering to run safe, high-speed factories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leaders.map((leader, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-2 border-primary/10">
                    <img 
                      src={leader.avatar} 
                      alt={leader.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">{leader.name}</h3>
                  <span className="text-xs font-semibold text-secondary block mt-1 mb-3">{leader.role}</span>
                  <p className="text-xs text-slate-500 leading-relaxed">{leader.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Validation/Regulatory Framework section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent -z-10"></div>
              <div className="space-y-3 max-w-xl">
                <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30 font-heading font-bold text-[9px] uppercase tracking-widest inline-block">
                  Regulatory Protocol
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold leading-tight">
                  Validation Support & Documentation Package
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  We supply detailed validation binders containing DQ, IQ, OQ templates, calibration certs, weld logs (orbital welding records for liquid lines), and compliance declarations for polymers/sealings.
                </p>
              </div>
              <div className="flex-shrink-0">
                <RouterLink
                  to="/book-consultation"
                  className="px-6 py-3 rounded-full bg-white hover:bg-gray-100 text-slate-900 font-heading font-bold text-xs shadow-md transition-all hover:scale-102 flex items-center gap-1.5"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4 text-slate-900" />
                </RouterLink>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default About;
