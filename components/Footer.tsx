import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <i className="fa-solid fa-rocket text-accent text-2xl"></i>
              <span className="text-2xl font-serif font-bold">
                Revenue<span className="text-accent">First</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We build revenue-first websites that turn visitors into customers. 
              High performance, headless architectures, and measurable results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <i className="fa-brands fa-github"></i>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-gray-400 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><Link to="/privacy" className="text-gray-400 hover:text-accent transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-accent transition-colors text-sm">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Web Development</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">E-commerce</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Web Apps</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Maintenance</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Get the latest conversion strategies delivered to your inbox.</p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-white font-medium py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RevenueFirst Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-gray-500 text-xs">New Delhi, India</span>
            <span className="text-gray-500 text-xs">abhishekworkuk@gmail.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
};