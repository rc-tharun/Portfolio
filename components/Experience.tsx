'use client';

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" ref={ref} className="section-container bg-white/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Experience
        </h2>
        
        <div className="space-y-8">
          {profile.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg card-hover relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-accent-500"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">💼</span>
                    <h3 className="text-2xl font-bold text-gray-900">{exp.title}</h3>
                  </div>
                  <p className="text-xl font-semibold text-primary-600 mb-1">{exp.company}</p>
                  <p className="text-gray-600 mb-2">{exp.location}</p>
                </div>
                <span className="px-4 py-2 bg-highlight-100 text-highlight-700 rounded-lg font-semibold text-sm mt-2 sm:mt-0">
                  {exp.period}
                </span>
              </div>
              
              <ul className="space-y-3 mt-6">
                {exp.highlights.map((highlight, hIndex) => {
                  // Extract bold text (numbers/metrics)
                  const parts = highlight.split(/(\d+[kMx%]?\+?)/);
                  return (
                    <motion.li
                      key={hIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ delay: index * 0.2 + hIndex * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <span className="text-primary-500 mt-1.5">▸</span>
                      <span>
                        {parts.map((part, pIndex) => {
                          const isMetric = /^\d+[kMx%]?\+?$/.test(part);
                          return (
                            <span
                              key={pIndex}
                              className={isMetric ? 'font-bold text-primary-700' : ''}
                            >
                              {part}
                            </span>
                          );
                        })}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

