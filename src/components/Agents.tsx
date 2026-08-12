import React, { useRef } from 'react';
import { Mail, Phone, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { agents } from '../data/mockData';
import ScrollReveal from './ScrollReveal';

export default function Agents() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleConsultation = () => {
    window.open('https://wa.me/2348123456789?text=Hello%20Amarlux%20Realty%20Advisory%2C%20I%20want%20to%20speak%20to%20a%20property%20specialist.', '_blank');
  };

  return (
    <section id="agents" className="bg-white py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              AGENTS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Meet Our Neighbourhood Specialists
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-end">
            {/* Custom Carousel Navigation Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                id="agents-carousel-prev"
                onClick={() => handleScroll('left')}
                className="w-10 h-10 rounded-full border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="agents-carousel-next"
                onClick={() => handleScroll('right')}
                className="w-10 h-10 rounded-full border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Link
              to="/agents"
              id="see-all-agents-btn"
              className="px-6 py-3 border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>See All Agents</span>
              <ArrowUpRight size={14} className="text-navy-500" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Horizontal Row of Specialist Cards */}
        <ScrollReveal delay={200}>
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory touch-pan-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="w-72 sm:w-80 flex-shrink-0 snap-start bg-white border border-navy-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 transition-all duration-300 flex flex-col group text-left"
              >
                {/* Portrait Container */}
                <div className="relative h-80 w-full overflow-hidden bg-navy-50">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Quick-action floating contacts over image on hover */}
                  <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <a
                      href={`tel:${agent.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-navy-900 font-sans font-semibold text-[10px] tracking-wide hover:bg-navy-500 hover:text-navy-950 shadow-md transition-colors"
                    >
                      <Phone size={11} className="fill-current" />
                      <span>Call Agent</span>
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-navy-950 text-white font-sans font-semibold text-[10px] tracking-wide hover:bg-navy-500 hover:text-navy-950 shadow-md transition-colors border border-white/10"
                    >
                      <Mail size={11} />
                      <span>Email</span>
                    </a>
                  </div>
                </div>

                {/* Agent Identity Details */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-navy-950 truncate">
                      {agent.name}
                    </h3>
                    <p className="text-gray-500 font-sans text-xs font-medium mt-0.5 tracking-wide">
                      {agent.role}
                    </p>
                  </div>
                  
                  {/* WhatsApp chat trigger */}
                  <div className="pt-4 mt-4 border-t border-navy-50 flex items-center justify-between">
                    <span className="text-[10px] font-sans font-semibold tracking-wider text-navy-400 uppercase">
                      SPECIALIST
                    </span>
                    <a
                      href={`https://wa.me/2348123456789?text=Hello%20${encodeURIComponent(agent.name)}%2C%20I%20am%20interested%20in%20consulting%20on%20premium%20real%20estate%20options.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-sans font-bold text-navy-500 hover:text-navy-900 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
