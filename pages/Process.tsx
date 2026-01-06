import React from 'react';
import { Button } from '../components/Button';

export const Process: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Discovery & Strategy",
      description: "We deep dive into your business goals, user analytics, and competitors to build a roadmap that targets revenue.",
      icon: "fa-solid fa-magnifying-glass-chart"
    },
    {
      num: "02",
      title: "Design & UX",
      description: "We craft high-fidelity prototypes focused on conversion pathways. No lorem ipsum—we use real content.",
      icon: "fa-solid fa-pen-ruler"
    },
    {
      num: "03",
      title: "Development",
      description: "We build using Next.js and Tailwind. Clean code, perfect lighthouse scores, and seamless CMS integration.",
      icon: "fa-solid fa-code"
    },
    {
      num: "04",
      title: "Launch & Optimize",
      description: "We deploy to Vercel global edge network, set up analytics, and run A/B tests to maximize ROI post-launch.",
      icon: "fa-solid fa-rocket"
    }
  ];

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 text-primary">Our Process</h1>
          <p className="text-muted text-lg">
            A transparent, agile workflow designed to get you to market faster with fewer headaches.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="bg-white md:bg-transparent p-8 md:p-0 rounded-xl shadow-md md:shadow-none border border-gray-100 md:border-none relative group">
                <div className="w-16 h-16 bg-primary text-white text-2xl font-bold rounded-2xl flex items-center justify-center mb-6 mx-auto relative z-10 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/20">
                  {step.num}
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold font-serif mb-4 text-primary">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 bg-primary rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold font-serif mb-6">Ready to start step 01?</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">Book your discovery call today. We'll map out your project scope and provide a fixed-price quote.</p>
            <Button to="/contact" className="py-4 px-10">Start Your Project</Button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-0"></div>
        </div>
      </div>
    </div>
  );
};