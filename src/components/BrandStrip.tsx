import React from 'react';
import { AmorahIcon } from './AmorahLogo';

const LogoCWRealEstate = () => (
  <div className="flex items-center gap-2">
    <AmorahIcon className="w-6 h-6" />
    <div className="font-sans font-black text-xl text-navy-950 tracking-wider uppercase">AMORAH</div>
    <div className="h-6 w-[1px] bg-navy-950 opacity-30"></div>
    <div className="flex flex-col justify-center">
      <span className="text-[8px] font-sans font-extrabold text-amber-700 tracking-[0.2em] leading-tight">REALTY</span>
      <span className="text-[7px] font-sans font-extrabold text-navy-950 tracking-[0.15em] leading-tight">PREMIER</span>
    </div>
  </div>
);

const LogoCWCommercial = () => (
  <div className="flex items-center gap-2">
    <AmorahIcon className="w-6 h-6" />
    <div className="font-sans font-black text-xl text-navy-950 tracking-wider uppercase">AMORAH</div>
    <div className="flex flex-col justify-center">
      <span className="text-[9px] font-sans font-extrabold text-amber-700 tracking-[0.1em] leading-tight ml-1">COMMERCIAL</span>
    </div>
  </div>
);

const LogoCWDevMarketing = () => (
  <div className="flex items-center gap-2">
    <AmorahIcon className="w-6 h-6" />
    <div className="font-sans font-black text-xl text-navy-950 tracking-wider uppercase">AMORAH</div>
    <div className="h-6 w-[1px] bg-navy-950 opacity-30"></div>
    <div className="flex flex-col justify-center">
      <span className="text-[7px] font-sans font-extrabold text-navy-950 tracking-[0.1em] leading-tight">DEVELOPMENT</span>
      <span className="text-[7px] font-sans font-extrabold text-amber-700 tracking-[0.1em] leading-tight">MARKETING</span>
    </div>
  </div>
);

const LogoSquareMeter = () => (
  <div className="flex items-center gap-2">
    <div className="flex flex-col gap-1 w-4">
      <div className="h-1 bg-amber-600 w-full rounded-full"></div>
      <div className="h-1 bg-navy-950 w-1/2 rounded-full"></div>
      <div className="h-1 bg-amber-600 w-full rounded-full"></div>
    </div>
    <div className="flex flex-col justify-center">
      <span className="text-[11px] font-sans font-bold text-navy-950 tracking-widest leading-tight">SQUAREMETER</span>
      <span className="text-[8px] font-sans font-medium text-amber-800 leading-tight">by AMORAH</span>
    </div>
  </div>
);

const LogoShortStays = () => (
  <div className="flex items-center gap-2 relative">
    <AmorahIcon className="w-6 h-6" />
    <div className="flex flex-col justify-center">
      <span className="text-[16px] font-serif text-navy-950 leading-[1.1] font-semibold">Short Stays</span>
      <span className="text-[8px] font-sans text-amber-700 font-bold tracking-widest uppercase">BY AMORAH</span>
    </div>
  </div>
);

export default function BrandStrip() {
  const avatars = [
    '/amarps.png',
    '/amarps.png',
    '/amarps.png',
  ];

  const brandLogos = [
    <LogoCWRealEstate key="cwre" />,
    <LogoCWCommercial key="cwc" />,
    <LogoCWDevMarketing key="cwdm" />,
    <LogoSquareMeter key="sqm" />,
    <LogoShortStays key="ss" />
  ];

  // Prepare a duplicate set of cards to make the marquee perfectly seamless
  const renderCards = () => (
    <>
      {brandLogos.map((Logo, index) => (
        <div
          key={index}
          className="flex-shrink-0 flex items-center justify-center gap-3 bg-white border border-navy-100 rounded-xl w-[264px] h-[68px] py-2 px-4 shadow-sm hover:border-navy-400 hover:shadow-md transition-all duration-300 select-none"
        >
          {Logo}
        </div>
      ))}
    </>
  );

  return (
    <section
      id="brand-strip-section"
      className="relative w-full bg-navy-50 py-7 border-y border-navy-100/50 overflow-hidden flex items-center"
    >
      {/* Static Left Section */}
      <div className="flex-shrink-0 flex items-center pr-12 border-r border-navy-200 z-10 bg-navy-50 pl-6 sm:pl-8 md:pl-12">
        <div className="flex flex-col gap-4">
          <span className="text-xl text-navy-900 font-sans font-medium">Our Brands</span>
          <div className="flex flex-row items-center gap-3 select-none">
            <div className="flex -space-x-3">
              {avatars.map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt="Advisory Team Member"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <span className="text-navy-700 font-sans text-xs tracking-wide max-w-[150px] leading-tight">
              One brand, multiple real estate solutions
            </span>
          </div>
        </div>
      </div>

      {/* Scrolling Right Section */}
      <div className="flex-grow overflow-hidden relative">
        <div className="flex gap-6 animate-marquee-right hover:[animation-play-state:paused] whitespace-nowrap py-1 pl-6 w-max">
          {/* Render first iteration */}
          {renderCards()}
          {/* Render duplicate iteration for seamless loop */}
          {renderCards()}
          {/* Render third iteration to guarantee coverage on wider resolutions */}
          {renderCards()}
          {/* Render fourth iteration to guarantee coverage */}
          {renderCards()}
        </div>
      </div>
    </section>
  );
}
