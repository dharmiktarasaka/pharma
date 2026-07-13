import React from "react";
import { useParams, Link as RouterLink, Navigate } from "react-router-dom";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  ArrowRight, 
  Compass, 
  CheckCircle,
  Truck,
  Building,
  Wrench
} from "lucide-react";
import { citiesData } from "../data/citiesData";
import { machinesData } from "../data/machinesData";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const CityPage = () => {
  const { cityId } = useParams();
  const city = citiesData[cityId?.toLowerCase()];

  // Redirect to 404 if city not found in our data models
  if (!city) {
    return <Navigate to="/404" replace />;
  }

  // Load target machine details for recommendation links
  const featuredMachinesList = machinesData.filter((machine) => 
    city.topMachines.includes(machine.id)
  );

  return (
    <>
      <SEO 
        title={city.title}
        description={city.metaDescription}
        path={`/cities/${city.id}`}
      />

      <div className="pt-20 bg-background min-h-screen pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Page Header */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Regional Industrial Hub</span>
              </div>
              <h1 className="text-4xl font-heading font-extrabold text-slate-900 sm:text-5xl">
                {city.h1}
              </h1>
              <p className="text-base sm:text-lg text-secondary font-heading font-semibold">
                {city.h2}
              </p>
            </div>
          </div>
        </section>

        {/* Core City Layout */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content - Intro & Area list */}
            <div className="lg:col-span-8 space-y-8">
              {/* Introduction */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400">Regional Manufacturing Standing</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {city.intro}
                </p>
              </div>

              {/* Service Areas GIDC / MIDC */}
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-slate-900 text-lg flex items-center gap-2">
                  <Building className="w-5 h-5 text-primary" />
                  <span>Key Manufacturing Areas Serviced:</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {city.industrialAreas.map((area, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-600 text-xs sm:text-sm">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support details */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-gray-100 space-y-4">
                <h3 className="font-heading font-bold text-slate-900 text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-secondary" />
                  <span>Regional Support Details:</span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {city.regionalFocus}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-primary" />
                    <span className="text-xs text-slate-500 font-semibold">24-Hour Spares Delivery</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-secondary" />
                    <span className="text-xs text-slate-500 font-semibold">Calibration/Validation Support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Contact HQ & Featured Machinery */}
            <div className="lg:col-span-4 space-y-8">
              {/* Regional CTA */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent -z-10"></div>
                <h3 className="font-heading font-bold text-lg">Inquire locally:</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Connect with our Sales Division for rapid machinery deployment schedules in {city.name}.
                </p>
                <div className="space-y-2 text-xs pt-2">
                  <a href="tel:+917600583156" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                    <Phone className="w-4 h-4 text-secondary" />
                    <span>+91 7600 583 156</span>
                  </a>
                  <a href="mailto:info@tarasaka.com" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                    <Mail className="w-4 h-4 text-secondary" />
                    <span>info@tarasaka.com</span>
                  </a>
                </div>
                <div className="pt-2">
                  <RouterLink
                    to="/request-quote"
                    className="w-full text-center py-2.5 rounded-xl bg-secondary hover:bg-secondary-light text-white font-heading font-bold text-xs shadow-md block transition-colors"
                  >
                    Request Call Back
                  </RouterLink>
                </div>
              </div>

              {/* Recommended Machinery */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400">Featured Machinery for {city.name}</h3>
                <div className="space-y-4">
                  {featuredMachinesList.map((machine) => (
                    <RouterLink
                      key={machine.id}
                      to="/machines"
                      className="block p-4 bg-white rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-sm transition-all group"
                    >
                      <span className="text-[9px] uppercase tracking-wider font-bold text-secondary">{machine.category}</span>
                      <h4 className="font-heading font-bold text-slate-900 text-sm mt-0.5 group-hover:text-primary transition-colors">
                        {machine.name}
                      </h4>
                      <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed mt-1">
                        {machine.description}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-primary mt-2">
                        <span>Specifications</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </RouterLink>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

      </div>
    </>
  );
};

export default CityPage;
