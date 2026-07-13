import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Cpu, 
  Award, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Compass,
  Users,
  Wrench,
  Globe2,
  Settings,
  HeartPulse,
  Leaf,
  FlaskConical,
  Activity,
  Milestone
} from "lucide-react";
import CountUp from "../components/CountUp";
import SEO from "../components/SEO";

const Home = () => {
  const trustBadges = [
    { icon: <ShieldCheck className="w-5 h-5 text-secondary" />, text: "GMP Ready" },
    { icon: <Cpu className="w-5 h-5 text-accent" />, text: "High Precision" },
    { icon: <Award className="w-5 h-5 text-primary" />, text: "Global Quality" },
    { icon: <Zap className="w-5 h-5 text-amber-500" />, text: "Automation Ready" },
    { icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, text: "FDA Friendly" }
  ];

  const stats = [
    { to: "18", suffix: "+", label: "Years Experience" },
    { to: "1450", suffix: "+", label: "Machines Installed" },
    { to: "42", suffix: "+", label: "Countries Served" },
    { to: "99", suffix: ".8%", label: "Client Satisfaction" }
  ];

  const values = [
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "High Precision Engineering",
      desc: "Micro-tolerances and precision calibrations ensure flawless capsule filling and tablet weights."
    },
    {
      icon: <Settings className="w-6 h-6 text-secondary" />,
      title: "Low Maintenance",
      desc: "Robust mechanical designs using SS316L stainless steel reduce friction, wear, and cleaning downtime."
    },
    {
      icon: <Zap className="w-6 h-6 text-accent" />,
      title: "Energy Efficient",
      desc: "Eco-friendly servo drive networks cut power draw by up to 25% compared to legacy hydraulic presses."
    },
    {
      icon: <Wrench className="w-6 h-6 text-primary" />,
      title: "After Sales Support",
      desc: "Dedicated qualification support and 24/7 technical help desks located across core Indian pharma hubs."
    },
    {
      icon: <Compass className="w-6 h-6 text-secondary" />,
      title: "Custom Solutions",
      desc: "Our engineering division designs customized infeed lines and custom tooling configurations."
    },
    {
      icon: <Globe2 className="w-6 h-6 text-accent" />,
      title: "Global Standards",
      desc: "Every assembly complies with international specifications including CE, GAMP5, cGMP, and US FDA guidelines."
    }
  ];

  const industries = [
    { icon: <HeartPulse className="w-8 h-8 text-primary" />, name: "Pharmaceuticals", desc: "Aseptic formulations, generic solids, and sterile vials." },
    { icon: <Leaf className="w-8 h-8 text-secondary" />, name: "Nutraceuticals", desc: "Mineral complexes, vitamins, herbal capsules and tablets." },
    { icon: <FlaskConical className="w-8 h-8 text-accent" />, name: "Biotech & Vaccines", desc: "Sterile biological agents, serums, and vaccine filling lines." },
    { icon: <Activity className="w-8 h-8 text-primary" />, name: "Healthcare Liquids", desc: "Oral suspension syrups, topicals, and sanitizer batches." },
    { icon: <Users className="w-8 h-8 text-secondary" />, name: "Food Supplements", desc: "Powders, proteins, and dietary unit dosage envelopes." },
    { icon: <Settings className="w-8 h-8 text-accent" />, name: "Cosmetics & Gels", desc: "Medical ointments, chemical pastes, creams, and tube seals." }
  ];

  return (
    <>
      <SEO 
        title="Home | Precision Pharmaceutical Machinery"
        description="Premium cGMP-compliant pharmaceutical machinery built in India for global standards. Specializing in tablet compression, capsule filling, vial injectables, and cartoning."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-background">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="/assets/images/hero_pharma_line.png" 
            alt="Pharmaceutical Manufacturing Line" 
            className="w-full h-full object-cover filter blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-heading font-bold text-xs uppercase tracking-widest inline-block mb-3 border border-primary/20">
                  ⚡ cGMP & FDA Compliant Solutions
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-[1.1] text-slate-900">
                  Advanced Pharmaceutical Machinery <br />
                  <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Built For Precision.</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                Delivering world-class pharmaceutical machinery solutions for tablet, capsule, liquid, injectable and packaging production. Designed in Ahmedabad, deployed globally.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4"
              >
                <RouterLink
                  to="/request-quote"
                  className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-heading font-bold text-sm shadow-lg shadow-primary/25 transition-all hover:scale-103 flex items-center gap-2"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </RouterLink>

                <RouterLink
                  to="/machines"
                  className="px-8 py-3.5 rounded-full bg-white hover:bg-gray-50 text-slate-700 hover:text-primary font-heading font-bold text-sm shadow-md transition-all border border-gray-200 hover:scale-103"
                >
                  Explore Machines
                </RouterLink>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="pt-6"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Engineered to Conform:</p>
                <div className="flex flex-wrap gap-3">
                  {trustBadges.map((badge, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 border border-gray-100 shadow-sm"
                    >
                      {badge.icon}
                      <span className="text-xs font-semibold text-slate-700">{badge.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>

            {/* Hero Right Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative p-3 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <div className="overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3] relative group">
                  <img 
                    src="/assets/images/tablet_compression.png" 
                    alt="MediTech Advanced Tablet Press" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-4 glass-panel rounded-xl shadow-lg">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Featured Model</span>
                    <h3 className="font-heading font-bold text-slate-900 text-sm">Rotary Tablet Press - Gen III</h3>
                    <p className="text-xs text-slate-500">Up to 450,000 tablets / hr</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Statistics Section (About Split snapshot) */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story snapshot */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest block">Corporate Profile</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 leading-tight">
                Empowering Global Healthcare Through Precision Engineering
              </h2>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                MediTech Pharma Machinery has been at the forefront of pharmaceutical manufacturing automation. Headquartered in Ahmedabad, Gujarat, we design and produce highly automated, clean-in-place (CIP) solid dosage, aseptic filling, and primary packaging systems.
              </p>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                Our machinery is engineered to minimize batch yield loss while fully ensuring compliance with WHO-GMP, US FDA, and European Union annexes.
              </p>
              <div className="pt-2">
                <RouterLink 
                  to="/about"
                  className="text-primary hover:text-primary-dark font-heading font-bold text-[14px] flex items-center gap-1 group"
                >
                  <span>Read our complete story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </RouterLink>
              </div>
            </div>

            {/* Statistics Grids */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-5 sm:gap-8">
                {stats.map((stat, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-gray-100 flex flex-col justify-center">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-primary mb-1">
                      <CountUp to={stat.to} suffix={stat.suffix} />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Machinery Spotlight Showcase */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block">Product Catalog</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
              Innovative Machinery Lineup
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              A comprehensive selection of high-yield tablet compression, liquid vial dosing, blister packing, and optical inspection machines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tablet Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-slate-50 relative">
                <img 
                  src="/assets/images/tablet_compression.png" 
                  alt="Tablet Compression Machinery" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Solid Dosage</span>
                  <h3 className="font-heading font-bold text-slate-900 text-lg mt-1 mb-2">Tablet Compression Machine</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    High-speed rotary press featuring double-sided compaction sensors, closed-loop weight control, and simple cGMP punch cleaning.
                  </p>
                </div>
                <RouterLink 
                  to="/machines" 
                  className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1 mt-2"
                >
                  <span>Learn Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </RouterLink>
              </div>
            </div>

            {/* Liquid Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-slate-50 relative">
                <img 
                  src="/assets/images/liquid_filling.png" 
                  alt="Liquid Aseptic Vials Filling Machine" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Sterile Liquid</span>
                  <h3 className="font-heading font-bold text-slate-900 text-lg mt-1 mb-2">Liquid Filling (Injectables)</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    Sterile vial filling, purging, and stoppering machine engineered for biological solutions, vaccines, and ampoules under LAF hoods.
                  </p>
                </div>
                <RouterLink 
                  to="/machines" 
                  className="text-xs font-bold text-secondary hover:text-secondary-dark flex items-center gap-1 mt-2"
                >
                  <span>Learn Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </RouterLink>
              </div>
            </div>

            {/* Packaging Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-slate-50 relative">
                <img 
                  src="/assets/images/packaging_machine.png" 
                  alt="Automatic Blister Packaging Machine" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Packaging Systems</span>
                  <h3 className="font-heading font-bold text-slate-900 text-lg mt-1 mb-2">Blister Packing Machine</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    High-speed thermoforming line for Alu-Alu and Alu-PVC blister packs with integrated batch code lasers and camera checks.
                  </p>
                </div>
                <RouterLink 
                  to="/machines" 
                  className="text-xs font-bold text-accent hover:text-accent-dark flex items-center gap-1 mt-2"
                >
                  <span>Learn Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </RouterLink>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <RouterLink 
              to="/machines"
              className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-heading font-bold text-sm shadow-md transition-all inline-block hover:scale-102"
            >
              Browse All 9 Machinery Models
            </RouterLink>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-primary uppercase tracking-widest block">Engineering Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
              Why Global Pharma Trusts MediTech
            </h2>
            <p className="text-slate-500 text-sm">
              Our designs combine modern automation software with robust mechanical configurations that stand up to continuous production pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-2xl bg-slate-50 border border-gray-100 hover:border-primary/20 hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm mb-5 group-hover:scale-105 transition-transform duration-300">
                  {val.icon}
                </div>
                <h3 className="font-heading font-bold text-slate-900 text-lg mb-2">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-24 bg-background border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest block">Industrial Scope</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
              Catering to Regulated Verticals
            </h2>
            <p className="text-slate-500 text-sm">
              We design specialized machinery tailored to the cleaning, dosing, and packaging standards of multiple manufacturing domains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-slate-50 flex-shrink-0">
                  {ind.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-slate-900 text-base">{ind.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <RouterLink 
              to="/industries"
              className="text-secondary hover:text-secondary-dark font-heading font-bold text-[14px] flex items-center gap-1 justify-center group"
            >
              <span>Explore industry solutions</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </RouterLink>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-dark/60 via-slate-950 to-slate-950 -z-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="px-3.5 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30 font-heading font-bold text-[10px] uppercase tracking-widest inline-block">
            Get Technical Guidance
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold leading-tight">
            Ready to Upgrade Your Manufacturing Facility?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Schedule a virtual video demo or a technical consultation with our engineering qualification department. We provide cGMP compliance reports.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <RouterLink
              to="/book-consultation"
              className="px-8 py-3.5 rounded-full bg-secondary hover:bg-secondary-light text-white font-heading font-bold text-sm shadow-lg shadow-secondary/20 transition-all hover:scale-102"
            >
              Book Technical Consultation
            </RouterLink>
            <RouterLink
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-heading font-bold text-sm transition-all border border-slate-700 hover:scale-102"
            >
              Contact Sales HQ
            </RouterLink>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
