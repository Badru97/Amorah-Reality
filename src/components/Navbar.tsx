import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { currencies } from '../data/mockData';
import { CurrencyCode } from '../types';
import AmorahLogo from './AmorahLogo';

interface NavbarProps {
  onFilterChange?: (filters: { status?: 'For Sale' | 'For Rent' | 'All' }) => void;
}

export default function Navbar({ onFilterChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const { currentCurrency, setCurrencyByCode } = useCurrency();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string, statusFilter?: 'For Sale' | 'For Rent') => {
    setIsDrawerOpen(false);
    
    if (sectionId.startsWith('/')) {
      navigate(sectionId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId, statusFilter } });
      return;
    }
    
    if (statusFilter && onFilterChange) {
      onFilterChange({ status: statusFilter });
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 90; // offset for sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out px-4 sm:px-6 md:px-8 ${
          isScrolled || location.pathname !== '/'
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-navy-50 py-3 text-navy-950'
            : 'bg-gradient-to-b from-navy-950/80 via-navy-950/30 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Brand Lockup */}
          <Link
            id="navbar-logo"
            to="/"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <AmorahLogo variant="horizontal" theme={isScrolled ? 'light' : 'dark'} size="md" />
          </Link>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-6">
            <div className={`flex items-center gap-8 text-sm font-medium transition-colors duration-300 ${
              isScrolled ? 'text-navy-950 font-semibold' : 'text-white'
            }`}>
              <button
                onClick={() => handleNavClick('latest-properties', 'For Sale')}
                className="hover:text-amber-500 transition-colors cursor-pointer"
              >
                Buy
              </button>
              <button
                onClick={() => handleNavClick('latest-properties', 'For Rent')}
                className="hover:text-amber-500 transition-colors cursor-pointer"
              >
                Rent
              </button>
              <button
                onClick={() => handleNavClick('short-stays')}
                className="hover:text-amber-500 transition-colors cursor-pointer"
              >
                Shortstays
              </button>
              <button
                onClick={() => handleNavClick('new-developments')}
                className="hover:text-amber-500 transition-colors cursor-pointer"
              >
                New Developments
              </button>
              <button
                onClick={() => handleNavClick('/about')}
                className="hover:text-amber-500 transition-colors cursor-pointer"
              >
                About Us
              </button>
            </div>

            <div className={`h-4 w-px transition-colors duration-300 ${isScrolled ? 'bg-navy-200' : 'bg-white/20'}`}></div>

            {/* Currency Switcher Dropdown */}
            <div className="relative">
              <button
                id="currency-switcher-btn"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full border font-semibold text-xs transition-all duration-300 ${
                  isScrolled
                    ? 'border-navy-200 bg-white text-navy-950 hover:bg-navy-50 hover:border-amber-500'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-amber-400'
                }`}
              >
                <Globe size={13} className={isScrolled ? 'text-amber-600' : 'text-amber-400'} />
                <span>{currentCurrency.label}</span>
                <ChevronDown size={12} className={`transition-transform duration-300 ${isCurrencyDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCurrencyDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-navy-100 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setCurrencyByCode(currency.code as CurrencyCode);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-amber-50 hover:text-amber-700 transition-colors flex justify-between items-center ${
                          currentCurrency.code === currency.code ? 'text-amber-700 bg-amber-50/60 font-bold' : 'text-navy-950'
                        }`}
                      >
                        <span>{currency.label}</span>
                        <span className="text-gray-400 font-normal">{currency.symbol}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Floating Navigation Menu Drawer Button */}
            <button
              id="menu-toggle-btn"
              onClick={() => setIsDrawerOpen(true)}
              className={`flex items-center justify-center p-2.5 rounded-full transition-all duration-300 shadow-md ${
                isScrolled
                  ? 'bg-navy-950 text-amber-400 hover:bg-amber-500 hover:text-navy-950'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-amber-500 hover:text-navy-950 hover:border-transparent'
              }`}
              aria-label="Open navigation drawer"
            >
              <Menu size={18} />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex mobile-controls-nav md:hidden items-center gap-3">
            {/* Mobile Currency Switcher */}
            <div className="relative">
              <button
                id="mobile-currency-btn"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full border font-semibold text-[11px] transition-all duration-300 ${
                  isScrolled
                    ? 'border-navy-200 bg-white text-navy-950'
                    : 'border-white/20 bg-white/10 text-white'
                }`}
              >
                <span>{currentCurrency.symbol} {currentCurrency.code}</span>
                <ChevronDown size={10} />
              </button>

              {isCurrencyDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-32 bg-white border border-navy-100 rounded-xl shadow-xl py-1 z-50">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setCurrencyByCode(currency.code as CurrencyCode);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-medium flex justify-between ${
                          currentCurrency.code === currency.code ? 'text-amber-600 font-bold' : 'text-navy-950'
                        }`}
                      >
                        <span>{currency.code}</span>
                        <span>{currency.symbol}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Burger Pill */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsDrawerOpen(true)}
              className={`flex items-center justify-center p-2.5 rounded-full transition-all duration-300 ${
                isScrolled
                  ? 'bg-navy-950 text-amber-400'
                  : 'bg-white/10 text-white border border-white/20'
              }`}
              aria-label="Open menu drawer"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            id="drawer-backdrop"
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm transition-opacity duration-500 animate-in fade-in"
            onClick={() => setIsDrawerOpen(false)}
          ></div>

          {/* Drawer Panel */}
          <div
            id="drawer-panel"
            className="relative w-full max-w-sm bg-navy-950 border-l border-amber-500/20 text-white h-full shadow-2xl p-8 flex flex-col z-50 animate-in slide-in-from-right duration-500 ease-out"
          >
            {/* Close button */}
            <div className="flex items-center justify-between mb-10">
              <AmorahLogo variant="compact" theme="dark" size="sm" />
              <button
                id="drawer-close-btn"
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 bg-navy-900 text-amber-400 hover:text-white rounded-full transition-colors border border-amber-500/20"
                aria-label="Close menu drawer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation links */}
            <div className="flex flex-col gap-5 text-lg font-light">
              {[
                { name: 'Featured Listings', section: '/featured-listings' },
                { name: 'Neighborhoods', section: '/neighborhoods' },
                { name: 'New Developments', section: '/new-developments' },
                { name: 'Meet Our Agents', section: '/agents' },
                { name: 'Market Insights Blog', section: '/blog' },
                { name: 'About Amorah Realty', section: '/about' },
                { name: 'Contact & Advisory', section: '/contact' },
              ].map((link, idx) => (
                <Link
                  to={link.section}
                  key={idx}
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-left py-2 border-b border-navy-900 text-white hover:text-amber-400 hover:pl-2 transition-all duration-300 font-sans tracking-wide block"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Brand story snippet at the drawer bottom */}
            <div className="mt-auto pt-8 border-t border-navy-900 text-center">
              <p className="text-xs text-amber-400 font-serif italic mb-2">
                "Your Premier Real Estate Agency."
              </p>
              <p className="text-[10px] text-gray-400 tracking-wider">
                © 2026 AMORAH REALTY. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
