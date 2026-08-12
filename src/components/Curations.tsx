import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { curations } from '../data/mockData';
import ScrollReveal from './ScrollReveal';

export default function Curations() {
  const handleScrollToProperties = () => {
    const el = document.getElementById('latest-properties');
    if (el) {
      const offset = 90;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="curations" className="bg-white py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              CURATIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Explore Properties by Category
            </h2>
          </div>
          <button
            id="see-all-curations-btn"
            onClick={handleScrollToProperties}
            className="self-start sm:self-end px-6 py-3 border border-navy-200 bg-[#fafafa] text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>See All Curations</span>
            <ArrowUpRight size={14} className="text-navy-500" />
          </button>
        </ScrollReveal>

        {/* Stacked Full-Width Curations List */}
        <div className="space-y-5">
          {curations.map((curation, idx) => (
            <ScrollReveal key={curation.id} delay={idx * 100}>
              <div
                onClick={handleScrollToProperties}
                className="relative h-44 sm:h-52 w-full overflow-hidden rounded-2xl cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-500 border border-navy-100"
              >
                {/* Background Image with Hover Zoom */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={curation.image}
                    alt={curation.title}
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop Gradient Overlay (subtly darkens on hover) */}
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-950/40 to-transparent group-hover:from-navy-950/90 transition-colors duration-500"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 h-full flex items-center justify-between px-6 sm:px-10 lg:px-12 text-white">
                  
                  {/* Left Text Detail */}
                  <div className="text-left max-w-xl space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-navy-400"></span>
                      <span className="text-[10px] sm:text-xs font-sans font-bold text-navy-400 tracking-widest uppercase">
                        {curation.count} Active Properties
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight">
                      {curation.title}
                    </h3>
                    <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed line-clamp-1 sm:line-clamp-none">
                      {curation.description}
                    </p>
                  </div>

                  {/* Right Circular Arrow button */}
                  <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 bg-white/10 group-hover:bg-navy-500 group-hover:text-navy-950 group-hover:border-navy-500 text-white transition-all duration-300 transform group-hover:rotate-45 shadow-lg">
                    <ArrowUpRight size={22} />
                  </div>

                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
