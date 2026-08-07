import * as Icons from "lucide-react";
import { AC_SERVICES, WATER_SERVICES } from "../data/siteData";

// Safe dynamic icon renderer
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function Services() {
  return (
    <div id="services">
      {/* 1. AC Services Section (Cool light aesthetic) */}
      <section id="ac-services" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
        {/* Decorative backgrounds */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-12 right-0 w-64 h-64 bg-sky-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-primary-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Icons.Wind className="w-3.5 h-3.5 animate-pulse" />
              <span>Chilling Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight mb-4">
              Our Professional AC Services
            </h2>
            <p className="text-neutral-muted text-base sm:text-lg">
              Complete home cooling solutions under one roof. From quick filter servicing to advanced compressor diagnostic repairs.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AC_SERVICES.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl border border-slate-100 transform hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between text-left group reveal"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div>
                  {/* Icon Block */}
                  <div className="p-4 rounded-2xl bg-blue-50 text-primary-blue w-fit mb-6 group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <ServiceIcon name={service.iconName} className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-primary-dark mb-3 group-hover:text-primary-blue transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Card footer link */}
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-primary-blue hover:text-primary-dark transition-colors mt-auto group/btn"
                >
                  <span>Book Now</span>
                  <Icons.ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Water Purifier Services Section (Premium Deep Ocean dark/blue aesthetic with wave styling) */}
      <section id="water-purifier" className="py-20 lg:py-28 bg-gradient-to-b from-[#071e3d] to-[#1f4068] text-white relative overflow-hidden">
        {/* Wave and float decorations */}
        <div className="water-waves opacity-20" />
        <div className="water-waves-secondary opacity-15" />
        
        {/* Background glow points */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 text-accent-cyan px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Icons.Droplet className="w-3.5 h-3.5 text-accent-cyan animate-bounce" />
              <span>Pure Hydration</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Pure Water Starts With The Right Care
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Expert technicians for RO, UV, & UF water purifiers. Prevent sickness, ensure high water purity levels, and get filter swaps.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {WATER_SERVICES.map((service, index) => (
              <div
                key={service.id}
                className="glass-panel-dark rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-white/10 transform hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between text-left group reveal"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div>
                  {/* Icon Block */}
                  <div className="p-3.5 rounded-xl bg-white/5 text-accent-cyan w-fit mb-5 group-hover:bg-accent-cyan group-hover:text-primary-dark transition-all duration-300">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-lg text-white mb-2.5 group-hover:text-accent-cyan transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                {/* Card footer link */}
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-accent-cyan hover:text-white transition-colors mt-auto group/btn"
                >
                  <span>Request Service</span>
                  <Icons.ArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}
          </div>

          {/* Water specific statistics / Trust seal */}
          <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs flex flex-col sm:flex-row items-center justify-around gap-6 reveal">
            <div className="flex items-center space-x-3 text-left">
              <Icons.ShieldAlert className="w-8 h-8 text-accent-cyan" />
              <div>
                <h4 className="font-bold text-sm">Low TDS Assurance</h4>
                <p className="text-xs text-slate-300">We verify purity using digital TDS testers</p>
              </div>
            </div>
            <div className="h-px sm:h-8 w-full sm:w-px bg-white/10" />
            <div className="flex items-center space-x-3 text-left">
              <Icons.CheckCircle className="w-8 h-8 text-emerald-400" />
              <div>
                <h4 className="font-bold text-sm">100% Food-Grade Filters</h4>
                <p className="text-xs text-slate-300">Only safe, certified filter material used</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
