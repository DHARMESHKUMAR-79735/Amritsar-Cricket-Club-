import React from 'react';

interface CricketBallIconProps {
  className?: string;
}

export const CricketBallIcon: React.FC<CricketBallIconProps> = ({ className = 'h-12 w-12' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="accLeatherGrad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="58%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#450A0A" />
        </radialGradient>
        <clipPath id="accBallClip">
          <circle cx="32" cy="32" r="28" />
        </clipPath>
      </defs>

      <circle cx="32" cy="32" r="28" fill="url(#accLeatherGrad)" />

      <g clipPath="url(#accBallClip)">
        <path
          d="M11 10C22 21 42 43 53 54"
          stroke="#450A0A"
          strokeWidth="5"
          strokeOpacity="0.65"
        />
        <path
          d="M10 14C20 24 40 44 50 54"
          stroke="#F4EBD0"
          strokeWidth="2"
          strokeDasharray="3.5 3"
          strokeLinecap="round"
        />
        <path
          d="M14 10C24 20 44 40 54 50"
          stroke="#F4EBD0"
          strokeWidth="2"
          strokeDasharray="3.5 3"
          strokeLinecap="round"
        />
        <ellipse
          cx="22"
          cy="20"
          rx="9"
          ry="5"
          transform="rotate(-32 22 20)"
          fill="#FFFFFF"
          fillOpacity="0.2"
        />
      </g>

      <circle cx="32" cy="32" r="27.5" stroke="#FCA5A5" strokeOpacity="0.22" strokeWidth="1" />
    </svg>
  );
};
