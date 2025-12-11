import React from 'react';
import { BLOGS } from '../constants';
import { ArrowRight, Calendar } from 'lucide-react';

const BlogSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest from ArchBytes</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Stay updated with the latest trends in architectural design, smart living, and modern interior decor.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
                <article key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                    <div className="h-48 overflow-hidden">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center text-xs text-gray-400 mb-3">
                            <Calendar size={14} className="mr-1" />
                            {blog.date}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{blog.title}</h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{blog.excerpt}</p>
                        
                        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500">By {blog.author}</span>
                            <button className="text-primary text-sm font-semibold flex items-center hover:translate-x-1 transition-transform">
                                Read More <ArrowRight size={16} className="ml-1" />
                            </button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
