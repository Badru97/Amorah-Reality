import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import Agents from '../components/Agents';
import { Play, ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [serviceIndex, setServiceIndex] = useState(0);

  const services = [
    {
      title: "Marketing, Sales & Rental",
      description: "End-to-end marketing, sales management, and rental facilitation designed to match premium properties with discerning clients.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Buyer & Seller Representation",
      description: "Dedicated representation through negotiation and closing, ensuring your interests are protected at every stage.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Market Insight & Advisory",
      description: "Comprehensive market analysis, advisory, and accurate property valuation backed by real-time data.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Property Asset Management",
      description: "Ongoing property and tenant management tailored to optimize asset value and maximize capital returns.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const handleNextService = () => {
    setServiceIndex(prev => (prev === services.length - 1 ? 0 : prev + 1));
  };

  const handlePrevService = () => {
    setServiceIndex(prev => (prev === 0 ? services.length - 1 : prev - 1));
  };

  return (
    <div className="flex-grow pt-[72px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-navy-950">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80" 
          alt="Amorah Skyline" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              About Amorah Realty
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 font-sans font-light leading-relaxed">
              Offering utmost value to our clients with different and better standards of luxury real estate operations in Abuja, Nigeria, and around the world.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* About Us (Story) Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden h-[500px] shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80" 
                  alt="Amorah Office" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Atmospheric Background Video Accent */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 sm:w-64 sm:h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-luxury-home-interior-42205-large.mp4"
                />
              </div>
            </div>
            
            <div className="space-y-8 text-left lg:pl-10">
              <div>
                <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-4">
                  ABOUT US
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight mb-6">
                  Guiding You Through the Process with Confidence and Care
                </h2>
              </div>
              <div className="space-y-6 text-gray-600 font-sans leading-relaxed">
                <p>
                  Founded on the belief that luxury real estate requires more than just transactions, Amorah Realty was established to bring a sophisticated, client-first approach to the West African property market. With years of unparalleled service, our firm has built a reputation for trust, discretion, and market mastery.
                </p>
                <p>
                  What sets us apart is our relentless commitment to our clients. We don't just sell homes; we curate lifestyles and protect investments. From the initial consultation to final closing, our dedicated team ensures every detail is handled with precision and personalized care.
                </p>
              </div>
              <button onClick={() => window.location.href = '#footer'} className="px-8 py-4 bg-navy-900 hover:bg-navy-800 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl shadow-md transition-all flex items-center gap-2 group cursor-pointer inline-flex">
                <span>Contact Us</span>
                <ArrowUpRight size={14} className="text-navy-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-navy-50 border-y border-navy-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 h-[400px] rounded-3xl overflow-hidden shadow-lg hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80" 
                alt="Luxury Lifestyle" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12">
              {[
                { count: "2,240+", label: "Happy Clients" },
                { count: "$450M+", label: "Transaction Volume" },
                { count: "2,490+", label: "Units Closed" },
                { count: "14", label: "Countries Represented" },
                { count: "1,490+", label: "Active Listings" },
                { count: "5", label: "Awards Won" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <div className="font-serif text-4xl sm:text-5xl font-bold text-navy-900 mb-2">
                    {stat.count}
                  </div>
                  <div className="text-xs font-bold text-navy-500 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Agents Preview (Reusing existing component) */}
      <Agents />

      {/* Our Values Section */}
      <section className="py-24 bg-navy-950 text-white relative overflow-hidden">
        {/* Decorative Line-Art Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,100 C20,0 50,0 100,100" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M0,50 C30,10 70,10 100,50" fill="none" stroke="currentColor" strokeWidth="0.2" />
            <path d="M0,80 C40,20 60,20 100,80" fill="none" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <span className="text-navy-400 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-4">
              OUR VALUES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight">
              The Principles That Guide Who We Are
            </h2>
          </ScrollReveal>

          <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "Curiosity: Beginner's Mindset", desc: "Approaching every client interaction and market shift with open-mindedness, ensuring we never rely on outdated assumptions to solve modern challenges." },
              { num: "02", title: "Evolution: Incremental Growth", desc: "A commitment to continuous learning and small daily improvements that compound into extraordinary results for our clients and our team." },
              { num: "03", title: "Expertise: Area Specialism", desc: "A hyper-focused neighborhood-specialist model where our agents master specific locations and client needs, delivering unmatched insight and advantage." }
            ].map((value, idx) => (
              <div key={idx} className="bg-navy-900/50 p-8 rounded-3xl border border-navy-800 hover:border-navy-500 transition-colors">
                <div className="text-4xl font-serif text-navy-500 font-bold mb-6 opacity-50">{value.num}.</div>
                <h3 className="text-xl font-serif font-bold mb-4">{value.title}</h3>
                <p className="text-navy-200 font-sans leading-relaxed text-sm">
                  {value.desc}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="text-left">
              <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-4">
                SERVICES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
                What We Do At Amorah Realty
              </h2>
            </div>
            <div className="flex gap-2 self-start sm:self-end">
              <button onClick={handlePrevService} className="w-12 h-12 rounded-full border border-navy-200 flex items-center justify-center hover:bg-navy-900 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <button onClick={handleNextService} className="w-12 h-12 rounded-full border border-navy-200 flex items-center justify-center hover:bg-navy-900 hover:text-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative h-[400px] sm:h-[500px] rounded-3xl overflow-hidden group">
              <img 
                src={services[serviceIndex].image} 
                alt={services[serviceIndex].title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 text-left">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                  {services[serviceIndex].title}
                </h3>
                <p className="text-gray-200 max-w-2xl text-sm sm:text-base leading-relaxed">
                  {services[serviceIndex].description}
                </p>
              </div>
              
              {/* Pagination indicators */}
              <div className="absolute top-8 right-8 flex gap-2">
                {services.map((_, idx) => (
                  <div key={idx} className={`h-1 rounded-full transition-all duration-300 ${idx === serviceIndex ? 'w-8 bg-white' : 'w-4 bg-white/40'}`} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
