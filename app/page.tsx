'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import ECGLine from './components/ECGLine';
import ParticleBrain from './components/ParticleBrain';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import ProshowsSection from './components/ProshowsSection';
import RegistrationSection from './components/RegistrationSection';
import ContactSection from './components/ContactSection';
import TopNavigation from './components/TopNavigation';

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const [scrollFactor, setScrollFactor] = useState(0);

  // Transform scroll progress to opacity and y position
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  // Track scroll progress for particle behavior
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // Map scroll progress: 0-0.3 for initial, then continue for falling effect
    setScrollFactor(latest);
  });

  return (
    <main className="min-h-screen text-white overflow-x-hidden" style={{ backgroundColor: '#050505' }}>
      {/* TOP NAVIGATION BAR */}
      <TopNavigation />

      {/* HERO SECTION */}
      <motion.section
        id="home"
        ref={heroRef}
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative h-screen flex flex-col items-center justify-center text-center"
      >
        {/* Particle Brain Background - Layer 1 (behind everything) */}
        <ParticleBrain scrollProgress={scrollFactor} />

        {/* ECG Line - Layer 2 (above brain, below text, fades after loading) */}
        <ECGLine />

        {/* MODIFIED: Badge - slightly increased size, better spacing, subtle glow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 text-[#a5f3fc] uppercase font-semibold border border-[#7dd3fc]/30 px-4 py-2 rounded-full backdrop-blur-sm cyan-glow-subtle"
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(0.875rem, 1.4vw, 1rem)', // MODIFIED: Slightly increased
            letterSpacing: '0.2em', // MODIFIED: Better letter spacing
            WebkitFontSmoothing: 'antialiased', // MODIFIED: Font smoothing
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          ESI Medical College Presents
        </motion.span>

        {/* MODIFIED: Main Title - slightly increased size, better spacing, subtle glow */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 font-bold mt-8 mb-6 text-[#e0f2fe] cyan-glow-subtle"
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(3rem, 7vw, 5.5rem)', // MODIFIED: Slightly increased
            lineHeight: '1.1',
            letterSpacing: '0.02em', // MODIFIED: Better letter spacing
            WebkitFontSmoothing: 'antialiased', // MODIFIED: Font smoothing
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          ESICON 2025
        </motion.h1>

        {/* MODIFIED: Tagline - slightly increased size, better spacing */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative z-10 text-[#cbd5e1] text-center max-w-xl"
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: 'clamp(1rem, 1.8vw, 1.25rem)', // MODIFIED: Slightly increased
            fontWeight: 300,
            letterSpacing: '0.05em', // MODIFIED: Better letter spacing
            WebkitFontSmoothing: 'antialiased', // MODIFIED: Font smoothing
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          Connecting Minds, Redefining Medicine
        </motion.p>

        {/* Scroll Hint - Soft cyan */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="relative z-10 mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#7dd3fc]"
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: 'clamp(0.875rem, 1.5vw, 1rem)'
            }}
          >
            ↓ Scroll
          </motion.div>
        </motion.div>
      </motion.section>

      {/* SECTION 1: ABOUT ESICON */}
      <AboutSection />

      {/* SECTION 2: SCIENTIFIC EVENTS */}
      <EventsSection />

      {/* SECTION 3: PROSHOWS & CULTURALS */}
      <ProshowsSection />

      {/* SECTION 4: REGISTRATION CTA */}
      <RegistrationSection />

      {/* SECTION 5: CONTACT US */}
      <ContactSection />


    </main>
  );
}
