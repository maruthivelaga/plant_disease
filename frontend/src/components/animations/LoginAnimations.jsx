import React from 'react';

// Animated tractor
export const AnimatedTractor = () => {
  return (
    <div className="absolute bottom-20 left-0 animate-float">
      <svg width="60" height="40" viewBox="0 0 60 40" className="text-amber-600">
        {/* Tractor body */}
        <rect x="15" y="15" width="25" height="15" fill="currentColor" rx="2" />

        {/* Tractor cabin */}
        <rect x="25" y="8" width="15" height="12" fill="currentColor" rx="1" />

        {/* Front wheel */}
        <circle cx="45" cy="25" r="6" fill="#333" />
        <circle cx="45" cy="25" r="4" fill="#666" />

        {/* Rear wheel */}
        <circle cx="20" cy="25" r="8" fill="#333" />
        <circle cx="20" cy="25" r="6" fill="#666" />

        {/* Exhaust */}
        <rect x="12" y="12" width="2" height="8" fill="#444" />
        <ellipse cx="13" cy="10" rx="3" ry="2" fill="#DDD" opacity="0.6" />
      </svg>
    </div>
  );
};

// Animated sun
export const AnimatedSun = () => {
  return (
    <div className="absolute top-10 right-10">
      <svg width="80" height="80" viewBox="0 0 80 80" className="animate-spin" style={{ animationDuration: '20s' }}>
        {/* Sun rays */}
        <g className="text-yellow-400">
          <line x1="40" y1="5" x2="40" y2="15" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="65" x2="40" y2="75" stroke="currentColor" strokeWidth="2" />
          <line x1="5" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="2" />
          <line x1="65" y1="40" x2="75" y2="40" stroke="currentColor" strokeWidth="2" />
          <line x1="16.16" y1="16.16" x2="22.73" y2="22.73" stroke="currentColor" strokeWidth="2" />
          <line x1="57.27" y1="57.27" x2="63.84" y2="63.84" stroke="currentColor" strokeWidth="2" />
          <line x1="16.16" y1="63.84" x2="22.73" y2="57.27" stroke="currentColor" strokeWidth="2" />
          <line x1="57.27" y1="22.73" x2="63.84" y2="16.16" stroke="currentColor" strokeWidth="2" />
        </g>

        {/* Sun face */}
        <circle cx="40" cy="40" r="20" fill="#FEF08A" />
        <circle cx="33" cy="35" r="2" fill="#F59E0B" />
        <circle cx="47" cy="35" r="2" fill="#F59E0B" />
        <path d="M 32 45 Q 40 52 48 45" stroke="#F59E0B" strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
};

// Floating clouds
export const FloatingClouds = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-20 left-20 animate-float" style={{ animationDelay: '0s', animationDuration: '6s' }}>
        <svg width="60" height="30" viewBox="0 0 60 30" className="text-white opacity-80">
          <ellipse cx="15" cy="20" rx="15" ry="10" fill="currentColor" />
          <ellipse cx="30" cy="15" rx="18" ry="12" fill="currentColor" />
          <ellipse cx="45" cy="20" rx="12" ry="8" fill="currentColor" />
        </svg>
      </div>

      <div className="absolute top-32 right-32 animate-float" style={{ animationDelay: '2s', animationDuration: '8s' }}>
        <svg width="80" height="40" viewBox="0 0 80 40" className="text-white opacity-70">
          <ellipse cx="20" cy="25" rx="20" ry="15" fill="currentColor" />
          <ellipse cx="45" cy="20" rx="22" ry="16" fill="currentColor" />
          <ellipse cx="65" cy="25" rx="15" ry="12" fill="currentColor" />
        </svg>
      </div>

      <div className="absolute top-40 left-1/3 animate-float" style={{ animationDelay: '4s', animationDuration: '7s' }}>
        <svg width="50" height="25" viewBox="0 0 50 25" className="text-white opacity-90">
          <ellipse cx="12" cy="18" rx="12" ry="8" fill="currentColor" />
          <ellipse cx="25" cy="15" rx="15" ry="10" fill="currentColor" />
          <ellipse cx="38" cy="18" rx="10" ry="7" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
};

// Rolling hills background
export const RollingHills = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0">
      <svg width="100%" height="200" viewBox="0 0 1200 200" className="text-green-400">
        {/* Background hills */}
        <path
          d="M0,200 L0,100 Q300,80 600,100 T1200,120 L1200,200 Z"
          fill="currentColor"
          opacity="0.6"
        />

        {/* Middle hills */}
        <path
          d="M0,200 L0,130 Q200,110 400,120 T800,140 Q1000,135 1200,150 L1200,200 Z"
          fill="currentColor"
          opacity="0.8"
        />

        {/* Foreground hills */}
        <path
          d="M0,200 L0,160 Q150,150 300,155 T600,165 Q900,160 1200,170 L1200,200 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};

// Windmill animation
export const AnimatedWindmill = () => {
  return (
    <div className="absolute top-1/2 left-20 transform -translate-y-1/2">
      <svg width="40" height="80" viewBox="0 0 40 80" className="text-gray-600">
        {/* Windmill tower */}
        <rect x="18" y="30" width="4" height="50" fill="currentColor" />

        {/* Windmill base */}
        <rect x="15" y="75" width="10" height="5" fill="currentColor" />

        {/* Windmill blades */}
        <g className="origin-center animate-spin" style={{ transformOrigin: '20px 30px', animationDuration: '3s' }}>
          <rect x="19" y="10" width="2" height="20" fill="currentColor" />
          <rect x="10" y="29" width="20" height="2" fill="currentColor" />
          <rect x="19" y="30" width="2" height="20" fill="currentColor" />
        </g>

        {/* Center hub */}
        <circle cx="20" cy="30" r="3" fill="currentColor" />
      </svg>
    </div>
  );
};
