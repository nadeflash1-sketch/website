'use client';

import { useEffect, useState } from 'react';

export default function ECGLine() {
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);
  const [blur, setBlur] = useState(0);

  useEffect(() => {
    // Wait for website to load, then fade out
    const handleLoad = () => {
      // Fade out after a short delay once loaded
      setTimeout(() => {
        setOpacity(0);
        setBlur(10);
        // Completely remove from DOM after fade
        setTimeout(() => {
          setVisible(false);
        }, 500);
      }, 500);
    };

    // Check if already loaded
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  if (!visible) return null;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-[5]"
      style={{ 
        opacity,
        filter: `blur(${blur}px)`,
        transition: 'opacity 0.5s ease-out, filter 0.5s ease-out' // MODIFIED: ~500ms fade
      }}
    >
      <svg
        width="800"
        height="150"
        viewBox="0 0 800 150"
        className="ecg-svg"
        preserveAspectRatio="xMidYMid meet"
        style={{ maxWidth: '90vw' }}
      >
        <defs>
          <filter id="ecg-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <style>{`
            .ecg-path {
              stroke: #00ff66; // MODIFIED: Green with subtle glow
              stroke-width: 2;
              fill: none;
              stroke-linecap: round;
              stroke-linejoin: round;
              stroke-dasharray: 800;
              stroke-dashoffset: 800;
              animation: ecg-scroll 3s linear infinite;
              filter: url(#ecg-glow);
            }
            
            @keyframes ecg-scroll {
              0% {
                stroke-dashoffset: 800;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }
          `}</style>
        </defs>
        <path
          className="ecg-path"
          d="M 0 75 
             L 100 75 
             L 110 40 
             L 120 75 
             L 130 110 
             L 140 75 
             L 240 75 
             L 250 40 
             L 260 75 
             L 270 110 
             L 280 75 
             L 380 75 
             L 390 40 
             L 400 75 
             L 410 110 
             L 420 75 
             L 520 75 
             L 530 40 
             L 540 75 
             L 550 110 
             L 560 75 
             L 660 75 
             L 670 40 
             L 680 75 
             L 690 110 
             L 700 75 
             L 800 75"
        />
      </svg>
    </div>
  );
}
