import React from 'react';
import { BRAND_LOGO_IMAGE } from '../data/products';

interface LogoProps {
  size?: number;
  variant?: 'default' | 'inverted';
  useArtwork?: boolean;
  className?: string;
}

/**
 * Crisp scalable botanical leaf & sunrise emblem for Krushimitraa.com
 */
export const KrushimitraaLogo: React.FC<LogoProps> = ({
  size = 38,
  variant = 'default',
  useArtwork = false,
  className = '',
}) => {
  if (useArtwork) {
    return (
      <img
        src={BRAND_LOGO_IMAGE}
        alt="Krushimitraa botanical heritage emblem"
        referrerPolicy="no-referrer"
        width={size}
        height={size}
        className={`rounded-full object-cover border border-[#D8CEBC] bg-[#FAF8F5] ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const leafColor = variant === 'inverted' ? '#FAF8F5' : '#1B3B2B';
  const goldColor = variant === 'inverted' ? '#E5B769' : '#C88A2E';
  const ringBg = variant === 'inverted' ? 'rgba(250, 248, 245, 0.08)' : '#F3EFE6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill={ringBg} stroke={leafColor} strokeWidth="1.8" />
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke={goldColor}
        strokeWidth="1"
        strokeDasharray="2 2.8"
      />
      {/* Golden rising sun */}
      <path
        d="M25.5 23.5C25.5 19.9 28.4 17 32 17C35.6 17 38.5 19.9 38.5 23.5"
        stroke={goldColor}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M32 11.5V14.2M23.5 14.5L25.4 16.4M40.5 14.5L38.6 16.4M19.8 20.5L22.3 21.3M44.2 20.5L41.7 21.3"
        stroke={goldColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Central golden sprout */}
      <path
        d="M32 41V25.5M32 28.5C28.8 26 26.2 24.5 22.8 24.2C23.5 28 26.3 30.8 32 30.8M32 28.5C35.2 26 37.8 24.5 41.2 24.2C40.5 28 37.7 30.8 32 30.8"
        stroke={goldColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Symmetrical deep forest botanical leaves */}
      <path
        d="M32 51V39.5M32 48C22 47.2 16 40.5 15.5 31C21.5 31.8 28.2 35.8 32 42.2M32 48C42 47.2 48 40.5 48.5 31C42.5 31.8 35.8 35.8 32 42.2"
        stroke={leafColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 42.2C24.8 38.5 20.5 32.2 20 23.5C25.4 25.4 29.8 30.2 32 36.2M32 42.2C39.2 38.5 43.5 32.2 44 23.5C38.6 25.4 34.2 30.2 32 36.2"
        stroke={leafColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Subtle organic SVG botanical contour backdrop for the Home hero and editorial banners
 */
export const BotanicalBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    aria-hidden="true"
  >
    {/* Warm morning sunlight wash */}
    <div
      className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-55"
      style={{
        background:
          'radial-gradient(circle, rgba(200,138,46,0.16) 0%, rgba(250,248,245,0) 70%)',
      }}
    />
    <div
      className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full opacity-50"
      style={{
        background:
          'radial-gradient(circle, rgba(27,59,43,0.1) 0%, rgba(250,248,245,0) 70%)',
      }}
    />

    {/* Delicate Western Ghats contour & botanical leaf line vectors */}
    <svg
      className="absolute top-0 right-0 w-[340px] sm:w-[460px] h-auto text-[#1B3B2B]/[0.06]"
      viewBox="0 0 420 420"
      fill="none"
    >
      <path
        d="M390 10C315 65 255 140 215 245C192 305 150 362 92 404"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M322 72C276 62 238 78 214 114C256 122 296 106 322 72Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M276 144C320 132 358 148 382 184C340 192 302 178 276 144Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M236 206C190 196 150 212 126 248C170 258 210 242 236 206Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M196 278C242 268 282 284 306 320C262 328 222 312 196 278Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="348" cy="48" r="24" stroke="#C88A2E" strokeOpacity="0.35" strokeWidth="1.2" />
    </svg>

    <svg
      className="absolute bottom-0 left-0 w-[280px] sm:w-[360px] h-auto text-[#C88A2E]/[0.09]"
      viewBox="0 0 360 220"
      fill="none"
    >
      <path
        d="M-20 190C60 150 120 175 190 138C250 106 300 118 355 82"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M-20 215C72 178 138 198 205 162C265 130 315 144 370 112"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 5"
      />
    </svg>
  </div>
);

/**
 * Subtle Indian traditional jaali & lotus lattice backdrop for Shop product listings
 */
export const TraditionalCatalogBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    aria-hidden="true"
  >
    <div
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #F6EFE1 0%, #FAF7F0 45%, #F4ECE0 100%)',
      }}
    />
    <svg className="absolute inset-0 w-full h-full text-[#C88A2E]/[0.08]" aria-hidden="true">
      <defs>
        <pattern
          id="indian-jaali-lattice"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 4 L60 32 L32 60 L4 32 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="32"
            cy="32"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M32 22 C35 27, 35 37, 32 42 C29 37, 29 27, 32 22 Z"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <path
            d="M22 32 C27 29, 37 29, 42 32 C37 35, 27 35, 22 32 Z"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity="0.35" />
          <circle cx="64" cy="0" r="3" fill="currentColor" fillOpacity="0.35" />
          <circle cx="0" cy="64" r="3" fill="currentColor" fillOpacity="0.35" />
          <circle cx="64" cy="64" r="3" fill="currentColor" fillOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#indian-jaali-lattice)" />
    </svg>
  </div>
);

