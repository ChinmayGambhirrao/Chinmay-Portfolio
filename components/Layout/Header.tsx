'use client';

import {motion} from 'framer-motion';
import {Menu, X, Sun, Moon} from 'lucide-react';
import { useState } from 'react';
import { NavItem } from '@/types';
import { useTheme } from '@/contexts/ThemeContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { theme, toggleTheme, mounted } = useTheme();

    const navItems: NavItem[] = [
        {label: 'Home', href: '#home'},
        {label: 'About', href: '#about'},
        {label: 'Experience', href: '#experience'},
        {label: 'Work', href: '#work'},
        {label: 'Terminal', href: '#terminal'},
        {label: 'Contact', href: '#contact'}
    ]

    return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300"
      suppressHydrationWarning
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-light tracking-tight text-gray-900 dark:text-white transition-colors duration-300"
          >
            Chinmay Gambhirrao
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item: NavItem) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ y: -2 }}
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-300"
              >
                {item.label}
              </motion.a>
            ))}
            
            {/* Theme Toggle Button */}
            {mounted && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('🖱️ Button clicked! Current theme:', theme);
                  toggleTheme();
                }}
                className="p-2 rounded-full text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300 cursor-pointer"
                aria-label="Toggle theme"
                type="button"
                style={{ zIndex: 1000, position: 'relative' }}
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {mounted && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleTheme();
                }}
                className="p-2 rounded-full text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-300 cursor-pointer"
                aria-label="Toggle theme"
                type="button"
                style={{ zIndex: 1000 }}
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="text-gray-600 dark:text-gray-400"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-4"
          >
            {navItems.map((item: NavItem) => (
              <a
                key={item.label}
                href={item.href}
                className="block text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;