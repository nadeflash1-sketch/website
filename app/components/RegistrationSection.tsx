'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function RegistrationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="register"
      ref={ref}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:px-8 lg:px-16 relative"
    >
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="space-y-8 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-[#e0f2fe]">
            Register Now for ESICON 2025
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(147, 51, 234, 0.4)',
                '0 0 40px rgba(147, 51, 234, 0.6)',
                '0 0 20px rgba(147, 51, 234, 0.4)',
              ],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            className="px-12 py-4 bg-purple-600 text-white text-xl font-semibold rounded-full hover:bg-purple-500 transition-all duration-300 shadow-[0_0_30px_rgba(147,51,234,0.5)]"
          >
            Register Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

