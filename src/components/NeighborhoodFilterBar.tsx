import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

interface NeighborhoodFilterBarProps {
  currentNeighborhood: string;
}

export default function NeighborhoodFilterBar({ currentNeighborhood }: NeighborhoodFilterBarProps) {
  const neighborhoodsList = ['Maitama', 'Asokoro', 'Guzape', 'Wuse II', 'Jabi', 'Katampe Extension'];

  return (
    <div className="w-full space-y-4">
      {/* Top row of dropdowns and inputs */}
      <div className="bg-white border border-navy-100 rounded-xl p-4 flex flex-wrap gap-4 shadow-sm items-center">
        
        {/* Free-text search */}
        <div className="flex-grow min-w-[200px] relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by keyword..." 
            className="w-full bg-navy-50 border border-navy-100 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-navy-400" 
          />
        </div>

        <select className="bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400">
          <option>All Status</option>
          <option>For Rent</option>
          <option>For Sale</option>
          <option>Land</option>
        </select>

        <select className="bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400">
          <option>All Types</option>
          <option>Apartment</option>
          <option>Maisonette</option>
          <option>Penthouse</option>
          <option>Terrace</option>
          <option>Detached Duplex</option>
          <option>Detached Bungalow</option>
          <option>Semi Detached</option>
          <option>Mixed-Use Land</option>
          <option>Commercial Land</option>
          <option>Industrial Land</option>
          <option>Joint Venture</option>
          <option>Residential Land</option>
          <option>Commercial</option>
        </select>

        <select className="bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400">
          <option>Bedrooms (All)</option>
          <option>1-2 Beds</option>
          <option>3-5 Beds</option>
          <option>6-10 Beds</option>
          <option>11+ Beds</option>
        </select>

        <select className="bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400">
          <option>Price (All)</option>
          <option>Under ₦50M</option>
          <option>₦50M - ₦200M</option>
          <option>₦200M - ₦500M</option>
          <option>₦500M - ₦1B</option>
          <option>Above ₦1B</option>
        </select>

        <select className="bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400">
          <option>Agent (All)</option>
          <option>Daniel Adebayo</option>
          <option>Sarah Jenkins</option>
          <option>Kunle Adeleke</option>
        </select>

        <div className="w-32">
          <input 
            type="text" 
            placeholder="Property ID" 
            className="w-full bg-navy-50 border border-navy-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400" 
          />
        </div>

        <button className="flex items-center gap-2 px-6 py-2.5 bg-navy-50 hover:bg-navy-100 text-navy-900 rounded-lg text-sm font-semibold transition-colors border border-navy-100">
          <RotateCcw size={14} />
          Reset
        </button>

      </div>

      {/* Neighborhood Pills Row */}
      <div className="flex flex-wrap items-center gap-2 px-2">
        <span className="text-xs font-bold text-navy-400 uppercase tracking-wider mr-2">Neighborhoods:</span>
        {neighborhoodsList.map(n => (
          <label key={n} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-navy-200 cursor-pointer hover:bg-navy-50 transition-colors">
            <input 
              type="checkbox" 
              className="accent-navy-900 w-3.5 h-3.5"
              defaultChecked={n.toLowerCase() === currentNeighborhood.toLowerCase()} 
            />
            <span className="text-xs font-semibold text-navy-900">{n}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
