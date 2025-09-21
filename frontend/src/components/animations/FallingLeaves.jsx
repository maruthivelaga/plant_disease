import React, { useEffect, useState } from 'react';

const FallingLeaves = () => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    // Generate random leaves
    const generateLeaves = () => {
      const leafCount = 15;
      const newLeaves = [];

      for (let i = 0; i < leafCount; i++) {
        newLeaves.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: 3 + Math.random() * 4, // 3-7 seconds
          animationDelay: Math.random() * 5, // 0-5 seconds delay
          size: 0.5 + Math.random() * 0.5, // 0.5-1 scale
          rotation: Math.random() * 360,
          leafType: Math.floor(Math.random() * 6), // 6 different leaf types
          opacity: 0.6 + Math.random() * 0.4 // 0.6-1 opacity
        });
      }

      setLeaves(newLeaves);
    };

    generateLeaves();
  }, []);

  const getLeafStyle = (leaf) => ({
    left: `${leaf.left}%`,
    animationDuration: `${leaf.animationDuration}s`,
    animationDelay: `${leaf.animationDelay}s`,
    transform: `scale(${leaf.size}) rotate(${leaf.rotation}deg)`,
    opacity: leaf.opacity,
  });

  const leafShapes = [
    // Maple leaf
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-amber-600">
      <path fill="currentColor" d="M12 2C11.5 2.5 11 3 10.5 3.5C10 4 9.5 4.5 9 5L9.5 6C10 6.5 10.5 7 11 7.5L10 8.5L9 9.5L8 10.5C7.5 11 7 11.5 6.5 12L5.5 11C5 10.5 4.5 10 4 9.5C3.5 9 3 8.5 2.5 8C3 8.5 3.5 9 4 9.5L5 10.5L6 11.5L7 12.5L8 13.5L9 14.5L10 15.5L11 16.5L12 17L13 16.5L14 15.5L15 14.5L16 13.5L17 12.5L18 11.5L19 10.5L20 9.5C20.5 9 21 8.5 21.5 8C21 8.5 20.5 9 20 9.5C19.5 10 19 10.5 18.5 11L17.5 12C17 11.5 16.5 11 16 10.5L15 9.5L14 8.5L13 7.5C13.5 7 14 6.5 14.5 6L15 5C14.5 4.5 14 4 13.5 3.5C13 3 12.5 2.5 12 2Z"/>
    </svg>,

    // Oak leaf  
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-green-600">
      <path fill="currentColor" d="M12 2L12.5 3.5C13 4.5 13.5 5.5 14 6.5C14.5 7.5 15 8.5 15.5 9.5C16 10.5 16.5 11.5 17 12.5C16.5 13 16 13.5 15.5 14C15 14.5 14.5 15 14 15.5C13.5 16 13 16.5 12.5 17C12 17.5 11.5 18 11 18.5C10.5 18 10 17.5 9.5 17C9 16.5 8.5 16 8 15.5C7.5 15 7 14.5 6.5 14C6 13.5 5.5 13 5 12.5C5.5 11.5 6 10.5 6.5 9.5C7 8.5 7.5 7.5 8 6.5C8.5 5.5 9 4.5 9.5 3.5L12 2Z"/>
    </svg>,

    // Birch leaf
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-yellow-600">
      <path fill="currentColor" d="M12 2C11 3 10 4 9 5C8.5 5.5 8 6 7.5 6.5C7 7 6.5 7.5 6 8C6.5 8.5 7 9 7.5 9.5C8 10 8.5 10.5 9 11L10 12L11 13L12 14L13 13L14 12L15 11C15.5 10.5 16 10 16.5 9.5C17 9 17.5 8.5 18 8C17.5 7.5 17 7 16.5 6.5C16 6 15.5 5.5 15 5C14 4 13 3 12 2Z"/>
    </svg>,

    // Willow leaf
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-lime-600">
      <path fill="currentColor" d="M12 2C11.5 3 11 4 10.5 5C10 6 9.5 7 9 8C8.5 9 8 10 7.5 11C7 12 6.5 13 6 14C6.5 14.5 7 15 7.5 15.5C8 16 8.5 16.5 9 17C9.5 17.5 10 18 10.5 18.5C11 19 11.5 19.5 12 20C12.5 19.5 13 19 13.5 18.5C14 18 14.5 17.5 15 17C15.5 16.5 16 16 16.5 15.5C17 15 17.5 14.5 18 14C17.5 13 17 12 16.5 11C16 10 15.5 9 15 8C14.5 7 14 6 13.5 5C13 4 12.5 3 12 2Z"/>
    </svg>,

    // Simple leaf
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-orange-600">
      <ellipse fill="currentColor" cx="12" cy="12" rx="8" ry="10"/>
      <line stroke="currentColor" strokeWidth="1" x1="12" y1="2" x2="12" y2="22"/>
    </svg>,

    // Heart leaf
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-red-600">
      <path fill="currentColor" d="M12 21C12 21 21 12 16 7C13 4 12 4 12 7C12 4 11 4 8 7C3 12 12 21 12 21Z"/>
    </svg>
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute -top-10 animate-fall"
          style={getLeafStyle(leaf)}
        >
          <div className="animate-sway">
            {leafShapes[leaf.leafType]}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FallingLeaves;
