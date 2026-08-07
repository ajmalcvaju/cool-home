import About from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import Process from "../components/Process";
import { Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20 lg:pt-24 animate-fade-in">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary-dark via-primary-royal to-primary-dark text-white py-16 text-center relative overflow-hidden">
        <div className="water-waves opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-accent-cyan">
            <Award className="w-3.5 h-3.5" />
            <span>Dedicated Excellence</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            About Cool Home
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Delivering quality air cooling installations and water purification filter replacements across local neighborhoods for over 10 years.
          </p>
        </div>
      </div>

      {/* Main Corporate details with stats */}
      <About />

      {/* Values highlight section */}
      <WhyChooseUs />

      {/* Timeline service steps */}
      <Process />
    </div>
  );
}
