import React, { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;
    let isResetting = false;

    const monitorVideo = () => {
      if (video && video.duration && !isResetting) {
        const currentTime = video.currentTime;
        const duration = video.duration;
        const fadeDuration = 0.5; // 0.5s fade duration

        if (currentTime < fadeDuration) {
          // Fade in over 0.5s at the start
          setVideoOpacity(currentTime / fadeDuration);
        } else if (duration - currentTime < fadeDuration) {
          // Fade out over 0.5s before the end
          setVideoOpacity(Math.max(0, (duration - currentTime) / fadeDuration));
        } else {
          setVideoOpacity(1);
        }
      }
      animationFrameId = requestAnimationFrame(monitorVideo);
    };

    const handleEnded = () => {
      isResetting = true;
      setVideoOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          isResetting = false;
          video.play().catch(() => {});
        }
      }, 100);
    };

    video.addEventListener('ended', handleEnded);
    animationFrameId = requestAnimationFrame(monitorVideo);

    // Initial play trigger
    video.play().catch(() => {});

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (video) {
        video.removeEventListener('ended', handleEnded);
      }
    };
  }, []);

  const handleBeginJourney = () => {
    const targetSection = document.getElementById('brand-strip-section') || document.getElementById('latest-properties');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-navy-950 text-white font-inter select-none"
    >
      {/* Background Video Layer (z-0) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="https://labs.google/fx/api/og-video/shared/232ced4f-1daf-4047-bbc1-6f950e080c0e"
          muted
          playsInline
          autoPlay
          className="w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: videoOpacity }}
        >
          <source src="https://labs.google/fx/api/og-video/shared/232ced4f-1daf-4047-bbc1-6f950e080c0e" type="video/mp4" />
          <source src="https://labs.google/fx/tools/flow/shared/video/232ced4f-1daf-4047-bbc1-6f950e080c0e" type="video/mp4" />
        </video>
        {/* Overlay with gradient at bottom-left for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 pointer-events-none" />
      </div>

      {/* Hero Section Content (z-10) */}
      <main className="relative z-10 flex flex-col items-start justify-end text-left px-6 sm:px-12 md:px-16 lg:px-20 pb-16 sm:pb-20 pt-32 min-h-screen w-full max-w-7xl mx-auto">
        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl max-w-4xl font-serif font-bold leading-[1.1] tracking-tight text-white animate-fade-rise drop-shadow-lg">
          Abuja’s Premier Luxury Real Estate & Exclusive Estates
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mt-4 leading-relaxed text-white/90 font-sans font-light animate-fade-rise-delay drop-shadow">
          Discover verified luxury mansions, hilltop penthouses, off-market diplomatic villas, and executive shortlets across Maitama, Asokoro, Guzape, and Abuja's finest addresses.
        </p>

        {/* Hero CTA Button */}
        <button
          onClick={handleBeginJourney}
          className="rounded-[10px] px-8 py-3.5 sm:px-10 sm:py-4 text-sm sm:text-base font-inter mt-8 bg-white text-navy-950 font-semibold hover:bg-neutral-100 hover:scale-[1.02] transition-all duration-200 cursor-pointer shadow-2xl animate-fade-rise-delay-2"
        >
          Explore Properties
        </button>
      </main>
    </div>
  );
}
