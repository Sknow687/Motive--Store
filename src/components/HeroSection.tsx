import React, { useState } from 'react';
import { Pause, Play, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onSelectCategory: (cat: string) => void;
  onShopNow?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory, onShopNow }) => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative w-full bg-[#182330] overflow-hidden">
      
      {/* Pure CSS & SVG Alpine Mountain Slope (Zero External Stock Photos) */}
      <section className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] flex items-end justify-center pb-16 sm:pb-20 px-4 sm:px-8 overflow-hidden select-none">
        
        {/* Vector Alpine Mountain Sky & Slope Backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            className={`w-full h-full object-cover transition-transform duration-1000 ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
            viewBox="0 0 1440 800"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="motiveAlpineSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="35%" stopColor="#1e293b" />
                <stop offset="65%" stopColor="#334155" />
                <stop offset="85%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>

              <linearGradient id="motiveSnowSlope" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>

              <linearGradient id="motiveRidge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Sky Background */}
            <rect width="1440" height="800" fill="url(#motiveAlpineSky)" />

            {/* Distant Mountain Peak Silhouettes */}
            <polygon points="-40,480 180,240 380,420 540,190 760,380 980,160 1180,360 1380,210 1500,440 1500,800 -40,800" fill="#1e293b" opacity="0.6" />
            <polygon points="-40,540 120,310 320,480 480,270 720,440 920,240 1140,420 1320,290 1500,520 1500,800 -40,800" fill="url(#motiveRidge)" opacity="0.8" />

            {/* Alpine Treeline Silhouettes */}
            <g fill="#0f172a" opacity="0.85">
              <polygon points="60,340 70,300 80,340" />
              <polygon points="75,345 85,290 95,345" />
              <polygon points="90,350 100,310 110,350" />
              <polygon points="120,360 130,280 140,360" />
              <polygon points="145,365 155,305 165,365" />
              
              <polygon points="1240,340 1250,295 1260,340" />
              <polygon points="1265,350 1275,280 1285,350" />
              <polygon points="1290,355 1300,300 1310,355" />
              <polygon points="1330,370 1340,310 1350,370" />
            </g>

            {/* Snowdrifts & Powder Slopes */}
            <path
              d="M -50 440 Q 280 460 520 520 T 1100 480 T 1500 520 L 1500 800 L -50 800 Z"
              fill="url(#motiveSnowSlope)"
            />
            <path
              d="M -50 510 Q 320 530 680 580 T 1200 550 T 1500 620 L 1500 800 L -50 800 Z"
              fill="#f1f5f9"
            />
            <path
              d="M -50 590 Q 420 620 840 640 T 1380 660 T 1500 690 L 1500 800 L -50 800 Z"
              fill="#ffffff"
            />

            {/* Carved Motion Lines */}
            <path
              d="M 640 460 Q 670 540 600 600 T 720 740"
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M 650 460 Q 680 540 610 600 T 730 740"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </div>

        {/* Alpine Atmosphere Scrim for Crisp Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

        {/* Centered Hero Content ("FIND WHAT MOVES YOU.") */}
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 px-4">
          
          {/* Main Title: FIND WHAT MOVES YOU. */}
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white uppercase leading-[0.95]">
            FIND WHAT MOVES YOU.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-200 font-sans max-w-xl mx-auto leading-relaxed text-balance">
            Handpicked sneakers, technical outerwear, and everyday essentials.
          </p>

          {/* 3 North Face Style Action Buttons: Women’s | Men’s | Kids’ */}
          <div className="pt-4 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <button
              onClick={() => onSelectCategory("Women's")}
              className="px-6 sm:px-8 py-2.5 bg-black/40 hover:bg-white text-white hover:text-black border border-white/70 text-xs sm:text-sm font-semibold rounded-none transition-all duration-200 shadow-sm cursor-pointer"
            >
              Women’s
            </button>
            <button
              onClick={() => onSelectCategory("Men's")}
              className="px-6 sm:px-8 py-2.5 bg-black/40 hover:bg-white text-white hover:text-black border border-white/70 text-xs sm:text-sm font-semibold rounded-none transition-all duration-200 shadow-sm cursor-pointer"
            >
              Men’s
            </button>
            <button
              onClick={() => onSelectCategory("Kids")}
              className="px-6 sm:px-8 py-2.5 bg-black/40 hover:bg-white text-white hover:text-black border border-white/70 text-xs sm:text-sm font-semibold rounded-none transition-all duration-200 shadow-sm cursor-pointer"
            >
              Kids’
            </button>
          </div>

        </div>

        {/* Bottom Right: Pause/Play Control Toggle */}
        <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full border border-white/40 bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            )}
          </button>
        </div>

      </section>

    </div>
  );
};
