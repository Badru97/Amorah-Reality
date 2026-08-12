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
        {/* Subtle dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/35 pointer-events-none" />
      </div>

      {/* Hero Section Content (z-10) */}
      <main className="relative z-10 flex flex-col items-center justify-start text-center px-6 pt-[120px] sm:pt-[125px] pb-24 min-h-screen">
        {/* Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal font-instrument leading-[0.95] tracking-[-2.46px] text-white animate-fade-rise drop-shadow-md">
          Beyond <span className="italic text-white/80">silence,</span> we build{' '}
          <span className="italic text-white/80">the eternal.</span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-white/90 font-inter animate-fade-rise-delay drop-shadow">
          Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
        </p>

        {/* Hero CTA Button */}
        <button
          onClick={handleBeginJourney}
          className="rounded-full px-14 py-5 text-base font-inter mt-10 bg-white text-navy-950 font-semibold hover:bg-neutral-100 hover:scale-[1.03] transition-all duration-200 cursor-pointer shadow-2xl animate-fade-rise-delay-2"
        >
          Begin Journey
        </button>
      </main>
    </div>
  );
}
