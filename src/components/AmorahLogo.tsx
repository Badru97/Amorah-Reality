import React from 'react';

interface AmorahLogoProps {
  className?: string;
  variant?: 'full' | 'horizontal' | 'icon' | 'compact' | 'stacked';
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const AmorahIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="amorahGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5E6AD" />
        <stop offset="30%" stopColor="#E5C158" />
        <stop offset="70%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#997A15" />
      </linearGradient>
      <linearGradient id="amorahGoldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF2BF" />
        <stop offset="50%" stopColor="#E5C158" />
        <stop offset="100%" stopColor="#B8860B" />
      </linearGradient>
    </defs>
    
    {/* Outer A-frame Roof */}
    <path 
      d="M50 8 L15 38 L25 38 L25 78 L38 78 L38 48 L62 48 L62 78 L75 78 L75 38 L85 38 Z" 
      fill="url(#amorahGold)" 
    />
    
    {/* Left Vertical Pillar */}
    <path 
      d="M25 38 L38 48 L38 78 L25 78 Z" 
      fill="url(#amorahGoldHighlight)" 
      opacity="0.85" 
    />

    {/* Center Stem with Arrow Point */}
    <path 
      d="M44 24 L56 24 L56 95 L50 105 L44 95 Z" 
      fill="url(#amorahGold)" 
    />

    {/* Center Horizontal Crossbar */}
    <path 
      d="M25 48 L75 48 L75 58 L25 58 Z" 
      fill="url(#amorahGoldHighlight)" 
    />

    {/* Inner Cutout Accents for crisp luxury geometric look */}
    <path 
      d="M38 32 L50 18 L62 32 L56 32 L50 24 L44 32 Z" 
      fill="url(#amorahGold)" 
    />
  </svg>
);

export default function AmorahLogo({
  className = "",
  variant = "horizontal",
  theme = "dark",
  size = "md"
}: AmorahLogoProps) {
  const isLight = theme === 'light';

  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
    xl: "h-20 w-20"
  };

  if (variant === 'icon') {
    return <AmorahIcon className={`${iconSizes[size]} ${className}`} />;
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <AmorahIcon className={iconSizes[size]} />
        <div className="flex flex-col text-left">
          <span className={`font-sans font-black tracking-[0.25em] text-base leading-tight uppercase ${isLight ? 'text-navy-950' : 'text-white'}`}>
            AMORAH
          </span>
          <span className={`font-sans font-bold tracking-[0.2em] text-[8px] leading-tight uppercase ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
            REALTY
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <AmorahIcon className={`${iconSizes[size || 'xl']} mb-3`} />
        <span className={`font-sans font-bold tracking-[0.3em] text-2xl sm:text-3xl leading-none uppercase ${isLight ? 'text-navy-950' : 'text-[#E5C158]'}`}>
          AMORAH
        </span>
        <span className={`font-sans font-semibold tracking-[0.2em] text-[9px] sm:text-[10px] my-1 uppercase ${isLight ? 'text-gray-600' : 'text-[#D4AF37]/80'}`}>
          YOUR PREMIER REAL ESTATE AGENCY
        </span>
        <span className={`font-sans font-extrabold tracking-[0.25em] text-lg sm:text-xl leading-none uppercase ${isLight ? 'text-navy-900' : 'text-[#E5C158]'}`}>
          REALTY
        </span>
      </div>
    );
  }

  // Default: horizontal
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <AmorahIcon className={iconSizes[size]} />
      <div className="flex flex-col text-left">
        <span className={`font-sans font-extrabold tracking-[0.25em] text-lg sm:text-xl leading-tight uppercase ${isLight ? 'text-navy-950' : 'text-[#E5C158]'}`}>
          AMORAH
        </span>
        <div className="flex items-center gap-1.5">
          <span className={`font-sans font-semibold tracking-[0.2em] text-[9px] uppercase leading-none ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
            REALTY
          </span>
          <span className={`text-[7px] tracking-[0.15em] font-medium uppercase opacity-75 ${isLight ? 'text-gray-500' : 'text-gray-300'}`}>
            • PREMIER AGENCY
          </span>
        </div>
      </div>
    </div>
  );
}
