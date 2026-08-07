import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import { Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-20 lg:pt-24 animate-fade-in">
      
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary-dark via-primary-royal to-primary-dark text-white py-16 text-center relative overflow-hidden">
        <div className="water-waves opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-accent-cyan">
            <Mail className="w-3.5 h-3.5" />
            <span>Customer Care Desk</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Contact Us & Support
          </h1>
          <p className="text-slate-350 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Have a question about AMC packages, gas refills, or filter replacements? Book a visit or read our FAQ support section.
          </p>
        </div>
      </div>

      {/* SECTION 1: Booking Form & Office Details */}
      <Contact />

      {/* SECTION 2: Frequently Asked Questions Accordion */}
      <FAQ />

    </div>
  );
}
