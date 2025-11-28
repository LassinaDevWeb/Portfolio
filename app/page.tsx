import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroBio } from '@/components/sections/HeroBio';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { skills } from '@/data/skills';
import { projects } from '@/data/projects';
import { experiences } from '@/data/experiences';

export default function App() {
  return (
    <>
      {/* Header */}
      <Navbar />

      <main className="w-full">
        {/* Hero/Bio Section */}
        <HeroBio />

        {/* Skills Section */}
        <Skills skills={skills} />

        {/* Projects Section */}
        <Projects projects={projects} />

        {/* Experience Section */}
        <Experience experiences={experiences} />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
