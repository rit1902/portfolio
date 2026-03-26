import React from 'react';

// Ornate Rajput-style Arch with detailed carvings (Architectural)
export const HeritageArch = ({ color = "#d4af37", opacity = 1 }) => (
  <svg viewBox="0 0 400 600" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1.5">
      <path d="M50 600 V300 C50 150, 350 150, 350 300 V600" />
      <path d="M70 600 V320 C70 200, 330 200, 330 320 V600" />
      <path d="M100 320 Q120 280, 150 300 Q180 320, 200 300 Q220 280, 250 300 Q280 320, 300 320" />
      <path d="M200 150 V100 M180 120 L200 90 L220 120" />
    </g>
  </svg>
);

// Ornate Indian Temple Pillar (Architectural)
export const HeritagePillar = ({ color = "#d4af37", opacity = 1 }) => (
  <svg viewBox="0 0 100 600" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1.5">
      <rect x="25" y="550" width="50" height="30" />
      <rect x="35" y="150" width="30" height="400" />
      <path d="M35 200 H65 M35 300 H65 M35 400 H65 M35 500 H65" strokeWidth="0.5" strokeDasharray="2 2" />
      <path d="M20 150 Q50 100, 80 150 L70 180 H30 Z" />
      <circle cx="50" cy="120" r="10" />
    </g>
  </svg>
);

// High-detail Indian Lotus (Floral)
export const HeritageLotus = ({ color = "#d4af37", opacity = 1 }) => (
  <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1.5">
      <path d="M100 160 C 130 140, 160 100, 100 40 C 40 100, 70 140, 100 160 Z" />
      <path d="M100 160 C 140 140, 180 110, 140 70 C 120 90, 100 160, 100 160 Z" />
      <path d="M100 160 C 60 140, 20 110, 60 70 C 80 90, 100 160, 100 160 Z" />
      <path d="M100 160 C 170 170, 210 130, 170 90 C 150 110, 100 160, 100 160 Z" />
      <path d="M100 160 C 30 170, -10 130, 30 90 C 50 110, 100 160, 100 160 Z" />
      <ellipse cx="100" cy="175" rx="30" ry="8" />
    </g>
  </svg>
);

// Decorative Floral Motif (Marigold/Genda Style)
export const HeritageFloralMotif = ({ color = "#d4af37", opacity = 1 }) => (
  <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1.5">
      {[...Array(8)].map((_, i) => (
        <path key={i} d="M100 100 Q120 60, 100 20 Q80 60, 100 100" transform={`rotate(${i * 45} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="10" />
    </g>
  </svg>
);

// Patterned Inward Border for Navbar
export const HeritageInwardBorder = ({ color = "#d4af37", opacity = 0.5 }) => (
  <svg viewBox="0 0 1000 40" style={{ width: '100%', height: '40px', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1">
      {[...Array(25)].map((_, i) => (
        <path key={i} d={`M${i * 40} 0 Q${i * 40 + 20} 30, ${i * 40 + 40} 0`} />
      ))}
    </g>
  </svg>
);

// Corner Floral Accent for Cards
export const HeritageCornerFlower = ({ color = "#d4af37", opacity = 0.6 }) => (
  <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1">
      <path d="M100 0 L70 30 M100 0 L100 40 M100 0 L60 0" />
      <circle cx="85" cy="15" r="8" />
      <circle cx="70" cy="30" r="6" />
      <path d="M85 15 L95 25 M70 30 L80 40" />
    </g>
  </svg>
);

// Decorative Text Underline
export const HeritageTextUnderline = ({ color = "#d4af37", opacity = 0.6 }) => (
  <svg viewBox="0 0 200 20" style={{ width: '100%', height: '12px', opacity }}>
    <g fill="none" stroke={color} strokeWidth="1.5">
      <path d="M0 10 Q50 0, 100 10 T200 10" />
      <circle cx="100" cy="10" r="2" fill={color} />
    </g>
  </svg>
);

// Micro Badge Detail for tags
export const HeritageBadgeDetail = ({ color = "#d4af37", opacity = 0.8 }) => (
  <svg viewBox="0 0 40 40" style={{ width: '24px', height: '24px', opacity, display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }}>
    <g fill="none" stroke={color} strokeWidth="1">
      <rect x="5" y="5" width="30" height="30" transform="rotate(45 20 20)" />
      <circle cx="20" cy="20" r="5" />
    </g>
  </svg>
);

// NEW: Micro Decorative Detail for buttons/links
export const HeritageButtonDetail = ({ color = "#d4af37", opacity = 0.5 }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%', opacity }}>
    <g fill="none" stroke={color} strokeWidth="0.5">
      <path d="M0 0 L100 100 M100 0 L0 100" opacity="0.2" />
      <circle cx="50" cy="50" r="40" strokeDasharray="2 2" />
      <path d="M50 10 V90 M10 50 H90" strokeOpacity="0.3" />
    </g>
  </svg>
);
