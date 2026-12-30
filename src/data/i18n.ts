export type Lang = "es" | "en";

export const translations: Record<Lang, Record<string, string>> = {
  es: {
    "meta.title": "Luis Angel | Desarrollador de Software",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.experience": "Experiencia",
    "nav.studies": "Educación",
    "nav.contact": "Contacto",
    "nav.aria": "Navegación principal",
    "nav.menuOpen": "Abrir menú de navegación",
    "nav.menuClose": "Cerrar menú de navegación",

    "hero.location": "República Dominicana",
    "hero.greeting": "Hola, soy Angel",
    "hero.role": "Desarrollador de Software",
    "hero.bio":
      "Construyo aplicaciones y herramientas modernas dentro del ecosistema JavaScript — desde frameworks minimalistas para Node.js hasta plataformas reales para negocios.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaCv": "Descargar CV",
    "hero.stackTitle": "Stack principal",
    "hero.stackLink": "Ver todo el stack",
    "hero.projectsTitle": "Proyectos destacados",
    "hero.projectsLink": "Detalles",
    "hero.focusTitle": "Enfoque actual",
    "hero.focusRole": "Desarrollador de Software",
    "hero.focusMeta": "UTECO · Desde 2025",
    "hero.focusLink": "Ver experiencia",

    "projects.eyebrow": "Trabajo seleccionado",
    "projects.title": "Proyectos destacados",
    "projects.subtitle":
      "Tres proyectos clave que construyo y mantengo: un framework para Node.js, una plataforma de gestión para negocios y un motor de reportes con Go.",
    "projects.copyTitle": "Copiar comando",
    "projects.copiedTitle": "¡Copiado!",
    "projects.fang.tagline": "@fang-js/fang · Framework web minimalista para Node.js",
    "projects.fang.desc":
      "Un framework web para Node.js sin dependencias, de alto rendimiento y minimalista, pensado para ofrecer velocidad, simplicidad y una experiencia limpia con TypeScript y validación con Zod.",
    "projects.fang.h1":
      "Cero dependencias en tiempo de ejecución para un inicio ligero y rápido",
    "projects.fang.h2":
      "API minimalista diseñada para backends tipados y fáciles de mantener",
    "projects.fang.h3":
      "Publicado en npm con documentación dedicada en Starlight",
    "projects.fang.stat2": "tipado",
    "projects.fang.btn1": "Documentación",
    "projects.fang.btn2": "Ver en npm",

    "projects.mypyme.badge": "Producto · mypyme.app",
    "projects.mypyme.tagline":
      "Facturación, inventario y gestión simple para negocios",
    "projects.mypyme.desc":
      "Plataforma todo-en-uno para administrar ventas, facturación, inventario, caja registradora, gastos, proveedores, cuentas por cobrar y reportes en tiempo real desde cualquier dispositivo.",
    "projects.mypyme.h1":
      "Control completo de ventas, facturación y punto de venta (POS)",
    "projects.mypyme.h2":
      "Gestión de inventario, caja registradora, gastos y proveedores",
    "projects.mypyme.h3":
      "Cuentas por cobrar y reportes financieros en tiempo real",
    "projects.mypyme.p1": "Ventas",
    "projects.mypyme.p2": "Inventario",
    "projects.mypyme.p3": "Reportes",
    "projects.mypyme.t1": "Facturación",
    "projects.mypyme.t2": "Inventario",
    "projects.mypyme.t4": "Reportes",
    "projects.mypyme.btn1": "Visitar MyPYME",

    "projects.frr.tagline": "Motor de reportes ultrarrápido para Node.js con Go",
    "projects.frr.desc":
      "Motor de generación de reportes de alto rendimiento para Node.js impulsado por frr-go. Diseñado para producir documentos PDF, Excel (XLSX), CSV y gráficos de forma rápida y eficiente mediante un worker en Go.",
    "projects.frr.h1": "Núcleo en Go (frr-go) integrado como paquete para Node.js",
    "projects.frr.h2":
      "Generación de reportes en PDF, Excel (XLSX), CSV y gráficos",
    "projects.frr.h3":
      "Publicado en npm (v1.2.0) con código fuente abierto en GitHub",
    "projects.frr.btn1": "Ver en npm",

    "about.eyebrow": "Sobre mí",
    "about.title": "Desarrollador de Software",
    "about.p1_a": "Mi nombre es ",
    "about.p1_b":
      ", tengo {age} años, soy de República Dominicana y estudio informática. Descubrí el mundo de la programación a los 14 años y desde entonces me apasiona crear software moderno y útil.",
    "about.p2":
      "Trabajo principalmente dentro del ecosistema JavaScript construyendo aplicaciones web y herramientas para desarrolladores. Fuera del código me gustan el baloncesto, la música y escribir canciones — si no fuera desarrollador, sería cantante.",
    "about.btnContact": "Contáctame",
    "about.btnCv": "Descargar CV",
    "about.locLabel": "Ubicación",
    "about.locVal": "República Dominicana",
    "about.intLabel": "Intereses",
    "about.intVal": "Baloncesto, música y composición",
    "about.honLabel": "Reconocimiento académico",
    "about.honVal": "Summa Cum Laude · Técnico en Informática (UTECO)",

    "skills.eyebrow": "Herramientas",
    "skills.title": "Habilidades y Tecnologías",
    "skills.subtitle":
      "Enfocado en el ecosistema JavaScript moderno, despliegue en VPS con CI/CD, bases de datos relacionales y desarrollo potenciado por agentes de IA.",
    "skills.cat0": "Frameworks y Runtimes",
    "skills.cat1": "Lenguajes",
    "skills.cat2": "Bases de Datos",
    "skills.cat3": "Infraestructura y Herramientas",
    "skills.aiTitle": "Desarrollo asistido por IA",
    "skills.aiSubtitle":
      "Uso agentes de IA para resolver problemas complejos, acelerar el desarrollo, refactorizar código y automatizar tareas técnicas.",
    "skills.ai0": "Agentes de IA",
    "skills.ai1": "Resolución de problemas",
    "skills.ai2": "Desarrollo asistido por IA",
    "skills.ai3": "Depuración y refactorización",

    "exp.eyebrow": "Trayectoria",
    "exp.title": "Experiencia",
    "exp.0.title": "Junior Project Developer",
    "exp.0.period": "SEP 2026 – Actualidad",
    "exp.0.desc":
      "Además de programar, reviso el código del equipo de desarrollo y mantengo comunicación directa con los clientes, asumiendo responsabilidades de seguimiento técnico similares a las de un Team Lead.",
    "exp.1.title": "Desarrollador de Software",
    "exp.1.period": "ENE 2025 – Actualidad",
    "exp.1.desc":
      "Responsable del diseño, desarrollo y mantenimiento de aplicaciones y soluciones de software para la universidad, mejorando el acceso de estudiantes y docentes a los recursos institucionales.",
    "exp.2.title": "Desarrollador de Software",
    "exp.2.period": "2024 – Actualidad",
    "exp.2.desc":
      "Desarrollo de soluciones de software a medida para distintos clientes, gestionando cada proyecto desde el diseño y la arquitectura hasta el despliegue en producción.",

    "edu.eyebrow": "Formación",
    "edu.title": "Educación",
    "edu.statusDone": "Completado",
    "edu.statusProgress": "En curso",
    "edu.0.caption":
      "Cursando actualmente, con enfoque en desarrollo de software, bases de datos y redes.",
    "edu.1.caption":
      "Título completado con énfasis en programación y soporte técnico.",
    "edu.2.caption":
      "Formación técnica inicial completada en bachillerato que sentó las bases de mi carrera en tecnología.",

    "contact.eyebrow": "Contacto",
    "contact.title": "Construyamos algo grande juntos",
    "contact.desc":
      "¿Tienes una idea en mente, buscas un desarrollador JavaScript para tu equipo o quieres colaborar en un proyecto? Escríbeme directamente por WhatsApp o correo.",
    "contact.btnWa": "Escribir por WhatsApp",

    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    "meta.title": "Luis Angel | Software Developer",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.studies": "Education",
    "nav.contact": "Contact",
    "nav.aria": "Primary navigation",
    "nav.menuOpen": "Open navigation menu",
    "nav.menuClose": "Close navigation menu",

    "hero.location": "Dominican Republic",
    "hero.greeting": "Hello, I'm Angel",
    "hero.role": "Software Developer",
    "hero.bio":
      "I build modern applications and developer tools across the JavaScript ecosystem — from minimalist Node.js frameworks to real-world business platforms.",
    "hero.ctaProjects": "View projects",
    "hero.ctaCv": "Download CV",
    "hero.stackTitle": "Core stack",
    "hero.stackLink": "See full stack",
    "hero.projectsTitle": "Featured projects",
    "hero.projectsLink": "Details",
    "hero.focusTitle": "Current focus",
    "hero.focusRole": "Software Developer",
    "hero.focusMeta": "UTECO · Since 2025",
    "hero.focusLink": "See experience",

    "projects.eyebrow": "Selected work",
    "projects.title": "Featured Projects",
    "projects.subtitle":
      "Three key projects I build and maintain: a Node.js web framework, a business management platform, and a Go-powered reporting engine.",
    "projects.copyTitle": "Copy command",
    "projects.copiedTitle": "Copied!",
    "projects.fang.tagline": "@fang-js/fang · Minimalist web framework for Node.js",
    "projects.fang.desc":
      "A zero-dependency, high-performance, minimalist web framework for Node.js crafted for speed, simplicity, and a clean TypeScript developer experience with Zod validation.",
    "projects.fang.h1":
      "Zero runtime dependencies for lean bundles and fast startups",
    "projects.fang.h2":
      "Minimalist API designed for typed, maintainable backends",
    "projects.fang.h3": "Published on npm with dedicated Starlight docs",
    "projects.fang.stat2": "typed",
    "projects.fang.btn1": "Documentation",
    "projects.fang.btn2": "View on npm",

    "projects.mypyme.badge": "Product · mypyme.app",
    "projects.mypyme.tagline":
      "Invoicing, inventory & simple business management",
    "projects.mypyme.desc":
      "All-in-one platform to manage sales, invoicing, inventory, cash register, expenses, suppliers, accounts receivable, and real-time reports from any device.",
    "projects.mypyme.h1": "Full control of sales, invoicing, and point of sale (POS)",
    "projects.mypyme.h2": "Inventory, cash register, expenses & supplier management",
    "projects.mypyme.h3": "Accounts receivable and real-time financial reports",
    "projects.mypyme.p1": "Sales",
    "projects.mypyme.p2": "Inventory",
    "projects.mypyme.p3": "Reports",
    "projects.mypyme.t1": "Invoicing",
    "projects.mypyme.t2": "Inventory",
    "projects.mypyme.t4": "Reports",
    "projects.mypyme.btn1": "Visit MyPYME",

    "projects.frr.tagline": "Ultra-fast reporting engine for Node.js powered by Go",
    "projects.frr.desc":
      "High-performance reporting engine for Node.js powered by frr-go. Built to generate PDF, Excel (XLSX), CSV, and chart reports quickly via a Go worker.",
    "projects.frr.h1": "Go core (frr-go) packaged seamlessly for Node.js",
    "projects.frr.h2": "Generates PDF, Excel (XLSX), CSV, and chart reports",
    "projects.frr.h3": "Published on npm (v1.2.0) and open source on GitHub",
    "projects.frr.btn1": "View on npm",

    "about.eyebrow": "About me",
    "about.title": "Software Developer",
    "about.p1_a": "My name is ",
    "about.p1_b":
      ", I'm {age} years old, from the Dominican Republic, and I study computer science. I discovered programming at age 14 and have been passionate about building modern, useful software ever since.",
    "about.p2":
      "I mainly work within the JavaScript ecosystem building web applications and developer tools. Outside of coding, I enjoy basketball, music, and songwriting — if I weren't a developer, I'd be a singer.",
    "about.btnContact": "Contact me",
    "about.btnCv": "Download CV",
    "about.locLabel": "Location",
    "about.locVal": "Dominican Republic",
    "about.intLabel": "Interests",
    "about.intVal": "Basketball, music & songwriting",
    "about.honLabel": "Academic honor",
    "about.honVal": "Summa Cum Laude · IT Technician (UTECO)",

    "skills.eyebrow": "Toolkit",
    "skills.title": "Skills & Technologies",
    "skills.subtitle":
      "Focused on the modern JavaScript ecosystem, VPS deployments with CI/CD, relational databases, and AI-agent-assisted development.",
    "skills.cat0": "Frameworks & Runtimes",
    "skills.cat1": "Languages",
    "skills.cat2": "Databases",
    "skills.cat3": "Infrastructure & Tools",
    "skills.aiTitle": "AI-Assisted Development",
    "skills.aiSubtitle":
      "I leverage AI agents to solve complex problems, speed up development, refactor code, and automate technical workflows.",
    "skills.ai0": "AI Agents",
    "skills.ai1": "Problem Solving",
    "skills.ai2": "AI-Assisted Development",
    "skills.ai3": "Debugging & Refactoring",

    "exp.eyebrow": "Career",
    "exp.title": "Experience",
    "exp.0.title": "Junior Project Developer",
    "exp.0.period": "SEP 2026 – Present",
    "exp.0.desc":
      "In addition to coding, I review developers' code and communicate directly with clients, taking on technical leadership responsibilities similar to a Team Lead.",
    "exp.1.title": "Software Developer",
    "exp.1.period": "JAN 2025 – Present",
    "exp.1.desc":
      "Responsible for designing, developing, and maintaining software applications and solutions for the university, improving student and faculty access to institutional resources.",
    "exp.2.title": "Software Developer",
    "exp.2.period": "2024 – Present",
    "exp.2.desc":
      "Building custom software solutions for clients, managing each project from design and architecture through production deployment.",

    "edu.eyebrow": "Academic",
    "edu.title": "Education",
    "edu.statusDone": "Completed",
    "edu.statusProgress": "In progress",
    "edu.0.caption":
      "Currently enrolled, focusing on software development, databases, and networks.",
    "edu.1.caption":
      "Completed degree focused on programming and technical support.",
    "edu.2.caption":
      "Initial high-school technical training that laid the foundation for my IT career.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's build something great together",
    "contact.desc":
      "Have an idea in mind, need a JavaScript developer on your team, or want to collaborate on a project? Reach out directly via WhatsApp or email.",
    "contact.btnWa": "Message on WhatsApp",

    "footer.rights": "All rights reserved.",
  },
};
