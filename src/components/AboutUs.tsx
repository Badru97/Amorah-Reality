import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function AboutUs() {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Custom Video Player States
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch((err) => console.log('Video play interrupted:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
    setShowOptions(false);
  };

  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleContactClick = () => {
    const el = document.getElementById('footer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about-us-section" className="bg-[#fafafa] py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              ABOUT US
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Guiding You Through the Process<br />With Confidence and Care
            </h2>
          </div>
          <button
            id="header-about-us-btn"
            onClick={handleContactClick}
            className="self-start sm:self-end px-6 py-3 border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all cursor-pointer"
          >
            About Us
          </button>
        </ScrollReveal>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Column 1: Team Photo (Left) */}
          <ScrollReveal className="lg:col-span-5 h-[350px] sm:h-[450px] rounded-3xl overflow-hidden border border-navy-100 shadow-md relative group">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
              alt="Amorah Executive Team Group"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            {/* Soft decorative visual overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-left text-white select-none">
              <p className="font-serif text-xl font-bold">The Amorah Advisory Board</p>
              <p className="text-xs text-amber-400 font-sans mt-1">Abuja Headquarters, Maitama and London offices</p>
            </div>
          </ScrollReveal>

          {/* Column 2: Custom HTML5 Media Player (Right) */}
          <ScrollReveal className="lg:col-span-7 space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-navy-950 shadow-2xl border border-navy-800 group h-[300px] sm:h-[450px]">
              
              {/* HTML5 Video Element */}
              <video
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
                src="https://assets.mixkit.co/videos/preview/mixkit-luxury-home-interior-42205-large.mp4"
                loop
                playsInline
              />

              {/* Centered Large Play Button (when paused) */}
              {!isPlaying && (
                <button
                  id="video-center-play-btn"
                  onClick={togglePlay}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-navy-500 hover:bg-navy-600 hover:scale-110 text-navy-950 flex items-center justify-center shadow-2xl z-20 transition-all cursor-pointer"
                  aria-label="Play video overview"
                >
                  <Play size={26} className="fill-current ml-1" />
                </button>
              )}

              {/* Bottom Custom Controls Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col gap-3.5 z-25 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                
                {/* Seek Bar Slider */}
                <div className="flex items-center gap-3">
                  <input
                    id="video-seek-timeline"
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-navy-500 hover:accent-navy-400 focus:outline-none"
                    aria-label="Seek timeline"
                  />
                </div>

                {/* Left/Right actions and Mute/Controls */}
                <div className="flex items-center justify-between text-white text-xs">
                  
                  {/* Left Controls (Play, Volume, Timestamps) */}
                  <div className="flex items-center gap-4">
                    <button
                      id="video-control-play-btn"
                      onClick={togglePlay}
                      className="hover:text-navy-400 transition-colors cursor-pointer"
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                      {isPlaying ? <Pause size={16} className="fill-current" /> : <Play size={16} className="fill-current" />}
                    </button>

                    <button
                      id="video-control-mute-btn"
                      onClick={toggleMute}
                      className="hover:text-navy-400 transition-colors cursor-pointer"
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>

                    <div className="font-mono text-[10px] select-none text-gray-300">
                      <span>{formatTime(currentTime)}</span>
                      <span className="mx-1">/</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Right Controls (Speed Options, Fullscreen) */}
                  <div className="flex items-center gap-3.5 relative">
                    
                    {/* Playback speed trigger */}
                    <button
                      id="video-settings-btn"
                      onClick={() => setShowOptions(!showOptions)}
                      className="hover:text-navy-400 transition-colors cursor-pointer flex items-center gap-1 font-mono text-[10px]"
                      aria-label="Playback options"
                    >
                      <Settings size={14} />
                      <span>{playbackRate}x</span>
                    </button>

                    {/* Speed options popover */}
                    {showOptions && (
                      <div className="absolute bottom-8 right-8 bg-navy-950 border border-navy-800 rounded-lg shadow-xl py-1 w-24 z-30">
                        {[0.5, 1, 1.5, 2].map((rate) => (
                          <button
                            key={rate}
                            onClick={() => changePlaybackRate(rate)}
                            className={`w-full text-left px-3 py-1.5 text-[10px] hover:bg-navy-900 hover:text-navy-400 ${
                              playbackRate === rate ? 'text-navy-400 font-bold' : 'text-white'
                            }`}
                          >
                            {rate}x Speed
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      id="video-fullscreen-btn"
                      onClick={handleFullscreen}
                      className="hover:text-navy-400 transition-colors cursor-pointer"
                      aria-label="Fullscreen player"
                    >
                      <Maximize size={15} />
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </ScrollReveal>

        </div>

        {/* Company Narrative & Contact action */}
        <ScrollReveal delay={300} className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-navy-100 text-left">
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
              Trusted corporate governance backed by real asset valuation excellence.
            </h3>
            <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed font-light">
              Founded on the belief that luxury should be verified, transparent, and seamless, Amorah Realty stands as West Africa’s premier luxury agency. We guide institutional investors, high-net-worth diaspora individuals, and residential owners through acquisitions, leasing, and portfolio liquidation.
            </p>
            <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed font-light">
              Whether you are acquiring a structural masterpiece in Maitama or leasing custom executive shortlets in Wuse II, we ensure zero legal risk, clean AGIS documentation, and maximized capital returns.
            </p>
          </div>
          <div className="flex flex-col justify-center items-start md:items-end">
            <button
              id="about-contact-us-btn"
              onClick={() => window.open('https://wa.me/2348123456789?text=Hello%20Amarlux%20Realty%20Advisory%2C%20I%20want%20to%20consult%20on%20buying/renting%20a%20property.', '_blank')}
              className="px-8 py-4 bg-navy-900 hover:bg-navy-500 hover:text-navy-950 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl shadow-md transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight size={14} className="text-navy-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
