import React from 'react';

interface MotiveLogoProps {
  /** Pixel width and height of the square logo frame */
  size?: number;
  className?: string;
  /** 'default' = white square / black frame / black circle / white M & MOTIVE
   *  'inverted' = black square / white frame / white circle / black M & MOTIVE */
  variant?: 'default' | 'inverted';
}

export const MotiveLogo: React.FC<MotiveLogoProps> = ({
  size = 44,
  className = '',
  variant = 'default',
}) => {
  const isInverted = variant === 'inverted';
  const frameBg = isInverted ? '#000000' : '#FFFFFF';
  const frameStroke = isInverted ? '#FFFFFF' : '#000000';
  const circleFill = isInverted ? '#FFFFFF' : '#000000';
  const markFill = isInverted ? '#000000' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MOTIVE logo"
      className={`shrink-0 select-none ${className}`}
    >
      {/* Bold square-shaped outer frame */}
      <rect
        x="6"
        y="6"
        width="188"
        height="188"
        fill={frameBg}
        stroke={frameStroke}
        strokeWidth="12"
      />

      {/* Large, perfectly centered circular emblem */}
      <circle cx="100" cy="100" r="80" fill={circleFill} />

      {/* Distinctive geometric letter M */}
      <path
        d="M58 49 L100 77 L142 49 L142 111 L121 111 L121 87 L100 101 L79 87 L79 111 L58 111 Z"
        fill={markFill}
      />

      {/* Bold geometric MOTIVE wordmark centered underneath M inside the circle */}
      <g fill={markFill} transform="translate(0.4, 0)">
        {/* M */}
        <path d="M40 122 L44.6 122 L50.5 129.6 L56.4 122 L61 122 L61 142 L56.2 142 L56.2 131 L50.5 137.4 L44.8 131 L44.8 142 L40 142 Z" />
        {/* O */}
        <path
          fillRule="evenodd"
          d="M70.5 122 H78.5 A5.5 5.5 0 0 1 84 127.5 V136.5 A5.5 5.5 0 0 1 78.5 142 H70.5 A5.5 5.5 0 0 1 65 136.5 V127.5 A5.5 5.5 0 0 1 70.5 122 Z M71.8 126.4 H77.2 A2.2 2.2 0 0 1 79.4 128.6 V135.4 A2.2 2.2 0 0 1 77.2 137.6 H71.8 A2.2 2.2 0 0 1 69.6 135.4 V128.6 A2.2 2.2 0 0 1 71.8 126.4 Z"
        />
        {/* T */}
        <path d="M88 122 H105 V126.4 H99 V142 H94 V126.4 H88 Z" />
        {/* I */}
        <path d="M109 122 H114.2 V142 H109 Z" />
        {/* V */}
        <path d="M118.2 122 H123.6 L127.7 134.8 L131.8 122 H137.2 L130.1 142 H125.3 Z" />
        {/* E */}
        <path d="M141.2 122 H159.2 V126.3 H146 V129.85 H156.7 V134.15 H146 V137.7 H159.2 V142 H141.2 Z" />
      </g>
    </svg>
  );
};
