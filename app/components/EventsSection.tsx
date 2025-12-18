'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

interface Event {
  id: string;
  title: string;
  tagline: string;
  icon: string;
  date: string;
  time: string;
  venue: string;
  slots: number;
}

const events: Event[] = [
  { id: 'paper', title: 'Paper Presentation', tagline: 'Present your research findings', icon: '📄', date: 'March 15, 2025', time: '10:00 AM - 1:00 PM', venue: 'Main Auditorium', slots: 25 },
  { id: 'quiz', title: 'ESI Quiz', tagline: 'Test your medical knowledge', icon: '🧠', date: 'March 15, 2025', time: '2:00 PM - 4:00 PM', venue: 'Conference Hall', slots: 12 },
  { id: 'case', title: 'Case Studies', tagline: 'Analyze complex medical cases', icon: '📋', date: 'March 16, 2025', time: '10:00 AM - 12:00 PM', venue: 'Seminar Room A', slots: 18 },
  { id: 'workshop', title: 'Workshops', tagline: 'BLS / Suturing workshops', icon: '🔬', date: 'March 16, 2025', time: '2:00 PM - 5:00 PM', venue: 'Skills Lab', slots: 30 },
  { id: 'poster', title: 'Poster Presentation', tagline: 'Showcase your research visually', icon: '🖼️', date: 'March 17, 2025', time: '9:00 AM - 12:00 PM', venue: 'Exhibition Hall', slots: 40 },
  { id: 'debate', title: 'Medical Debate', tagline: 'Argue medical ethics and policies', icon: '💬', date: 'March 17, 2025', time: '2:00 PM - 4:00 PM', venue: 'Debate Hall', slots: 16 },
  { id: 'research', title: 'Research Symposium', tagline: 'Present groundbreaking research', icon: '🔬', date: 'March 18, 2025', time: '10:00 AM - 1:00 PM', venue: 'Research Center', slots: 20 },
  { id: 'clinical', title: 'Clinical Skills', tagline: 'Master clinical procedures', icon: '⚕️', date: 'March 18, 2025', time: '2:00 PM - 5:00 PM', venue: 'Clinical Lab', slots: 24 },
  { id: 'keynote', title: 'Keynote Lectures', tagline: 'Learn from medical experts', icon: '🎤', date: 'March 19, 2025', time: '9:00 AM - 12:00 PM', venue: 'Grand Hall', slots: 200 },
];

export default function EventsSection() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const [isScrolling, setIsScrolling] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => setIsScrolling(false), 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleFlip = (id: string) => {
    if (isScrolling) return;
    setFlipped(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section
      id="events"
      ref={ref}
      className="min-h-screen py-24 px-4 md:px-8 relative overflow-visible"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Title with Cyan Glow */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-wide"
          style={{
            color: '#67e8f9',
            textShadow: '0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(34, 211, 238, 0.3)',
            fontFamily: 'var(--font-inter)',
            letterSpacing: '0.15em',
          }}
        >
          SCIENTIFIC EVENTS
        </motion.h2>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
          {events.map((event, index) => {
            const isFlipped = flipped.has(event.id);

            const setOn = () => {
              if (isScrolling) return;
              setFlipped((prev) => new Set(prev).add(event.id));
            };
            const setOff = () => {
              if (isScrolling) return;
              setFlipped((prev) => {
                const next = new Set(prev);
                next.delete(event.id);
                return next;
              });
            };

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group perspective-[1200px] w-full"
                style={{ minHeight: 280 }}
                onMouseEnter={setOn}
                onMouseLeave={setOff}
                onClick={() => toggleFlip(event.id)}
              >
                <div
                  className="w-full h-full [transform-style:preserve-3d] transition-transform duration-700 ease-out"
                  style={{
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* FRONT */}
                  <div
                    className="absolute inset-0 rounded-xl bg-[#0a1628]/80 text-center flex flex-col items-center justify-center gap-4 p-6 [backface-visibility:hidden]"
                    style={{
                      border: '2px solid rgba(34, 211, 238, 0.5)',
                      boxShadow: '0 0 20px rgba(34, 211, 238, 0.25), inset 0 0 30px rgba(34, 211, 238, 0.05)',
                    }}
                  >
                    <div className="text-4xl mb-2">{event.icon}</div>
                    <h3 className="text-xl font-bold text-white">{event.title}</h3>
                    <p className="text-white/70 text-sm">{event.tagline}</p>
                  </div>

                  {/* BACK */}
                  <div
                    className="absolute inset-0 rounded-xl bg-[#0a1628]/90 text-white p-6 flex flex-col justify-between [backface-visibility:hidden]"
                    style={{
                      transform: 'rotateY(180deg)',
                      border: '2px solid rgba(34, 211, 238, 0.5)',
                      boxShadow: '0 0 20px rgba(34, 211, 238, 0.25), inset 0 0 30px rgba(34, 211, 238, 0.05)',
                    }}
                  >
                    <div className="space-y-2 text-white/90 text-left">
                      <h3 className="text-lg font-bold text-cyan-300 text-center mb-4">{event.title}</h3>
                      <p className="text-sm"><span className="text-cyan-400">Date:</span> {event.date}</p>
                      <p className="text-sm"><span className="text-cyan-400">Time:</span> {event.time}</p>
                      <p className="text-sm"><span className="text-cyan-400">Venue:</span> {event.venue}</p>
                      <p className="text-sm"><span className="text-cyan-400">Slots:</span> {event.slots}</p>
                    </div>

                    <button
                      className="mt-4 py-2 w-full rounded-md text-black font-bold bg-white transition-all duration-300 hover:bg-gray-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Register
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

