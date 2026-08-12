import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="whatsapp-widget" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip / Welcome bubble */}
      {showTooltip && (
        <div className="mb-3 max-w-xs animate-bounce bg-white text-navy-900 rounded-2xl shadow-xl border border-navy-100 p-4 relative text-sm select-none transition-all duration-300">
          <button
            id="close-whatsapp-tooltip"
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-navy-900 transition-colors"
            aria-label="Close message"
          >
            <X size={14} />
          </button>
          <p className="font-semibold text-navy-950 mb-1">Damilola from Amorah Realty</p>
          <p className="text-gray-600 text-xs leading-relaxed">
            Hello! Looking for a premium property in Lagos? Chat with me now.
          </p>
          {/* Triangle Pointer */}
          <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white border-r border-b border-navy-100 rotate-45"></div>
        </div>
      )}

      {/* Floating Button */}
      <a
        id="whatsapp-float-btn"
        href="https://wa.me/2348123456789?text=Hello%20Amorah%20Realty%2C%20I%20am%20interested%20in%20viewing%20your%20premium%20listings."
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping group-hover:animate-none"></span>

        {/* Main Icon */}
        <MessageCircle size={28} className="relative z-10 fill-current" />
        
        {/* Tooltip label on hover */}
        <span className="absolute right-16 bg-navy-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
