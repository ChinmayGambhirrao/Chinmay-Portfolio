'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  period?: string;
  responsibilities: string[];
}

const Experience = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences: Experience[] = [
    {
      id: '1',
      company: 'Prontosys IT Services',
      position: 'Web Developer',
      location: 'Mumbai, India',
      period: '06/2025 – Ongoing',
      responsibilities: [
        'Developed custom WordPress and Shopify websites with responsive UI, improving performance and cross-device compatibility.',
        'Built dynamic frontend components using React and modern JavaScript based on client and team requirements.',
        'Enhanced website performance through optimization techniques, boosting SEO scores and reducing page load times.'
      ]
    },
    {
      id: '2',
      company: 'Acture Media',
      position: 'Web Developer',
      location: 'Mumbai, India',
      period: '09/2023 – 06/2025',
      responsibilities: [
        'Built responsive web UIs using HTML5, CSS3, JavaScript, WordPress and Shopify enhancing mobile usability across major browsers.',
        'Translated client and internal stakeholder requirements into reusable frontend components using modern JavaScript.',
        'Collaborated in Agile/Scrum sprints to deliver frontend features and bug fixes on tight deadlines.'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="experience" ref={ref} className="py-20 px-6 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-light mb-12 flex items-center gap-3 text-gray-900 dark:text-white transition-colors duration-300">
            <Briefcase size={28} className="text-gray-400 dark:text-gray-500 transition-colors duration-300" />
            Experience
          </motion.h2>

          <div className="space-y-8">
            {experiences.map((exp: Experience, index: number) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800/50 p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-transparent dark:border-gray-700/50"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-light mb-1 text-gray-900 dark:text-white transition-colors duration-300">{exp.position}</h3>
                    <p className="text-gray-700 dark:text-gray-300 font-medium mb-1 transition-colors duration-300">{exp.company}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">{exp.location}</p>
                  </div>
                  {exp.period && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap transition-colors duration-300">{exp.period}</span>
                  )}
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.responsibilities.map((responsibility: string, idx: number) => (
                    <li key={idx} className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-start transition-colors duration-300">
                      <span className="text-black dark:text-white mr-2 mt-1.5 transition-colors duration-300">•</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

