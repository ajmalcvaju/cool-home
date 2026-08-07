import { BUSINESS_INFO } from "../data/siteData";
import { Phone, MessageSquare, Mail, MapPin, ChevronRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/home" },
    { label: "About Us", href: "/about" },
    { label: "AC Services", href: "/ac-services" },
    { label: "Water Purifier", href: "/water-purifier" },
    { label: "Contact Us", href: "/contact" },
  ];

  const servicesLinks = [
    { label: "AC Repair", href: "/ac-services" },
    { label: "AC Installation", href: "/ac-services" },
    { label: "AC Servicing", href: "/ac-services" },
    { label: "AC Maintenance", href: "/ac-services" },
    { label: "Water Purifier Service", href: "/water-purifier" },
    { label: "Filter Replacement", href: "/water-purifier" },
  ];

  return (
    <footer className="bg-primary-dark text-slate-300 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 text-left">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="/home" className="flex flex-col select-none">
              <span className="font-extrabold text-2xl tracking-tight text-white">
                COOL <span className="text-accent-cyan">HOME</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-0.5">
                AC & Water Purifier Solutions
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Complete AC sales, installation, repair, servicing and maintenance alongside multi-stage RO, UV and UF water purifier sales and expert filter services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-extrabold text-white text-base tracking-wide border-b border-slate-850 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white flex items-center space-x-1.5 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-accent-cyan transform group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Shortlist */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-extrabold text-white text-base tracking-wide border-b border-slate-850 pb-2">
              Services
            </h3>
            <ul className="space-y-2">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white flex items-center space-x-1.5 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-accent-cyan transform group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-extrabold text-white text-base tracking-wide border-b border-slate-850 pb-2">
              Contact Us
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <a href={BUSINESS_INFO.phoneLink} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={BUSINESS_INFO.whatsappLink} className="hover:text-white transition-colors">
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors break-all">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {currentYear} Cool Home. All Rights Reserved.</p>
          <p className="flex items-center space-x-1 mt-2 md:mt-0">
            <span>Built with care for Cool Home AC & Water Purifier Sales & Service.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
