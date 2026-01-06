import React from 'react';
import { CASE_STUDIES_SEED } from '../constants';
import { CaseStudyCard } from '../components/CaseStudyCard';

export const CaseStudies: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-24 bg-neutral">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-semibold text-sm mb-6">
            Proven Results
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 text-primary">Case Studies</h1>
          <p className="text-muted text-lg leading-relaxed">
            See how we've helped companies across SaaS, E-commerce, and Healthcare achieve massive growth through better design and engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES_SEED.map(study => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
          {/* Duplicating for UI fill effect */}
          {CASE_STUDIES_SEED.map(study => (
            <CaseStudyCard key={`${study.id}-duplicate`} study={{...study, id: `${study.id}-dup`, client: `${study.client} (Global)`}} />
          ))}
        </div>
      </div>
    </div>
  );
};