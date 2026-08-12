import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Bed, Bath, ArrowUpRight } from 'lucide-react';
import { shortStays } from '../data/mockData';
import { useCurrency } from '../context/CurrencyContext';
import ScrollReveal from './ScrollReveal';

export default function ShortStays() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { formatPrice } = useCurrency();

  const handleScroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 350; // Width of cards plus gap
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleVisitShortstays = () => {
    // Open a prompt, alert, or link to WhatsApp with a prefilled text
    window.open('https://wa.me/2348123456789?text=Hello%2C%20I%20am%20interested%20in%20booking%20a%20luxury%20short-stay%20apartment%20with%20Amarlux%20Realty.', '_blank');
  };

  return (
    <section id="short-stays" className="bg-[#fafafa] py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              SHORT STAYS BY AMARLUX
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Our Exclusive Shortlets
            </h2>
          </div>
          
          <div className="flex items-center gap-4 self-start sm:self-end">
            {/* Custom Carousel Navigation Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                id="shortstay-carousel-prev"
                onClick={() => handleScroll('left')}
                className="w-10 h-10 rounded-full border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="shortstay-carousel-next"
                onClick={() => handleScroll('right')}
                className="w-10 h-10 rounded-full border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <button
              id="visit-shortstays-btn"
              onClick={handleVisitShortstays}
              className="px-6 py-3 border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Visit Amarlux Shortstays</span>
              <ArrowUpRight size={14} className="text-navy-500" />
            </button>
          </div>
        </ScrollReveal>

        {/* Horizontal Scrollable Row Container */}
        <ScrollReveal delay={200}>
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory touch-pan-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {shortStays.map((stay) => (
              <div
                key={stay.id}
                className="w-80 sm:w-96 flex-shrink-0 snap-start bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                {/* Media Container */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={stay.image}
                    alt={stay.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Dark Bottom Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent pointer-events-none"></div>

                  {/* Price Tag Overlay bottom-right */}
                  <div className="absolute bottom-4 right-4 bg-navy-950/80 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 text-white select-none">
                    <span className="font-sans font-bold text-sm">{formatPrice(stay.pricePerNightNGN)}</span>
                    <span className="text-[10px] text-gray-300 font-normal ml-1">/ night</span>
                  </div>

                  {/* Location Pin bottom-left */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
                    <MapPin size={13} className="text-navy-400 fill-current" />
                    <span className="font-sans text-xs font-semibold tracking-wider uppercase">
                      {stay.location}
                    </span>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-5 text-left space-y-3">
                  <h3 className="font-serif text-lg font-bold text-navy-950 leading-snug group-hover:text-navy-500 transition-colors duration-300 truncate">
                    {stay.title}
                  </h3>
                  
                  <div className="h-px bg-navy-50"></div>

                  {/* Specs footer */}
                  <div className="flex items-center gap-4 text-gray-600 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Bed size={14} className="text-navy-400" />
                      <span className="font-semibold">{stay.bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath size={14} className="text-navy-400" />
                      <span className="font-semibold">{stay.bathrooms} Baths</span>
                    </div>
                    
                    {/* Booking Prompt */}
                    <button
                      onClick={handleVisitShortstays}
                      className="ml-auto text-[10px] font-sans font-bold text-navy-500 hover:text-navy-900 flex items-center gap-0.5 tracking-wider uppercase transition-colors"
                    >
                      <span>Book Now</span>
                      <ArrowUpRight size={10} />
                    </button>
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
