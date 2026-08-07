import * as Icons from "lucide-react";
import { WATER_SERVICES, WATER_PRODUCTS } from "../data/siteData";
import { Droplet, CheckCircle, Layers } from "lucide-react";

// Safe dynamic icon renderer
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function WaterPurifierPage() {
  const handleEnquire = (productName: string) => {
    window.history.pushState({}, "", "/contact");
    window.dispatchEvent(new Event("pushstate-navigation"));
    
    setTimeout(() => {
      const serviceSelect = document.getElementById("service-type") as HTMLSelectElement;
      const messageTextarea = document.getElementById("message-text") as HTMLTextAreaElement;
      
      if (serviceSelect) {
        serviceSelect.value = "Product Enquiry";
      }
      if (messageTextarea) {
        messageTextarea.value = `Hello Cool Home, I would like to get a quote and details for the "${productName}". Please contact me back with details.`;
      }
      
      const nameInput = document.getElementById("user-name") as HTMLInputElement;
      if (nameInput) {
        nameInput.focus();
      }
    }, 800);
  };

  const filterSchedules = [
    { name: "Sediment Filter", interval: "Every 6 Months", purpose: "Removes dirt, sand, rust, and clay particles." },
    { name: "Pre-Carbon Filter", interval: "Every 6 - 12 Months", purpose: "Extracts chlorine, organic chemicals, and bad odor." },
    { name: "RO Membrane", interval: "Every 1.5 - 2 Years", purpose: "Reduces TDS, extracts heavy metals, salts, and fluoride." },
    { name: "Post-Carbon Filter", interval: "Every 12 Months", purpose: "Polishes water taste and adds minor essential minerals." }
  ];

  return (
    <div className="pt-20 lg:pt-24 animate-fade-in">
      
      {/* Page Header */}
      <div className="bg-gradient-to-br from-[#071e3d] via-primary-royal to-[#152e4d] text-white py-16 text-center relative overflow-hidden">
        <div className="water-waves opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-accent-cyan">
            <Droplet className="w-3.5 h-3.5 animate-bounce" />
            <span>Pure Hydration Solutions</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Water Purifier Sales & Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Protect your family's health with professional RO, UV, & UF water purifier installations, filter pack swap diagnostics, and digital TDS testing.
          </p>
        </div>
      </div>

      {/* SECTION 1: Water Purifier Services (Deep marine-blue theme) */}
      <section className="py-20 bg-gradient-to-b from-[#071e3d] to-[#1f4068] text-white relative overflow-hidden">
        <div className="water-waves opacity-15" />
        <div className="water-waves-secondary opacity-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
              Pure Water Starts With The Right Care
            </h2>
            <p className="text-slate-350 text-sm sm:text-base">
              Professional services for RO/UV/UF purifiers of all brands. Digital TDS check included.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {WATER_SERVICES.map((service) => (
              <div
                key={service.id}
                className="glass-panel-dark rounded-2xl p-6 shadow-md hover:shadow-xl border border-white/10 transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="p-3.5 rounded-xl bg-white/5 text-accent-cyan w-fit mb-5 group-hover:bg-accent-cyan group-hover:text-primary-dark transition-all duration-300">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>
                
                <button
                  onClick={() => handleEnquire(`Service Enquiry: ${service.title}`)}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-accent-cyan hover:text-white transition-colors mt-auto group/btn cursor-pointer"
                >
                  <span>Request Visit</span>
                  <Icons.ArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Filter Maintenance Schedule (Informative wow factor) */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-primary-dark tracking-tight mb-4">
              Recommended Filter Replacement Schedule
            </h2>
            <p className="text-neutral-muted text-sm sm:text-base">
              Timely filter replacements block bacteria buildup, retain taste, and protect your RO membrane's life.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {filterSchedules.map((filter, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-extrabold text-base text-slate-900">{filter.name}</h3>
                    <span className="bg-cyan-50 text-cyan-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border border-cyan-100">{filter.interval}</span>
                  </div>
                  <p className="text-neutral-muted text-xs leading-relaxed mt-2">{filter.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Purifier Products Catalog */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-primary-dark tracking-tight mb-4">
              Water Purifiers for Health & Hydration
            </h2>
            <p className="text-neutral-muted text-sm sm:text-base">
              Shop advanced domestic water filters equipped with RO, UV, UF, and TDS controllers.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WATER_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-cyan-500/10 via-teal-300/15 to-transparent">
                  <div className="p-6 rounded-3xl bg-white shadow-md text-cyan-500">
                    <Droplet className="w-12 h-12 stroke-[1.5] animate-bounce" style={{ animationDuration: '4s' }} />
                  </div>
                  <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-100 text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                    Free Installation
                  </span>
                </div>

                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 mb-3">
                      {product.title}
                    </h3>
                    <p className="text-neutral-muted text-sm leading-relaxed mb-6">
                      {product.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Certified Manufacturer Warranty</span>
                      </li>
                      <li className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Includes Initial Setup & Tuning</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => handleEnquire(product.title)}
                    className="w-full py-3.5 bg-accent-cyan hover:bg-[#0096b4] text-primary-dark hover:text-white rounded-xl font-bold text-sm shadow-md transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
