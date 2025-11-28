'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectCarousel } from '@/components/ProjectCarousel';
import { Project } from '@/types';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ProjectsProps {
  projects: Project[];
}

/**
 * Section projets - Affiche les projets réalisés avec carousel d'images,
 * technologies utilisées et liens externes
 */
export const Projects = ({ projects }: ProjectsProps) => {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section id="projects" ref={ref} className={`w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 sm:py-16 lg:py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold">Projets Réalisés</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une sélection de projets récents démontrant mon expertise en développement full-stack
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader>
                <ProjectCarousel images={project.images} />
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2">{project.title}</CardTitle>
                <CardDescription className="mb-4">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
