import React, { useMemo } from 'react';
import { getThemeColors } from '../utils/helpers';

interface BlobProps {
  score: number;
}

export const Blob: React.FC<BlobProps> = ({ score }) => {
  const colors = getThemeColors(score);
  
  // Interpolate shape and scale based on score
  // 0% - Squished puddle
  // 50% - Perfect circle
  // 100% - Bouncy elongated oval
  
  const blobStyle = useMemo(() => {
    let borderRadius;
    let scaleX = 1;
    let scaleY = 1;

    if (score <= 50) {
      // 0 to 50: Puddle -> Circle
      const t = score / 50; // 0 to 1
      // Puddle radius
      const r1 = 60 - (10 * t); // 60 -> 50
      const r2 = 40 + (10 * t); // 40 -> 50
      const r3 = 30 + (20 * t); // 30 -> 50
      const r4 = 70 - (20 * t); // 70 -> 50
      
      borderRadius = `${r1}% ${r2}% ${r3}% ${r4}% / ${r1}% ${r3}% ${r4}% ${r2}%`;
      
      // Scale: Squished (1.3, 0.6) -> Normal (1, 1)
      scaleX = 1.3 - (0.3 * t);
      scaleY = 0.6 + (0.4 * t);
      
    } else {
      // 50 to 100: Circle -> Bouncy Oval
      const t = (score - 50) / 50; // 0 to 1
      
      // Bouncy radius
      const r1 = 50 - (10 * t); // 50 -> 40
      const r2 = 50 + (10 * t); // 50 -> 60
      const r3 = 50 + (20 * t); // 50 -> 70
      const r4 = 50 - (20 * t); // 50 -> 30
      
      borderRadius = `${r1}% ${r2}% ${r3}% ${r4}% / ${r1}% ${r2}% ${r2}% ${r1}%`;
      
      // Scale: Normal (1, 1) -> Tall (0.9, 1.1)
      scaleX = 1 - (0.1 * t);
      scaleY = 1 + (0.1 * t);
    }

    return {
      backgroundColor: colors.bg,
      borderRadius: borderRadius,
      transform: `scale(${scaleX}, ${scaleY})`,
      transition: 'all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55)', // Elastic bounce
      boxShadow: `0 10px 25px -5px ${colors.bg}80` // Colored shadow
    };
  }, [score, colors]);

  // Face Expression Logic
  const getFace = () => {
    if (score < 30) return (
      <g transform="translate(100, 100)">
        {/* Sad Eyes */}
        <circle cx="-30" cy="-10" r="8" fill="#2D3436" />
        <circle cx="30" cy="-10" r="8" fill="#2D3436" />
        {/* Sad Mouth */}
        <path d="M-20 20 Q0 10 20 20" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    );
    if (score < 70) return (
      <g transform="translate(100, 100)">
        {/* Neutral Eyes */}
        <circle cx="-30" cy="-10" r="10" fill="#2D3436" />
        <circle cx="30" cy="-10" r="10" fill="#2D3436" />
        {/* Neutral Mouth */}
        <line x1="-15" y1="25" x2="15" y2="25" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" />
      </g>
    );
    return (
      <g transform="translate(100, 100)">
        {/* Happy Eyes */}
        <path d="M-40 -10 Q-30 -25 -20 -10" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M20 -10 Q30 -25 40 -10" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Happy Mouth */}
        <path d="M-25 20 Q0 45 25 20" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    );
  };

  return (
    <div className="w-64 h-64 flex items-center justify-center">
      <div 
        className="w-48 h-48 relative flex items-center justify-center"
        style={blobStyle}
      >
        <svg width="200" height="200" viewBox="0 0 200 200" className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {getFace()}
        </svg>
      </div>
    </div>
  );
};