import React from 'react';
import { TEAM } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 text-primary">We are RevenueFirst.</h1>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              Founded in 2020, we started with a simple mission: stop building websites that just "look good" and start building websites that sell.
            </p>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              We bridge the gap between high-end design and hard-core engineering. We don't use page builders. We code performant, accessible, and scalable systems using the latest JAMstack technologies.
            </p>
          </div>
          <div className="md:w-1/2">
             <div className="grid grid-cols-2 gap-4">
                 <img src="https://picsum.photos/400/500?random=50" alt="Office" className="rounded-xl object-cover w-full h-64 mt-8" />
                 <img src="https://picsum.photos/400/500?random=51" alt="Meeting" className="rounded-xl object-cover w-full h-64" />
             </div>
          </div>
        </div>

        <div className="mb-20">
            <h2 className="text-3xl font-bold font-serif text-center mb-16 text-primary">Meet the Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TEAM.map((member, idx) => (
                    <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 text-center p-6 hover:shadow-lg transition-shadow">
                        <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-gray-50" />
                        <h3 className="text-xl font-bold font-serif text-primary mb-1">{member.name}</h3>
                        <div className="text-accent text-xs font-semibold uppercase tracking-wider mb-4">{member.role}</div>
                        <p className="text-muted text-sm">{member.bio}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};