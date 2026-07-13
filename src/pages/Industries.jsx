import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { 
  HeartPulse, 
  Leaf, 
  FlaskConical, 
  Activity, 
  Users, 
  Sparkles, 
  ChevronRight,
  ShieldCheck,
  Cpu
} from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const Industries = () => {
  const industries = [
    {
      id: "pharmaceutical",
      name: "Pharmaceutical Manufacturing",
      icon: <HeartPulse className="w-8 h-8 text-primary" />,
      desc: "Mass production generic formulations, active components, and prescription therapies require absolute yield verification, strict particle isolation, and zero-contamination protocols.",
      guideline: "Demands rigorous cGMP, CE, and US FDA qualification dossier packages (DQ/IQ/OQ/PQ).",
      recommended: ["Tablet Compression Machine", "Capsule Filling Machine", "Blister Packing Machine", "Cartoning Machine"],
      bgClass: "from-blue-50/50 to-white"
    },
    {
      id: "biotech",
      name: "Biotech & Vaccines",
      icon: <FlaskConical className="w-8 h-8 text-accent" />,
      desc: "Sterile biologic elements, live vaccines, antibodies, and serums require aseptic filling lines operating under Laminar Air Flow (LAF) hoods with nitrogen purging systems.",
      guideline: "Requires peristaltic dosing pumps to ensure zero batch-to-batch cross-contamination.",
      recommended: ["Liquid Filling Machine (Injectables)", "Inspection Machine", "Labeling Machine"],
      bgClass: "from-sky-50/50 to-white"
    },
    {
      id: "nutraceutical",
      name: "Nutraceuticals & Botanicals",
      icon: <Leaf className="w-8 h-8 text-secondary" />,
      desc: "Vitamins, bulk minerals, herbal powder capsules, and dietary tablets. Heavy abrasive ingredients require hardened punches and robust tool protection components.",
      guideline: "Focuses on high output speed, heavy-duty punch compression, and customizable capsule tooling sizes.",
      recommended: ["Tablet Compression Machine", "Capsule Filling Machine", "Blister Packing Machine"],
      bgClass: "from-emerald-50/50 to-white"
    },
    {
      id: "healthcare-liquids",
      name: "Healthcare Liquids",
      icon: <Activity className="w-8 h-8 text-primary" />,
      desc: "Oral syrups, pharmaceutical suspensions, liquid vitamins, and skin solutions. High viscosity fluids require specialized diving nozzles and anti-foaming dosing systems.",
      guideline: "Prioritizes high filling accuracy (within ±0.5%) and automated bottle starwheel feeding.",
      recommended: ["Bottle Filling Machine", "Labeling Machine", "Cartoning Machine"],
      bgClass: "from-indigo-50/50 to-white"
    },
    {
      id: "food-supplements",
      name: "Food Supplements",
      icon: <Users className="w-8 h-8 text-secondary" />,
      desc: "Protein powders, amino acids, dry health shakes, and unit doses. Packaging must preserve absolute freshness, seal integrity, and meet hygiene directives.",
      guideline: "Focuses on rapid foil blister thermoforming and high carton packaging throughput.",
      recommended: ["Blister Packing Machine", "Cartoning Machine", "Labeling Machine"],
      bgClass: "from-teal-50/50 to-white"
    },
    {
      id: "cosmetics",
      name: "Cosmetics & Gels",
      icon: <Sparkles className="w-8 h-8 text-accent" />,
      desc: "Sterile creams, topical ointments, dental gels, and skincare emulsions. Tube packaging needs high-accuracy hot-air sealing and precise batch embossing.",
      guideline: "Demands cleanable hopper pumps and versatile sealing configurations for laminate/plastic tubes.",
      recommended: ["Tube Filling Machine", "Cartoning Machine", "Labeling Machine"],
      bgClass: "from-cyan-50/50 to-white"
    }
  ];

  return (
    <>
      <SEO 
        title="Industries We Serve | Pharma, Biotech & Nutraceuticals"
        description="Explore how MediTech Pharma Machinery serves pharmaceuticals, biotech, vaccines, cosmetics, and nutraceutical industries with compliance-focused equipment."
        path="/industries"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Target Verticals</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Catering to Regulated Industries
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Whether you produce high-potency sterile injectables, generic tablets, or cosmetics ointments, we supply validation-compliant systems engineered for clean performance.
              </p>
            </div>
          </div>
        </section>

        {/* Industries List */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((ind) => (
              <div 
                key={ind.id}
                className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Top Area */}
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-slate-50 shadow-inner flex-shrink-0">
                      {ind.icon}
                    </div>
                    <h3 className="font-heading font-extrabold text-slate-900 text-xl sm:text-2xl">
                      {ind.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {ind.desc}
                  </p>

                  {/* Regulatory Guidelines Info */}
                  <div className="p-4 rounded-xl bg-slate-50 border-l-4 border-primary flex items-start gap-2.5 text-xs text-slate-500 leading-normal">
                    <ShieldCheck className="w-4.5 h-4.5 text-primary flex-shrink-0 mt-0.5" />
                    <span><strong>Industry Requirement:</strong> {ind.guideline}</span>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="pt-6 mt-6 border-t border-gray-100 space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-secondary" />
                    <span>Recommended Equipment:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ind.recommended.map((rec, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-gray-100 text-xs font-semibold text-slate-700 transition-colors"
                      >
                        {rec}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2 text-right">
                    <RouterLink
                      to="/request-quote"
                      className="text-xs font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1 group"
                    >
                      <span>Inquire about this setup</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </RouterLink>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Global Compliance Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent -z-10"></div>
            <div className="max-w-2xl space-y-4">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">Exceeding Regulatory Compliance Benchmarks</h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                All production systems are engineered with full cleanroom operation profiles. Stainless steel surfaces contact product elements exclusively in high-grade SS316L, mirror polished (Ra &lt; 0.4 microns). Automation softwares comply with US FDA Title 21 CFR Part 11 electronic records directives and GAMP5 protocols.
              </p>
              <div className="pt-2">
                <RouterLink
                  to="/book-consultation"
                  className="px-6 py-3 rounded-full bg-secondary hover:bg-secondary-light text-white font-heading font-bold text-xs shadow-md transition-all inline-block hover:scale-102"
                >
                  Consult an Automation Engineer
                </RouterLink>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Industries;
