import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  ArrowRight, 
  Settings2, 
  ChevronRight, 
  CheckCircle, 
  FileText,
  Activity,
  Cpu
} from "lucide-react";
import { machinesData } from "../data/machinesData";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const Machines = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeMachine, setActiveMachine] = useState(null);

  const categories = ["All", "Solid Dosage", "Liquid & Injectables", "Packaging", "Quality Control"];

  const filteredMachines = selectedCategory === "All"
    ? machinesData
    : machinesData.filter((machine) => machine.category === selectedCategory);

  return (
    <>
      <SEO 
        title="Pharmaceutical Machinery Catalog | cGMP Solutions"
        description="Filter and browse our range of 9 premium pharmaceutical machines. Detailed specifications for tablet press, liquid vials filling, blister packs, and inspection machines."
        path="/machines"
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">Equipment Lineup</span>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                Precision Pharmaceutical Machinery
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
                Filter and inspect our high-yield, clean-in-place processing and packaging lines, designed to adhere to stringent WHO-GMP standards.
              </p>
            </div>
          </div>
        </section>

        {/* Filters and Grid */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-heading font-bold border transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/10"
                    : "bg-white text-slate-600 border-gray-200 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredMachines.map((machine) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={machine.id}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
                >
                  <div>
                    {/* Image Area */}
                    <div className="aspect-[4/3] overflow-hidden bg-slate-50 relative">
                      <img 
                        src={machine.image} 
                        alt={machine.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur shadow-sm text-[10px] font-bold text-slate-700 border border-gray-100">
                          {machine.category}
                        </span>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-6">
                      <h3 className="font-heading font-extrabold text-slate-900 text-lg mb-2 group-hover:text-primary transition-colors">
                        {machine.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 line-clamp-3 leading-relaxed mb-5">
                        {machine.description}
                      </p>

                      {/* Snippet Applications */}
                      <div className="space-y-1.5 mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Key Applications:</span>
                        {machine.applications.slice(0, 2).map((app, index) => (
                          <div key={index} className="flex items-center gap-1.5 text-xs text-slate-600">
                            <CheckCircle className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                            <span>{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 pb-6 pt-2 border-t border-gray-50 flex items-center justify-between">
                    <button
                      onClick={() => setActiveMachine(machine)}
                      className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1 group cursor-pointer"
                    >
                      <span>Engineering Details</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <RouterLink
                      to={`/request-quote?machine=${encodeURIComponent(machine.name)}`}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-50 hover:bg-primary hover:text-white border border-gray-100 hover:border-primary transition-all text-xs font-heading font-bold text-slate-700 flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Quote</span>
                    </RouterLink>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </section>

        {/* Detailed Machine Modal Overlay */}
        <AnimatePresence>
          {activeMachine && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveMachine(null)}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto z-10 relative border border-gray-100"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveMachine(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors z-20 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Layout */}
                <div>
                  {/* Photo area */}
                  <div className="h-64 sm:h-80 bg-slate-100 relative">
                    <img 
                      src={activeMachine.image} 
                      alt={activeMachine.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6 sm:p-8">
                      <div>
                        <span className="px-3 py-1 rounded-full bg-secondary text-white text-[10px] font-bold uppercase tracking-wider">
                          {activeMachine.category}
                        </span>
                        <h2 className="text-xl sm:text-3xl font-heading font-extrabold text-white mt-2">
                          {activeMachine.name}
                        </h2>
                      </div>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 sm:p-8 space-y-6">
                    
                    {/* Description */}
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400">Overview</h4>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {activeMachine.description}
                      </p>
                    </div>

                    {/* Applications & Features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Features */}
                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                          <Cpu className="w-4 h-4 text-primary" />
                          <span>Technical Features</span>
                        </h4>
                        <ul className="space-y-2.5">
                          {activeMachine.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-normal">
                              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Applications */}
                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                          <Activity className="w-4 h-4 text-secondary" />
                          <span>Production Applications</span>
                        </h4>
                        <ul className="space-y-2.5">
                          {activeMachine.applications.map((app, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-normal">
                              <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Specifications Table */}
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                        <Settings2 className="w-4 h-4 text-accent" />
                        <span>Machine Specifications</span>
                      </h4>
                      <div className="border border-gray-100 rounded-xl overflow-hidden shadow-inner">
                        <table className="min-w-full divide-y divide-gray-100 text-xs sm:text-sm">
                          <tbody className="divide-y divide-gray-100 bg-white">
                            {Object.entries(activeMachine.specifications).map(([key, val]) => (
                              <tr key={key} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3 font-semibold text-slate-500 w-1/3 bg-slate-50/50">{key}</td>
                                <td className="px-4 py-3 text-slate-700">{val}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Bottom Modal Actions */}
                    <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 font-medium block">Documentation Standard</span>
                        <span className="text-xs font-semibold text-slate-600">FAT/SAT Protocols & IQ/OQ dossier package included</span>
                      </div>
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <RouterLink
                          to={`/request-quote?machine=${encodeURIComponent(activeMachine.name)}`}
                          onClick={() => setActiveMachine(null)}
                          className="flex-1 sm:flex-none text-center px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs shadow-md shadow-primary/10 transition-colors"
                        >
                          Request Price Quote
                        </RouterLink>
                        <button
                          onClick={() => setActiveMachine(null)}
                          className="flex-1 sm:flex-none text-center px-5 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 font-heading font-bold text-xs transition-colors cursor-pointer"
                        >
                          Close Details
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
};

export default Machines;
