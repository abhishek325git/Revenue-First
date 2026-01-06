import React from 'react';
import { SERVICES } from '../constants';
import { Button } from '../components/Button';

export const Services: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 text-primary">Our Services</h1>
          <p className="text-muted text-lg leading-relaxed">
            We specialize in high-performance web solutions. Whether you need a marketing site, a complex web app, or an e-commerce powerhouse, we have the stack to deliver.
          </p>
        </div>

        <div className="space-y-24">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2">
                <div className="bg-gray-100 rounded-2xl aspect-video w-full flex items-center justify-center text-gray-300 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                    <i className={`${service.icon} text-9xl opacity-20 group-hover:scale-110 transition-transform duration-500 text-primary`}></i>
                    <img src={`https://picsum.photos/800/600?random=${index + 20}`} alt={service.title} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center text-accent text-2xl mb-6">
                    <i className={service.icon}></i>
                </div>
                <h2 className="text-3xl font-bold font-serif text-primary mb-4">{service.title}</h2>
                <p className="text-muted text-lg mb-8 leading-relaxed">
                  {service.description} We leverage modern frameworks to ensure your {service.title.toLowerCase()} is fast, secure, and scalable.
                </p>
                
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                         <i className="fa-solid fa-check text-green-600 text-xs"></i>
                      </div>
                      {feature}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                         <i className="fa-solid fa-check text-green-600 text-xs"></i>
                      </div>
                      Dedicated Project Manager
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                         <i className="fa-solid fa-check text-green-600 text-xs"></i>
                      </div>
                      Weekly Sprint Updates
                    </li>
                </ul>
                
                <Button to="/contact">Discuss your Project</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};