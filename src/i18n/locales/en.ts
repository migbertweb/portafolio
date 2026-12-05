import type { Translation } from '../types';

const en = {
  translation: {
    nav: {
      about: 'About',
      experience: 'Experience',
      youtube: 'Videos',
      github: 'GitHub',
      skills: 'Skills',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      role: 'Full Stack & DevOps Engineer',
      stack: 'PHP · Python · React · Docker · Kubernetes · CI/CD',
      subtitle: 'Software built not to fail: zero-downtime deployments, clean architecture and no hidden technical debt.',
      description: 'High-reliability software engineering: scalable web applications, real-time dashboards, automation systems and IoT solutions.',
      download_cv: 'Download CV',
      contact_me: "Let's talk about your project",
      whatsapp: 'WhatsApp',
      whatsapp_cta: 'WhatsApp',
    },
    about: {
      title: 'About Me',
      content: 'Computer Scientist and Full Stack Engineer with over 5 years of experience designing web architectures and cloud infrastructures focused on eliminating single points of failure, preventing system downtime and mitigating operational waste. Specialized in PHP (Laravel), Python (Django), React and DevOps practices (Docker/Kubernetes, CI/CD). Proven track record delivering high-availability applications with zero downtime, safeguarding companies against hidden refactoring costs and production vulnerabilities.',
    },
    experience: {
      title: 'Professional Experience',
      jobs: [
        {
          role: 'Full Stack Developer & DevOps Consultant (Freelance)',
          company: 'Migbertweb – Joinville, SC',
          period: '2024 – Present',
          bullets: [
            '100% zero-downtime in production: eliminated outage and revenue-loss risks by building automated CI/CD pipelines (GitHub Actions, Docker Compose, Dokploy) on Linux VPS.',
            '100% data integrity across invoicing and Kanban flows on the WorkApp SaaS over 18 critical PRs with code review (Express.js, React, SQLite, JWT, Clean Architecture).',
            'Millisecond response latency in IoT environmental monitoring (DeskMate) via C/C++ ESP32 firmware (ESP-IDF), WebSocket and MQTT feeding real-time React dashboards.',
          ],
        },
        {
          role: 'Jr. Software Analyst & Developer',
          company: 'TODoca, C.A. – Caracas, VE',
          period: 'Jan 2018 – May 2020',
          bullets: [
            '+40% system reliability and direct operating-cost reduction by leading the planned migration from physical servers to dedicated Linux VPS.',
            'Zero transaction friction: integrated third-party RESTful APIs (payments, authentication) with proactive exception handling and high availability.',
            'Legacy code maintenance, bug fixing and new features with continuous technical support on the production platform.',
          ],
        },
        {
          role: 'Project & Operations Analyst',
          company: 'CVG Alcasa – Puerto Ordaz, VE',
          period: 'May 2012 – Nov 2018',
          bullets: [
            'Zero budget overruns: technical feasibility analysis and predictive modeling for optimized resource allocation and bottleneck removal.',
            'On-schedule corporate projects through requirements gathering, process definition and delivery KPI tracking.',
          ],
        },
      ],
      other_title: 'Other Professional Adaptability Experience',
      other_intro: 'Execution under pressure and operational discipline in the Joinville/SC industrial sector, while keeping software development going in parallel.',
      other: [
        {
          role: 'Production Assistant I',
          company: 'Franklin Electric – Araquari, SC',
          period: '02/2025 – 04/2026',
          note: 'Molding, sand preparation and finishing areas; operated load-handling equipment.',
        },
        {
          role: 'Grinder Operator',
          company: 'TUPY S/A – Joinville, SC',
          period: '02/2023 – 03/2025',
          note: 'Quality and finishing of parts: verification, hands-on problem solving and adaptability in a dynamic environment.',
        },
        {
          role: 'Industrial operations (current role)',
          company: 'TP-Link – Joinville/SC',
          period: '2026 – Present',
          note: 'Current role on a high-demand production line, alongside freelance software development.',
        },
      ],
    },
    youtube: {
      title: 'My Videos',
      description: 'Content about Linux, Docker, Kubernetes and more on my channel @MigbertonLinux',
      carousel_prev: 'Previous video',
      carousel_next: 'Next video',
      carousel_go_to: 'Go to video {{index}}',
    },
    stats: {
      years: '5+',
      label_years: 'Years in Software Engineering',
      projects: '100%',
      label_projects: 'Zero-Downtime Deployments',
      technologies: '18',
      label_technologies: 'Critical PRs in Production',
      clients: '15+',
      label_clients: 'Technologies in Production',
    },
    github: {
      title: 'Featured Repositories',
      description: 'Some of my most important projects on GitHub',
    },
    projects: {
      title: 'Featured Projects',
      view_project: 'View Project',
      code: 'Code',
      results_label: 'Result',
      items: [
        {
          title: 'WorkApp — Freelance Management SaaS',
          impact: '100%',
          impact_label: 'Invoicing data integrity',
          description: 'PDF invoicing, Kanban, quotes and analytics built on Clean Architecture.',
          stack: 'Express.js, React, SQLite, JWT, Clean Architecture',
          results: '18 critical PRs reviewed and merged, zero transactional data loss',
          url: 'https://workapp.migbertweb.xyz',
          code: 'https://github.com/migbertweb',
        },
        {
          title: 'DeskMate — Environmental IoT Monitor',
          impact: '24/7',
          impact_label: 'Real-time monitoring',
          description: 'ESP32 firmware (ESP-IDF + FreeRTOS) with a real-time React dashboard over WebSocket and MQTT.',
          stack: 'ESP32-C3, C/C++, React, WebSocket, MQTT',
          results: 'Bidirectional communication and low-power optimized firmware',
          url: 'https://github.com/migbertweb/deskmate-dashboard',
          code: 'https://github.com/migbertweb/deskmate-dashboard',
        },
        {
          title: 'DevOps Infrastructure — Docker + CI/CD',
          impact: '0',
          impact_label: 'Deploy downtime minutes',
          description: 'CI/CD pipelines with automated tests, container builds and reproducible environments.',
          stack: 'Docker, Kubernetes, GitHub Actions, Linux VPS, Dokploy',
          results: 'Zero-downtime deployments and 100% reproducible environments',
          url: 'https://github.com/migbertweb',
          code: 'https://github.com/migbertweb',
        },
      ],
    },
    skills: {
      title: 'Technical Skills',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        devops: 'DevOps & Cloud',
        database: 'Databases & IoT',
        architecture: 'Architecture',
        process: 'Process & Quality',
      },
      items: {
        frontend: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5/CSS3'],
        backend: ['PHP (Laravel)', 'Python (Django)', 'Node.js (Express)', 'RESTful APIs', 'JWT'],
        devops: ['Docker', 'Kubernetes', 'CI/CD', 'Linux VPS', 'Nginx', 'Dokploy'],
        database: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'ESP32 (ESP-IDF)', 'MQTT'],
        architecture: ['Clean Architecture', 'SOLID', 'Design Patterns', 'WebSocket'],
        process: ['Scrum / Agile', 'Kanban', 'Code Review', 'Shell Scripting'],
      },
    },
    contact: {
      text: 'Need software that does not fall over and does not breed technical debt? Let us talk about your project.',
      available: '📌 Available for freelance projects — 20-30h/week',
      schedule: 'Schedule a Call',
      upwork: 'Available on Upwork',
      footer: '© 2025 Migbert Yanez. Built with React & Tailwind.',
      cta_title: 'Turn your idea into working software',
      cta_subtitle: 'Available for freelance projects',
    },
    seo: {
      description: 'Full Stack & DevOps Engineer with 5+ years of experience: PHP (Laravel), Python (Django), React, Docker, Kubernetes and CI/CD. Zero-downtime deployments, Clean Architecture and IoT solutions. Available for freelance.',
      og_description: 'Full Stack & DevOps Engineer: PHP, Python, React, Docker, Kubernetes and CI/CD. High-availability applications with zero downtime.',
    },
  },
} satisfies { translation: Translation };

export default en;
