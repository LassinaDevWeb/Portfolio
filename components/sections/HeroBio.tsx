'use client';

import React from 'react';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * Section hero avec biographie - Présentation personnelle avec photo de profil,
 * description et liens vers projets, email et CV
 */
export const HeroBio = () => {
    const { ref, isVisible } = useScrollAnimation();
    
    return (
        <section id="about" ref={ref} className={`w-full bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-12 sm:py-16 lg:py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                    <div className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full mb-4">
                        Full Stack Developer
                    </div>
                    <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-bold">
                        Bonjour, je suis <span className="text-purple-600">Lassina Traore</span>
                    </h1>
                    <p className="text-gray-600">
                        Je suis un développeur web passionné, orienté <span className="font-bold text-violet-600">full-stack</span>, actuellement étudiant à <span className="font-bold text-violet-600">HETIC</span>à la recherche d'une <span className="font-bold text-violet-600">alternance</span>.
                        J'aime concevoir des applications web modernes, imaginer des parcours utilisateurs fluides et donner vie à des projets en passant du design à la production.
                    </p>
                    <p className="text-gray-600 mb-6">
                        Mon expérience m'a permis de travailler sur des applications complètes,
                        mêlant front-end et back-end, avec une approche centrée sur la structure, la logique métier et la qualité du code.
                    </p>

                    <p className="text-gray-600 mb">
                        J'ai notamment participé au développement d'un site de restaurant en <span className="font-bold text-violet-600">React</span> et <span className="font-bold text-violet-600">Node.js</span>,
                        à la création d'un site associatif en <span className="font-bold text-violet-600">PHP (MVC)</span> avec <span className="font-bold text-violet-600">MySQL</span>,
                        et à la modélisation de bases de données <span className="font-bold text-violet-600">(MCD/MLD)</span> pour des projets structurés.
                    </p>
                    <p className="text-gray-600 mb-6">
                        À travers ces réalisations, j'ai développé une vraie rigueur, un sens de l'analyse et une envie constante d'apprendre et d'améliorer mes pratiques.À travers ces réalisations,
                         j'ai développé une vraie rigueur, un sens de l'analyse et une envie constante d'apprendre et d'améliorer mes pratiques.
                    </p>

                    <p className="text-gray-600 mb-8">
                       Quand je ne code pas, j'aime explorer les nouvelles tendances du développement,
                        découvrir les usages de l'IA dans nos métiers et améliorer mes projets personnels.
                        Je crois en un code propre, maintenable et pensé pour l'utilisateur final.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <Button asChild className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white">
                            <a href="#projects" className="text-white">Mes Projects</a>
                        </Button>
                        <Button variant="outline" asChild className="w-full sm:w-auto border-purple-300 text-purple-700 hover:bg-purple-50">
                            <a href="mailto:lassina-traore@hotmail.com" className="whitespace-nowrap">Envoyer un Email</a>
                        </Button>
                        <Button variant="outline" asChild className="w-full sm:w-auto">
                            <a href="/pdf/CV_2026-06-26_Lassina_Traore.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                                <FileText className="w-4 h-4" />
                                <span className="whitespace-nowrap">Télécharger mon CV</span>
                            </a>
                        </Button>
                    </div>
                </div>
                <div className="relative">
                    <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                        <img
                            src="/images/PXL_20231120_102437906.MP.jpg"
                            alt="Developer portrait"
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-purple-600 via-violet-600 to-fuchsia-600 text-white p-6 rounded-xl shadow-2xl">
                        <div className="text-center">
                            <div className="text-sm opacity-90"> 4+ Année d'experiences</div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </section>
    );
};
