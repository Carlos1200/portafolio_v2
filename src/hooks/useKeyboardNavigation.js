import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const useKeyboardNavigation = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const location = useLocation();

  const sections = ['/', '/about', '/projects', '/skills', '/experience', '/contact'];

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentSection + 1) % sections.length;
        setCurrentSection(nextIndex);
        window.location.href = sections[nextIndex];
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = currentSection === 0 ? sections.length - 1 : currentSection - 1;
        setCurrentSection(prevIndex);
        window.location.href = sections[prevIndex];
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSection, sections]);

  useEffect(() => {
    const currentIndex = sections.indexOf(location.pathname);
    if (currentIndex !== -1) {
      setCurrentSection(currentIndex);
    }
  }, [location.pathname, sections]);

  return { currentSection, sections };
};

export default useKeyboardNavigation;
