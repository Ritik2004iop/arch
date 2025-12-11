import React from 'react';
import { Play } from 'lucide-react';
import { SHORT_VIDEOS } from '../constants';

const VideoSection: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <span className="w-1.5 h-8 bg-primary mr-3 rounded-full"></span>
                ArchBytes Shorts
            </h2>
             <a href="#" className="text-primary font-medium hover:underline">View All</a>
        </div>
        
        {/* Horizontal Scroll Container */}
        <div className="flex space-x-4 overflow-x-auto pb-6 no-scrollbar snap-x">
          {SHORT_VIDEOS.map((video) => (
            <div
              key={video.id}
              className="flex-none w-[180px] md:w-[220px] aspect-[9/16] relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer group snap-center"
            >
              {/* Image using object-cover to avoid black borders */}
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play fill="white" className="text-white ml-1" size={20} />
                </div>
                
                <div className="absolute bottom-0 left-0 p-4 w-full">
                  <h3 className="text-white font-semibold text-sm truncate">{video.title}</h3>
                  <p className="text-gray-300 text-xs mt-1">{video.views} views</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
