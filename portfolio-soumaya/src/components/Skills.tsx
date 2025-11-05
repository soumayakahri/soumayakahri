'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skills = [
  { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
  { name: 'TypeScript', level: 80, color: 'bg-blue-500' },
  { name: 'Python', level: 75, color: 'bg-green-500' },
  { name: 'Java', level: 70, color: 'bg-red-500' },
  { name: 'React', level: 85, color: 'bg-cyan-500' },
  { name: 'Next.js', level: 80, color: 'bg-gray-800' },
  { name: 'Angular', level: 75, color: 'bg-red-600' },
  { name: 'Node.js', level: 78, color: 'bg-green-600' },
  { name: 'SQL', level: 70, color: 'bg-blue-600' },
  { name: 'MongoDB', level: 65, color: 'bg-green-700' },
  { name: 'Git', level: 80, color: 'bg-orange-500' },
  { name: 'Docker', level: 60, color: 'bg-blue-700' },
];

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id="skills"
      className="py-20 px-4 bg-gradient-to-b from-black/40 to-purple-900/30 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-purple-200 drop-shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-gradient-to-br from-purple-900/60 to-black/60 backdrop-blur-sm border border-purple-400/20 p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:scale-105"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-purple-100 drop-shadow-md">
                  {skill.name}
                </h3>
                <span className="text-sm text-purple-300 drop-shadow-sm">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full bg-purple-900/50 rounded-full h-3 mb-2 border border-purple-400/30">
                <motion.div
                  className={`h-3 rounded-full ${skill.color} shadow-lg`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: 0.8 + index * 0.1, ease: "easeOut" }}
                ></motion.div>
              </div>

              <motion.div
                className="text-sm text-purple-200 drop-shadow-sm"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 1.0 + index * 0.1 }}
              >
                {skill.level >= 80 ? 'Expert' : skill.level >= 70 ? 'Advanced' : skill.level >= 60 ? 'Intermediate' : 'Beginner'}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <p className="text-purple-100 max-w-2xl mx-auto drop-shadow-md">
            These are the technologies I've worked with extensively. I'm always eager to learn new tools
            and frameworks to stay current with industry trends.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
