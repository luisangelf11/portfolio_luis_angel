export interface SocialLink {
  name: string;
  label: string;
  href: string;
  icon: "linkedin" | "github";
}

export interface ProjectItem {
  id: "fang-js" | "mypyme" | "fast-report-render";
  name: string;
  tagline: string;
  badge: string;
  description: string;
  highlights: string[];
  tech: string[];
  installCommand?: string;
  links: {
    label: string;
    href: string;
    icon: "docs" | "npm" | "external" | "github";
    primary?: boolean;
  }[];
}

export const profile = {
  brand: "Luis Angel",
  greeting: "Hola, soy Angel",
  fullName: "Luis Angel Fernandez",
  role: "Desarrollador de Software",
  badge: "JavaScript Dev4Ever",
  location: "República Dominicana",
  birthDate: "2003-11-11",
  email: "luisangelf491@gmail.com",
  whatsapp: "18092574719",
  cvUrl: "/CV.pdf",
  shortBio:
    "Construyo aplicaciones y herramientas modernas dentro del ecosistema JavaScript — desde frameworks minimalistas para Node.js hasta plataformas reales para negocios.",
  interests: "Baloncesto, música y composición",
  socials: [
    {
      name: "LinkedIn",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/luis-angel-fern%C3%A1ndez-9073282bb/",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      label: "luisangelf11",
      href: "https://github.com/luisangelf11",
      icon: "github",
    },
  ] satisfies SocialLink[],
};

export const navLinks = [
  { href: "#projects", text: "Proyectos" },
  { href: "#about", text: "Sobre mí" },
  { href: "#skills", text: "Habilidades" },
  { href: "#experience", text: "Experiencia" },
  { href: "#studies", text: "Educación" },
];

export const featuredStack = [
  { name: "React", tone: "cyan" },
  { name: "Next.js", tone: "neutral" },
  { name: "TypeScript", tone: "blue" },
  { name: "Node.js", tone: "green" },
  { name: "Astro", tone: "orange" },
  { name: "Tailwind CSS", tone: "cyan" },
] as const;

export const skillCategories = [
  {
    name: "Frameworks y Runtimes",
    accent: "cyan",
    items: [
      "React",
      "Next.js",
      "Astro",
      "Node.js",
      "NestJS",
      "Express",
      "Fiber",
      "Gin",
      "Vue.js",
      "Tailwind CSS",
      "Expo",
      "React Router",
    ],
  },
  {
    name: "Lenguajes",
    accent: "yellow",
    items: ["TypeScript", "JavaScript", "Go", "C# / .NET"],
  },
  {
    name: "Bases de Datos",
    accent: "blue",
    items: ["PostgreSQL", "MySQL", "Supabase", "SQL Server"],
  },
  {
    name: "Infraestructura y Herramientas",
    accent: "emerald",
    items: ["VPS", "CI/CD", "Git", "Vite", "Vercel", "Railway"],
  },
] as const;

export const aiHighlight = {
  title: "Desarrollo asistido por IA",
  subtitle:
    "Uso agentes de IA para resolver problemas complejos, acelerar el desarrollo, refactorizar código y automatizar tareas técnicas.",
  items: [
    "Agentes de IA",
    "Resolución de problemas",
    "Desarrollo asistido por IA",
    "Depuración y refactorización",
  ],
};

export const projects: ProjectItem[] = [
  {
    id: "fang-js",
    name: "Fang JS",
    tagline: "@fang-js/fang · Framework web minimalista para Node.js",
    badge: "Open Source · npm v1.0.3",
    description:
      "Un framework web para Node.js sin dependencias, de alto rendimiento y minimalista, pensado para ofrecer velocidad, simplicidad y una experiencia limpia con TypeScript y validación con Zod.",
    highlights: [
      "Cero dependencias en tiempo de ejecución para un inicio ligero y rápido",
      "API minimalista diseñada para backends tipados y fáciles de mantener",
      "Publicado en npm con documentación dedicada en Starlight",
    ],
    tech: ["Node.js", "TypeScript", "Zero-Dependency", "Zod"],
    installCommand: "npm i @fang-js/fang",
    links: [
      {
        label: "Documentación",
        href: "https://fang-js-docs.vercel.app/",
        icon: "docs",
        primary: true,
      },
      {
        label: "Ver en npm",
        href: "https://www.npmjs.com/package/@fang-js/fang",
        icon: "npm",
      },
    ],
  },
  {
    id: "mypyme",
    name: "MyPYME",
    tagline: "Facturación, inventario y gestión simple para negocios",
    badge: "Producto · mypyme.app",
    description:
      "Plataforma todo-en-uno para administrar ventas, facturación, inventario, caja registradora, gastos, proveedores, cuentas por cobrar y reportes en tiempo real desde cualquier dispositivo.",
    highlights: [
      "Control completo de ventas, facturación y punto de venta (POS)",
      "Gestión de inventario, caja registradora, gastos y proveedores",
      "Cuentas por cobrar y reportes financieros en tiempo real",
    ],
    tech: ["Facturación", "Inventario", "POS", "Reportes"],
    links: [
      {
        label: "Visitar MyPYME",
        href: "https://mypyme.app/",
        icon: "external",
        primary: true,
      },
    ],
  },
  {
    id: "fast-report-render",
    name: "fast-report-render",
    tagline: "Motor de reportes ultrarrápido para Node.js con Go",
    badge: "Open Source · npm v1.2.0",
    description:
      "Motor de generación de reportes de alto rendimiento para Node.js impulsado por frr-go. Diseñado para producir documentos PDF, Excel (XLSX), CSV y gráficos de forma rápida y eficiente mediante un worker en Go.",
    highlights: [
      "Núcleo en Go (frr-go) integrado como paquete para Node.js",
      "Generación de reportes en PDF, Excel (XLSX), CSV y gráficos",
      "Publicado en npm (v1.2.0) con código fuente abierto en GitHub",
    ],
    tech: ["Go", "Node.js", "PDF", "XLSX / CSV", "Charts"],
    installCommand: "npm i fast-report-render",
    links: [
      {
        label: "Ver en npm",
        href: "https://www.npmjs.com/package/fast-report-render",
        icon: "npm",
        primary: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/luisangelf11/frr-go",
        icon: "github",
      },
    ],
  },
];

export interface ExperienceItem {
  title: string;
  business: string;
  period: string;
  desc: string;
  highlight: boolean;
  hidden?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    title: "Junior Project Developer",
    business: "CODIKA",
    period: "SEP 2026 – Actualidad",
    desc: "Además de programar, reviso el código del equipo de desarrollo y mantengo comunicación directa con los clientes, asumiendo responsabilidades de seguimiento técnico similares a las de un Team Lead.",
    highlight: false,
    hidden: true,
  },
  {
    title: "Desarrollador de Software",
    business: "UTECO (Universidad Tecnológica del Cibao Oriental)",
    period: "ENE 2025 – Actualidad",
    desc: "Responsable del diseño, desarrollo y mantenimiento de aplicaciones y soluciones de software para la universidad, mejorando el acceso de estudiantes y docentes a los recursos institucionales.",
    highlight: true,
  },
  {
    title: "Desarrollador de Software",
    business: "Freelance",
    period: "2024 – Actualidad",
    desc: "Desarrollo de soluciones de software a medida para distintos clientes, gestionando cada proyecto desde el diseño y la arquitectura hasta el despliegue en producción.",
    highlight: false,
  },
];

export const education = [
  {
    grade: "Licenciatura en Informática",
    school: "UTECO (Universidad Tecnológica del Cibao Oriental)",
    isFinished: false,
    caption:
      "Cursando actualmente, con enfoque en desarrollo de software, bases de datos y redes.",
  },
  {
    grade: "Técnico Superior en Informática",
    school: "UTECO (Universidad Tecnológica del Cibao Oriental)",
    isFinished: true,
    caption:
      "Título completado con énfasis en programación y soporte técnico.",
  },
  {
    grade: "Técnico en Mantenimiento de Sistemas Informáticos",
    school: "Politécnico Padre Fantino",
    isFinished: true,
    caption:
      "Formación técnica inicial completada en bachillerato que sentó las bases de mi carrera en tecnología.",
  },
];
