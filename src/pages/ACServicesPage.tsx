import * as Icons from "lucide-react";
import { AC_SERVICES, AC_PRODUCTS } from "../data/siteData";
import { Wind, Wrench, ShieldCheck, Check } from "lucide-react";

// Safe dynamic icon renderer
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function ACServicesPage() {
  const handleEnquire = (productName: string) => {
    // Navigate to contact path page
    window.history.pushState({}, "", "/contact");
    window.dispatchEvent(new Event("pushstate-navigation"));
    
    // Autofill contact form details after rendering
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

  return (
    <div className="pt-20 lg:pt-24 animate-fade-in">
      
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-900 via-primary-royal to-blue-950 text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-accent-cyan">
            <Wind className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Chilling Solutions</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            AC Sales & Services
          </h1>
          <p className="text-slate-350 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            From smart inverter split air conditioners to diagnostic repairs and gas leak charging. High performance cooling at transparent rates.
          </p>
        </div>
      </div>

      {/* SECTION 1: AC Services */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-primary-dark tracking-tight mb-4">
              Our Professional AC Services
            </h2>
            <p className="text-neutral-muted text-sm sm:text-base">
              Explore our comprehensive range of residential and commercial AC maintenance services.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AC_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg border border-slate-100 transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="p-4 rounded-2xl bg-blue-50/80 text-primary-blue w-fit mb-6 group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <ServiceIcon name={service.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-primary-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                
                <button
                  onClick={() => handleEnquire(`Service Enquiry: ${service.title}`)}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-primary-blue hover:text-primary-dark transition-colors mt-auto group/btn cursor-pointer"
                >
                  <span>Book Service</span>
                  <Icons.ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: AC Products Catalog */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-primary-dark tracking-tight mb-4">
              Premium AC Solutions for Every Home
            </h2>
            <p className="text-neutral-muted text-sm sm:text-base">
              Buy leading air conditioner models with professional doorstep mounting and local service warranties included.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AC_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Category Illustration */}
                <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-blue-500/10 via-sky-300/15 to-transparent">
                  <div className="p-6 rounded-3xl bg-white shadow-md text-blue-500">
                    <Wind className="w-12 h-12 stroke-[1.5]" />
                  </div>
                  <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-100 text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                    Free Installation
                  </span>
                </div>

                {/* Product Body */}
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
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Certified Manufacturer Warranty</span>
                      </li>
                      <li className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Includes Initial Setup & Tuning</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => handleEnquire(product.title)}
                    className="w-full py-3.5 bg-primary-blue hover:bg-primary-dark text-white rounded-xl font-bold text-sm shadow-md shadow-blue-500/10 hover:shadow-lg transition-all cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Seal Banner */}
      <section className="py-12 bg-primary-dark text-white">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
          <div className="flex items-center space-x-4">
            <ShieldCheck className="w-10 h-10 text-accent-cyan shrink-0" />
            <div>
              <h4 className="font-bold text-base">30-Day Service Warranty</h4>
              <p className="text-xs text-slate-400">All repairs are covered under local warranty protection</p>
            </div>
          </div>
          <div className="h-px sm:h-8 w-full sm:w-px bg-slate-800" />
          <div className="flex items-center space-x-4">
            <Wrench className="w-10 h-10 text-accent-cyan shrink-0" />
            <div>
              <h4 className="font-bold text-base">Original Spare Parts Only</h4>
              <p className="text-xs text-slate-400">We replace parts only with manufacturer-certified spares</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
