import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-lg group-hover:bg-accent transition-colors">
            <i className="fa-solid fa-rocket text-xl"></i>
          </div>
          <span className={`text-2xl font-serif font-bold ${isScrolled ? 'text-primary' : 'text-primary'}`}>
            Revenue<span className="text-accent">First</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link 
              key={link.href} 
              to={link.href}
              className={`text-sm font-medium hover:text-accent transition-colors ${
                location.pathname === link.href ? 'text-accent' : 'text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button to="/contact" variant="primary" className="py-2.5 px-5 text-sm">
            Book Audit
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-4 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <Link 
              key={link.href} 
              to={link.href}
              className="text-lg font-medium text-primary py-2 border-b border-gray-50 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Button to="/contact" fullWidth>Book Free Audit</Button>
        </div>
      )}
    </header>
  );
};