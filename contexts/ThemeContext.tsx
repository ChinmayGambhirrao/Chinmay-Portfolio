'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  // Function to apply theme to DOM
  const applyThemeToDOM = useCallback((newTheme: Theme) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    
    const root = document.documentElement;
    
    // Remove dark class first
    root.classList.remove('dark');
    
    // Add if dark theme
    if (newTheme === 'dark') {
      root.classList.add('dark');
    }
    
    // Force a reflow to ensure styles are applied
    void root.offsetHeight;
  }, []);

  // Initialize theme on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Check what's currently on the document (set by _document.tsx script)
    const hasDarkClass = document.documentElement.classList.contains('dark');
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    
    let initialTheme: Theme;
    
    // Priority: saved theme > current DOM state > system preference
    if (savedTheme === 'dark' || savedTheme === 'light') {
      initialTheme = savedTheme;
    } else if (hasDarkClass) {
      initialTheme = 'dark';
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      initialTheme = prefersDark ? 'dark' : 'light';
    }
    
    // Apply theme to DOM
    applyThemeToDOM(initialTheme);
    
    // Save to localStorage if not already saved
    if (!savedTheme) {
      try {
        localStorage.setItem('theme', initialTheme);
      } catch (e) {
        console.error('Failed to save theme:', e);
      }
    }
    
    setTheme(initialTheme);
    setMounted(true);
  }, [applyThemeToDOM]);

  // Apply theme to DOM whenever it changes (after mount)
  useEffect(() => {
    if (!mounted) return;
    
    applyThemeToDOM(theme);
    
    // Save to localStorage
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.error('Failed to save theme to localStorage:', e);
    }
  }, [theme, mounted, applyThemeToDOM]);

  const toggleTheme = useCallback(() => {
    console.log('🔄 toggleTheme called');
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      console.log(`📝 Changing theme from ${prevTheme} to ${newTheme}`);
      
      // Immediately update DOM for instant visual feedback
      applyThemeToDOM(newTheme);
      console.log(`✅ DOM updated. HTML classes:`, document.documentElement.className);
      
      // Save immediately
      try {
        localStorage.setItem('theme', newTheme);
        console.log(`💾 Saved to localStorage: ${newTheme}`);
      } catch (e) {
        console.error('Failed to save theme:', e);
      }
      
      return newTheme;
    });
  }, [applyThemeToDOM]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
