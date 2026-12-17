import React from 'react';
import { CropKey } from '../types';

export type QuickActionIconId =
  | 'insects'
  | 'disease'
  | 'fertilizer'
  | 'seeds'
  | 'traps'
  | 'offers';

interface CropIconProps {
  crop: Exclude<CropKey, 'all'>;
  className?: string;
}

export const CROP_CARD_THEMES: Record<
  Exclude<CropKey, 'all'>,
  { circleBg: string; ringBorder: string; accentGlow: string }
> = {
  grapes: {
    circleBg: 'bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#DDD6FE]',
    ringBorder: 'border-[#C4B5FD] group-hover:border-[#6D28D9]',
    accentGlow: 'bg-[#7C3AED]/10',
  },
  onion: {
    circleBg: 'bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]',
    ringBorder: 'border-[#FDA4AF] group-hover:border-[#BE185D]',
    accentGlow: 'bg-[#DB2777]/10',
  },
  tomato: {
    circleBg: 'bg-gradient-to-br from-[#FEF2F2] via-[#FEE2E2] to-[#FFEDD5]',
    ringBorder: 'border-[#FCA5A5] group-hover:border-[#DC2626]',
    accentGlow: 'bg-[#DC2626]/10',
  },
  cotton: {
    circleBg: 'bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#FEF3C7]/60',
    ringBorder: 'border-[#BAE6FD] group-hover:border-[#0284C7]',
    accentGlow: 'bg-[#0284C7]/10',
  },
  soybean: {
    circleBg: 'bg-gradient-to-br from-[#F7FEE7] via-[#ECFCCB] to-[#D9F99D]',
    ringBorder: 'border-[#BEF264] group-hover:border-[#4D7C0F]',
    accentGlow: 'bg-[#65A30D]/12',
  },
  sugarcane: {
    circleBg: 'bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5] to-[#FEF9C3]/75',
    ringBorder: 'border-[#6EE7B7] group-hover:border-[#15803D]',
    accentGlow: 'bg-[#16A34A]/10',
  },
  pomegranate: {
    circleBg: 'bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E6] to-[#FDE68A]/65',
    ringBorder: 'border-[#FCA5A5] group-hover:border-[#B91C1C]',
    accentGlow: 'bg-[#B91C1C]/10',
  },
};

export const CropIcon: React.FC<CropIconProps> = ({ crop, className = 'w-11 h-11' }) => {
  switch (crop) {
    case 'grapes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Vine branch & curled tendril */}
          <path
            d="M24 6C24 9.5 22 12 19 13.5M24 8C27 6 30 7 31 9.5"
            stroke="#3F6212"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M19 12C15 11.5 13 9 14.5 7C16 5.5 19.5 7 19 12Z"
            fill="#4D7C0F"
            stroke="#365314"
            strokeWidth="1"
          />
          <path
            d="M25 10C28 7 34 7.5 35 12C31.5 13 27 12.5 25 10Z"
            fill="#65A30D"
            stroke="#365314"
            strokeWidth="1"
          />
          {/* Glossy grape cluster */}
          <circle cx="18" cy="18.5" r="4.3" fill="#6D28D9" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="26" cy="18.5" r="4.3" fill="#7C3AED" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="31" cy="23.5" r="4.1" fill="#6D28D9" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="14.5" cy="24" r="4.1" fill="#5B21B6" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="22.5" cy="24.5" r="4.4" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="18" cy="30.5" r="4.1" fill="#6D28D9" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="26.5" cy="30.5" r="4.1" fill="#7C3AED" stroke="#4C1D95" strokeWidth="0.9" />
          <circle cx="22.5" cy="36.2" r="3.8" fill="#5B21B6" stroke="#4C1D95" strokeWidth="0.9" />
          {/* Specular highlights */}
          <circle cx="16.7" cy="17.2" r="1.1" fill="#DDD6FE" />
          <circle cx="24.7" cy="17.2" r="1.1" fill="#EDE9FE" />
          <circle cx="21.2" cy="23.2" r="1.2" fill="#EDE9FE" />
          <circle cx="16.8" cy="29.3" r="1" fill="#DDD6FE" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Green onion shoots */}
          <path
            d="M24 6V14.5M20.5 8.5L23.2 14.5M27.5 8.5L24.8 14.5"
            stroke="#15803D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Plump Nashik red onion body */}
          <path
            d="M24 14C17.2 18 12 22.8 12 29.2C12 35.4 17.2 39.2 24 39.2C30.8 39.2 36 35.4 36 29.2C36 22.8 30.8 18 24 14Z"
            fill="#9D174D"
            stroke="#831843"
            strokeWidth="1.2"
          />
          {/* Inner glossy pink ribs */}
          <path
            d="M24 14.8C19 18.8 15.8 23.4 15.8 29.2C15.8 34.4 19.2 38 24 38.8C28.8 38 32.2 34.4 32.2 29.2C32.2 23.4 29 18.8 24 14.8Z"
            fill="#BE185D"
          />
          <path
            d="M24 15.4C21.2 19.8 20.2 24.4 20.2 29.4C20.2 34 21.6 37.5 24 38.6C26.4 37.5 27.8 34 27.8 29.4C27.8 24.4 26.8 19.8 24 15.4Z"
            fill="#EC4899"
            fillOpacity="0.55"
          />
          <path
            d="M17 24C16.2 27 16.4 31 18.2 34.2"
            stroke="#FBCFE8"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Tiny root hairs */}
          <path
            d="M21 39.4L19.5 42.2M24 39.5V43M27 39.4L28.5 42.2"
            stroke="#92400E"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Vine stem */}
          <path d="M24 7.5V14" stroke="#166534" strokeWidth="2.6" strokeLinecap="round" />
          {/* Ripe tomato body */}
          <ellipse cx="24" cy="27.5" rx="14" ry="12.5" fill="#DC2626" stroke="#991B1B" strokeWidth="1.2" />
          <ellipse cx="22.5" cy="26.5" rx="10.5" ry="9.5" fill="#EF4444" fillOpacity="0.65" />
          {/* Glossy shine */}
          <path
            d="M15.5 22.5C16.5 19.8 19 18.5 21 18.2"
            stroke="#FEE2E2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="25.5" r="1.1" fill="#FEE2E2" />
          {/* Star calyx crown */}
          <path
            d="M24 14C20.5 11.5 15.5 12 13.5 15C17 15.2 20.5 15.5 24 14ZM24 14C27.5 11.5 32.5 12 34.5 15C31 15.2 27.5 15.5 24 14ZM24 14C22.5 17 20 19.5 17.5 20.5C20.5 18.8 22.5 17 24 14ZM24 14C25.5 17 28 19.5 30.5 20.5C27.5 18.8 25.5 17 24 14Z"
            fill="#15803D"
            stroke="#14532D"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cotton':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Woody stalk & green bracts */}
          <path d="M24 41V31" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M13.5 28.5C15.5 34.5 32.5 34.5 34.5 28.5L24 32L13.5 28.5Z"
            fill="#4D7C0F"
            stroke="#365314"
            strokeWidth="1"
          />
          <path d="M16 26L20 32.5M32 26L28 32.5" stroke="#365314" strokeWidth="1.4" strokeLinecap="round" />
          {/* Fluffy white cotton bolls */}
          <circle cx="16.8" cy="23.5" r="7.2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.3" />
          <circle cx="31.2" cy="23.5" r="7.2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.3" />
          <circle cx="24" cy="15.8" r="7.8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
          <path
            d="M20.5 15.5C21.5 13.5 24 12.8 26.2 13.5"
            stroke="#E2E8F0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Subtle boll crease */}
          <path d="M24 18V26M19 23.5L24 26L29 23.5" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'soybean':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Background leaf */}
          <path
            d="M14 21C10 15 11 9.5 17 8.5C21.5 12 21 17.5 16.5 21.5L14 21Z"
            fill="#15803D"
            stroke="#14532D"
            strokeWidth="1"
          />
          {/* Plump green soybean pod */}
          <path
            d="M10.5 33.5C14.5 21.5 25 12 37.5 10.5C36 22.5 26.5 33.5 14.5 37.5C12.2 38.2 9.8 36 10.5 33.5Z"
            fill="#65A30D"
            stroke="#365314"
            strokeWidth="1.3"
          />
          {/* Golden beans inside */}
          <circle cx="18.2" cy="30.2" r="3.6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="24.5" cy="24" r="3.7" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="30.6" cy="17.8" r="3.4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          {/* Shine on beans */}
          <circle cx="17.2" cy="29.1" r="0.9" fill="#FFFFFF" />
          <circle cx="23.5" cy="22.9" r="0.9" fill="#FFFFFF" />
          <circle cx="29.6" cy="16.8" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case 'sugarcane':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Twin jointed sugarcane stalks */}
          <path d="M16 40L24 10" stroke="#65A30D" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M26.5 40L32.5 14" stroke="#84CC16" strokeWidth="4.4" strokeLinecap="round" />
          {/* Cane node rings */}
          <path
            d="M16.5 33.5L21 34.8M18.2 26.5L22.7 27.8M20 19.5L24.5 20.8M27.3 33L31 34M29 25L32.7 26"
            stroke="#365314"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Lush arching cane leaves */}
          <path
            d="M24 10C28.5 7 35 8.5 38 13M24 10C19.5 6 13.5 7 10.5 11.5M32.5 14C36 12.5 39.5 14.5 41 18"
            stroke="#15803D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'pomegranate':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Royal calyx crown */}
          <path
            d="M19.5 10.5L21.5 14.5H26.5L28.5 10.5L26 12.5L24 9.5L22 12.5L19.5 10.5Z"
            fill="#991B1B"
            stroke="#7F1D1D"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* Crimson orb */}
          <circle cx="24" cy="27" r="13.2" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
          <circle cx="22" cy="25.5" r="10" fill="#DC2626" fillOpacity="0.55" />
          {/* Exposed ruby arils window */}
          <path
            d="M24 23C27.5 23.5 30.8 25.8 31.8 29.2C29.2 32.8 25.5 34.4 22 33.8C21.2 30 21.8 26 24 23Z"
            fill="#FEF2F2"
            stroke="#FCA5A5"
            strokeWidth="0.9"
          />
          <circle cx="25.2" cy="26.5" r="1.5" fill="#991B1B" />
          <circle cx="28.3" cy="28.5" r="1.5" fill="#B91C1C" />
          <circle cx="24.8" cy="30.6" r="1.5" fill="#DC2626" />
          <circle cx="27.5" cy="31.5" r="1.3" fill="#991B1B" />
          {/* Shine */}
          <path
            d="M15.8 22.5C16.8 20 18.8 18.4 20.8 18"
            stroke="#FECACA"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

export const ACTION_TILE_STYLES: Record<
  QuickActionIconId,
  { cardBg: string; iconFrameBg: string; subtitleColor: string }
> = {
  insects: {
    cardBg: 'bg-gradient-to-br from-[#FFF5F5] via-[#FEF2F2] to-[#FFE4E6] border-[#FECACA]',
    iconFrameBg: 'bg-gradient-to-br from-[#DC2626] to-[#991B1B] ring-2 ring-white/80',
    subtitleColor: 'text-[#991B1B]',
  },
  disease: {
    cardBg: 'bg-gradient-to-br from-[#FFFDF2] via-[#FFFBEB] to-[#FEF3C7] border-[#FDE68A]',
    iconFrameBg: 'bg-gradient-to-br from-[#D97706] to-[#92400E] ring-2 ring-white/80',
    subtitleColor: 'text-[#92400E]',
  },
  fertilizer: {
    cardBg: 'bg-gradient-to-br from-[#F2FBF5] via-[#ECFDF5] to-[#D1FAE5] border-[#A7F3D0]',
    iconFrameBg: 'bg-gradient-to-br from-[#1B3B2B] to-[#0F291E] ring-2 ring-[#E5B769]/60',
    subtitleColor: 'text-[#166534]',
  },
  seeds: {
    cardBg: 'bg-gradient-to-br from-[#FEFCE8] via-[#FEF9C3]/80 to-[#FDE68A]/55 border-[#FCD34D]',
    iconFrameBg: 'bg-gradient-to-br from-[#B45309] to-[#78350F] ring-2 ring-white/80',
    subtitleColor: 'text-[#854D0E]',
  },
  traps: {
    cardBg: 'bg-gradient-to-br from-[#F0F7FF] via-[#EFF6FF] to-[#DBEAFE] border-[#BFDBFE]',
    iconFrameBg: 'bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] ring-2 ring-white/80',
    subtitleColor: 'text-[#1E40AF]',
  },
  offers: {
    cardBg: 'bg-gradient-to-br from-[#FFF5F9] via-[#FDF2F8] to-[#FCE7F3] border-[#FBCFE8]',
    iconFrameBg: 'bg-gradient-to-br from-[#BE185D] to-[#831843] ring-2 ring-white/80',
    subtitleColor: 'text-[#9D174D]',
  },
};

export const ActionVectorIcon: React.FC<{
  action: QuickActionIconId;
  className?: string;
}> = ({ action, className = 'w-9 h-9' }) => {
  switch (action) {
    case 'insects':
      return (
        /* Detailed crop-shield + beetle/caterpillar vector */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 5L32 9.5V19.5C32 27 26.8 32.8 20 35.5C13.2 32.8 8 27 8 19.5V9.5L20 5Z"
            fill="#FEF2F2"
            fillOpacity="0.18"
            stroke="#FDE68A"
            strokeWidth="1.6"
          />
          {/* Insect body inside protective ring */}
          <ellipse cx="20" cy="21" rx="5.2" ry="6.6" fill="#FEE2E2" />
          <circle cx="20" cy="14" r="3" fill="#FCA5A5" />
          {/* Antennae & legs */}
          <path
            d="M18 11.5L15.5 9M22 11.5L24.5 9M14.8 18L11.5 16.5M25.2 18L28.5 16.5M14.5 21.5H11M25.5 21.5H29M15 25L12 27M25 25L28 27"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Clean slash / barrier line */}
          <path d="M12.5 28L27.5 13" stroke="#E5B769" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'disease':
      return (
        /* Leaf curl & pruning cutter / magnifying spot care vector */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Crop leaf */}
          <path
            d="M9 28C9.5 16.5 18 9 30 9C29.5 20.5 22 29 11 30.5L9 28Z"
            fill="#FEF3C7"
            fillOpacity="0.92"
          />
          <path d="M9.5 31L23 17" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          {/* Pruning cutter / treatment cross */}
          <circle cx="26.5" cy="26.5" r="7.5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.6" />
          <path
            d="M26.5 22.8V30.2M22.8 26.5H30.2"
            stroke="#B45309"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'fertilizer':
      return (
        /* Cultivated farm field rows (सऱ्या) + sprouting plant & compost */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Sprout */}
          <path d="M20 22V12" stroke="#E5B769" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M20 14C15.5 14 12.5 11.5 12.5 8C16.5 8 19.5 10.5 20 14Z"
            fill="#86EFAC"
          />
          <path
            d="M20 15.5C24.5 15.5 27.5 13 27.5 9.5C23.5 9.5 20.5 12 20 15.5Z"
            fill="#4ADE80"
          />
          {/* Rich ploughed soil furrow rows */}
          <path
            d="M6.5 25.5C11 23 15.5 23 20 25.5C24.5 28 29 28 33.5 25.5"
            stroke="#E5B769"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M8.5 30.5C12.5 28.5 16.5 28.5 20.5 30.5C24.5 32.5 28 32.5 32 30.5"
            stroke="#BBF7D0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="21" r="1.4" fill="#E5B769" />
          <circle cx="26" cy="21" r="1.4" fill="#E5B769" />
        </svg>
      );
    case 'seeds':
      return (
        /* Non-GMO Desi Seed DNA helix + pure grain sprout */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* DNA strand on left */}
          <path
            d="M11 9C16 12.5 16 17.5 11 21C6 24.5 6 29.5 11 33M19 9C14 12.5 14 17.5 19 21C24 24.5 24 29.5 19 33"
            stroke="#FDE68A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M12.5 14.5H17.5M12.5 27.5H17.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          {/* Healthy sprouting desi seed on right */}
          <path
            d="M27.5 16C24.2 19 23.8 24.5 27.5 28C31.2 24.5 30.8 19 27.5 16Z"
            fill="#FEF08A"
          />
          <path
            d="M27.5 16C27.5 11.5 30.5 9 34 9C33.8 12.5 31 15.5 27.5 16Z"
            fill="#86EFAC"
          />
          <circle cx="27.5" cy="23.5" r="1.2" fill="#92400E" />
        </svg>
      );
    case 'traps':
      return (
        /* Sticky trap + pest tracking target/crosshair (track) */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          {/* Hanging hook */}
          <path d="M20 6V10" stroke="#DBEAFE" strokeWidth="2" strokeLinecap="round" />
          {/* Bright yellow sticky board */}
          <rect
            x="11.5"
            y="10"
            width="17"
            height="22"
            rx="3"
            fill="#FACC15"
            stroke="#FEF08A"
            strokeWidth="1.5"
          />
          {/* Target track reticle */}
          <circle cx="20" cy="21" r="5.5" stroke="#1E3A8A" strokeWidth="1.7" />
          <path
            d="M20 13.5V16.5M20 25.5V28.5M13 21H16M24 21H27"
            stroke="#1E3A8A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="20" cy="21" r="1.8" fill="#DC2626" />
        </svg>
      );
    case 'offers':
      return (
        /* Farmer deal rupee tag + sunlit rays */
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 6L22.8 10.2L27.8 9.2L28.8 14.2L33.5 16.5L31.5 21.2L34 25.8L29.5 28.2L29 33.2L24 32.5L20 36L16 32.5L11 33.2L10.5 28.2L6 25.8L8.5 21.2L6.5 16.5L11.2 14.2L12.2 9.2L17.2 10.2L20 6Z"
            fill="#FCE7F3"
            fillOpacity="0.25"
            stroke="#FDE68A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Crisp ₹ / % emblem */}
          <path
            d="M15.5 15H24.5M15.5 19H24.5M18 15C20.5 15 21.8 16.5 21.8 19C21.8 21.2 19.5 22.8 16 22.8L22.8 29"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
