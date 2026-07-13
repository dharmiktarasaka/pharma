import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { 
  FileText, 
  TrendingUp, 
  MessageSquare, 
  HelpCircle, 
  Lightbulb, 
  ShieldAlert,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { caseStudiesData } from "../data/caseStudiesData";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const CaseStudies = () => {
  return (
    <>
      <SEO 
        title="Industrial Case Studies | Pharma Line Optimization"
        description="Read how generic formulation brands and vaccine producers achieved cGMP compliance and optimized OEE using MediTech pharmaceutical machinery."
        path="/case-studies"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Proven Results</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Case Studies & Formulations Yield
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Read how our engineering team optimized dosing accuracies, resolved bubble problems in vaccine vials, and integrated automatic blister packing networks to boost client productivity.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {caseStudiesData.map((study, idx) => (
            <div 
              key={study.id}
              className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent"></div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Text Content - Problem, Solution, Result */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-1">
                      {study.client}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-slate-900 leading-tight">
                      {study.title}
                    </h2>
                  </div>

                  {/* Challenge */}
                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-red-50 flex-shrink-0 text-red-500 h-9 w-9 flex items-center justify-center">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">The Challenge</h4>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">{study.problem}</p>
                    </div>
                  </div>

                  {/* Solution */}
                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 flex-shrink-0 text-primary h-9 w-9 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">The Solution</h4>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">{study.solution}</p>
                    </div>
                  </div>

                  {/* Result */}
                  <div className="flex gap-3">
                    <div className="p-2 rounded-lg bg-emerald-50 flex-shrink-0 text-secondary h-9 w-9 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">The Result</h4>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">{study.result}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics Table and Testimonial */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Metrics Table */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-gray-100 shadow-inner">
                    <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-secondary" />
                      <span>Before / After Yield Comparison</span>
                    </h3>
                    <div className="space-y-3">
                      {study.metrics.map((metric, index) => (
                        <div key={index} className="flex items-center justify-between text-xs py-1.5 border-b border-gray-200/50 last:border-0">
                          <span className="font-semibold text-slate-600">{metric.label}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-red-500 line-through font-mono">{metric.before}</span>
                            <span className="font-bold text-emerald-600 font-mono">{metric.after}</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
                              {metric.improvement}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm space-y-3">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <MessageSquare className="w-4 h-4 text-primary fill-primary/10" />
                      <span className="text-[10px] uppercase font-bold tracking-wider">Client Testimonial</span>
                    </div>
                    <p className="italic text-xs text-slate-600 leading-relaxed">
                      "{study.testimonial.quote}"
                    </p>
                    <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-[11px]">
                      <div>
                        <strong className="text-slate-800 block">{study.testimonial.author}</strong>
                        <span className="text-slate-400">{study.testimonial.role}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </section>

        {/* Case Study Call To Action */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent -z-10"></div>
            <div className="space-y-3 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold leading-tight">
                Achieve Similar Manufacturing Optimization
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Connect with our pharmaceutical process engineers to analyze your current batch failures or package defects and schedule a diagnostic review.
              </p>
            </div>
            <div className="flex-shrink-0">
              <RouterLink
                to="/book-consultation"
                className="px-6 py-3.5 rounded-full bg-secondary hover:bg-secondary-light text-white font-heading font-bold text-xs shadow-md transition-all hover:scale-102 flex items-center gap-1.5"
              >
                <span>Book Calibration Consult</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </RouterLink>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CaseStudies;
