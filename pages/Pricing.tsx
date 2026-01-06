import React from 'react';
import { PRICING_PACKAGES } from '../constants';
import { Button } from '../components/Button';

export const Pricing: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-24 bg-neutral">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 text-primary">Simple, transparent pricing</h1>
          <p className="text-muted text-lg">
            No hidden fees. Choose the package that fits your stage of growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_PACKAGES.map((pkg) => (
            <div 
              key={pkg.name} 
              className={`bg-white rounded-2xl p-8 shadow-sm flex flex-col relative ${
                pkg.isPopular ? 'border-2 border-accent transform md:-translate-y-4 shadow-xl' : 'border border-gray-100'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold font-serif text-primary mb-2">{pkg.name}</h3>
              <p className="text-muted text-sm mb-6 h-10">{pkg.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-primary">{pkg.price}</span>
              </div>

              <div className="border-t border-gray-100 pt-8 mb-8 flex-grow">
                <ul className="space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                      <i className="fa-solid fa-check text-green-500 mt-1"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                to="/contact" 
                variant={pkg.isPopular ? 'primary' : 'outline'} 
                fullWidth
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-muted text-sm">Need a custom quote? <a href="/contact" className="text-accent underline font-medium">Contact Sales</a></p>
        </div>
      </div>
    </div>
  );
};