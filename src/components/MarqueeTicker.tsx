import React from 'react';

interface MarqueeTickerProps {
  onOpenPass?: () => void;
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ onOpenPass }) => {
  const items = [
    'FIND WHAT MOVES YOU',
    'NEW ROTATION DROPS',
    'COMPLIMENTARY EXPEDITED SHIPPING OVER $150',
    'JOIN MOTIVE PASS · 15% OFF FIRST DROP',
    'ENGINEERED WITH ZERO COMPROMISE',
    'ROTATION 04 LIVE NOW',
    'SUSTAINABLE BIO-POLYMERS & RECYCLED RIPSTOP',
  ];

  return (
    <div 
      className="bg-neutral-950 text-neutral-100 text-[11px] font-mono tracking-[0.22em] uppercase py-2.5 overflow-hidden border-b border-neutral-800 select-none cursor-pointer group"
      onClick={onOpenPass}
      title="Click to explore MOTIVE PASS benefits"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {/* Loop instance 1 */}
        <div className="flex items-center space-x-8 px-4">
          {items.map((text, idx) => (
            <span key={`loop1-${idx}`} className="inline-flex items-center space-x-8">
              <span className="font-semibold text-neutral-200 group-hover:text-white transition-colors">{text}</span>
              <span className="text-neutral-500 text-[10px]">·</span>
            </span>
          ))}
        </div>
        {/* Loop instance 2 for seamless infinite marquee */}
        <div className="flex items-center space-x-8 px-4" aria-hidden="true">
          {items.map((text, idx) => (
            <span key={`loop2-${idx}`} className="inline-flex items-center space-x-8">
              <span className="font-semibold text-neutral-200 group-hover:text-white transition-colors">{text}</span>
              <span className="text-neutral-500 text-[10px]">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
