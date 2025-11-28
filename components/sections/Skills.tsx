'use client';

import React from 'react';
import { Code2, Database, Cloud, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skill } from '@/types';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface SkillsProps {
  skills: Skill[];
}

/**
 * Section compétences - Affiche les technologies groupées par catégories (Frontend, Backend, DevOps, Tools)
 * avec animation au scroll et icônes personnalisées
 */
export const Skills = ({ skills }: SkillsProps) => {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <section id="skills" ref={ref} className={`w-full bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 py-12 sm:py-16 lg:py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold">Compétence & Technologies</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une boîte à outils complète pour construire des applications web modernes et évolutives, du frontend au déploiement
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {skillGroup.category === 'Frontend' && <Globe className="w-5 h-5 text-purple-600" />}
                  {skillGroup.category === 'Backend' && <Database className="w-5 h-5 text-violet-600" />}
                  {skillGroup.category === 'DevOps' && <Cloud className="w-5 h-5 text-indigo-600" />}
                  {skillGroup.category === 'Tools' && <Code2 className="w-5 h-5 text-fuchsia-600" />}
                  {skillGroup.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary">
                      {skill}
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
