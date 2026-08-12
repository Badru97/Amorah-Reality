import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { agents } from '../data/mockData';

export default function AgentsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Duplicate agents to simulate a larger roster (20+) as requested
  const allAgents = Array.from({ length: 6 }).flatMap((_, i) => 
    agents.map(a => ({
      ...a,
      id: `${a.id}-${i}`,
      name: i > 0 ? `${a.name.split(' ')[0]} ${String.fromCharCode(65 + i)}.` : a.name
    }))
  );

  return (
    <div className="flex-grow pt-[72px] bg-gray-50 min-h-screen pb-20">
      
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-navy-950">
        <img 
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2000&q=80" 
          alt="Amarlux Team" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-12">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Our Agents
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Meet our trusted real estate experts dedicated to helping you find the perfect property with confidence and ease.
          </p>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {allAgents.map((agent) => (
            <Link
              to={`/agents/${agent.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              key={agent.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-navy-100 hover:border-navy-400/50 transition-all duration-300 flex flex-col group text-left"
            >
              {/* Portrait Container */}
              <div className="relative h-72 w-full overflow-hidden bg-navy-50">
                <img
                  src={agent.photo}
                  alt={agent.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Quick-action floating contacts over image on hover */}
                <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span
                    onClick={(e) => { e.preventDefault(); window.location.href = `tel:${agent.phone.replace(/\s/g, '')}` }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-white text-navy-900 font-sans font-semibold text-[10px] tracking-wide hover:bg-navy-500 hover:text-navy-950 shadow-md transition-colors"
                  >
                    <Phone size={11} className="fill-current" />
                    <span>Call</span>
                  </span>
                  <span
                    onClick={(e) => { e.preventDefault(); window.location.href = `mailto:${agent.email}` }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-navy-950 text-white font-sans font-semibold text-[10px] tracking-wide hover:bg-navy-500 hover:text-navy-950 shadow-md transition-colors border border-white/10"
                  >
                    <Mail size={11} />
                    <span>Email</span>
                  </span>
                </div>
              </div>

              {/* Agent Identity Details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-navy-950 group-hover:text-navy-500 transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-gray-500 font-sans text-xs font-medium mt-1 tracking-wide leading-relaxed">
                    {agent.role}
                  </p>
                </div>
                
                <div className="pt-4 mt-6 border-t border-navy-50 flex items-center justify-between">
                  <span className="text-[10px] font-sans font-bold tracking-wider text-navy-400 uppercase">
                    View Profile
                  </span>
                  <div className="w-8 h-8 rounded-full bg-navy-50 flex items-center justify-center group-hover:bg-navy-900 group-hover:text-white transition-colors">
                    <ArrowUpRight size={14} className="text-navy-500 group-hover:text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
