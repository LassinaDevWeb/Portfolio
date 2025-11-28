'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Experience as ExperienceType } from '@/types';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ExperienceProps {
  experiences: ExperienceType[];
}

/**
 * Section expérience et formation - Timeline chronologique des expériences professionnelles
 * et parcours académique avec alternance gauche/droite sur desktop
 */
export const Experience = ({ experiences }: ExperienceProps) => {
  const { ref, isVisible } = useScrollAnimation();
  const itemAnimations = experiences.map(() => useScrollAnimation(0.5));
  
  return (
    <section id="experience" ref={ref} className={`w-full bg-gradient-to-br from-pink-50 via-purple-50 to-violet-50 py-12 sm:py-16 lg:py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold">Expérience & Formation</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mon parcours professionnel et académique
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
            
            {experiences.map((exp, index) => (
              <div key={index} className="relative mb-8 md:mb-12 pl-8 md:pl-0" ref={itemAnimations[index].ref}>
                <div className={`flex flex-col md:flex-row gap-8 items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <Card className={index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'}>
                      <CardHeader>
                        <CardTitle>{exp.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <span>{exp.company}</span>
                          <span>•</span>
                          <span>{exp.period}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{exp.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className={`absolute left-0 md:left-1/2 w-4 h-4 rounded-full md:-translate-x-1/2 mt-6 ring-4 ring-white z-10 transition-colors duration-500 ${
                    itemAnimations[index].isVisible ? 'bg-purple-600' : 'bg-gray-300'
                  }`} />
                  <div className="flex-1 hidden md:block" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
