'use client';

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  { title: 'Languages', skills: profile.skills.languages, icon: '💻' },
  { title: 'Front-End', skills: profile.skills.frontend, icon: '🎨' },
  { title: 'Back-End & Tools', skills: profile.skills.backend, icon: '⚙️' },
  { title: 'Databases', skills: profile.skills.databases, icon: '🗄️' },
  { title: 'Testing', skills: profile.skills.testing, icon: '🧪' },
  { title: 'Data Science & ML', skills: profile.skills.dataScience, icon: '🤖' },
  { title: 'Cloud & DevOps', skills: profile.skills.cloudDevOps, icon: '☁️' },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={ref} className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-lg card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.03, duration: 0.3 }}
                    className="px-3 py-1.5 bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700 rounded-full text-sm font-medium hover:from-primary-200 hover:to-accent-200 transition-all duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

