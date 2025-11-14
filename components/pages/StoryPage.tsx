
import React from 'react';
import { dummyTimeline } from '../../data/dummyData';
import AnimatedSection from '../common/AnimatedSection';

const StoryPage: React.FC = () => {
  return (
    <div>
        <div className="relative h-[60vh] flex items-center justify-center text-white text-center overflow-hidden">
            <img src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/story.png" className="absolute inset-0 w-full h-full object-cover" alt="Cinematic background"/>
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="relative z-10">
                <AnimatedSection>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">Rooted in Passion</h1>
                    <p className="mt-4 text-xl">The Journey of EXOTICUS</p>
                </AnimatedSection>
            </div>
        </div>
      
      <div className="py-20 bg-light-bg-secondary dark:bg-dark-bg-secondary">
        <div className="container mx-auto px-6">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-light-border dark:bg-dark-border"></div>
            {dummyTimeline.map((item, index) => (
              <AnimatedSection key={index}>
                <div className={`mb-12 flex items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1/2"></div>
                  <div className="z-10 w-8 h-8 rounded-full bg-light-accent dark:bg-dark-accent ring-4 ring-light-bg-secondary dark:ring-dark-bg-secondary"></div>
                  <div className="w-1/2 px-6">
                    <div className="p-6 bg-light-bg dark:bg-dark-bg rounded-2xl shadow-lg">
                      <p className="text-light-accent dark:text-dark-accent font-bold text-lg">{item.year}</p>
                      <h3 className="mt-1 font-heading text-2xl font-bold">{item.title}</h3>
                      <p className="mt-3 text-sm text-light-text/70 dark:text-dark-text-soft">{item.description}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
