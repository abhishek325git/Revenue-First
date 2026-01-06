import React from 'react';
import { CaseStudy } from '../types';
import { Link } from 'react-router-dom';

interface CaseStudyCardProps {
  study: CaseStudy;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={study.screenshots[0]} 
          alt={study.client} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
          {study.industry}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold font-serif text-primary">{study.client}</h3>
        </div>
        
        <div className="flex gap-4 mb-6">
          {study.metrics.revenue_pct && (
             <div className="bg-green-50 rounded-lg p-3 flex-1 text-center">
               <span className="block text-2xl font-bold text-green-600">+{study.metrics.revenue_pct}%</span>
               <span className="text-xs text-gray-600 font-medium">Revenue</span>
             </div>
          )}
          {study.metrics.conversion_pct && (
             <div className="bg-blue-50 rounded-lg p-3 flex-1 text-center">
               <span className="block text-2xl font-bold text-blue-600">+{study.metrics.conversion_pct}%</span>
               <span className="text-xs text-gray-600 font-medium">Conversion</span>
             </div>
          )}
        </div>

        <p className="text-muted text-sm mb-6 flex-grow">{study.summary}</p>

        <div className="flex items-center gap-2 mb-6 flex-wrap">
            {study.technologies.slice(0, 3).map(tech => (
                <span key={tech} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                    {tech}
                </span>
            ))}
        </div>

        <Link 
          to="/case-studies" 
          className="w-full block text-center bg-primary text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm"
        >
          View Case Study
        </Link>
      </div>
    </div>
  );
};