'use client';

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="section-container bg-white/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Education
        </h2>
        
        <div className="space-y-6 text-lg text-gray-700">
          <div className="bg-white rounded-xl p-8 shadow-lg card-hover">
            <h3 className="text-2xl font-semibold mb-4 text-primary-700">Education</h3>
            <div className="space-y-6">
              {profile.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="border-l-4 border-primary-500 pl-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="text-xl font-semibold text-gray-900">{edu.institution}</h4>
                    <span className="text-sm text-gray-500 mt-1 sm:mt-0">{edu.period}</span>
                  </div>
                  <p className="text-gray-600 mb-1">{edu.degree}</p>
                  {edu.gpa && (
                    <p className="text-sm text-gray-500 mb-2">GPA: {edu.gpa}</p>
                  )}
                  <p className="text-sm text-gray-500 mb-3">{edu.location}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

