import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/mockData';
import ScrollReveal from './ScrollReveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="text-center space-y-2 mb-16">
          <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block">
            TESTIMONIALS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
            Trusted by Many, Loved by All
          </h2>
          <p className="text-gray-500 font-sans font-light text-sm max-w-lg mx-auto">
            Read first-hand accounts from prominent business leaders, foreign investors, and local families who found success with our tailored real estate assistance.
          </p>
        </ScrollReveal>

        {/* Pinterest-Style Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {testimonials.map((item, idx) => {
            const isTextType = item.type === 'text';

            return (
              <ScrollReveal
                key={item.id}
                delay={idx * 100}
                className="col-span-1 flex h-full"
              >
                {isTextType ? (
                  /* Testimonial Text Card */
                  <div className="bg-navy-50/50 border border-navy-100 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 w-full h-full shadow-sm hover:shadow-md transition-shadow">
                    
                    {/* Star ratings */}
                    <div className="flex items-center gap-1 select-none">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} size={15} className="fill-navy-500 text-navy-500" />
                      ))}
                    </div>

                    {/* Quotation text */}
                    <blockquote className="font-sans text-navy-950 font-light text-sm sm:text-base leading-relaxed italic text-left">
                      "{item.quote}"
                    </blockquote>

                    {/* User Metadata */}
                    <div className="flex items-center gap-3.5 pt-4 border-t border-navy-100">
                      <img
                        src={item.authorImage}
                        alt={item.authorName}
                        className="w-10 h-10 rounded-full object-cover border border-navy-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-left select-none">
                        <p className="font-serif text-sm font-bold text-navy-900">{item.authorName}</p>
                        <p className="text-[10px] text-gray-500 font-sans font-medium uppercase tracking-wide mt-0.5">
                          {item.authorTitle}
                        </p>
                      </div>
                    </div>

                  </div>
                ) : (
                  /* Testimonial Lifestyle Image Tile */
                  <div className="relative h-64 md:h-auto min-h-[250px] w-full rounded-3xl overflow-hidden shadow-sm group border border-navy-100 flex-grow">
                    <img
                      src={item.imageSrc}
                      alt="Luxury residential setting"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent"></div>
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
