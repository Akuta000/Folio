
import React from 'react';

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  className: "w-16 h-16 mb-4 opacity-50"
};

export const CosmosIcon: React.FC = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2v20M2 12h20" />
  </svg>
);

export const StarIcon: React.FC = () => (
  <svg {...iconProps}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const SunIcon: React.FC = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
  </svg>
);

export const ClockIcon: React.FC = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export const PlaceIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
  </svg>
);

export const LightningIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

export const RippleIcon: React.FC = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" opacity="0.3" />
    <circle cx="12" cy="12" r="6" opacity="0.5" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const FallingStarIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M12 2L8 8l-6 1 4.5 4.5L5 20l7-4 7 4-1.5-6.5L22 9l-6-1z" />
    <line x1="12" y1="20" x2="12" y2="23" strokeDasharray="2,2" />
  </svg>
);

export const SkyMapIcon: React.FC = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

export const HandshakeIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
    <line x1="16" y1="8" x2="2" y2="22" />
    <line x1="17.5" y1="15" x2="9" y2="15" />
  </svg>
);
