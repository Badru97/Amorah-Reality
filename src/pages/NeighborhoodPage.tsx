import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { neighborhoodsData } from '../data/neighborhoodsData';
import { properties } from '../data/mockData';
import PropertyCard from '../components/PropertyCard';
import ScrollReveal from '../components/ScrollReveal';
import NeighborhoodFilterBar from '../components/NeighborhoodFilterBar';

export default function NeighborhoodPage() {
  const { slug } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState<'schools' | 'hospitals' | 'landmarks'>('schools');
  
  // Reset scroll and tab on mount or slug change
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveTab('schools');
  }, [slug]);

  const neighborhood = slug ? neighborhoodsData[slug] : null;

  if (!neighborhood) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-serif text-navy-900">Neighborhood not found</h1>
      </div>
    );
  }

  const { lifestyleTabs } = neighborhood;
  const currentTab = lifestyleTabs[activeTab];

  // Dummy filter logic (in reality, driven by URL params and full FilterBar component)
  const filteredProperties = properties.filter(p => 
    p.location.toLowerCase().includes(neighborhood.name.toLowerCase()) || 
    neighborhood.name.toLowerCase().includes(p.location.toLowerCase())
  );

  return (
    <div className="flex-grow bg-white">
      {/* 1. Hero Banner */}
      <section className="relative w-full h-[60vh] min-h-[400px]">
        <img 
          src={neighborhood.heroImage} 
          alt={neighborhood.name} 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy-950/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 flex items-center justify-center pt-20">
          <div className="max-w-4xl px-6 text-center text-white space-y-4">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
              {neighborhood.name}
            </h1>
            <p className="font-sans text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              {neighborhood.description}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Sub-Neighbourhoods */}
      <section className="py-16 sm:py-20 border-b border-navy-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center space-y-8">
          <div className="space-y-2">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase">
              Sub Neighbourhoods
            </span>
            <h2 className="font-serif text-3xl font-medium text-navy-900">
              Find the Ideal Location in this Neighborhood
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {neighborhood.subNeighborhoods.map((sub, idx) => (
              <Link 
                to={`/neighborhoods/${sub.toLowerCase().replace(/ /g, '-')}`}
                key={idx}
                className="px-5 py-2.5 rounded-full border border-navy-200 text-navy-700 text-sm font-medium hover:border-navy-500 hover:bg-navy-50 cursor-pointer transition-all inline-block"
              >
                {sub}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Listings (Reusing a simpler filter bar layout for this prompt) */}
      <section className="py-20 sm:py-28 bg-navy-50/30 border-b border-navy-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase">
                Featured Listings
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-900">
                Find the Perfect Property
              </h2>
            </div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-navy-200 text-navy-900 text-sm font-bold tracking-wide rounded-full hover:border-navy-400 transition-colors"
            >
              Explore All Properties
            </Link>
          </div>

          {/* Full Filter Bar */}
          <div className="hidden lg:block">
            <NeighborhoodFilterBar currentNeighborhood={neighborhood.name} />
          </div>
          
          <div className="lg:hidden flex justify-end">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-navy-50 hover:bg-navy-100 text-navy-900 border border-navy-200 rounded-lg text-sm font-semibold transition-colors">
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.slice(0, 3).map((property, idx) => (
              <ScrollReveal key={property.id} delay={idx * 100}>
                <PropertyCard property={property} />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center">
            <button className="px-8 py-3 bg-white border border-navy-200 text-navy-900 font-bold text-sm tracking-wide rounded-full hover:border-navy-400 transition-all shadow-sm">
              Load More
            </button>
          </div>
        </div>
      </section>

      {/* 4. Inside the Neighbourhood */}
      <section className="py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase">
              Neighbourhood Lifestyle
            </span>
            <h2 className="font-mono text-3xl sm:text-4xl text-navy-900">
              Inside the Neighbourhood
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="w-full lg:w-1/2 space-y-10">
              
              {/* Tab Selectors */}
              <div className="flex flex-col space-y-2">
                {[
                  { id: 'schools', num: '01', label: 'Schools' },
                  { id: 'hospitals', num: '02', label: 'Hospitals' },
                  { id: 'landmarks', num: '03', label: 'Landmarks' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'schools' | 'hospitals' | 'landmarks')}
                    className={`flex items-center justify-between text-left px-6 py-4 rounded-xl border transition-all duration-300 ${activeTab === tab.id ? 'border-navy-400 bg-navy-50 shadow-sm' : 'border-transparent hover:border-navy-100 hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-sm ${activeTab === tab.id ? 'text-navy-900' : 'text-gray-400'}`}>({tab.num})</span>
                      <span className={`font-serif text-2xl ${activeTab === tab.id ? 'text-navy-900' : 'text-gray-500'}`}>{tab.label}</span>
                    </div>
                    {activeTab === tab.id && <ChevronRight size={20} className="text-navy-400" />}
                  </button>
                ))}
              </div>

              {/* Tab Content (Crossfade) */}
              <div className="pl-6 border-l-2 border-navy-100 min-h-[200px] animate-in fade-in duration-700" key={activeTab}>
                <p className="text-gray-600 font-sans leading-relaxed mb-6">
                  {currentTab.description}
                </p>
                <ul className="space-y-4">
                  {currentTab.places.map((place, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy-50 flex items-center justify-center text-navy-500">
                        <MapPin size={16} />
                      </div>
                      <span className="font-sans font-medium text-navy-900">{place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-lg">
                <img 
                  key={currentTab.image}
                  src={currentTab.image} 
                  alt={activeTab} 
                  className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in-95 duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Current Market Rates at a Glance (Price Index Marquee) */}
      <section className="py-20 bg-navy-950 text-white overflow-hidden border-y border-navy-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 space-y-2">
          <span className="text-navy-400 font-sans font-bold text-xs tracking-[0.25em] uppercase block">
            Price Index
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">
            Current Market Rates at a Glance
          </h2>
        </div>
        
        {/* Infinite Image Marquee */}
        <div className="relative w-full flex overflow-hidden">
          <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] gap-4 pl-4">
            {/* Render 3 sets to ensure smooth endless looping */}
            {[...Array(3)].map((_, setIdx) => (
              <React.Fragment key={setIdx}>
                {neighborhood.marketIndexImages.map((img, imgIdx) => (
                  <div key={`${setIdx}-${imgIdx}`} className="relative w-72 sm:w-96 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 border border-navy-800">
                    <img 
                      src={img} 
                      alt="Market representation" 
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Full Neighborhood Listings Grid */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-2 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-900">
              Neighborhood Listings
            </h2>
            <p className="text-gray-500 font-sans">
              Explore a curated selection of properties currently listed in this neighborhood
            </p>
          </div>

          <div className="hidden lg:block">
            <NeighborhoodFilterBar currentNeighborhood={neighborhood.name} />
          </div>
          
          <div className="lg:hidden flex justify-end">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-navy-50 hover:bg-navy-100 text-navy-900 border border-navy-200 rounded-lg text-sm font-semibold transition-colors">
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map((property, idx) => (
              <ScrollReveal key={property.id} delay={idx * 100}>
                <PropertyCard property={property} />
              </ScrollReveal>
            ))}
          </div>

          {filteredProperties.length > 0 ? (
            <div className="text-center pt-8">
              <button className="px-8 py-3 bg-white border border-navy-200 text-navy-900 font-bold text-sm tracking-wide rounded-full hover:border-navy-400 transition-all shadow-sm">
                Load More
              </button>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 font-sans">No listings found for this neighborhood yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
