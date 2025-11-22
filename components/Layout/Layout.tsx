'use client';

import {motion} from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import { ReactNode } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({children}: LayoutProps) => {
    const { theme } = useTheme();
    
    return (
        <div 
            className='min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300'
            suppressHydrationWarning
            data-theme={theme}
        >
            <Header />
            <motion.main
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5}}>
                {children}
              </motion.main>
              <Footer />
        </div>
    )
}

export default Layout;