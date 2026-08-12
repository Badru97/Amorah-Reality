import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, MessageCircle, ShieldCheck } from 'lucide-react';
import AmorahLogo from './AmorahLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickLinkClick = (sectionId: string) => {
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
    <footer id="footer" className="bg-navy-950 text-white relative overflow-hidden pt-20 border-t border-amber-500/10">
      
      {/* Footer Main Directories Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-navy-900">
        
        {/* Brand Lockup and Newsletter */}
        <div className="lg:col-span-5 text-left space-y-6">
          <a
            href="#hero"
            onClick={handleScrollToTop}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <AmorahLogo variant="horizontal" theme="dark" size="lg" />
          </a>

          <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
            Your Premier Real Estate Agency specializing in verified luxury acquisitions, short-stay developments, and high-yield property investment portfolios in Lagos.
          </p>

          {/* Newsletter Box */}
          <div className="space-y-3 max-w-sm pt-2">
            <h4 className="font-serif text-sm font-bold tracking-wide text-amber-400">Subscribe to our VIP newsletter</h4>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  id="footer-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3.5 py-2.5 bg-navy-900 border border-navy-800 rounded-xl text-white placeholder-gray-500 font-sans text-xs focus:outline-none focus:border-amber-400 focus:bg-navy-950 transition-colors"
                />
                <button
                  id="footer-email-submit-btn"
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-navy-950 font-sans font-bold text-xs tracking-wide rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-md"
                >
                  Sign up
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 bg-amber-400/10 text-amber-400 p-2.5 rounded-xl border border-amber-400/20 text-xs font-semibold animate-in zoom-in duration-200">
                <ShieldCheck size={16} />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            )}
            <p className="text-[10px] text-gray-400 leading-normal">
              Stay ahead of market shifts with weekly off-plan valuations.
            </p>
          </div>
        </div>

        {/* Directory columns */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
          
          {/* Column 1: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-xs tracking-widest text-amber-400 uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
              <li>
                <button
                  onClick={() => handleQuickLinkClick('latest-properties')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Amorah Lagos Portfolios
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleQuickLinkClick('new-developments')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Amorah Abuja Properties
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleQuickLinkClick('short-stays')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Amorah Shortstays Lets
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleQuickLinkClick('new-developments')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  New Off-Plan Developments
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleQuickLinkClick('about-us-section')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Contact & Legal Advisory
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-xs tracking-widest text-amber-400 uppercase">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-xs text-gray-300 font-sans leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin size={13} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  Plot 14, Block 112, Providus Bank Building, Lekki Phase 1, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={13} className="text-amber-400 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+2348123456789" className="hover:text-amber-400 transition-colors">+234 (812) 345 6789</a>
                  <a href="tel:+2348099876543" className="hover:text-amber-400 transition-colors">+234 (809) 987 6543</a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={13} className="text-amber-400 flex-shrink-0" />
                <a href="mailto:info@amorahrealty.com" className="hover:text-amber-400 transition-colors">info@amorahrealty.com</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-xs tracking-widest text-amber-400 uppercase">
              Follow us on
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
              <li>
                <a
                  href="https://instagram.com/amorahrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <Instagram size={13} />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/amorahrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <Facebook size={13} />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com/@amorahrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>TikTok</span>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/amorahrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <Linkedin size={13} />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/amorahrealty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors"
                >
                  <Twitter size={13} />
                  <span>Twitter / X</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

      </div>

      {/* Decorative Building Silhouette Line-Art Illustration at the absolute bottom of the footer */}
      <div className="w-full relative h-40 opacity-[0.06] select-none pointer-events-none mt-10">
        <svg
          className="w-full h-full object-bottom"
          viewBox="0 0 1200 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Silhouettes of skyline buildings */}
          <path d="M 0 150 L 0 50 L 40 50 L 40 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 40 150 L 40 20 L 100 20 L 100 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 100 150 L 100 80 L 140 80 L 140 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 140 150 L 140 30 L 190 30 L 190 150" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* High modern skyscraper facade wires */}
          <path d="M 190 150 L 190 5 L 260 5 L 260 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="190" y1="20" x2="260" y2="20" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="190" y1="40" x2="260" y2="40" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="190" y1="60" x2="260" y2="60" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="190" y1="80" x2="260" y2="80" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="190" y1="100" x2="260" y2="100" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="190" y1="120" x2="260" y2="120" stroke="#FFFFFF" strokeWidth="1" />
          {/* Lower level properties */}
          <path d="M 260 150 L 260 70 L 320 70 L 320 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 320 150 L 320 40 L 370 40 L 370 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 370 150 L 370 10 L 450 10 L 450 150" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Diagonal architectural building */}
          <path d="M 450 150 L 450 60 L 520 20 L 520 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 520 150 L 520 90 L 560 90 L 560 150" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Classical architecture domed structure */}
          <path d="M 560 150 L 560 40 L 590 40 A 30 30 0 0 1 650 40 L 680 40 L 680 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="620" y1="10" x2="620" y2="40" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Tall modern architectural tower */}
          <path d="M 680 150 L 680 15 L 730 15 L 750 35 L 750 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="680" y1="50" x2="750" y2="50" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="680" y1="80" x2="750" y2="80" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="680" y1="110" x2="750" y2="110" stroke="#FFFFFF" strokeWidth="1" />
          {/* Spired building */}
          <path d="M 750 150 L 750 50 L 770 10 L 790 50 L 790 150" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Normal modern offices blocks */}
          <path d="M 790 150 L 790 30 L 850 30 L 850 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 850 150 L 850 60 L 900 60 L 900 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 900 150 L 900 10 L 980 10 L 980 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 980 150 L 980 75 L 1020 75 L 1020 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 1020 150 L 1020 40 L 1080 40 L 1080 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 1080 150 L 1080 85 L 1120 85 L 1120 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 1120 150 L 1120 20 L 1200 20 L 1200 150" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="0" y1="149" x2="1200" y2="149" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      </div>

      {/* Copywrite bar at bottom */}
      <div className="bg-navy-950 py-6 border-t border-navy-900 text-center relative z-20 select-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-sans">
          <span>© 2026 Amorah Realty. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#hero" onClick={handleScrollToTop} className="hover:text-amber-400">Terms of Service</a>
            <span>•</span>
            <a href="#hero" onClick={handleScrollToTop} className="hover:text-amber-400">Privacy Policy</a>
            <span>•</span>
            <a href="#hero" onClick={handleScrollToTop} className="hover:text-amber-400">Site Map</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
