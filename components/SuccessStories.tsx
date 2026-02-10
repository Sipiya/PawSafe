
import React from 'react';
import { SuccessStory } from '../types';

interface Props {
  stories: SuccessStory[];
}

const SuccessStories: React.FC<Props> = ({ stories }) => {
  return (
    <section className="py-20 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The Miracle of Kindness</h2>
          <p className="text-emerald-200/60 max-w-2xl mx-auto italic">Drag the slider or hover to see the transformations from pain to paradise.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map(story => (
            <div key={story.id} className="group bg-emerald-900/40 rounded-3xl border border-emerald-800/50 p-6 hover:bg-emerald-900/60 transition duration-500">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                <img 
                  src={story.afterImg} 
                  alt="After" 
                  className="w-full h-full object-cover absolute inset-0 z-10 group-hover:opacity-0 transition-opacity duration-700"
                />
                <img 
                  src={story.beforeImg} 
                  alt="Before" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
                  Hover to see "Before"
                </div>
              </div>
              <h3 className="text-2xl font-serif italic mb-3">{story.title}</h3>
              <p className="text-emerald-100/70 text-sm mb-6 leading-relaxed">{story.description}</p>
              {story.metrics && (
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  {story.metrics}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
