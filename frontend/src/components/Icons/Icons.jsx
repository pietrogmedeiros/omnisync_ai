import React from 'react';

export const RocketIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 2L13.09 8.26L22 9L13.09 15.74L12 22L10.91 15.74L2 9L10.91 8.26L12 2Z" 
      fill={color}
    />
    <path 
      d="M12 2C12 2 15 5 15 9.5C15 13 12 16 12 16C12 16 9 13 9 9.5C9 5 12 2 12 2Z" 
      fill={color} 
      fillOpacity="0.7"
    />
  </svg>
);

export const TargetIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="6" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="2" fill={color}/>
    <path d="M12 2L14 6L12 10L10 6L12 2Z" fill={color}/>
  </svg>
);

export const ChartIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="16" width="4" height="6" fill={color}/>
    <rect x="10" y="12" width="4" height="10" fill={color}/>
    <rect x="17" y="8" width="4" height="14" fill={color}/>
    <path d="M3 6L9 12L13 8L21 16" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="3" cy="6" r="2" fill={color}/>
    <circle cx="9" cy="12" r="2" fill={color}/>
    <circle cx="13" cy="8" r="2" fill={color}/>
    <circle cx="21" cy="16" r="2" fill={color}/>
  </svg>
);

export const LightningIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M13 2L3 14H12L11 22L21 10H12L13 2Z" 
      fill={color}
    />
  </svg>
);

export const HomeIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 2L2 7L12 12L22 7L12 2Z" 
      fill={color}
    />
    <path 
      d="M2 17L12 22L22 17" 
      stroke={color} 
      strokeWidth="2" 
      fill="none"
    />
    <path 
      d="M2 12L12 17L22 12" 
      stroke={color} 
      strokeWidth="2" 
      fill="none"
    />
  </svg>
);

export const OptimizeIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 2L15 9H22L17 14L19 22L12 18L5 22L7 14L2 9H9L12 2Z" 
      fill={color}
    />
  </svg>
);

export const InfoIcon = ({ size = 24, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none"/>
    <line x1="12" y1="16" x2="12" y2="12" stroke={color} strokeWidth="2"/>
    <circle cx="12" cy="8" r="1" fill={color}/>
  </svg>
);

export const ShoppingIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M19 7H16V6C16 3.79 14.21 2 12 2C9.79 2 8 3.79 8 3.79V7H5C4.45 7 4 7.45 4 8V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V8C20 7.45 19.55 7 19 7ZM10 7V6C10 4.9 10.9 4 12 4C13.1 4 14 4.9 14 6V7H10Z" 
      fill={color}
    />
    <circle cx="9" cy="14" r="1" fill="white"/>
    <circle cx="15" cy="14" r="1" fill="white"/>
  </svg>
);

export const TechIcon = ({ size = 24, color = "#3498db" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke={color} strokeWidth="2" fill="none"/>
    <rect x="4" y="6" width="16" height="12" fill={color} fillOpacity="0.1"/>
    <circle cx="6" cy="8" r="1" fill={color}/>
    <circle cx="9" cy="8" r="1" fill={color}/>
    <circle cx="12" cy="8" r="1" fill={color}/>
    <rect x="6" y="11" width="8" height="1" fill={color}/>
    <rect x="6" y="13" width="12" height="1" fill={color}/>
    <rect x="6" y="15" width="6" height="1" fill={color}/>
  </svg>
);
