import React, { useEffect, useState, useRef } from 'react';
import ScrollReveal from './ScrollReveal';

interface StatCounterProps {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  isFormatted?: boolean;
}

function StatCounter({ target, duration = 1800, prefix = '', suffix = '', isFormatted = true }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Quadratic ease-out for elegant slowing effect
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const currentVal = Math.floor(easeProgress * target);
      
      setCount(currentVal);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  const displayValue = isFormatted 
    ? new Intl.NumberFormat('en-US').format(count) 
    : count.toString();

  return (
    <div ref={ref} className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-navy-900 tracking-tight">
      <span>{prefix}</span>
      <span>{displayValue}</span>
      <span className="text-navy-500 font-sans font-semibold text-3xl sm:text-4xl ml-0.5">{suffix}</span>
    </div>
  );
}

export default function IntroStats() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      
      {/* Decorative Low-Opacity Vector Wireframe Background of building facade */}
      <div className="absolute inset-y-0 right-0 w-full md:w-1/2 opacity-[0.04] pointer-events-none select-none z-0">
        <svg
          className="w-full h-full object-right object-contain"
          viewBox="0 0 500 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sky-rise grid wires */}
          <path d="M50 0 V800 M100 0 V800 M150 0 V800 M200 0 V800 M250 0 V800 M300 0 V800 M350 0 V800 M400 0 V800 M450 0 V800" stroke="#0B1F3A" strokeWidth="1" />
          <path d="M0 50 H500 M0 100 H500 M0 150 H500 M0 200 H500 M0 250 H500 M0 300 H500 M0 350 H500 M0 400 H500 M0 450 H500 M0 500 H500 M0 550 H500 M0 600 H500 M0 650 H500 M0 700 H500 M0 750 H500" stroke="#0B1F3A" strokeWidth="1" />
          {/* Diagonal architectural braces */}
          <path d="M50 0 L450 800 M450 0 L50 800" stroke="#0B1F3A" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M150 0 L450 600 M0 150 L450 750" stroke="#0B1F3A" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 text-center space-y-16">
        
        {/* Intro Copy block */}
        <div className="space-y-6 max-w-3xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="inline-block text-navy-500 font-sans font-bold text-xs tracking-[0.2em] uppercase mb-2">
              CREATING TRUSTED VALUE
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              A premium real estate company in <span className="italic">Abuja</span>, committed to creating value through trusted property expertise.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-gray-500 font-sans font-light text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Our bespoke portfolio represents the pinnacle of residential, commercial, and hospitality land assets. By combining deep micro-market diagnostics with customized transaction advice, we enable seamless wealth creation.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats counters row */}
        <ScrollReveal delay={400}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 pt-8 border-t border-navy-100 max-w-4xl mx-auto">
            
            {/* Counter 1 */}
            <div className="space-y-2 flex flex-col items-center">
              <StatCounter target={500} prefix="$" suffix="M+" />
              <p className="text-xs font-sans tracking-widest text-gray-500 font-bold uppercase mt-1">
                Transaction Volume
              </p>
            </div>

            {/* Counter 2 */}
            <div className="space-y-2 flex flex-col items-center">
              <StatCounter target={2500} suffix="+" />
              <p className="text-xs font-sans tracking-widest text-gray-500 font-bold uppercase mt-1">
                Properties Sold
              </p>
            </div>

            {/* Counter 3 */}
            <div className="space-y-2 flex flex-col items-center">
              <StatCounter target={10} suffix="+" isFormatted={false} />
              <p className="text-xs font-sans tracking-widest text-gray-500 font-bold uppercase mt-1">
                Awards Won
              </p>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
