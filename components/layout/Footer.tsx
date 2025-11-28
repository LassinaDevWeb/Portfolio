import React from 'react';
import { Code2, Github, Linkedin, Mail } from 'lucide-react';

/**
 * Pied de page - Copyright, liens sociaux et informations de contact
 */
export const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Code2 className="w-5 h-5 text-purple-400" />
              <span>Lassina Traore</span>
            </div>
            <p className="text-gray-400 text-sm">Full Stack Developer</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/LassinaDevWeb"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/lassina-traore-284204185/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:lassina-traore@hotmail.com"
              className="hover:text-blue-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© 2025 Lassina Traore.</p>
        </div>
      </div>
    </footer>
  );
};
