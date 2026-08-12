import React from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function NewDevelopments() {
  const handleVisit = () => {
    window.open('https://wa.me/2348123456789?text=Hello%20Amarlux%20Realty%2C%20I%20want%20to%20know%20more%20about%20your%20exclusive%20New%20Developments.', '_blank');
  };

  return (
    <section
      id="new-developments"
      className="relative w-full min-h-[600px] py-24 flex items-center justify-center overflow-hidden bg-zinc-950 text-white"
    >
      {/* Background Image - Immersive Luxury Interior Render */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury rendered interior"
          className="w-full h-full object-cover object-center scale-102"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Centered Floating Card */}
      <div className="relative z-10 w-full max-w-lg mx-auto px-6">
        <ScrollReveal delay={150}>
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 flex flex-col items-center text-center space-y-6">
            
            {/* Rendered Building Image Container inside Card */}
            <div className="relative w-full h-48 rounded-2xl overflow-hidden group shadow-md border border-white/5">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
                alt="Amarlux Glass skyscraper render"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent"></div>
            </div>

            {/* Action Pill Button */}
            <button
              id="visit-new-developments-pill-btn"
              onClick={handleVisit}
              className="px-5 py-2.5 bg-navy-400/10 hover:bg-navy-400/20 text-navy-400 rounded-full border border-navy-400/30 text-xs font-sans font-extrabold tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-inner cursor-pointer"
            >
              <Building2 size={13} />
              <span>Visit Amarlux New Developments</span>
            </button>

            {/* Typography */}
            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white tracking-wide">
                Amarlux New Developments
              </h3>
              <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
                Curated new developments from Abuja's most trusted real estate brand, offering unmatched design aesthetics, capital appreciation, and premier construction quality.
              </p>
            </div>

            {/* Connect Arrow Link Button */}
            <button
              id="new-dev-connect-btn"
              onClick={handleVisit}
              className="w-full py-3.5 bg-navy-500 hover:bg-navy-600 active:bg-navy-700 text-navy-950 font-sans font-bold text-xs tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Enquire About Off-Plan Projects</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
