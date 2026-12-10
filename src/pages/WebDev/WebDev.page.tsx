import { motion } from 'framer-motion';
import {
  Button,
  Card,
  Container,
  Flex,
  Grid,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Tooltip,
} from '@mantine/core';
import {
  IconApi,
  IconApps,
  IconArrowRight,
  IconBrandGithub,
  IconBrandWhatsapp,
  IconBrain,
  IconCalendarEvent,
  IconCloudUpload,
  IconServer,
  IconCode,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconHammer,
  IconLanguage,
  IconLayoutDashboard,
  IconLayoutGrid,
  IconMapPin,
  IconRobot,
  IconScale,
  IconSearch,
  IconShieldCheck,
  IconShoppingBag,
  IconSparkles,
  IconToolsKitchen2,
  IconWorldWww,
} from '@tabler/icons-react';

import BusinessLandingImg from './img/BusinessLanding.webp';
import CompetitionWebsiteImg from './img/CompetitionWebsite.webp';
import { CreationVisual, type CreationLayout } from './img/CreationVisual';
import { HeroBullets } from './HeroBullets';
import { Link } from 'react-router-dom';
import OnlineStoreImg from './img/OnlineStore.webp';
import PortfolioImg from './img/PortfolioWebsite.webp';
import ProjectsSection from './ProjectsSection';
import WebAppTemplatePromoImg from './img/WebAppTemplatePromo.svg';
import { WhatsAppAgentVisual } from './img/WhatsAppAgentVisual';
import classes from './WebDevPage.module.css';
import { useLanguage } from '@/i18n/language';

export default function WebDevPage() {
  const { language } = useLanguage();
  const copy = {
    en: {
      whatCreate: 'What I Create',
      whatCreateDesc:
        'From sleek portfolios to powerful e-commerce platforms - I design and build digital experiences that match your goals and brand identity.',
      services: 'My Services',
      servicesDesc: 'Comprehensive web development solutions tailored to your business needs',
      stack: 'Tech Stack',
      stackDesc: 'The tools behind the projects above, chosen for speed, reliability and easy hand-off.',
      stackGroups: {
        frontend: 'Frontend',
        backend: 'Backend & Data',
        hosting: 'Hosting & DevOps',
        cms: 'CMS & Platforms',
      },
      projects: 'My Projects',
      projectsDesc:
        "Explore some of my recent work and see how I've helped businesses achieve their goals",
      aiTitle: 'AI Integration Inside Web App Workflows',
      aiDesc:
        'I design AI-powered experiences directly inside web apps, from smart search and task execution to workflow automation, local agents, and multimodal features.',
      aiCards: [
        {
          title: 'Search & Retrieval',
          desc: 'Semantic search, RAG flows, document lookup, knowledge assistants, and context-aware user support.',
          icon: 'search',
        },
        {
          title: 'Tasks & Agents',
          desc: 'Task runners, assistant panels, local agents with Ollama, tool orchestration, and human-in-the-loop actions.',
          icon: 'robot',
        },
        {
          title: 'Automation & AI UX',
          desc: 'Automated workflows, prompt pipelines, VLM-powered image understanding, and cloud AI integrations for production apps.',
          icon: 'brain',
        },
      ],
      aiLocalTitle: 'Local-first AI stack',
      aiLocalDesc:
        'For privacy-focused workflows, I can integrate local models with Ollama, VLM pipelines, and on-device agents for controlled, low-latency experiences.',
      aiCloudTitle: 'Cloud AI providers',
      aiCloudDesc:
        'When the product needs stronger hosted intelligence, I can connect OpenAI, Claude, and Google APIs for generation, reasoning, classification, and multimodal tasks.',
      aiWhatsappTitle: 'WhatsApp Business agent',
      aiWhatsappDesc:
        'Connect a WhatsApp Business agent that stays online 24/7, answers every inbound message, and replies using your provided business data—catalog, FAQs, pricing, and policies—so customers get consistent support without waiting for a human.',
      aiWhatsappPoints: [
        '24/7 auto-replies on WhatsApp Business',
        'Answers grounded in your product and company data',
        'Handles FAQs, pricing, and lead capture at scale',
      ],
      aiLocalCtaTitle: 'Need full on-premise AI infrastructure?',
      aiLocalCtaDesc:
        'Explore dedicated local servers, hardware tiers, vLLM stacks, and lifecycle support—not only integrations inside your web apps.',
      aiLocalCtaButton: 'Explore Local AI Sovereignty',
      templateTitle: 'Free Web App Template',
      templateDesc:
        'A production-ready starter for modern web apps, built with Next.js, Express, TypeScript, and clean project architecture. It is fully usable, free for everyone, and ready to speed up your next build.',
      templateBadge: 'Open source starter',
      templateHighlights: [
        'Free to use for personal and commercial projects',
        'Monorepo setup with frontend, backend, and shared package',
        'Production-minded stack with Docker, CI/CD, and API docs',
      ],
      templatePrimary: 'View on GitHub',
      templateSecondary: 'See projects first',
      ctaTitle: 'Ready to Launch Your Next Project?',
      ctaDesc:
        "Whether you need a modern portfolio, a business website, or a full-stack app - I can make it happen. Let's discuss how we can bring your vision to life.",
      cta: 'Get in Touch',
    },
    fr: {
      whatCreate: 'Ce que je cree',
      whatCreateDesc:
        'Du portfolio elegant a la plateforme e-commerce, je cree des experiences digitales alignees a vos objectifs.',
      services: 'Mes Services',
      servicesDesc: 'Des solutions web completes adaptees a vos besoins',
      stack: 'Stack Technique',
      stackDesc: 'Les outils derriere les projets ci-dessus, choisis pour la vitesse, la fiabilite et une prise en main facile.',
      stackGroups: {
        frontend: 'Frontend',
        backend: 'Backend & donnees',
        hosting: 'Hebergement & DevOps',
        cms: 'CMS & plateformes',
      },
      projects: 'Mes Projets',
      projectsDesc: 'Decouvrez quelques projets recents realises pour mes clients',
      aiTitle: 'Integration IA dans les workflows web app',
      aiDesc:
        'J integre des experiences IA directement dans les applications web, de la recherche intelligente a l execution de taches, l automatisation et les fonctions multimodales.',
      aiCards: [
        {
          title: 'Recherche & retrieval',
          desc: 'Recherche semantique, flux RAG, exploration documentaire, assistants de connaissance et support contextuel.',
          icon: 'search',
        },
        {
          title: 'Taches & agents',
          desc: 'Executions de taches, panneaux assistants, agents locaux avec Ollama, orchestration d outils et actions avec validation humaine.',
          icon: 'robot',
        },
        {
          title: 'Automatisation & UX IA',
          desc: 'Workflows automatises, pipelines de prompts, analyse d images via VLM et integrations cloud IA pour des apps de production.',
          icon: 'brain',
        },
      ],
      aiLocalTitle: 'Stack IA locale',
      aiLocalDesc:
        'Pour les workflows sensibles a la confidentialite, je peux integrer des modeles locaux avec Ollama, des pipelines VLM et des agents on-device.',
      aiCloudTitle: 'Fournisseurs IA cloud',
      aiCloudDesc:
        'Quand le produit demande plus de puissance, je peux connecter OpenAI, Claude et Google APIs pour generation, raisonnement, classification et taches multimodales.',
      aiWhatsappTitle: 'Agent WhatsApp Business',
      aiWhatsappDesc:
        'Connectez un agent WhatsApp Business disponible 24h/24, qui repond a chaque message entrant a partir de vos donnees metier—catalogue, FAQ, tarifs et politiques—pour un support client constant sans attente.',
      aiWhatsappPoints: [
        'Reponses automatiques 24h/24 sur WhatsApp Business',
        'Reponses basees sur vos donnees produit et entreprise',
        'FAQ, tarifs et capture de leads a grande echelle',
      ],
      aiLocalCtaTitle: 'Besoin d une infrastructure IA on-premise complete ?',
      aiLocalCtaDesc:
        'Decouvrez serveurs locaux, paliers materiel, stack vLLM et support cycle de vie—pas seulement l integration dans vos apps web.',
      aiLocalCtaButton: 'Voir la souverainete IA locale',
      templateTitle: 'Template gratuit pour web app',
      templateDesc:
        'Un starter moderne et pret pour la production, construit avec Next.js, Express, TypeScript et une architecture propre. Il est totalement utilisable, gratuit pour tout le monde, et ideal pour accelerer un nouveau projet.',
      templateBadge: 'Starter open source',
      templateHighlights: [
        'Gratuit pour usage personnel et commercial',
        'Monorepo avec frontend, backend et package partage',
        'Stack pensee production avec Docker, CI/CD et documentation API',
      ],
      templatePrimary: 'Voir sur GitHub',
      templateSecondary: 'Voir les projets',
      ctaTitle: 'Pret a lancer votre prochain projet ?',
      ctaDesc: 'Parlons de votre idee et construisons une solution web moderne ensemble.',
      cta: 'Me contacter',
    },
    es: {
      whatCreate: 'Lo que creo',
      whatCreateDesc:
        'Desde portafolios elegantes hasta e-commerce potentes, creo experiencias digitales alineadas con tus objetivos.',
      services: 'Mis Servicios',
      servicesDesc: 'Soluciones web completas adaptadas a tu negocio',
      stack: 'Stack Tecnologico',
      stackDesc: 'Las herramientas detras de los proyectos anteriores, elegidas por velocidad, fiabilidad y facil entrega.',
      stackGroups: {
        frontend: 'Frontend',
        backend: 'Backend y datos',
        hosting: 'Hosting y DevOps',
        cms: 'CMS y plataformas',
      },
      projects: 'Mis Proyectos',
      projectsDesc: 'Explora algunos de mis trabajos recientes',
      aiTitle: 'Integracion de IA en workflows web app',
      aiDesc:
        'Integro experiencias con IA directamente dentro de aplicaciones web, desde busqueda inteligente y ejecucion de tareas hasta automatizacion, agentes locales y funciones multimodales.',
      aiCards: [
        {
          title: 'Busqueda y retrieval',
          desc: 'Busqueda semantica, flujos RAG, consulta de documentos, asistentes de conocimiento y soporte contextual.',
          icon: 'search',
        },
        {
          title: 'Tareas y agentes',
          desc: 'Ejecutores de tareas, paneles asistentes, agentes locales con Ollama, orquestacion de herramientas y acciones con supervision humana.',
          icon: 'robot',
        },
        {
          title: 'Automatizacion y UX IA',
          desc: 'Workflows automatizados, pipelines de prompts, analisis visual con VLM e integraciones cloud IA para apps en produccion.',
          icon: 'brain',
        },
      ],
      aiLocalTitle: 'Stack IA local',
      aiLocalDesc:
        'Para flujos centrados en privacidad, puedo integrar modelos locales con Ollama, pipelines VLM y agentes on-device para experiencias rapidas y controladas.',
      aiCloudTitle: 'Proveedores IA cloud',
      aiCloudDesc:
        'Cuando el producto necesita mas potencia alojada, puedo conectar OpenAI, Claude y Google APIs para generacion, razonamiento, clasificacion y tareas multimodales.',
      aiWhatsappTitle: 'Agente WhatsApp Business',
      aiWhatsappDesc:
        'Conecta un agente de WhatsApp Business disponible 24/7, que responde a cada mensaje entrante usando tus datos de negocio—catalogo, FAQ, precios y politicas—para un soporte constante sin esperar a una persona.',
      aiWhatsappPoints: [
        'Respuestas automaticas 24/7 en WhatsApp Business',
        'Respuestas basadas en tus datos de producto y empresa',
        'FAQ, precios y captacion de leads a escala',
      ],
      aiLocalCtaTitle: 'Necesitas infraestructura IA on-premise completa?',
      aiLocalCtaDesc:
        'Explora servidores locales, niveles de hardware, stack vLLM y soporte de ciclo de vida—no solo integraciones en tus apps web.',
      aiLocalCtaButton: 'Explorar soberania IA local',
      templateTitle: 'Template gratis para web app',
      templateDesc:
        'Un starter moderno y listo para produccion, construido con Next.js, Express, TypeScript y una arquitectura limpia. Es totalmente utilizable, gratis para todos, y perfecto para acelerar tu proximo proyecto.',
      templateBadge: 'Starter open source',
      templateHighlights: [
        'Gratis para proyectos personales y comerciales',
        'Monorepo con frontend, backend y paquete compartido',
        'Stack orientado a produccion con Docker, CI/CD y documentacion API',
      ],
      templatePrimary: 'Ver en GitHub',
      templateSecondary: 'Ver proyectos',
      ctaTitle: 'Listo para lanzar tu proximo proyecto?',
      ctaDesc: 'Hablemos de tu idea y construyamos una solucion web moderna.',
      cta: 'Contactar',
    },
  } as const;
  const t = copy[language];
  const servicesByLanguage = {
    en: [
      {
        title: 'Custom Website Development',
        desc: 'From landing pages to full business websites, I build responsive, fast and conversion-focused sites tailored to your goals and brand.',
        icon: <IconDeviceDesktop size={40} color="cyan" />,
      },
      {
        title: 'E-commerce & Online Stores',
        desc: 'Secure online shops with Next.js, WordPress or YouCan: product catalog, Stripe or cash-on-delivery checkout, and easy order management.',
        icon: <IconShoppingBag size={40} color="cyan" />,
      },
      {
        title: 'SEO & Local SEO',
        desc: 'Technical SEO, schema markup, Google Business Profile, local citations and fast pages, so you rank in Google and Maps for "near me" searches.',
        icon: <IconMapPin size={40} color="cyan" />,
      },
      {
        title: 'GEO: AI Search Optimization',
        desc: 'Generative Engine Optimization gets your business cited in ChatGPT, Perplexity and Google AI Overviews with structured data, llms.txt, citations and answer-ready content.',
        icon: <IconSparkles size={40} color="cyan" />,
      },
      {
        title: 'Hosting & Deployment',
        desc: 'Fast, secure hosting with your domain, SSL, business email setup and CDN, on Vercel, managed WordPress or your own server. I handle the launch end to end.',
        icon: <IconCloudUpload size={40} color="cyan" />,
      },
      {
        title: 'Maintenance & Support',
        desc: 'Updates, backups, uptime monitoring, security patches and content changes on a simple monthly plan, so your site stays fast, safe and current.',
        icon: <IconShieldCheck size={40} color="cyan" />,
      },
      {
        title: 'Website Builders & CMS',
        desc: 'Need to edit content yourself? I set up and customize WordPress, Wix or YouCan sites to match your brand and workflow.',
        icon: <IconLayoutGrid size={40} color="cyan" />,
      },
      {
        title: 'API Integration & Automation',
        desc: 'Connect your website to booking tools, CRMs, payment providers and automations through REST or GraphQL APIs.',
        icon: <IconApi size={40} color="cyan" />,
      },
      {
        title: 'Performance & Security',
        desc: 'Core Web Vitals tuning, image optimization, analytics setup and hardened configurations for a fast, trustworthy site.',
        icon: <IconWorldWww size={40} color="cyan" />,
      },
    ],
    fr: [
      {
        title: 'Developpement de sites sur mesure',
        desc: 'De la landing page au site vitrine complet, je cree des sites rapides, responsives et penses pour convertir.',
        icon: <IconDeviceDesktop size={40} color="cyan" />,
      },
      {
        title: 'E-commerce & boutiques en ligne',
        desc: 'Boutiques securisees avec Next.js, WordPress ou YouCan: catalogue, paiement Stripe ou a la livraison, gestion des commandes simple.',
        icon: <IconShoppingBag size={40} color="cyan" />,
      },
      {
        title: 'SEO & referencement local',
        desc: 'SEO technique, donnees structurees, fiche Google Business, citations locales et pages rapides pour apparaitre sur Google et Maps.',
        icon: <IconMapPin size={40} color="cyan" />,
      },
      {
        title: 'GEO: optimisation pour les IA',
        desc: 'Le Generative Engine Optimization fait citer votre entreprise par ChatGPT, Perplexity et Google AI Overviews: donnees structurees, llms.txt, citations et contenus clairs.',
        icon: <IconSparkles size={40} color="cyan" />,
      },
      {
        title: 'Hebergement & mise en ligne',
        desc: 'Hebergement rapide et securise: domaine, SSL, emails pro et CDN, sur Vercel, WordPress gere ou votre serveur. Je gere tout le lancement.',
        icon: <IconCloudUpload size={40} color="cyan" />,
      },
      {
        title: 'Maintenance & support',
        desc: 'Mises a jour, sauvegardes, surveillance, correctifs de securite et modifications de contenu avec un forfait mensuel simple.',
        icon: <IconShieldCheck size={40} color="cyan" />,
      },
      {
        title: 'Solutions CMS & builders',
        desc: 'Mise en place et personnalisation de WordPress, Wix ou YouCan pour modifier votre contenu vous-meme.',
        icon: <IconLayoutGrid size={40} color="cyan" />,
      },
      {
        title: 'Integration API & automatisation',
        desc: 'Connexion de votre site aux outils de reservation, CRM, paiements et automatisations via API REST/GraphQL.',
        icon: <IconApi size={40} color="cyan" />,
      },
      {
        title: 'Performance & securite',
        desc: 'Optimisation Core Web Vitals, images, analytics et configuration securisee pour un site rapide et fiable.',
        icon: <IconWorldWww size={40} color="cyan" />,
      },
    ],
    es: [
      {
        title: 'Desarrollo web a medida',
        desc: 'Desde landing pages hasta sitios de negocio completos, creo webs rapidas, responsivas y orientadas a convertir.',
        icon: <IconDeviceDesktop size={40} color="cyan" />,
      },
      {
        title: 'E-commerce y tiendas online',
        desc: 'Tiendas seguras con Next.js, WordPress o YouCan: catalogo, pago con Stripe o contra entrega y gestion de pedidos sencilla.',
        icon: <IconShoppingBag size={40} color="cyan" />,
      },
      {
        title: 'SEO y SEO local',
        desc: 'SEO tecnico, datos estructurados, perfil de Google Business, citas locales y paginas rapidas para aparecer en Google y Maps.',
        icon: <IconMapPin size={40} color="cyan" />,
      },
      {
        title: 'GEO: optimizacion para IA',
        desc: 'La Generative Engine Optimization hace que ChatGPT, Perplexity y Google AI Overviews citen tu negocio: datos estructurados, llms.txt, citas y contenido claro.',
        icon: <IconSparkles size={40} color="cyan" />,
      },
      {
        title: 'Hosting y despliegue',
        desc: 'Hosting rapido y seguro: dominio, SSL, correo profesional y CDN, en Vercel, WordPress gestionado o tu servidor. Me encargo del lanzamiento.',
        icon: <IconCloudUpload size={40} color="cyan" />,
      },
      {
        title: 'Mantenimiento y soporte',
        desc: 'Actualizaciones, copias de seguridad, monitoreo, parches de seguridad y cambios de contenido con un plan mensual simple.',
        icon: <IconShieldCheck size={40} color="cyan" />,
      },
      {
        title: 'Constructores web y CMS',
        desc: 'Configuro y personalizo WordPress, Wix o YouCan para que puedas editar tu contenido.',
        icon: <IconLayoutGrid size={40} color="cyan" />,
      },
      {
        title: 'Integracion API y automatizacion',
        desc: 'Conecto tu web con herramientas de reservas, CRM, pagos y automatizaciones mediante APIs REST o GraphQL.',
        icon: <IconApi size={40} color="cyan" />,
      },
      {
        title: 'Rendimiento y seguridad',
        desc: 'Optimizacion de Core Web Vitals, imagenes, analitica y configuracion segura para una web rapida y confiable.',
        icon: <IconWorldWww size={40} color="cyan" />,
      },
    ],
  } as const;
  const services = servicesByLanguage[language];
  const aiIcons = {
    search: <IconSearch size={28} color="var(--mantine-color-cyan-5)" />,
    robot: <IconRobot size={28} color="var(--mantine-color-cyan-5)" />,
    brain: <IconBrain size={28} color="var(--mantine-color-cyan-5)" />,
  } as const;

  const aiProviders = [
    {
      name: 'Ollama',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFVZ9JJ3PrF8m-lYW-rPzJpZJVMzq3CwpdsQ&s',
    },
    {
      name: 'OpenAI',
      src: 'https://cdn-icons-png.flaticon.com/128/12222/12222560.png',
    },
    {
      name: 'Claude',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnM91o7r1wba01xcHW15PLqbe-ONaTIjOO3g&s',
    },
    {
      name: 'Google AI',
      src: 'https://cdn.simpleicons.org/google/ffffff',
    },
    {
      name: 'VLLM',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5VFscDMrJeE01Pjg3I1l2wfmNCYtD_pnLvg&s',
    },
  ];

  const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
  const stackGroups = [
    {
      key: 'frontend',
      items: [
        { name: 'React', src: si('react') },
        { name: 'Next.js', src: si('nextdotjs') },
        { name: 'TypeScript', src: si('typescript') },
        { name: 'Angular', src: si('angular') },
        { name: 'Vite', src: si('vite') },
        { name: 'Mantine', src: si('mantine') },
        { name: 'Tailwind CSS', src: si('tailwindcss') },
      ],
    },
    {
      key: 'backend',
      items: [
        { name: 'Node.js', src: si('nodedotjs') },
        { name: 'Express', src: si('express') },
        { name: 'FastAPI', src: si('fastapi') },
        { name: 'PostgreSQL', src: si('postgresql') },
        { name: 'MongoDB', src: si('mongodb') },
        { name: 'Stripe', src: si('stripe') },
      ],
    },
    {
      key: 'hosting',
      items: [
        { name: 'Docker', src: si('docker') },
        { name: 'Nginx', src: si('nginx') },
        { name: 'Vercel', src: si('vercel') },
        { name: 'Railway', src: si('railway') },
        { name: 'GitHub Actions', src: si('githubactions') },
        { name: 'Git', src: si('git') },
      ],
    },
    {
      key: 'cms',
      items: [
        { name: 'WordPress', src: si('wordpress') },
        { name: 'Elementor', src: si('elementor') },
        { name: 'Hostinger', src: si('hostinger') },
        { name: 'Wix', src: si('wix') },
        { name: 'YouCan', src: null },
      ],
    },
  ] as const;

  // Media is shared across languages; text below is matched by index.
  const creationMedia: Array<
    | { kind: 'image'; src: string }
    | {
        kind: 'visual';
        icon: typeof IconCode;
        layout: CreationLayout;
        accent: 'mint' | 'peach' | 'lavender';
      }
  > = [
    { kind: 'visual', icon: IconToolsKitchen2, layout: 'grid', accent: 'peach' },
    { kind: 'visual', icon: IconCalendarEvent, layout: 'hero', accent: 'lavender' },
    { kind: 'visual', icon: IconHammer, layout: 'hero', accent: 'mint' },
    { kind: 'visual', icon: IconScale, layout: 'hero', accent: 'lavender' },
    { kind: 'image', src: OnlineStoreImg },
    { kind: 'image', src: BusinessLandingImg },
    { kind: 'visual', icon: IconLanguage, layout: 'hero', accent: 'mint' },
    { kind: 'image', src: PortfolioImg },
    { kind: 'visual', icon: IconLayoutDashboard, layout: 'dashboard', accent: 'mint' },
    { kind: 'visual', icon: IconApps, layout: 'grid', accent: 'lavender' },
    { kind: 'visual', icon: IconDeviceMobile, layout: 'phone', accent: 'mint' },
    { kind: 'image', src: CompetitionWebsiteImg },
  ];

  const creationsByLanguage = {
    en: [
      {
        title: 'Restaurant & Café Websites',
        description:
          'Appetizing sites with digital menus, online ordering, table reservations, opening hours and Google Maps, so hungry visitors become customers.',
        label: 'Order online',
        chips: ['Menu', 'Specials', 'Reserve'],
      },
      {
        title: 'Booking Sites for Salons, Barbers & Clinics',
        description:
          'Online appointment booking with services, staff, prices and reminders, so clients can book 24/7 without calling.',
        label: 'Book now',
        chips: ['Mon 10:00', 'Tue 14:30', 'Wed 09:15'],
      },
      {
        title: 'Trades & Home-Service Sites',
        description:
          'Lead-generation sites for plumbers, electricians, roofers and HVAC pros, with quote forms, click-to-call and local "near me" SEO.',
        label: 'Get a free quote',
        chips: ['Plumbing', 'Roofing', 'HVAC'],
      },
      {
        title: 'Law Firm & Professional Sites',
        description:
          'High-trust websites for lawyers, accountants and consultants: practice areas, case results, reviews and intake forms that qualify leads.',
        label: 'Free consultation',
        chips: ['Practice areas', 'Results', 'Reviews'],
      },
      {
        title: 'Online Stores',
        description:
          'Fully functional and visually appealing e-commerce websites with secure checkout, product management, and responsive design for all devices.',
        label: '',
        chips: [],
      },
      {
        title: 'Business Landing Pages',
        description:
          'Clean, conversion-optimized landing pages to promote your business, product, or service with clear messaging and call-to-action elements.',
        label: '',
        chips: [],
      },
      {
        title: 'Multilingual Websites',
        description:
          'One site in English, French, Spanish or Arabic (RTL), with proper hreflang and localized SEO so each audience finds you in its own language.',
        label: 'EN · FR · ES',
        chips: ['hreflang', 'RTL ready', 'Local SEO'],
      },
      {
        title: 'Portfolio Websites',
        description:
          'Elegant and fast-loading portfolio websites to showcase your work, skills, and personal brand — designed for freelancers, creatives, and professionals.',
        label: '',
        chips: [],
      },
      {
        title: 'Web Apps & Dashboards',
        description:
          'Custom admin panels, client portals and internal tools with authentication, roles, charts and real-time data.',
        label: '',
        chips: ['Leads 128', 'Sales +12%', 'Tasks 9'],
      },
      {
        title: 'SaaS Frontends',
        description:
          'Marketing site, pricing, sign-up and the app itself: polished, fast SaaS interfaces built with React, Next.js and TypeScript.',
        label: 'Start free trial',
        chips: ['Starter', 'Pro', 'Team'],
      },
      {
        title: 'PWAs & Mobile-Friendly Apps',
        description:
          'Installable progressive web apps that feel native on phones: add to home screen, offline support and app-like navigation.',
        label: 'Install app',
        chips: ['Works offline', 'Home screen', 'Push alerts'],
      },
      {
        title: 'Competition Websites',
        description:
          'Interactive competition or giveaway websites with dynamic forms, leaderboards, and automated submissions — perfect for marketing campaigns.',
        label: '',
        chips: [],
      },
    ],
    fr: [
      {
        title: 'Sites pour restaurants & cafes',
        description:
          'Sites appetissants avec menu digital, commande en ligne, reservation de table, horaires et Google Maps pour transformer les visiteurs en clients.',
        label: 'Commander',
        chips: ['Menu', 'Suggestions', 'Reserver'],
      },
      {
        title: 'Reservation pour salons, barbiers & cliniques',
        description:
          'Prise de rendez-vous en ligne avec prestations, equipe, tarifs et rappels: vos clients reservent 24h/24 sans appeler.',
        label: 'Reserver',
        chips: ['Lun 10:00', 'Mar 14:30', 'Mer 09:15'],
      },
      {
        title: 'Sites pour artisans & services a domicile',
        description:
          'Sites generateurs de leads pour plombiers, electriciens, couvreurs et chauffagistes: devis en ligne, appel en un clic et SEO local.',
        label: 'Devis gratuit',
        chips: ['Plomberie', 'Toiture', 'Chauffage'],
      },
      {
        title: "Sites pour cabinets d'avocats & professions liberales",
        description:
          'Sites de confiance pour avocats, comptables et consultants: domaines d expertise, resultats, avis clients et formulaires de qualification.',
        label: 'Consultation gratuite',
        chips: ['Expertises', 'Resultats', 'Avis'],
      },
      {
        title: 'Boutiques en ligne',
        description:
          'E-commerce complet avec paiement securise, gestion produits et experience responsive.',
        label: '',
        chips: [],
      },
      {
        title: 'Landing pages business',
        description:
          'Landing pages claires et optimisees conversion pour promouvoir votre activite avec des CTA efficaces.',
        label: '',
        chips: [],
      },
      {
        title: 'Sites multilingues',
        description:
          'Un seul site en francais, anglais, espagnol ou arabe (RTL), avec hreflang et SEO localise pour chaque audience.',
        label: 'FR · EN · ES',
        chips: ['hreflang', 'RTL', 'SEO local'],
      },
      {
        title: 'Sites Portfolio',
        description:
          'Sites portfolio elegants et rapides pour mettre en valeur vos projets, competences et votre image professionnelle.',
        label: '',
        chips: [],
      },
      {
        title: 'Web apps & tableaux de bord',
        description:
          'Back-offices, portails clients et outils internes sur mesure avec authentification, roles, graphiques et donnees en temps reel.',
        label: '',
        chips: ['Leads 128', 'Ventes +12%', 'Taches 9'],
      },
      {
        title: 'Frontends SaaS',
        description:
          'Site vitrine, tarifs, inscription et application: des interfaces SaaS rapides et soignees en React, Next.js et TypeScript.',
        label: 'Essai gratuit',
        chips: ['Starter', 'Pro', 'Team'],
      },
      {
        title: 'PWA & apps mobile-friendly',
        description:
          'Applications web installables qui se comportent comme des apps natives: ecran d accueil, mode hors ligne et navigation fluide.',
        label: "Installer l'app",
        chips: ['Hors ligne', 'Ecran d accueil', 'Notifications'],
      },
      {
        title: 'Sites de concours',
        description:
          'Sites interactifs de concours avec formulaires dynamiques, classements et soumissions automatisees.',
        label: '',
        chips: [],
      },
    ],
    es: [
      {
        title: 'Sitios para restaurantes y cafeterias',
        description:
          'Sitios con menu digital, pedidos online, reservas, horarios y Google Maps para convertir visitas en clientes.',
        label: 'Pedir online',
        chips: ['Menu', 'Especiales', 'Reservar'],
      },
      {
        title: 'Reservas para salones, barberias y clinicas',
        description:
          'Citas online con servicios, equipo, precios y recordatorios: tus clientes reservan 24/7 sin llamar.',
        label: 'Reservar',
        chips: ['Lun 10:00', 'Mar 14:30', 'Mie 09:15'],
      },
      {
        title: 'Sitios para oficios y servicios a domicilio',
        description:
          'Sitios de captacion para fontaneros, electricistas, techadores y climatizacion: presupuestos, llamada directa y SEO local.',
        label: 'Presupuesto gratis',
        chips: ['Fontaneria', 'Tejados', 'Climatizacion'],
      },
      {
        title: 'Sitios para abogados y profesionales',
        description:
          'Sitios de confianza para abogados, contables y consultores: areas de practica, resultados, resenas y formularios de captacion.',
        label: 'Consulta gratis',
        chips: ['Areas', 'Resultados', 'Resenas'],
      },
      {
        title: 'Tiendas online',
        description:
          'E-commerce completo y atractivo con pago seguro, gestion de productos y diseno responsive.',
        label: '',
        chips: [],
      },
      {
        title: 'Landing pages de negocio',
        description:
          'Landing pages limpias y optimizadas para conversion, con mensajes claros y CTA efectivos.',
        label: '',
        chips: [],
      },
      {
        title: 'Sitios multilingues',
        description:
          'Un solo sitio en espanol, ingles, frances o arabe (RTL), con hreflang y SEO localizado para cada audiencia.',
        label: 'ES · EN · FR',
        chips: ['hreflang', 'RTL', 'SEO local'],
      },
      {
        title: 'Sitios de Portfolio',
        description:
          'Sitios portfolio elegantes y rapidos para mostrar tu trabajo, habilidades y marca personal.',
        label: '',
        chips: [],
      },
      {
        title: 'Web apps y dashboards',
        description:
          'Paneles de administracion, portales de clientes y herramientas internas con autenticacion, roles, graficos y datos en tiempo real.',
        label: '',
        chips: ['Leads 128', 'Ventas +12%', 'Tareas 9'],
      },
      {
        title: 'Frontends SaaS',
        description:
          'Sitio de marketing, precios, registro y la app: interfaces SaaS rapidas y cuidadas con React, Next.js y TypeScript.',
        label: 'Prueba gratis',
        chips: ['Starter', 'Pro', 'Team'],
      },
      {
        title: 'PWA y apps mobile-friendly',
        description:
          'Apps web instalables que se sienten nativas en el movil: pantalla de inicio, modo offline y navegacion fluida.',
        label: 'Instalar app',
        chips: ['Offline', 'Pantalla inicio', 'Alertas'],
      },
      {
        title: 'Sitios para concursos',
        description:
          'Sitios interactivos para sorteos o concursos con formularios dinamicos y envios automatizados.',
        label: '',
        chips: [],
      },
    ],
  } as const;
  const Creation = creationsByLanguage[language];

  return (
    <Container size="xl">
      {/* HERO */}
      <HeroBullets />

      <div className={classes.accentLine} style={{ marginTop: 'var(--mantine-spacing-xl)' }} />

      {/* What i Create */}
      <section className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Title className={classes.sectionTitle}>{t.whatCreate}</Title>
          <Text className={classes.sectionDescription} c="dimmed" mb="xl">
            {t.whatCreateDesc}
          </Text>
        </motion.div>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg" mt="xl">
          {Creation.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card shadow="md" radius="lg" className={classes.card} withBorder>
                <Card.Section>
                  {(() => {
                    const media = creationMedia[index];
                    if (media.kind === 'image') {
                      return <Image src={media.src} alt={project.title} height={200} fit="cover" />;
                    }
                    return (
                      <CreationVisual
                        icon={media.icon}
                        layout={media.layout}
                        accent={media.accent}
                        label={project.label}
                        chips={[...project.chips]}
                      />
                    );
                  })()}
                </Card.Section>

                <Stack gap="xs" p="md">
                  <Text fw={600} size="lg">
                    {project.title}
                  </Text>
                  <Text size="sm" c="dimmed" lineClamp={3}>
                    {project.description}
                  </Text>
                </Stack>
              </Card>
            </motion.div>
          ))}
        </SimpleGrid>
      </section>

      <Container size="xl">
        <div className={classes.accentLine} />
      </Container>

      {/* SERVICES */}
      <section className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Title className={classes.sectionTitle}>{t.services}</Title>
          <Text className={classes.sectionDescription} c="dimmed" mb="xl">
            {t.servicesDesc}
          </Text>
        </motion.div>

        <Grid gutter="lg">
          {services.map((s, i) => (
            <Grid.Col key={i} span={{ base: 12, sm: 6, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card shadow="md" radius="lg" p="xl" className={classes.serviceCard}>
                  <Stack align="center" gap="md">
                    <div
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        background:
                          'linear-gradient(135deg, rgba(0, 200, 255, 0.1) 0%, rgba(0, 150, 255, 0.1) 100%)',
                      }}
                    >
                      {s.icon}
                    </div>
                    <Text fw={700} size="lg" ta="center">
                      {s.title}
                    </Text>
                    <Text size="sm" c="dimmed" ta="center" lineClamp={5}>
                      {s.desc}
                    </Text>
                  </Stack>
                </Card>
              </motion.div>
            </Grid.Col>
          ))}
        </Grid>
      </section>

      <Container size="xl">
        <div className={classes.accentLine} />
      </Container>

      {/* AI Integration */}
      <section className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Title className={classes.sectionTitle}>{t.aiTitle}</Title>
          <Text className={classes.sectionDescription} c="dimmed" mb="xl">
            {t.aiDesc}
          </Text>
        </motion.div>

        <Grid gutter="lg">
          {t.aiCards.map((item, index) => (
            <Grid.Col key={item.title} span={{ base: 12, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card className={classes.aiCard} radius="xl" p="xl" withBorder>
                  <Stack gap="md">
                    <div className={classes.aiIconWrap}>
                      {aiIcons[item.icon as keyof typeof aiIcons]}
                    </div>
                    <Text fw={700} size="lg">
                      {item.title}
                    </Text>
                    <Text size="sm" c="dimmed" style={{ lineHeight: 1.75 }}>
                      {item.desc}
                    </Text>
                  </Stack>
                </Card>
              </motion.div>
            </Grid.Col>
          ))}
        </Grid>

        <Card className={classes.aiWhatsappCard} radius="xl" p="xl" withBorder mt="xl">
          <Grid align="center" gutter="xl">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="md">
                <Group gap="sm">
                  <div className={classes.aiWhatsappIconWrap}>
                    <IconBrandWhatsapp size={26} color="#25D366" />
                  </div>
                  <Text className={classes.aiInfoTitle} mb={0}>
                    {t.aiWhatsappTitle}
                  </Text>
                </Group>
                <Text className={classes.aiInfoText}>{t.aiWhatsappDesc}</Text>
                <Stack gap="xs">
                  {t.aiWhatsappPoints.map((point) => (
                    <Group key={point} align="flex-start" gap="sm" wrap="nowrap">
                      <IconArrowRight size={16} color="#25D366" style={{ marginTop: 4 }} />
                      <Text size="sm" c="dimmed" style={{ lineHeight: 1.7 }}>
                        {point}
                      </Text>
                    </Group>
                  ))}
                </Stack>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <div className={classes.aiWhatsappVisualWrap}>
                <WhatsAppAgentVisual />
              </div>
            </Grid.Col>
          </Grid>
        </Card>

        <Card className={classes.aiProvidersCard} radius="xl" p="xl" withBorder mt="xl">
          <Grid align="center" gutter="xl">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="lg">
                <div>
                  <Text className={classes.aiInfoTitle}>{t.aiLocalTitle}</Text>
                  <Text className={classes.aiInfoText}>{t.aiLocalDesc}</Text>
                </div>
                <div>
                  <Text className={classes.aiInfoTitle}>{t.aiCloudTitle}</Text>
                  <Text className={classes.aiInfoText}>{t.aiCloudDesc}</Text>
                </div>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <div className={classes.logoGrid}>
                {aiProviders.map((provider) => (
                  <Tooltip key={provider.name} label={provider.name} withArrow>
                    <div className={classes.logoTile}>
                      <Image src={provider.src} alt={provider.name} w={42} h={42} fit="contain" />
                    </div>
                  </Tooltip>
                ))}
              </div>
            </Grid.Col>
          </Grid>
        </Card>

        <Card className={classes.aiLocalCtaCard} radius="xl" p="xl" withBorder mt="xl">
          <Group justify="space-between" align="center" wrap="wrap" gap="lg">
            <Stack gap="sm" style={{ flex: 1, minWidth: 260 }}>
              <Group gap="xs">
                <IconServer size={22} color="var(--mantine-color-cyan-5)" />
                <Text fw={700} size="lg">
                  {t.aiLocalCtaTitle}
                </Text>
              </Group>
              <Text size="sm" c="dimmed" style={{ lineHeight: 1.75, maxWidth: 560 }}>
                {t.aiLocalCtaDesc}
              </Text>
            </Stack>
            <Button
              component={Link}
              to="/LocalAI"
              color="cyan"
              size="md"
              radius="xl"
              rightSection={<IconArrowRight size={18} />}
              className={classes.aiLocalCtaButton}
            >
              {t.aiLocalCtaButton}
            </Button>
          </Group>
        </Card>
      </section>

      <Container size="xl">
        <div className={classes.accentLine} />
      </Container>

      {/* Projects */}
      <section id="projects" className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Title className={classes.sectionTitle}>{t.projects}</Title>
          <Text className={classes.sectionDescription} c="dimmed" mb="xl">
            {t.projectsDesc}
          </Text>
        </motion.div>
        <ProjectsSection />
      </section>

      <Container size="xl">
        <div className={classes.accentLine} />
      </Container>

      {/* Free template */}
      <section className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Card className={classes.templateCard} radius="xl" p="xl" withBorder>
            <Grid align="center" gutter="xl">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <Stack gap="md">
                  <Group gap="xs">
                    <IconCode size={18} color="var(--mantine-color-cyan-5)" />
                    <Text className={classes.templateBadge}>{t.templateBadge}</Text>
                  </Group>

                  <Title className={classes.templateTitle}>{t.templateTitle}</Title>
                  <Text className={classes.templateDescription}>{t.templateDesc}</Text>

                  <Stack gap="xs">
                    {t.templateHighlights.map((highlight) => (
                      <Group key={highlight} align="flex-start" gap="sm" wrap="nowrap">
                        <IconArrowRight size={18} color="var(--mantine-color-cyan-5)" />
                        <Text size="sm" c="dimmed">
                          {highlight}
                        </Text>
                      </Group>
                    ))}
                  </Stack>

                  <Group mt="sm">
                    <Button
                      component="a"
                      href="https://github.com/safouane666/WebAppTemplate"
                      target="_blank"
                      rel="noreferrer"
                      leftSection={<IconBrandGithub size={18} />}
                      color="cyan"
                      size="md"
                    >
                      {t.templatePrimary}
                    </Button>
                    <Button variant="light" color="cyan" component="a" href="#projects" size="md">
                      {t.templateSecondary}
                    </Button>
                  </Group>
                </Stack>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <div className={classes.templateImageWrap}>
                  <Image
                    src={WebAppTemplatePromoImg}
                    alt={t.templateTitle}
                    className={classes.templateImage}
                  />
                </div>
              </Grid.Col>
            </Grid>
          </Card>
        </motion.div>
      </section>

      <Container size="xl">
        <div className={classes.accentLine} />
      </Container>

      {/* CTA */}
      <motion.div
        className={classes.ctaSection}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
      >
        <Title order={2} className={classes.ctaTitle}>
          {t.ctaTitle}
        </Title>
        <Text className={classes.ctaDescription}>{t.ctaDesc}</Text>
        <Button component={Link} to="/Contact" className={classes.ctaButton} size="lg">
          {t.cta}
        </Button>
      </motion.div>

      {/* TECH STACK */}
      <section className={classes.sectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <Title className={classes.sectionTitle}>{t.stack}</Title>
          <Text className={classes.sectionDescription} c="dimmed" mb="xl">
            {t.stackDesc}
          </Text>
        </motion.div>

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt="xl">
          {stackGroups.map((group, gi) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
            >
              <Card radius="lg" p="lg" withBorder className={classes.stackGroupCard}>
                <Text className={classes.stackGroupTitle}>{t.stackGroups[group.key]}</Text>
                <Group gap="sm" mt="md">
                  {group.items.map((tech) => (
                    <div key={tech.name} className={classes.stackBadge}>
                      <span className={classes.stackBadgeIcon}>
                        {tech.src ? (
                          <Image src={tech.src} alt="" w={18} h={18} fit="contain" />
                        ) : (
                          <IconShoppingBag size={18} color="#6b4ce6" />
                        )}
                      </span>
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </Group>
              </Card>
            </motion.div>
          ))}
        </SimpleGrid>
      </section>
    </Container>
  );
}
