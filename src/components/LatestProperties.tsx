import React, { useState, useEffect } from 'react';
import {
  Search,
  Bed,
  Bath,
  MapPin,
  Heart,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
  Camera,
  ArrowUpRight
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { properties } from '../data/mockData';
import { PropertyListing } from '../types';
import ScrollReveal from './ScrollReveal';
import PropertyCard from './PropertyCard';

interface LatestPropertiesProps {
  externalFilter?: {
    status?: 'For Sale' | 'For Rent' | 'All';
  };
}

export default function LatestProperties({ externalFilter }: LatestPropertiesProps) {
  // Favorites Local State (Loaded from and saved to localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('amarlux_favorites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'All' | 'For Sale' | 'For Rent'>('All');
  const [propType, setPropType] = useState<string>('All');
  const [bedRange, setBedRange] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [propId, setPropId] = useState('');
  
  // Neighborhood checkbox filters
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState<string[]>([]);

  // Pagination / Visible Grid Properties Count
  const [visibleCount, setVisibleCount] = useState(6);

  // Synchronize status with external navbar clicks
  useEffect(() => {
    if (externalFilter?.status) {
      setStatus(externalFilter.status);
    }
  }, [externalFilter]);

  // Sync favorites with localStorage
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id];
      localStorage.setItem('amarlux_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Reset Filters logic
  const handleResetFilters = () => {
    setSearch('');
    setStatus('All');
    setPropType('All');
    setBedRange('All');
    setPriceRange('All');
    setPropId('');
    setSelectedNeighborhoods([]);
    setVisibleCount(6);
  };

  const handleNeighborhoodCheckbox = (name: string) => {
    setSelectedNeighborhoods((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  // Dynamically Filter Properties based on inputs
  const filteredProperties = properties.filter((property) => {
    // 1. Search Query Match
    const q = search.toLowerCase();
    const searchMatch =
      !search ||
      property.title.toLowerCase().includes(q) ||
      property.description.toLowerCase().includes(q) ||
      property.location.toLowerCase().includes(q);

    // 2. Listing Status Match
    const statusMatch = status === 'All' || property.status === status;

    // 3. Property Type Match
    const typeMatch = propType === 'All' || property.type === propType;

    // 4. Bedroom Filter Match
    let bedMatch = true;
    if (bedRange === '1-2') {
      bedMatch = property.bedrooms >= 1 && property.bedrooms <= 2;
    } else if (bedRange === '3-4') {
      bedMatch = property.bedrooms >= 3 && property.bedrooms <= 4;
    } else if (bedRange === '5+') {
      bedMatch = property.bedrooms >= 5;
    }

    // 5. Price Filter Match (NGN base values)
    let priceMatch = true;
    if (priceRange === 'under-300m') {
      priceMatch = property.priceNGN < 300000000;
    } else if (priceRange === '300m-700m') {
      priceMatch = property.priceNGN >= 300000000 && property.priceNGN <= 700000000;
    } else if (priceRange === '700m-1.5b') {
      priceMatch = property.priceNGN >= 700000000 && property.priceNGN <= 1500000000;
    } else if (priceRange === 'over-1.5b') {
      priceMatch = property.priceNGN > 1500000000;
    }

    // 6. Property ID Match
    const idMatch = !propId || property.id.toLowerCase().includes(propId.toLowerCase());

    // 7. Neighborhood Checkbox Match
    const neighborhoodMatch =
      selectedNeighborhoods.length === 0 || selectedNeighborhoods.includes(property.location);

    return searchMatch && statusMatch && typeMatch && bedMatch && priceMatch && idMatch && neighborhoodMatch;
  });

  // Slice the filtered results for pagination
  const visibleProperties = filteredProperties.slice(0, visibleCount);

  // Divide the mock properties specifically for the horizontal marquees:
  const row1Properties = properties.slice(0, 4);
  const row2Properties = properties.slice(4, 8);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 90;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="latest-properties" className="bg-[#fafafa] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              LATEST PROPERTIES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Find the Perfect Property
            </h2>
          </div>
          <button
            id="explore-all-listings-btn"
            onClick={handleResetFilters}
            className="self-start md:self-end px-6 py-3 border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all flex items-center gap-2 group cursor-pointer"
          >
            <span>Explore All Properties</span>
            <ArrowUpRight size={14} className="text-navy-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </ScrollReveal>

        {/* Filter Bar Panel */}
        <ScrollReveal className="bg-white border border-navy-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 mb-12">
          {/* Header Controls */}
          <div className="flex items-center gap-2 pb-4 border-b border-navy-50 text-navy-950 font-sans font-bold text-sm">
            <SlidersHorizontal size={16} className="text-navy-500" />
            <span>EXECUTIVE SEARCH FILTERS</span>
          </div>

          {/* Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {/* Search Input */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Text Search</label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input
                  id="filter-search-input"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Location, description..."
                  className="w-full pl-9 pr-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
                />
              </div>
            </div>

            {/* Listing Status */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Listing Status</label>
              <select
                id="filter-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
              >
                <option value="All">All Statuses</option>
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Property Type</label>
              <select
                id="filter-type-select"
                value={propType}
                onChange={(e) => setPropType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
              >
                <option value="All">All Types</option>
                <option value="Mansion">Mansion</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Apartment">Apartment</option>
                <option value="Duplex">Duplex</option>
                <option value="Terrace">Terrace</option>
                <option value="Commercial">Commercial</option>
                <option value="Land">Landed Acreage</option>
              </select>
            </div>

            {/* Bedroom Range */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Bedrooms</label>
              <select
                id="filter-bedrooms-select"
                value={bedRange}
                onChange={(e) => setBedRange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
              >
                <option value="All">Any Bedroom Count</option>
                <option value="1-2">1 - 2 Bedrooms</option>
                <option value="3-4">3 - 4 Bedrooms</option>
                <option value="5+">5+ Bedrooms</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Price Bracket (NGN Base)</label>
              <select
                id="filter-price-select"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
              >
                <option value="All">Any Price Bracket</option>
                <option value="under-300m">Under ₦300 Million</option>
                <option value="300m-700m">₦300M - ₦700 Million</option>
                <option value="700m-1.5b">₦700M - ₦1.5 Billion</option>
                <option value="over-1.5b">Over ₦1.5 Billion</option>
              </select>
            </div>

            {/* Property ID */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase">Property ID Search</label>
              <input
                id="filter-id-input"
                type="text"
                value={propId}
                onChange={(e) => setPropId(e.target.value)}
                placeholder="e.g. PROP-001"
                className="w-full px-3.5 py-2.5 bg-navy-50/50 border border-navy-100 rounded-xl font-sans text-xs focus:outline-none focus:border-navy-400 focus:bg-white text-navy-950 transition-all"
              />
            </div>

            {/* Reset Button */}
            <div className="flex items-end sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <button
                id="filter-reset-btn"
                onClick={handleResetFilters}
                className="w-full flex items-center justify-center gap-2 py-3 bg-navy-100 hover:bg-navy-900 hover:text-white text-navy-950 font-sans font-bold text-xs tracking-wider rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Reset All Filters</span>
              </button>
            </div>
          </div>

          <div className="h-px bg-navy-50"></div>

          {/* Neighborhood Quick Checkboxes */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-left">
            <span className="text-[10px] font-sans font-bold tracking-widest text-gray-500 uppercase whitespace-nowrap">
              Quick Neighborhood Filter:
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {['Maitama', 'Asokoro', 'Guzape', 'Wuse II', 'Jabi', 'Katampe Extension'].map((name) => {
                const isChecked = selectedNeighborhoods.includes(name);
                return (
                  <label
                    key={name}
                    className="flex items-center gap-2 text-xs font-sans font-medium text-navy-950 select-none cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleNeighborhoodCheckbox(name)}
                      className="rounded border-navy-200 text-navy-500 focus:ring-navy-400 w-3.5 h-3.5 transition-colors"
                    />
                    <span className={`group-hover:text-navy-500 transition-colors ${isChecked ? 'text-navy-500 font-semibold' : ''}`}>
                      {name}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleProperties.map((property, idx) => (
                <ScrollReveal key={property.id} delay={idx * 80}>
                  <PropertyCard
                    property={property}
                    isFavorited={favorites.includes(property.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                </ScrollReveal>
              ))}
            </div>

            {/* Pagination Load More Button */}
            {filteredProperties.length > visibleCount && (
              <ScrollReveal className="text-center pt-4">
                <button
                  id="load-more-properties-btn"
                  onClick={() => setVisibleCount((prev) => prev + 3)}
                  className="px-8 py-3.5 bg-navy-900 hover:bg-navy-500 hover:text-navy-950 text-white font-sans font-extrabold text-xs tracking-widest uppercase rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  Load More Listings
                </button>
              </ScrollReveal>
            )}
          </div>
        ) : (
          <ScrollReveal className="bg-white border border-navy-100 rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-sm">
            <p className="font-serif text-xl font-bold text-navy-950">No properties match your current filters</p>
            <p className="text-gray-500 font-sans text-xs leading-relaxed">
              We couldn't find any premium offerings matching your exact search parameters. Try widening your price ranges or selecting "All Types" of real estate solutions.
            </p>
            <button
              id="no-match-reset-btn"
              onClick={handleResetFilters}
              className="mt-2 px-6 py-2.5 bg-navy-400 hover:bg-navy-500 text-navy-950 font-sans font-bold text-xs tracking-wider rounded-xl transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </ScrollReveal>
        )}

      </div>

      {/* Double-Row Auto-Scrolling Property Carousel Section */}
      <div className="mt-28 bg-navy-900/10 py-16 border-y border-navy-100/40 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-10 text-left">
          <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-1">
            ALWAYS STREAMING
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
            Infinite Luxury Showcases
          </h3>
          <p className="text-gray-500 font-sans text-xs mt-1">
            Browse our entire portfolio live. Hover over any track to pause streaming and review key specs.
          </p>
        </div>

        {/* Row 1: Scrolling Left continuously */}
        <div className="relative overflow-hidden w-full mb-6">
          <div className="flex gap-6 animate-marquee-left hover:[animation-play-state:paused] whitespace-nowrap py-4">
            {/* Iteration 1 */}
            {row1Properties.map((prop) => (
              <div key={`row1-it1-${prop.id}`} className="inline-block w-80 flex-shrink-0 bg-white rounded-2xl border border-navy-50 shadow-md hover:border-navy-400 hover:shadow-xl transition-all duration-300">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-44 object-cover rounded-t-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 text-left space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-navy-600 bg-navy-50 px-2 py-0.5 rounded-full border border-navy-100">
                      {prop.location}
                    </span>
                    <span className="text-xs font-bold text-navy-950">{prop.type}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-navy-950 truncate">{prop.title}</h4>
                  <div className="flex items-center justify-between text-navy-900 pt-1 border-t border-navy-50">
                    <div className="flex items-center gap-1">
                      <Bed size={12} className="text-navy-400" />
                      <span className="text-[10px] font-semibold">{prop.bedrooms} Bed</span>
                    </div>
                    <span className="text-xs font-bold text-navy-950">{useCurrency().formatPrice(prop.priceNGN)}</span>
                  </div>
                </div>
              </div>
            ))}
            {/* Iteration 2 for seamless looping */}
            {row1Properties.map((prop) => (
              <div key={`row1-it2-${prop.id}`} className="inline-block w-80 flex-shrink-0 bg-white rounded-2xl border border-navy-50 shadow-md hover:border-navy-400 hover:shadow-xl transition-all duration-300">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-44 object-cover rounded-t-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 text-left space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-navy-600 bg-navy-50 px-2 py-0.5 rounded-full border border-navy-100">
                      {prop.location}
                    </span>
                    <span className="text-xs font-bold text-navy-950">{prop.type}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-navy-950 truncate">{prop.title}</h4>
                  <div className="flex items-center justify-between text-navy-900 pt-1 border-t border-navy-50">
                    <div className="flex items-center gap-1">
                      <Bed size={12} className="text-navy-400" />
                      <span className="text-[10px] font-semibold">{prop.bedrooms} Bed</span>
                    </div>
                    <span className="text-xs font-bold text-navy-950">{useCurrency().formatPrice(prop.priceNGN)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right continuously */}
        <div className="relative overflow-hidden w-full">
          <div className="flex gap-6 animate-marquee-right hover:[animation-play-state:paused] whitespace-nowrap py-4">
            {/* Iteration 1 */}
            {row2Properties.map((prop) => (
              <div key={`row2-it1-${prop.id}`} className="inline-block w-80 flex-shrink-0 bg-white rounded-2xl border border-navy-50 shadow-md hover:border-navy-400 hover:shadow-xl transition-all duration-300">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-44 object-cover rounded-t-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 text-left space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-navy-600 bg-navy-50 px-2 py-0.5 rounded-full border border-navy-100">
                      {prop.location}
                    </span>
                    <span className="text-xs font-bold text-navy-950">{prop.type}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-navy-950 truncate">{prop.title}</h4>
                  <div className="flex items-center justify-between text-navy-900 pt-1 border-t border-navy-50">
                    <div className="flex items-center gap-1">
                      <Bed size={12} className="text-navy-400" />
                      <span className="text-[10px] font-semibold">{prop.bedrooms} Bed</span>
                    </div>
                    <span className="text-xs font-bold text-navy-950">{useCurrency().formatPrice(prop.priceNGN)}</span>
                  </div>
                </div>
              </div>
            ))}
            {/* Iteration 2 for seamless looping */}
            {row2Properties.map((prop) => (
              <div key={`row2-it2-${prop.id}`} className="inline-block w-80 flex-shrink-0 bg-white rounded-2xl border border-navy-50 shadow-md hover:border-navy-400 hover:shadow-xl transition-all duration-300">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-44 object-cover rounded-t-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 text-left space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-navy-600 bg-navy-50 px-2 py-0.5 rounded-full border border-navy-100">
                      {prop.location}
                    </span>
                    <span className="text-xs font-bold text-navy-950">{prop.type}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-navy-950 truncate">{prop.title}</h4>
                  <div className="flex items-center justify-between text-navy-900 pt-1 border-t border-navy-50">
                    <div className="flex items-center gap-1">
                      <Bed size={12} className="text-navy-400" />
                      <span className="text-[10px] font-semibold">{prop.bedrooms} Bed</span>
                    </div>
                    <span className="text-xs font-bold text-navy-950">{useCurrency().formatPrice(prop.priceNGN)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
