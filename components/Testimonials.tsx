import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        
        {/* Simple grid for simplicity, could be marquee in full prod */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-gray-50 p-6 rounded-2xl relative">
                    <Quote className="text-gray-200 absolute top-4 right-4" size={40} />
                    <div className="flex text-yellow-400 mb-3">
                        {Array.from({length: t.rating}).map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                        ))}
                    </div>
                    <p className="text-gray-700 text-sm mb-6 leading-relaxed">"{t.comment}"</p>
                    <div className="flex items-center mt-auto">
                        <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full mr-3 object-cover" />
                        <div>
                            <h4 className="text-sm font-bold text-gray-900">{t.name}</h4>
                            <span className="text-xs text-primary">{t.role}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
