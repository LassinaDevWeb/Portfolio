import { Project } from '@/types';

export const projects: Project[] = [
    {
        title: 'Restaurant Patapom – Full-Stack Web App',
        description:
            "Application complète pour un restaurant : maquettes Figma, MCD/MLD, front-end en React, back-end en Node.js/Express, gestion des menus, interface administrateur, horaires, et intégration front/back avec Docker et Git.",
        technologies: ['React', 'Node.js', 'Express', 'SQL'],
        images: [
            '/images/Patapom/accueil.png',
            '/images/Patapom/about.png',
            '/images/Patapom/contact.png',
            '/images/Patapom/horaire.png',
            '/images/Patapom/Admin_horaire.png',
            '/images/Patapom/admin_para.png',
        ],
        link: '#',
    },
    {
        title: "Génération d'Avenir – Site Associatif",
        description:
            "Développement d’un site associatif en PHP (architecture MVC) avec Bootstrap. Gestion MySQL, CRUD administrateur (ajout, modification, suppression), Product Backlog, intégration responsive et fonctionnalités métier.",
        technologies: ['PHP', 'MVC', 'MySQL', 'Bootstrap'],
        images: [
            '/images/Generation_Avenir/Accueil.png',
            '/images/Generation_Avenir/propos.png',
            '/images/Generation_Avenir/carte_blanche.png',
            '/images/Generation_Avenir/rencontrer.png',
        ],
        link: '#',
    },
];
