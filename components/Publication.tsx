'use client';

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Publication() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="publication" ref={ref} className="section-container bg-white/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Research & Publication
        </h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white rounded-xl p-8 shadow-lg card-hover"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">📄</span>
            <h3 className="text-2xl font-bold text-gray-900">{profile.publication.title}</h3>
          </div>
          
          <div className="space-y-3 mb-6">
            <p className="text-gray-700">
              <span className="font-semibold">Author:</span> {profile.publication.author}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Venue:</span> {profile.publication.venue}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Year:</span> {profile.publication.year}
            </p>
          </div>
          
          {profile.publication.doi && (
            <motion.a
              href={profile.publication.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View DOI</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

