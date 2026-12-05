import type { Translation } from '../types';

const es = {
  translation: {
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      youtube: 'Videos',
      github: 'GitHub',
      skills: 'Habilidades',
      contact: 'Contacto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      role: 'Ingeniero Full Stack & DevOps',
      stack: 'PHP · Python · React · Docker · Kubernetes · CI/CD',
      subtitle: 'Software diseñado para no fallar: deploys zero-downtime, arquitectura limpia y cero deuda técnica oculta.',
      description: 'Ingeniería de software de alta confiabilidad: aplicaciones web escalables, dashboards en tiempo real, sistemas de automatización y soluciones IoT.',
      download_cv: 'Descargar CV',
      contact_me: 'Hablemos de tu proyecto',
      whatsapp: 'WhatsApp',
      whatsapp_cta: 'WhatsApp',
    },
    about: {
      title: 'Sobre mí',
      content: 'Científico de la Computación y Desarrollador Full Stack con más de 5 años de experiencia diseñando arquitecturas web e infraestructuras en la nube orientadas a eliminar puntos de falla, prevenir caídas de sistema y mitigar desperdicios operativos. Especialista en PHP (Laravel), Python (Django), React y prácticas DevOps (Docker/Kubernetes, CI/CD). Historial demostrado entregando aplicaciones de alta disponibilidad con cero downtime, blindando a las empresas contra costos invisibles de refactorización y vulnerabilidades en producción.',
    },
    experience: {
      title: 'Experiencia Profesional',
      jobs: [
        {
          role: 'Desarrollador Full Stack y Consultor DevOps (Freelance)',
          company: 'Migbertweb – Joinville, SC',
          period: '2024 – Presente',
          bullets: [
            '100% Zero-Downtime en producción: eliminé riesgos de caída y pérdida de ingresos construyendo pipelines CI/CD automatizados (GitHub Actions, Docker Compose, Dokploy) sobre VPS Linux.',
            '100% de integridad en facturación y flujo Kanban del SaaS WorkApp a lo largo de 18 PRs críticos con Code Review (Express.js, React, SQLite, JWT, Clean Architecture).',
            'Latencia de respuesta en milisegundos en monitoreo ambiental IoT (DeskMate) con firmware C/C++ ESP32 (ESP-IDF), WebSocket y MQTT integrados a dashboards React en tiempo real.',
          ],
        },
        {
          role: 'Analista Desarrollador Jr.',
          company: 'TODoca, C.A. – Caracas, VE',
          period: 'Ene 2018 – Mayo 2020',
          bullets: [
            '+40% de confiabilidad del sistema y reducción directa de costos operativos al liderar la migración planificada de servidores físicos a VPS Linux dedicados.',
            'Cero fricción en transacciones: integré APIs RESTful de terceros (pagos, autenticación) con manejo proactivo de excepciones y alta disponibilidad.',
            'Mantenimiento de código legado, corrección de bugs y nuevas funcionalidades con soporte técnico continuo sobre la plataforma en producción.',
          ],
        },
        {
          role: 'Analista Integral de Proyectos',
          company: 'CVG Alcasa – Puerto Ordaz, VE',
          period: 'Mayo 2012 – Nov 2018',
          bullets: [
            'Cero sobrecostos de presupuesto: análisis de factibilidad técnica y modelado predictivo para asignación optimizada de recursos y eliminación de cuellos de botella.',
            'Cronogramas cumplidos en proyectos corporativos mediante levantamiento de requisitos, definición de procesos y seguimiento de indicadores de entrega.',
          ],
        },
      ],
      other_title: 'Otras Experiencias de Adaptabilidad y Resiliencia Profesional',
      other_intro: 'Ejecución bajo presión y disciplina operacional en el sector industrial de Joinville/SC, manteniendo el desarrollo de software en paralelo.',
      other: [
        {
          role: 'Auxiliar de Producción I',
          company: 'Franklin Electric – Araquari, SC',
          period: '02/2025 – 04/2026',
          note: 'Sectores de moldeo, preparación de arena y acabado; operación de equipos para movimiento de cargas.',
        },
        {
          role: 'Esmerilador',
          company: 'TUPY S/A – Joinville, SC',
          period: '02/2023 – 03/2025',
          note: 'Calidad y acabado de piezas: verificación, resolución práctica de problemas y adaptabilidad en entorno dinámico.',
        },
        {
          role: 'Operación industrial (empleo actual)',
          company: 'TP-Link – Joinville, SC',
          period: '2026 – Presente',
          note: 'Empleo actual en línea de producción de alta exigencia, en paralelo al desarrollo de software freelance.',
        },
      ],
    },
    youtube: {
      title: 'Mis Videos',
      description: 'Contenido sobre Linux, Docker, Kubernetes y más en mi canal @MigbertonLinux',
      carousel_prev: 'Vídeo anterior',
      carousel_next: 'Vídeo siguiente',
      carousel_go_to: 'Ir al vídeo {{index}}',
    },
    stats: {
      years: '5+',
      label_years: 'Años en Ingeniería de Software',
      projects: '100%',
      label_projects: 'Deploys Zero-Downtime',
      technologies: '18',
      label_technologies: 'PRs Críticos en Producción',
      clients: '15+',
      label_clients: 'Tecnologías en Producción',
    },
    github: {
      title: 'Repositorios Destacados',
      description: 'Algunos de mis proyectos más importantes en GitHub',
    },
    projects: {
      title: 'Proyectos Destacados',
      view_project: 'Ver Proyecto',
      code: 'Código',
      results_label: 'Resultado',
      items: [
        {
          title: 'WorkApp — SaaS de Gestión Freelance',
          impact: '100%',
          impact_label: 'Integridad en facturación',
          description: 'Facturación en PDF, Kanban, presupuestos y analytics construidos sobre Clean Architecture.',
          stack: 'Express.js, React, SQLite, JWT, Clean Architecture',
          results: '18 PRs críticos revisados y mergeados, cero pérdida de datos transaccionales',
          url: 'https://workapp.migbertweb.xyz',
          code: 'https://github.com/migbertweb',
        },
        {
          title: 'DeskMate — Monitoreo IoT Ambiental',
          impact: '24/7',
          impact_label: 'Monitoreo en tiempo real',
          description: 'Firmware ESP32 (ESP-IDF + FreeRTOS) con dashboard React en tiempo real vía WebSocket y MQTT.',
          stack: 'ESP32-C3, C/C++, React, WebSocket, MQTT',
          results: 'Comunicación bidireccional y firmware optimizado para bajo consumo',
          url: 'https://github.com/migbertweb/deskmate-dashboard',
          code: 'https://github.com/migbertweb/deskmate-dashboard',
        },
        {
          title: 'Infraestructura DevOps Docker + CI/CD',
          impact: '0',
          impact_label: 'Minutos de downtime por deploy',
          description: 'Pipelines CI/CD con tests automatizados, build de contenedores y entornos reproducibles.',
          stack: 'Docker, Kubernetes, GitHub Actions, Linux VPS, Dokploy',
          results: 'Deploys sin downtime y entornos 100% reproducibles',
          url: 'https://github.com/migbertweb',
          code: 'https://github.com/migbertweb',
        },
      ],
    },
    skills: {
      title: 'Habilidades Técnicas',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        devops: 'DevOps & Cloud',
        database: 'Bases de Datos & IoT',
        architecture: 'Arquitectura',
        process: 'Procesos & Calidad',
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
      text: '¿Necesitas software que no se caiga y no genere deuda técnica? Hablemos de tu proyecto.',
      available: '📌 Disponible para proyectos freelance — 20-30h/semana',
      schedule: 'Agendar Conversación',
      upwork: 'Disponible en Upwork',
      footer: '© 2025 Migbert Yanez. Construido con React y Tailwind.',
      cta_title: 'Transforma tu idea en software funcionando',
      cta_subtitle: 'Disponible para proyectos freelance',
    },
    seo: {
      description: 'Ingeniero Full Stack & DevOps con 5+ años de experiencia: PHP (Laravel), Python (Django), React, Docker, Kubernetes y CI/CD. Deploys zero-downtime, Clean Architecture y soluciones IoT. Disponible para freelance.',
      og_description: 'Ingeniero Full Stack & DevOps: PHP, Python, React, Docker, Kubernetes y CI/CD. Aplicaciones de alta disponibilidad con zero-downtime.',
    },
  },
} satisfies { translation: Translation };

export default es;
