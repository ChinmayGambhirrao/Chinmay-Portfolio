'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Skill } from '../../types';

const About = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills: Skill[] = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Next.js', level: 88 },
    { name: 'Framer Motion', level: 80 },
    { name: 'GSAP', level: 95 },
    {name: 'Node JS', level: 90},
    {name: 'Wordpress', level: 98},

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
    <section id="about" ref={ref} className="py-20 px-6 transition-colors duration-300">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-light mb-12 text-gray-900 dark:text-white transition-colors duration-300">
            About
          </motion.h2>
          
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed transition-colors duration-300">
                I&apos;m a Full Stack Developer and Engineer passionate about creating clean, functional, 
                and user-centered digital experiences. With expertise in WordPress, Shopify, 
                React, and modern JavaScript, I focus on building responsive websites with 
                exceptional performance.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                My approach combines technical expertise with creative thinking to translate 
                client requirements into reusable frontend components, enhancing website 
                performance and cross-device compatibility.
              </p>
            </div>
            
            <div className="space-y-4">
              {skills.map((skill: Skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-black dark:bg-white rounded-full transition-colors duration-300" />
                  <span className="text-gray-600 dark:text-gray-300 flex-1 transition-colors duration-300">{skill.name}</span>
                  <div className="w-20 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden transition-colors duration-300">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-black dark:bg-white transition-colors duration-300"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;