import React from 'react';

interface EduCareTechIconProps {
  className?: string;
}

export const EduCareTechIcon: React.FC<EduCareTechIconProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Outer Circle Ring with a gap for the diagonal arrow */}
      <circle 
        cx="50" 
        cy="50" 
        r="42" 
        stroke="currentColor" 
        strokeWidth="6.5" 
        fill="none" 
        strokeDasharray="210 50" 
        strokeLinecap="round" 
        transform="rotate(-110 50 50)" 
      />

      {/* Open Book: Representing Education & Knowledge */}
      {/* Left Page (White filled background for contrast, custom border) */}
      <path 
        d="M 46,28 C 37,28 32,31 27,33 L 27,51 C 32,49 37,46 46,46 Z" 
        fill="#ffffff" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Right Page (White filled background for contrast, custom border) */}
      <path 
        d="M 54,28 C 63,28 68,31 73,33 L 73,51 C 68,49 63,46 54,46 Z" 
        fill="#ffffff" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Accent study lines inside Left Page */}
      <line x1="32" y1="36" x2="41" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="41" x2="39" y2="41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

      {/* Vibrant Success Checkmark in Right Page */}
      <path 
        d="M 58,37 L 61.5,40.5 L 68,33.5" 
        stroke="#10b981" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />

      {/* Dynamic Growth Arrow (Tech & Progress) */}
      <path 
        d="M 33,68 C 45,56 60,40 82,18" 
        stroke="currentColor" 
        strokeWidth="6.5" 
        strokeLinecap="round" 
      />
      
      {/* Arrowhead */}
      <path 
        d="M 68,17 L 83,17 L 83,32" 
        stroke="currentColor" 
        strokeWidth="6.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="currentColor"
      />

      {/* Organic Swoosh bottom-loop (Care & Well-being connection) */}
      <path 
        d="M 40,62 C 30,72 32,84 46,85 C 60,86 66,73 59,60 C 52,47 38,51 34,61 C 30,71 36,77 44,79" 
        stroke="currentColor" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />
    </svg>
  );
};
