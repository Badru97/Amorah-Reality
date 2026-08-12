import React from 'react';
import { Facebook, Instagram, Twitter, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { neighborhoods } from '../data/mockData';
import ScrollReveal from './ScrollReveal';

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="bg-white py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Social Follow Rail Above Neighborhoods */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-6 sm:px-8 bg-navy-50 border border-navy-100 rounded-2xl mb-16">
          <div className="flex items-center gap-2.5 text-navy-950 font-sans font-bold text-xs tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
            <span>FIND US ON SOCIAL PLATFORMS</span>
          </div>
          <div className="flex items-center gap-5">
            {[
              { name: 'Instagram', icon: <Instagram size={15} />, color: 'hover:text-pink-600 hover:bg-pink-50', url: 'https://instagram.com/amarlux' },
              { name: 'TikTok', icon: <MessageSquare size={15} />, color: 'hover:text-black hover:bg-gray-100', url: 'https://tiktok.com/@amarlux' },
              { name: 'Facebook', icon: <Facebook size={15} />, color: 'hover:text-blue-600 hover:bg-blue-50', url: 'https://facebook.com/amarlux' },
              { name: 'Twitter/X', icon: <Twitter size={15} />, color: 'hover:text-sky-500 hover:bg-sky-50', url: 'https://twitter.com/amarlux' }
            ].map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy-200 text-gray-600 text-xs font-semibold tracking-wide transition-all duration-300 ${platform.color}`}
              >
                {platform.icon}
                <span className="hidden xs:inline">{platform.name}</span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Section Header */}
        <ScrollReveal className="text-left space-y-2 mb-12">
          <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block">
            NEIGHBORHOODS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
            Find Your Ideal Neighborhood
          </h2>
        </ScrollReveal>

        {/* 4-Column Neighborhood Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {neighborhoods.map((n, idx) => (
            <ScrollReveal key={n.name} delay={idx * 100}>
              <Link
                to={`/neighborhoods/${n.name.toLowerCase().replace(/ /g, '-')}`}
                className="block relative h-96 w-full rounded-2xl overflow-hidden cursor-pointer group shadow-sm border border-navy-100"
              >
                {/* Image background */}
                <img
                  src={n.image}
                  alt={n.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent"></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-left text-white space-y-2.5">
                  <div className="space-y-1">
                    <span className="text-[10px] text-navy-400 font-sans font-bold tracking-widest uppercase">
                      {n.propertiesCount} EXCLUSIVE LISTINGS
                    </span>
                    <h3 className="font-serif text-2xl font-bold tracking-wide">
                      {n.name}
                    </h3>
                  </div>
                  
                  <p className="text-gray-300 font-sans text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-16 overflow-hidden">
                    {n.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-navy-400 font-sans font-semibold pt-1 group-hover:translate-x-1 transition-transform">
                    <span>View Properties</span>
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
