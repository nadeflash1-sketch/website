'use client';

import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef(null);

  return (
    <section id="about" ref={ref} className="min-h-screen flex items-center py-20 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Image */}
          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden group">
            {/* Placeholder image with gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20 rounded-lg shadow-xl transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cyan-500/20">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-lg" />
              <div className="absolute inset-0 flex items-center justify-center text-[#7dd3fc]/30 text-4xl font-light">
                ESIC Medical College
              </div>
              {/* Subtle cyan edge glow on hover */}
              <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-cyan-500/30 transition-all duration-300" />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#e0f2fe]">
              ESIC Medical College
            </h2>
            <p className="text-lg text-[#a5f3fc] font-medium">
              A premier institution under ESI Corporation
            </p>
            
            <div className="space-y-4 text-[#cbd5e1] leading-relaxed">
              <p className="text-base md:text-lg">
                ESIC Medical College stands as a beacon of academic excellence, dedicated to 
                producing skilled medical professionals who serve the nation with compassion 
                and expertise. Our institution combines rigorous academic training with 
                hands-on clinical experience, ensuring our graduates are well-prepared for 
                the challenges of modern healthcare.
              </p>
              <p className="text-base md:text-lg">
                With a hospital-integrated learning approach, students gain invaluable 
                real-world experience from day one. Our state-of-the-art facilities and 
                experienced faculty create an environment where theoretical knowledge meets 
                practical application, fostering a deep understanding of medical science and 
                patient care.
              </p>
              <p className="text-base md:text-lg">
                As an institution of national importance, ESIC Medical College plays a 
                crucial role in advancing medical education and research. We are committed 
                to excellence, innovation, and service to society, shaping the future of 
                healthcare in India.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

