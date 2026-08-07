import Hero from "../components/Hero";
import QuickServiceBar from "../components/QuickServiceBar";
import Testimonials from "../components/Testimonials";
import SpecialServiceCTA from "../components/SpecialServiceCTA";
import { ArrowRight, Wind, Droplet } from "lucide-react";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* 1. Welcoming Hero banner */}
      <Hero />
      
      {/* 2. Fast service options */}
      <QuickServiceBar />

      {/* 3. Categories Teaser Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight mb-4">
              Complete Home Comfort Solutions
            </h2>
            <p className="text-neutral-muted text-base">
              Cool Home is your dedicated partner for maintaining cooling systems and water purifiers. Explore our two specialized divisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Division 1: Air Conditioning */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-150 flex flex-col justify-between items-start text-left hover:shadow-xl transition-all duration-300 group">
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 text-primary-blue rounded-2xl w-fit group-hover:bg-primary-blue group-hover:text-white transition-all">
                  <Wind className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-primary-dark mb-3">
                    Air Conditioning Systems
                  </h3>
                  <p className="text-neutral-muted text-sm leading-relaxed mb-4">
                    Reliable AC sales, professional installation, filter cleanings, gas recharging, and emergency breakdown repairs for split, window, and inverter systems.
                  </p>
                </div>
              </div>
              <a
                href="/ac-services"
                className="mt-6 inline-flex items-center space-x-2 bg-primary-blue hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm shadow-md transition-colors"
              >
                <span>Explore AC Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Division 2: Water Purifiers */}
            <div className="bg-[#071e3d] text-white rounded-3xl p-8 border border-white/5 flex flex-col justify-between items-start text-left hover:shadow-xl transition-all duration-300 group">
              <div className="space-y-6">
                <div className="p-4 bg-white/5 text-accent-cyan rounded-2xl w-fit group-hover:bg-accent-cyan group-hover:text-primary-dark transition-all">
                  <Droplet className="w-8 h-8 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-white mb-3">
                    Water Purification Systems
                  </h3>
                  <p className="text-slate-350 text-sm leading-relaxed mb-4">
                    Multi-stage RO system repairs, UV lamp replacements, sediment filter cleaning, and TDS controller testing to guarantee pure, refreshing drinking water.
                  </p>
                </div>
              </div>
              <a
                href="/water-purifier"
                className="mt-6 inline-flex items-center space-x-2 bg-accent-cyan hover:bg-white text-primary-dark font-bold px-6 py-3 rounded-full text-sm shadow-md transition-colors"
              >
                <span>Explore Purifier Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Special emergency CTA bar */}
      <SpecialServiceCTA />

      {/* 5. Customer feedback carousel */}
      <Testimonials />
    </div>
  );
}
