'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'Airkasserine (Sky Travel)',
    description: 'A comprehensive travel booking platform for flights and accommodations. Features include flight search, booking management, and user dashboard with real-time updates.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    image: '/project1.jpg',
    github: 'https://github.com/soumaya/airkasserine',
    demo: 'https://airkasserine-demo.vercel.app'
  },
  {
    id: 2,
    title: 'Choco Bnina',
    description: 'An elegant e-commerce platform specializing in premium chocolate sales. Features include product catalog, shopping cart, secure payments, and order tracking.',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS', 'PostgreSQL'],
    image: '/project2.jpg',
    github: 'https://github.com/soumaya/choco-bnina',
    demo: 'https://choco-bnina.vercel.app'
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard using Angular and OpenWeather API. Features include location-based forecasts and interactive maps.',
    technologies: ['Angular', 'TypeScript', 'OpenWeather API', 'Chart.js'],
    image: '/project3.jpg',
    github: 'https://github.com/soumaya/weather-dashboard',
    demo: 'https://weather-dashboard-demo.vercel.app'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'A modern portfolio website showcasing projects and skills. Built with Next.js and featuring smooth animations and responsive design.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: '/project4.jpg',
    github: 'https://github.com/soumaya/portfolio',
    demo: '#'
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id="projects"
      className="py-20 px-4 bg-gradient-to-b from-purple-900/30 to-black/60 backdrop-blur-sm"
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
          Featured Projects
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="bg-gradient-to-br from-purple-900/40 to-black/70 backdrop-blur-sm border border-purple-400/20 rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:scale-105 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
            >
              <motion.div
                className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="text-6xl text-white opacity-70 drop-shadow-lg"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                >
                  {project.id === 1 ? '✈️' : project.id === 2 ? '🍫' : project.id === 3 ? '🌤️' : '💼'}
                </motion.div>
              </motion.div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-purple-100 drop-shadow-md">
                  {project.title}
                </h3>

                <motion.p
                  className="text-purple-200 mb-4 line-clamp-3 drop-shadow-sm"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                >
                  {project.description}
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-2 mb-4"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.8, delay: 1.0 + index * 0.1 }}
                >
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 bg-purple-800/50 backdrop-blur-sm border border-purple-400/30 text-purple-200 rounded-full text-sm"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5, delay: 1.2 + index * 0.1 + techIndex * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 1.4 + index * 0.1 }}
                >
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 bg-gradient-to-r from-purple-700 to-purple-800 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    GitHub
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-500 hover:to-purple-500 transition-all duration-300 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Demo
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <motion.p
            className="text-purple-100 mb-6 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            Interested in seeing more of my work?
          </motion.p>
          <motion.a
            href="https://github.com/soumaya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
