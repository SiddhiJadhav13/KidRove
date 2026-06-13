import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Details', href: '#details' },
    { name: 'Outcomes', href: '#outcomes' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'FAQs', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="bg-kidrove-orange text-white p-2 rounded-2xl shadow-md transform group-hover:rotate-12 transition-transform duration-300">
              <Cpu className="h-6 w-6" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">
              Kid<span className="text-kidrove-orange">rove</span>
              <span className="text-xs ml-1 bg-kidrove-yellow/30 text-kidrove-orange border border-kidrove-orange/20 rounded-full px-2 py-0.5 font-sans">
                AI & Robo
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-kidrove-orange font-sans font-medium text-base transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[3px] after:bg-kidrove-orange after:rounded-full after:transition-all hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#register"
              className="bg-kidrove-purple text-white hover:bg-kidrove-pink font-sans font-semibold px-6 py-2.5 rounded-full shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-kidrove-orange focus:outline-none p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3 bg-kidrove-bg">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-2xl text-gray-700 hover:bg-kidrove-orange/10 hover:text-kidrove-orange font-sans font-semibold text-base transition-all"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2 px-3">
            <a
              href="#register"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-kidrove-orange text-white hover:bg-kidrove-purple font-sans font-bold py-3 rounded-2xl shadow-lg transition-all"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
