import React from 'react';

const TreeBackground = ({ className = '' }) => {
  return (
    <div className={`fixed right-0 bottom-0 pointer-events-none z-0 ${className}`}>
      <svg
        width="300"
        height="400"
        viewBox="0 0 300 400"
        className="opacity-20 text-green-800"
        fill="currentColor"
      >
        {/* Tree trunk */}
        <rect x="140" y="280" width="20" height="120" fill="#8B4513" />

        {/* Tree roots */}
        <ellipse cx="150" cy="390" rx="40" ry="10" fill="#654321" opacity="0.6" />

        {/* Main tree crown */}
        <ellipse cx="150" cy="200" rx="80" ry="100" fill="currentColor" />

        {/* Additional tree layers for depth */}
        <ellipse cx="130" cy="180" rx="60" ry="80" fill="currentColor" opacity="0.8" />
        <ellipse cx="170" cy="220" rx="65" ry="85" fill="currentColor" opacity="0.7" />
        <ellipse cx="150" cy="160" rx="50" ry="70" fill="currentColor" opacity="0.9" />

        {/* Tree details */}
        <ellipse cx="120" cy="220" rx="25" ry="35" fill="currentColor" opacity="0.6" />
        <ellipse cx="180" cy="200" rx="30" ry="40" fill="currentColor" opacity="0.6" />
        <ellipse cx="150" cy="140" rx="20" ry="30" fill="currentColor" opacity="0.8" />

        {/* Small branches */}
        <line x1="100" y1="200" x2="80" y2="190" stroke="#4A5D23" strokeWidth="3" />
        <line x1="200" y1="180" x2="220" y2="170" stroke="#4A5D23" strokeWidth="3" />
        <line x1="110" y1="160" x2="90" y2="150" stroke="#4A5D23" strokeWidth="2" />
        <line x1="190" y1="160" x2="210" y2="150" stroke="#4A5D23" strokeWidth="2" />
      </svg>

      {/* Ground grass */}
      <div className="absolute bottom-0 right-0 w-80 h-20 opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 320 80">
          {/* Grass blades */}
          {Array.from({ length: 40 }, (_, i) => (
            <line
              key={i}
              x1={i * 8}
              y1={80}
              x2={i * 8 + Math.random() * 4 - 2}
              y2={60 - Math.random() * 20}
              stroke="#4ADE80"
              strokeWidth="1.5"
              opacity={0.6 + Math.random() * 0.4}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export default TreeBackground;
