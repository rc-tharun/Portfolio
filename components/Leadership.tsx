'use client';

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Leadership() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="leadership" ref={ref} className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Leadership & Volunteering
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profile.leadership.map((lead, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🌟</span>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{lead.role}</h3>
                  <p className="text-lg font-semibold text-primary-600">{lead.organization}</p>
                  <p className="text-sm text-gray-500">{lead.location}</p>
                </div>
              </div>
              
              <ul className="space-y-3 mt-6">
                {lead.highlights.map((highlight, hIndex) => (
                  <motion.li
                    key={hIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.2 + hIndex * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="text-highlight-500 mt-1.5">▸</span>
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

