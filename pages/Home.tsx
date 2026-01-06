import React from 'react';
import { Button } from '../components/Button';
import { ServiceCard } from '../components/ServiceCard';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { SERVICES, CASE_STUDIES_SEED } from '../constants';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 text-center md:text-left">
              <div className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-xs md:text-sm mb-6">
                🚀 Top Rated Agency 2024
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight mb-6">
                We build <span className="text-accent">revenue-first</span> websites that turn visitors into customers.
              </h1>
              <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Design · Build · Optimize — fast launches and measurable results. 
                Stop losing leads to slow, outdated websites.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button to="/contact" className="py-4 px-8 text-lg shadow-xl shadow-accent/20">
                  Get a free audit
                </Button>
                <Button to="/case-studies" variant="ghost" className="py-4 px-8 text-lg border-2 border-white/70 text-white/70 hover:border-white hover:text-white hover:bg-white/10">
                  See our work
                </Button>
              </div>
              
              <div className="mt-12 flex items-center justify-center md:justify-start gap-8 text-gray-400">
                <span className="flex items-center gap-2"><i className="fa-brands fa-google text-lg"></i> <span className="text-xs font-semibold tracking-widest">GOOGLE</span></span>
                <span className="flex items-center gap-2"><i className="fa-brands fa-shopify text-lg"></i> <span className="text-xs font-semibold tracking-widest">SHOPIFY</span></span>
                <span className="flex items-center gap-2"><i className="fa-brands fa-react text-lg"></i> <span className="text-xs font-semibold tracking-widest">REACT</span></span>
              </div>
            </div>

            <div className="md:w-1/2 relative">
               {/* Mockup */}
               <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl shadow-accent/20 border-8 border-gray-800 bg-gray-900 aspect-video group">
                 <img src="https://assets.awwwards.com/awards/submissions/2025/11/691ebb9c26672820988190.jpg" alt="Dashboard Mockup" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                 {/* Floating Badge */}
                 {/* <div className="absolute -bottom-6 -left-6 bg-white text-primary p-4 rounded-lg shadow-xl hidden md:block animate-bounce-slow">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                       <i className="fa-solid fa-arrow-trend-up"></i>
                     </div>
                     <div>
                       <div className="text-xs text-gray-500 font-semibold uppercase">Conversion Rate</div>
                       <div className="text-xl font-bold">+145%</div>
                     </div>
                   </div>
                 </div> */}
               </div>
               {/* Decorative elements */}
               <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10"></div>
               <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-24 bg-neutral">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6 text-primary">Everything you need to grow</h2>
            <p className="text-muted text-lg">From headless e-commerce to scalable web apps, our technical expertise drives business growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Snippet */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6 text-primary">Real results for real businesses</h2>
              <p className="text-muted text-lg">We don't just design pretty websites. We build systems that generate revenue.</p>
            </div>
            <Button to="/case-studies" variant="outline">View All Case Studies</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_STUDIES_SEED.slice(0, 3).map(study => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-serif mb-8">Ready to scale your revenue?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Get a free, no-obligation conversion audit of your current site. We'll show you exactly where you're losing money.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button to="/contact" className="py-4 px-10 text-lg">Get Your Free Audit</Button>
            <Button to="/process" variant="ghost" className="border-2 border-white/70 text-white/70 hover:border-white hover:text-white hover:bg-white/10 py-4 px-10 text-lg">How We Work</Button>
          </div>
        </div>
      </section>
    </>
  );
};