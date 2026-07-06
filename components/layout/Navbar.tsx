import React from 'react';
import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Barre de navigation sticky - Menu principal avec liens de navigation,
 * icônes sociales (GitHub, LinkedIn, Email) et logo
 */
export const Navbar = () => {
  return (
    <header className="w-full sticky top-0 z-50 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white backdrop-blur-md border-b border-purple-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-purple-400" />
            <span className="font-semibold text-white">Lassina</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-gray-200 hover:text-purple-400 transition-colors">A propos</a>
            <a href="#skills" className="text-gray-200 hover:text-purple-400 transition-colors">Compétence</a>
            <a href="#projects" className="text-gray-200 hover:text-purple-400 transition-colors">Projects</a>
            <a href="#experience" className="text-gray-200 hover:text-purple-400 transition-colors">Experience</a>
            <a href="/path-to-your-resume.pdf" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-purple-400 transition-colors">CV</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/LassinaDevWeb" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://linkedin.com/in/lassina-traore-284204185" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:lassina-traore@hotmail.com">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
