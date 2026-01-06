import React from 'react';
import { Service } from '../types';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group h-full flex flex-col">
      <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
        <i className={service.icon}></i>
      </div>
      <h3 className="text-xl font-bold mb-3 font-serif text-primary">{service.title}</h3>
      <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
      
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Includes:</h4>
        <ul className="space-y-2">
          {service.features.map((feature, idx) => (
            <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
              <i className="fa-solid fa-check text-green-500 text-xs"></i>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Link 
        to="/services" 
        className="text-accent font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all mt-auto"
      >
        Learn more <i className="fa-solid fa-arrow-right"></i>
      </Link>
    </div>
  );
};