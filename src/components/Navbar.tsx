import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Languages } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../i18n';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme, language, toggleLanguage } = useAppContext();
  const t = useTranslation(language);

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.menu, href: '#menu' },
    { name: t.about, href: '#about' },
    { name: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 start-0 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-white/10 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="#home" className="flex items-center space-x-2">
          <span className="self-center text-2xl font-bold whitespace-nowrap text-golden-500 font-serif">
            Shyam Darbar
          </span>
        </a>
        
        <div className="flex md:order-2 space-x-3 rtl:space-x-reverse">
          <button onClick={toggleLanguage} className={`p-2 rounded-lg transition-colors flex items-center justify-center ${isScrolled ? 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800' : 'text-white hover:bg-white/20'}`} aria-label="Toggle Language">
            <Languages size={20} className="mr-1" />
            <span className="text-xs font-bold uppercase">{language}</span>
          </button>
          
          <button onClick={toggleTheme} className={`p-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800' : 'text-white hover:bg-white/20'}`} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            type="button" 
            className={`inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden ${isScrolled ? 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800' : 'text-white hover:bg-white/20'}`}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 rounded-lg bg-gray-50 dark:bg-gray-900 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:bg-transparent dark:border-gray-700">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-3 rounded-sm transition-colors ${
                    isScrolled || isOpen
                    ? 'text-gray-900 dark:text-white hover:text-golden-500 hover:bg-gray-100 dark:hover:bg-gray-800 md:hover:bg-transparent md:dark:hover:bg-transparent'
                    : 'text-white hover:text-golden-400'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};
