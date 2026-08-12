import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Heart, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { PropertyListing } from '../types';
import { useCurrency } from '../context/CurrencyContext';

interface PropertyImageCarouselProps {
  images: string[];
  location: string;
}

function PropertyImageCarousel({ images, location }: PropertyImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative h-60 w-full overflow-hidden group/carousel bg-gray-100">
      <img
        src={images[currentIndex]}
        alt={`Property in ${location}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover/carousel:scale-105"
        referrerPolicy="no-referrer"
      />
      
      {/* Location Badge Over Image */}
      <div className="absolute bottom-4 left-4 z-20">
         <span className="bg-navy-950/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-bold tracking-widest shadow-sm">
            {location}
         </span>
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-navy-900 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-white hover:scale-110 z-20 shadow-sm"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-navy-900 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-white hover:scale-110 z-20 shadow-sm"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 right-3 bg-navy-950/70 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 z-20">
            <Camera size={10} />
            <span>{currentIndex + 1} / {images.length}</span>
          </div>
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent pointer-events-none z-10" />
    </div>
  );
}

interface PropertyCardProps {
  property: PropertyListing;
  isFavorited?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function PropertyCard({ property, isFavorited: externalIsFavorited, onToggleFavorite }: PropertyCardProps) {
  const { formatPrice } = useCurrency();
  const [internalIsFavorited, setInternalIsFavorited] = useState(false);

  const isFavorited = externalIsFavorited !== undefined ? externalIsFavorited : internalIsFavorited;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    } else {
      setInternalIsFavorited(!internalIsFavorited);
    }
  };

  const slug = `${property.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${property.id.toLowerCase()}`;

  return (
    <Link to={`/property/${slug}`} className="bg-white border border-navy-100/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 transition-all duration-300 flex flex-col h-full group block">
      
      {/* Top Media Container */}
      <div className="relative">
        <PropertyImageCarousel images={property.images} location={property.location} />
        
        {/* Status and Type Pills top-left */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 select-none z-30">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-md ${
            property.status === 'For Sale' ? 'bg-navy-900 text-navy-400 border border-navy-400/20' : 'bg-navy-500 text-navy-950'
          }`}>
            {property.status}
          </span>
          <span className="bg-white/90 backdrop-blur-md text-navy-950 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-navy-100 shadow-sm">
            {property.type}
          </span>
        </div>

        {/* Favorite Icon Toggle top-right */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-navy-950/75 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-rose-500 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <Heart size={15} className={`transition-all ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow text-left space-y-3.5">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-serif text-lg font-bold text-navy-950 leading-snug group-hover:text-navy-500 transition-colors duration-300">
            {property.title}
          </h3>
          <span className="font-sans font-bold text-lg text-navy-900 whitespace-nowrap">
            {formatPrice(property.priceNGN)}
          </span>
        </div>

        <p className="text-gray-500 font-sans text-xs leading-relaxed line-clamp-2">
          {property.description}
        </p>

        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-navy-50">
          <div className="flex items-center gap-1.5 text-navy-900">
            <Bed size={14} className="text-navy-400" />
            <span className="text-xs font-semibold">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-navy-900">
            <Bath size={14} className="text-navy-400" />
            <span className="text-xs font-semibold">{property.bathrooms} Baths</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
