import { Phone, MessageSquare } from "lucide-react";
import { BUSINESS_INFO } from "../data/siteData";

export default function FloatingActionButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4">
      {/* 1. Call Button */}
      <div className="relative group flex items-center justify-end">
        <span className="absolute mr-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md whitespace-nowrap">
          Call Emergency Support
        </span>
        
        <span className="absolute w-12 h-12 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />
        
        <a
          href={BUSINESS_INFO.phoneLink}
          className="relative w-12 h-12 rounded-full bg-primary-blue hover:bg-primary-dark text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all select-none focus:outline-none"
          aria-label="Call support"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* 2. WhatsApp Button */}
      <div className="relative group flex items-center justify-end">
        <span className="absolute mr-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md whitespace-nowrap">
          Chat on WhatsApp
        </span>
        
        <span className="absolute w-12 h-12 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" style={{ animationDelay: '1s' }} />

        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all select-none focus:outline-none"
          aria-label="WhatsApp Chat support"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
        </a>
      </div>
    </div>
  );
}
