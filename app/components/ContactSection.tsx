'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:px-8 lg:px-16 relative"
      style={{
        background: '#0f172a', // Deep blue background
      }}
    >
      <div className="container mx-auto max-w-6xl pb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center space-y-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#e0f2fe]">
            Contact Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Student Coordinators */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-[#a5f3fc] mb-6">Student Coordinators</h3>
              <div className="space-y-4 text-left">
                <div>
                  <p className="text-[#cbd5e1] font-medium">Coordinator 1</p>
                  <p className="text-[#94a3b8]">+91 12345 67890</p>
                </div>
                <div>
                  <p className="text-[#cbd5e1] font-medium">Coordinator 2</p>
                  <p className="text-[#94a3b8]">+91 98765 43210</p>
                </div>
                <div>
                  <p className="text-[#cbd5e1] font-medium">Coordinator 3</p>
                  <p className="text-[#94a3b8]">+91 55555 12345</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-[#a5f3fc] mb-6">Get in Touch</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-[#cbd5e1] font-medium">Email</p>
                    <a href="mailto:esicon2025@esimc.edu" className="text-[#7dd3fc] hover:text-[#a5f3fc] transition-colors">
                      esicon2025@esimc.edu
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-[#cbd5e1] font-medium">Phone</p>
                    <p className="text-[#94a3b8]">+91 12345 67890</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-[#cbd5e1] font-medium">Location</p>
                    <p className="text-[#94a3b8]">ESI Medical College</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7dd3fc] hover:text-[#a5f3fc] transition-colors text-sm"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Follow Us */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-[#a5f3fc] mb-6">Follow Us</h3>
              <div className="flex flex-col gap-4 items-start">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#7dd3fc] hover:text-[#a5f3fc] transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span className="text-lg">Instagram</span>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#7dd3fc] hover:text-[#a5f3fc] transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span className="text-lg">YouTube</span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <p
          className="mt-12 text-sm"
          style={{
            textAlign: 'center',
            backgroundClip: 'unset',
            WebkitBackgroundClip: 'unset',
            color: 'rgba(255, 255, 255, 0.4)',
            boxShadow: '0px 4px 12px 0px rgba(0, 0, 0, 0.15)',
          }}
        >
          &copy; 2025 ESICON. All rights reserved.
        </p>
      </div>
    </section>
  );
}
