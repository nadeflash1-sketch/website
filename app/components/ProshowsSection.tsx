'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const proshows = [
  { id: 'dj', title: 'DJ Night', description: 'Energetic beats and music', icon: '🎵' },
  { id: 'band', title: 'Band Performance', description: 'Live musical experience', icon: '🎸' },
  { id: 'cultural', title: 'Cultural Night', description: 'Celebrating diversity', icon: '🎭' },
  { id: 'comedy', title: 'Comedy Show', description: 'Laughs and entertainment', icon: '🎪' },
  { id: 'dance', title: 'Dance Performance', description: 'Mesmerizing choreography', icon: '💃' },
];

export default function ProshowsSection() {
  const [activeIndex, setActiveIndex] = useState(2); // Start with middle card
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Swipe detection for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        nextShow();
      } else {
        prevShow();
      }
    }
  };

  const nextShow = () => {
    setActiveIndex((prev) => (prev + 1) % proshows.length);
  };

  const prevShow = () => {
    setActiveIndex((prev) => (prev - 1 + proshows.length) % proshows.length);
  };

  // Get position relative to active card (for stacking effect)
  const getCardPosition = (index: number) => {
    const diff = index - activeIndex;
    const wrappedDiff = ((diff + proshows.length + 2) % proshows.length) - 2;
    return wrappedDiff;
  };

  // Get transform and styles for each card based on its position
  const getCardStyles = (position: number) => {
    const baseScale = 1;
    const scaleDecrease = 0.15;
    const baseOpacity = 1;
    const opacityDecrease = 0.35;
    const xOffset = 180; // Horizontal spacing
    const zOffset = 50; // Depth effect

    const absPos = Math.abs(position);
    const scale = Math.max(0.6, baseScale - absPos * scaleDecrease);
    const opacity = Math.max(0.3, baseOpacity - absPos * opacityDecrease);
    const translateX = position * xOffset;
    const translateZ = -absPos * zOffset;
    const zIndex = 10 - absPos;

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) scale(${scale})`,
      opacity,
      zIndex,
    };
  };

  return (
    <section
      id="proshows"
      ref={ref}
      className="min-h-screen py-20 px-4 md:px-8 lg:px-16 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #0a1628 50%, #050505 100%)',
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-4xl md:text-5xl font-bold text-center mb-20 tracking-wide"
          style={{
            color: '#67e8f9',
            textShadow: '0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(34, 211, 238, 0.3)',
            fontFamily: 'var(--font-inter)',
            letterSpacing: '0.15em',
          }}
        >
          PROSHOWS & CULTURALS
        </motion.h2>

        {/* Carousel Container */}
        <div className="relative max-w-5xl mx-auto flex items-center justify-center" style={{ minHeight: '500px' }}>

          {/* Left Arrow */}
          <button
            onClick={prevShow}
            className="absolute left-4 md:left-24 top-1/2 -translate-y-1/2 z-30 text-white rounded-full p-2 hover:bg-white/10 transition-all duration-300"
            aria-label="Previous show"
          >
            <svg className="w-10 h-10 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>

          {/* Cards Container - Stacked Horizontally */}
          <div
            className="relative flex items-center justify-center w-full"
            style={{
              perspective: '1200px',
              perspectiveOrigin: 'center center',
            }}
          >
            <AnimatePresence mode="sync">
              {proshows.map((show, index) => {
                const position = getCardPosition(index);
                const styles = getCardStyles(position);
                const isActive = position === 0;

                // Only show cards within range of -2 to +2
                if (Math.abs(position) > 2) return null;

                return (
                  <motion.div
                    key={show.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      ...styles,
                      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
                    }}
                    className="absolute cursor-pointer"
                    onClick={() => setActiveIndex(index)}
                    style={{
                      width: isActive ? '320px' : '240px',
                      height: isActive ? '420px' : '320px',
                      ...styles,
                    }}
                  >
                    <div
                      className="w-full h-full rounded-2xl flex flex-col items-center justify-center gap-4 p-6 transition-all duration-500"
                      style={{
                        background: isActive
                          ? 'linear-gradient(145deg, rgba(10, 22, 40, 0.95) 0%, rgba(15, 35, 60, 0.9) 100%)'
                          : 'rgba(10, 22, 40, 0.7)',
                        border: isActive
                          ? '3px solid rgba(34, 211, 238, 0.7)'
                          : '2px solid rgba(34, 211, 238, 0.3)',
                        boxShadow: isActive
                          ? '0 0 40px rgba(34, 211, 238, 0.5), 0 0 80px rgba(34, 211, 238, 0.25), inset 0 0 40px rgba(34, 211, 238, 0.1)'
                          : '0 0 20px rgba(34, 211, 238, 0.2)',
                      }}
                    >
                      <div className={`${isActive ? 'text-6xl md:text-7xl' : 'text-4xl'} transition-all duration-500`}>
                        {show.icon}
                      </div>
                      <h3 className={`font-bold text-white text-center ${isActive ? 'text-2xl md:text-3xl' : 'text-lg'} transition-all duration-500`}>
                        {show.title}
                      </h3>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2, duration: 0.3 }}
                          className="text-white/80 text-center text-base md:text-lg"
                        >
                          {show.description}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextShow}
            className="absolute right-4 md:right-24 top-1/2 -translate-y-1/2 z-30 text-white rounded-full p-2 hover:bg-white/10 transition-all duration-300"
            aria-label="Next show"
          >
            <svg className="w-10 h-10 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
            </svg>
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {proshows.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full transition-all duration-300 ${index === activeIndex
                ? 'w-10 h-3 bg-cyan-400'
                : 'w-3 h-3 bg-white/40 hover:bg-white/70'
                }`}
              style={{
                boxShadow: index === activeIndex
                  ? '0 0 15px rgba(34, 211, 238, 0.6)'
                  : 'none'
              }}
              aria-label={`Go to ${proshows[index].title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

