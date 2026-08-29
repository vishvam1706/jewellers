'use client';
import React from 'react';

interface NJLogoProps {
  className?: string;
  size?: number | string;
  variant?: 'emblem' | 'crest' | 'mark';
}

export default function NJLogo({ className = '', size = 52, variant = 'emblem' }: NJLogoProps) {
  // Dimensions
  const dimensionStyle = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  };

  if (variant === 'emblem') {
    return (
      <div
        className={`inline-block relative shrink-0 rounded-full shadow-[0_4px_20px_rgba(74,21,75,0.25)] ${className}`}
        style={dimensionStyle}
      >
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full block"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="discGlow" cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#ffffff" />
              <stop offset="90%" stopColor="#faf3ff" />
              <stop offset="100%" stopColor="#ecdcf7" />
            </radialGradient>

            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5e4a8" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#a37c1d" />
            </linearGradient>

            <linearGradient id="goldCrown" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#b38722" />
              <stop offset="50%" stopColor="#e8ca65" />
              <stop offset="100%" stopColor="#fdf4ce" />
            </linearGradient>

            <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5d1a60" />
              <stop offset="50%" stopColor="#431148" />
              <stop offset="100%" stopColor="#2c0830" />
            </linearGradient>

            <filter id="shadowEmblem" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#3d1045" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* White & soft lilac circular backdrop */}
          <circle cx="250" cy="250" r="238" fill="url(#discGlow)" stroke="#f0e2fa" strokeWidth="2" />

          <g filter="url(#shadowEmblem)">
            {/* 5-Point Golden Crown */}
            <g transform="translate(250, 84)">
              <path d="M -48 0 C -25 5, 25 5, 48 0 C 42 -7, -42 -7, -48 0 Z" fill="url(#goldCrown)" />
              <path
                d="M -48 -1 L -44 -38 L -22 -16 L 0 -50 L 22 -16 L 44 -38 L 48 -1 C 25 4, -25 4, -48 -1 Z"
                fill="url(#goldCrown)"
              />
              <circle cx="-44" cy="-40" r="4.2" fill="url(#goldGrad)" />
              <circle cx="-22" cy="-17" r="3.2" fill="url(#goldGrad)" />
              <circle cx="0" cy="-53" r="5.2" fill="url(#goldGrad)" />
              <circle cx="22" cy="-17" r="3.2" fill="url(#goldGrad)" />
              <circle cx="44" cy="-40" r="4.2" fill="url(#goldGrad)" />
            </g>

            {/* Shield Outer Purple Border */}
            <path
              d="M 120 190 L 250 120 L 380 190 C 378 300, 310 395, 250 435 C 190 395, 122 300, 120 190 Z"
              fill="none"
              stroke="url(#purpleGrad)"
              strokeWidth="13.5"
              strokeLinejoin="round"
            />

            {/* Shield Inner Gold Border */}
            <path
              d="M 134 195 L 250 133 L 366 195 C 364 294, 304 380, 250 417 C 196 380, 136 294, 134 195 Z"
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* Diamond Facet Icon */}
            <g transform="translate(250, 168)">
              <path
                d="M -21 0 L -12 -14 L 12 -14 L 21 0 L 0 22 Z"
                fill="none"
                stroke="url(#purpleGrad)"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <line x1="-12" y1="-14" x2="-6" y2="0" stroke="url(#purpleGrad)" strokeWidth="2" />
              <line x1="12" y1="-14" x2="6" y2="0" stroke="url(#purpleGrad)" strokeWidth="2" />
              <line x1="-21" y1="0" x2="21" y2="0" stroke="url(#purpleGrad)" strokeWidth="2" />
              <line x1="-6" y1="0" x2="0" y2="22" stroke="url(#purpleGrad)" strokeWidth="2" />
              <line x1="6" y1="0" x2="0" y2="22" stroke="url(#purpleGrad)" strokeWidth="2" />
            </g>

            {/* Monogram: "N" (Royal Purple) */}
            <path
              d="M 168 340 L 218 340 L 218 332 L 198 332 L 198 214 L 216 214 L 216 206 L 168 206 L 168 214 L 184 214 L 184 332 L 168 332 Z
                 M 190 220 L 272 340 L 292 340 L 292 214 L 308 214 L 308 206 L 262 206 L 262 214 L 276 214 L 276 308 L 205 206 L 190 206 Z
                 M 276 332 L 292 332 L 292 340 L 276 340 Z"
              fill="url(#purpleGrad)"
            />

            {/* Monogram: "J" (Imperial Gold) */}
            <path
              d="M 222 206 L 262 206 C 260 216, 252 268, 250 286 C 246 322, 238 344, 218 344 C 202 344, 192 336, 190 326 C 188 316, 196 308, 206 308 C 214 308, 220 314, 222 320 C 224 326, 228 328, 233 327 C 242 324, 246 304, 248 282 L 250 222 L 222 222 Z"
              fill="url(#goldGrad)"
            />

            {/* Bottom Fleur-de-lis gold ornament */}
            <g transform="translate(250, 380)">
              <path d="M 0 -16 C -6 -7, -4 0, 0 8 C 4 0, 6 -7, 0 -16 Z" fill="url(#goldGrad)" />
              <path d="M -2 0 C -12 -5, -16 2, -7 8 C -3 5, -1 3, -2 0 Z" fill="url(#goldGrad)" />
              <path d="M 2 0 C 12 -5, 16 2, 7 8 C 3 5, 1 3, 2 0 Z" fill="url(#goldGrad)" />
              <path d="M -8 8 C -4 11, 4 11, 8 8 L 5 12 C 2 13, -2 13, -5 12 Z" fill="url(#goldGrad)" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  // Crest variant (transparent background with glowing gold and royal purple)
  return (
    <div className={`inline-block relative shrink-0 ${className}`} style={dimensionStyle}>
      <svg
        viewBox="0 0 500 500"
        className="w-full h-full block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7e7a9" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#a37c1d" />
          </linearGradient>

          <linearGradient id="purpleGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#8b2fc9" />
            <stop offset="100%" stopColor="#6b21a8" />
          </linearGradient>
        </defs>

        {/* 5-Point Golden Crown */}
        <g transform="translate(250, 84)">
          <path d="M -48 0 C -25 5, 25 5, 48 0 C 42 -7, -42 -7, -48 0 Z" fill="url(#goldGradDark)" />
          <path
            d="M -48 -1 L -44 -38 L -22 -16 L 0 -50 L 22 -16 L 44 -38 L 48 -1 C 25 4, -25 4, -48 -1 Z"
            fill="url(#goldGradDark)"
          />
          <circle cx="-44" cy="-40" r="4.2" fill="url(#goldGradDark)" />
          <circle cx="-22" cy="-17" r="3.2" fill="url(#goldGradDark)" />
          <circle cx="0" cy="-53" r="5.2" fill="url(#goldGradDark)" />
          <circle cx="22" cy="-17" r="3.2" fill="url(#goldGradDark)" />
          <circle cx="44" cy="-40" r="4.2" fill="url(#goldGradDark)" />
        </g>

        {/* Shield Outer Purple Border */}
        <path
          d="M 120 190 L 250 120 L 380 190 C 378 300, 310 395, 250 435 C 190 395, 122 300, 120 190 Z"
          fill="rgba(45, 15, 63, 0.45)"
          stroke="url(#purpleGradDark)"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* Shield Inner Gold Border */}
        <path
          d="M 134 195 L 250 133 L 366 195 C 364 294, 304 380, 250 417 C 196 380, 136 294, 134 195 Z"
          fill="none"
          stroke="url(#goldGradDark)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Diamond Facet Icon */}
        <g transform="translate(250, 168)">
          <path
            d="M -21 0 L -12 -14 L 12 -14 L 21 0 L 0 22 Z"
            fill="none"
            stroke="url(#purpleGradDark)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <line x1="-12" y1="-14" x2="-6" y2="0" stroke="url(#purpleGradDark)" strokeWidth="2" />
          <line x1="12" y1="-14" x2="6" y2="0" stroke="url(#purpleGradDark)" strokeWidth="2" />
          <line x1="-21" y1="0" x2="21" y2="0" stroke="url(#purpleGradDark)" strokeWidth="2" />
          <line x1="-6" y1="0" x2="0" y2="22" stroke="url(#purpleGradDark)" strokeWidth="2" />
          <line x1="6" y1="0" x2="0" y2="22" stroke="url(#purpleGradDark)" strokeWidth="2" />
        </g>

        {/* Monogram: "N" (Light/Purple) */}
        <path
          d="M 168 340 L 218 340 L 218 332 L 198 332 L 198 214 L 216 214 L 216 206 L 168 206 L 168 214 L 184 214 L 184 332 L 168 332 Z
             M 190 220 L 272 340 L 292 340 L 292 214 L 308 214 L 308 206 L 262 206 L 262 214 L 276 214 L 276 308 L 205 206 L 190 206 Z
             M 276 332 L 292 332 L 292 340 L 276 340 Z"
          fill="#f3e8ff"
        />

        {/* Monogram: "J" (Gold) */}
        <path
          d="M 222 206 L 262 206 C 260 216, 252 268, 250 286 C 246 322, 238 344, 218 344 C 202 344, 192 336, 190 326 C 188 316, 196 308, 206 308 C 214 308, 220 314, 222 320 C 224 326, 228 328, 233 327 C 242 324, 246 304, 248 282 L 250 222 L 222 222 Z"
          fill="url(#goldGradDark)"
        />

        {/* Bottom Fleur-de-lis Gold Ornament */}
        <g transform="translate(250, 380)">
          <path d="M 0 -16 C -6 -7, -4 0, 0 8 C 4 0, 6 -7, 0 -16 Z" fill="url(#goldGradDark)" />
          <path d="M -2 0 C -12 -5, -16 2, -7 8 C -3 5, -1 3, -2 0 Z" fill="url(#goldGradDark)" />
          <path d="M 2 0 C 12 -5, 16 2, 7 8 C 3 5, 1 3, 2 0 Z" fill="url(#goldGradDark)" />
          <path d="M -8 8 C -4 11, 4 11, 8 8 L 5 12 C 2 13, -2 13, -5 12 Z" fill="url(#goldGradDark)" />
        </g>
      </svg>
    </div>
  );
}
