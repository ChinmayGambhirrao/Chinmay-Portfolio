'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../../types';

const Work = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects: Project[] = [
    {
      id: '1',
      title: "Villa Finder",
      category: "Full-Stack Web Application",
      link: "https://villa-finder-frontend.vercel.app/",
      points: [
        "Designed and developed a complete villa search platform with Node.js and React.",
        "Implemented user authentication, REST API integration, and backend logic with Express and MongoDB.",
        "Debugged application logic to ensure smooth performance across components. Designed using Tailwind CSS"
      ]
    },
    {
      id: '2',
      title: "ResizeIt",
      category: "Full Stack Web Application",
      link: "https://resize-it-eta.vercel.app/",
      points: [
        "Built ResizeIt, a full-stack image optimization app using React.js, Node.js, and Express, enabling users to upload, resize, and download images efficiently.",
        "Integrated Sharp.js for image processing, implemented drag-and-drop upload, and optimized client-side rendering for faster performance"
      ]
    },
    {
      id: '3',
      title: "Cirocco Website",
      category: "WordPress Development",
      link: "https://ciroccofabrics.com/",
      points: [
        "Developed a WordPress website with custom design and functionality.",
        "Implemented GSAP animations for enhanced user experience and smooth interactions."
      ]
    }
  ];

  const handleCardClick = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="work" ref={ref} className="py-20 px-6 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-light mb-12 text-gray-900 dark:text-white transition-colors duration-300"
        >
          Work
        </motion.h2>

        <div className="space-y-8">
          {projects.map((project: Project, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => project.link && handleCardClick(project.link)}
              className={`group bg-white dark:bg-gray-800/50 p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-transparent dark:border-gray-700/50 ${
                project.link ? 'cursor-pointer hover:border-gray-200 dark:hover:border-gray-600' : 'cursor-default'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-light text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex items-center space-x-2">
                  {project.link && (
                    <>
                      <ExternalLink size={18} className="text-gray-400 dark:text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors duration-300" />
                      <span className="text-xs text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">
                        Visit
                      </span>
                    </>
                  )}
                </div>
              </div>
              
              {project.category && (
                <span className="text-sm text-gray-400 dark:text-gray-500 mb-4 block transition-colors duration-300">{project.category}</span>
              )}
              
              {project.points && project.points.length > 0 && (
                <ul className="space-y-2 mt-4">
                  {project.points.map((point: string, idx: number) => (
                    <li key={idx} className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-start transition-colors duration-300">
                      <span className="text-black dark:text-white mr-2 mt-1.5 transition-colors duration-300">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;