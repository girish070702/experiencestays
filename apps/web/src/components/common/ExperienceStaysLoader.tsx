'use client';

import React from 'react';

export interface ExperienceStaysLoaderProps {
  /** Size preset or numeric width in px. Default is 'md' (120px) */
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Whether to render as a full-screen centered overlay or page */
  fullScreen?: boolean;
  /** Optional text message below loader */
  text?: string;
  /** Additional container classes */
  className?: string;
}

const SIZE_MAP: Record<'sm' | 'md' | 'lg' | 'xl', number> = {
  sm: 64,
  md: 120,
  lg: 180,
  xl: 260,
};

export const ExperienceStaysLoader: React.FC<ExperienceStaysLoaderProps> = ({
  size = 'md',
  fullScreen = false,
  text,
  className = '',
}) => {
  const pixelWidth = typeof size === 'number' ? size : SIZE_MAP[size] || 120;

  const content = (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        className="es-loader-svg"
        style={{ width: `${pixelWidth}px`, height: 'auto' }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        role="img"
        aria-label="Experience Stays loading"
      >
        {/* Chimney behind roof: its lower edge is hidden by the roof stroke */}
        <path
          className="es-loader-chimney"
          d="M354 216 V186 Q354 177 364 177 H378 Q388 177 388 186 V243 Z"
        />

        {/* House roof and side walls */}
        <path
          className="es-loader-roof"
          pathLength={1}
          d="M96 304 L96 276 Q96 267 103 261 L244 145 Q256 135 268 145 L416 265 Q422 270 422 279 L422 298"
        />

        {/* Four solid window panes */}
        <g className="es-loader-windows">
          <rect x="214" y="218" width="37" height="37" rx="9" />
          <rect x="262" y="218" width="37" height="37" rx="9" />
          <rect x="214" y="266" width="37" height="37" rx="9" />
          <rect x="262" y="266" width="37" height="37" rx="9" />
        </g>

        {/* Wave is drawn last and sits fully in front */}
        <path
          className="es-loader-wave"
          d="M72 346 C137 294 195 300 257 323 C322 347 374 355 440 322 C401 366 350 382 293 369 C214 351 150 313 72 346Z"
        />
      </svg>

      {text && (
        <p className="mt-4 text-xs sm:text-sm font-medium text-neutral-500 tracking-wide animate-pulse">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 animate-fade-in">
        {content}
      </div>
    );
  }

  return content;
};

export default ExperienceStaysLoader;
