import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { properties, agents } from '../data/mockData';
import { useCurrency } from '../context/CurrencyContext';
import { ChevronLeft, ChevronRight, Share2, MapPin, Bed, Bath, Phone, Mail, MessageCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import NeighborhoodFilterBar from '../components/NeighborhoodFilterBar';

export default function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { formatPrice } = useCurrency();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!slug) return <div>Property not found.</div>;

  const property = properties.find((p) => slug.includes(p.id.toLowerCase()));

  if (!property) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-3xl font-serif font-bold text-navy-900 mb-4">Property Not Found</h1>
        <p className="text-gray-500 font-sans mb-8">We could not find the property you were looking for.</p>
        <Link to="/" className="px-6 py-3 bg-navy-900 text-white font-bold rounded-lg hover:bg-navy-800 transition-colors">
          Return to Home
        </Link>
      </div>
    );
  }

  // Assign a random or consistent agent to the property
  const agentIndex = property.id.charCodeAt(property.id.length - 1) % agents.length;
  const agent = agents[agentIndex] || agents[0];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `Check out this property: ${property.title}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const relatedProperties = properties
    .filter((p) => p.location === property.location && p.id !== property.id)
    .slice(0, 3);

  return (
    <div className="pt-[72px] bg-gray-50 min-h-screen pb-20">
      
      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-navy-100 z-50 md:hidden flex gap-3 shadow-2xl">
        <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="flex-1 py-3 text-center bg-white border border-navy-200 text-navy-900 font-bold rounded-lg text-sm">
          Contact Agent
        </a>
        <a href="#schedule-viewing" className="flex-1 py-3 text-center bg-navy-900 text-white font-bold rounded-lg text-sm">
          Schedule Viewing
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full ${
              property.status === 'For Sale' ? 'bg-navy-900 text-navy-400' : 'bg-navy-500 text-navy-950'
            }`}>
              {property.status}
            </span>
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-white border border-navy-200 text-navy-900 rounded-full">
              {property.type}
            </span>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-950 leading-tight mb-4">
                {property.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-navy-700">
                <span className="flex items-center gap-1.5"><MapPin size={16} className="text-navy-400"/> {property.location}</span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1.5"><Bed size={16} className="text-navy-400"/> {property.bedrooms} Beds</span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1.5"><Bath size={16} className="text-navy-400"/> {property.bathrooms} Baths</span>
                <span className="text-gray-300">|</span>
                <span className="text-navy-400 font-mono">PID: {property.id}</span>
              </div>
            </div>

            <div className="text-left lg:text-right">
              <div className="text-3xl sm:text-4xl font-sans font-bold text-navy-900 mb-3">
                {formatPrice(property.priceNGN)}
              </div>
              <button onClick={handleShare} className="flex items-center gap-2 text-sm font-bold text-navy-500 hover:text-navy-700 transition-colors lg:ml-auto">
                <Share2 size={16} /> Share Listing
              </button>
            </div>
          </div>

          <p className="text-lg text-gray-600 font-sans leading-relaxed max-w-3xl">
            Experience refined living in this high-end {property.bedrooms}-bedroom {property.type.toLowerCase()} situated in {property.location}. Perfect for executives, expatriates, and discerning tenants looking for exclusivity and premium amenities. 📍✨
          </p>
        </div>

        {/* Gallery Section */}
        <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden mb-12 group bg-navy-950">
          <img 
            src={property.images[currentImageIndex]} 
            alt={`Property image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          
          {/* Watermark strip */}
          <div className="absolute top-1/2 left-0 w-full flex justify-center -translate-y-1/2 opacity-20 pointer-events-none select-none -rotate-12">
            <span className="font-serif text-5xl sm:text-7xl font-black text-white uppercase tracking-widest whitespace-nowrap">
              AMARLUX REALTY
            </span>
          </div>

          <div className="absolute bottom-6 right-6 bg-navy-950/80 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-bold tracking-wider z-20">
            {currentImageIndex + 1} / {property.images.length}
          </div>

          <button onClick={handlePrevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white text-navy-900 rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 shadow-xl">
            <ChevronLeft size={24} />
          </button>
          
          <button onClick={handleNextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white text-navy-900 rounded-full flex items-center justify-center backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 shadow-xl">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Description */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-navy-900 mb-6">🏠 Property Details</h2>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy-100 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Location</span>
                    <p className="font-semibold text-navy-900 flex items-center gap-1.5"><MapPin size={14} className="text-navy-400"/> {property.location}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status</span>
                    <p className="font-semibold text-navy-900">{property.status}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bedrooms</span>
                    <p className="font-semibold text-navy-900 flex items-center gap-1.5"><Bed size={14} className="text-navy-400"/> {property.bedrooms}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bathrooms</span>
                    <p className="font-semibold text-navy-900 flex items-center gap-1.5"><Bath size={14} className="text-navy-400"/> {property.bathrooms}</p>
                  </div>
                </div>

                <div className="prose prose-navy max-w-none font-sans text-gray-600 leading-relaxed">
                  <p>{property.description}</p>
                  <p className="mt-4">
                    This extraordinary property has been meticulously designed to offer an unmatched living experience. Featuring expansive open-plan living areas, floor-to-ceiling windows that invite abundant natural light, and premium fixtures throughout. The modern chef's kitchen is fully equipped with high-end appliances, while the master suite offers a private sanctuary with a lavish en-suite bathroom and walk-in closets. 
                  </p>
                  <p className="mt-4">
                    Residents will also enjoy exclusive access to world-class amenities and 24/7 security in one of the most sought-after neighborhoods. Do not miss the opportunity to make this your new home.
                  </p>
                </div>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Agent Card */}
            <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden sticky top-28">
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <img src={agent.photo} alt={agent.name} className="w-16 h-16 rounded-full object-cover border-2 border-navy-50" />
                  <div>
                    <h3 className="font-serif font-bold text-lg text-navy-900">{agent.name}</h3>
                    <p className="text-xs font-bold text-navy-400 uppercase tracking-wider">{agent.role}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="flex items-center justify-between p-3 rounded-xl bg-navy-50 hover:bg-navy-100 transition-colors group">
                    <div className="flex items-center gap-3 text-sm font-semibold text-navy-900">
                      <Phone size={16} className="text-navy-500" /> {agent.phone}
                    </div>
                    <ArrowUpRight size={14} className="text-gray-400 group-hover:text-navy-900" />
                  </a>
                  <a href={`mailto:${agent.email}`} className="flex items-center justify-between p-3 rounded-xl bg-navy-50 hover:bg-navy-100 transition-colors group">
                    <div className="flex items-center gap-3 text-sm font-semibold text-navy-900">
                      <Mail size={16} className="text-navy-500" /> {agent.email}
                    </div>
                    <ArrowUpRight size={14} className="text-gray-400 group-hover:text-navy-900" />
                  </a>
                </div>

                <div className="space-y-3">
                  <a href={`https://wa.me/2348123456789?text=Hello%20${encodeURIComponent(agent.name)}%2C%20I%20am%20interested%20in%20property%20${property.id}`} target="_blank" rel="noreferrer" className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <MessageCircle size={18} /> WhatsApp Agent
                  </a>
                  <button onClick={() => { document.getElementById('schedule-viewing')?.scrollIntoView({ behavior: 'smooth' }) }} className="w-full py-3.5 bg-white border border-navy-200 hover:bg-navy-50 text-navy-900 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <Mail size={18} /> Message Agent
                  </button>
                </div>
              </div>
            </div>

            {/* Schedule Viewing Form */}
            <div id="schedule-viewing" className="bg-navy-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
              <h3 className="text-xl font-serif font-bold mb-2">Schedule Viewing</h3>
              <p className="text-sm text-navy-200 mb-6 font-light">Schedule a viewing with Amorah Realty and let our team help you find the perfect property.</p>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input type="text" readOnly value={`Property ID: ${property.id}`} className="w-full bg-navy-900/50 border border-navy-800 rounded-lg px-4 py-3 text-sm text-navy-300 focus:outline-none" />
                </div>
                <div>
                  <input type="text" placeholder="Your Full Name" required className="w-full bg-navy-900 border border-navy-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-navy-500 transition-colors" />
                </div>
                <div>
                  <input type="email" placeholder="Email Address" required className="w-full bg-navy-900 border border-navy-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-navy-500 transition-colors" />
                </div>
                <div>
                  <input type="tel" placeholder="Phone Number" required className="w-full bg-navy-900 border border-navy-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-navy-500 transition-colors" />
                </div>
                <div>
                  <textarea placeholder="Your Message" rows={3} className="w-full bg-navy-900 border border-navy-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-navy-500 transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-3.5 bg-white hover:bg-gray-100 text-navy-950 font-bold text-sm tracking-wider uppercase rounded-lg transition-colors">
                  Submit Enquiry
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* Find Other Properties */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-6">Find Other Properties</h2>
            <div className="hidden lg:block mb-8">
              <NeighborhoodFilterBar currentNeighborhood={property.location} />
            </div>
            <div className="lg:hidden flex justify-end mb-8">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-navy-900 border border-navy-200 rounded-lg text-sm font-semibold transition-colors">
                Filters
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {relatedProperties.map((p) => (
              <div key={p.id}>
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="px-8 py-3.5 border border-navy-200 text-navy-900 hover:bg-navy-50 font-bold text-sm tracking-widest uppercase rounded-full transition-colors">
              Load More
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
