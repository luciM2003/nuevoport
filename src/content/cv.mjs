// Contenido del CV en inglés y español. Mismos cargos y fechas que el CV vigente; los proyectos
// salen de los casos publicados en el portfolio. Si cambia algo acá: `npm run cv`.
import { EDUCATION } from './site.mjs';

const L = (en, es) => ({ en, es });

export const CV = {
  headline: L('Front-End Developer · UX/UI & Product Design', 'Desarrolladora Front-End · Diseño UX/UI y de Producto'),
  where: L('Mendoza, Argentina · Open to remote work', 'Mendoza, Argentina · Disponible para trabajo remoto'),
  phone: '+54 9 261 218 3835',

  summary: L(
    'Front-End Developer with a UX/UI design background, freelance since 2023. I build responsive web apps and interfaces with React, TypeScript, Next.js and Tailwind CSS, integrate REST APIs and Supabase, and care about accessibility, reusable components and web performance. Because I also design in Figma, I take products from requirements and prototypes to production code that stays true to the design. Background in Product Management (2022–2025) and experience with products that have many roles and rules, working closely with clients and developers in Agile teams. Portfolio with 10+ published projects.',
    'Desarrolladora Front-End con base en diseño UX/UI, freelance desde 2023. Construyo aplicaciones web e interfaces responsive con React, TypeScript, Next.js y Tailwind CSS, integro APIs REST y Supabase, y cuido la accesibilidad, los componentes reutilizables y el rendimiento web. Como también diseño en Figma, llevo los productos de los requerimientos y los prototipos a código en producción fiel al diseño. Trayectoria en Gestión de Producto (2022–2025) y experiencia en productos con muchos roles y reglas, en colaboración con clientes y desarrolladores en equipos ágiles. Portfolio con más de 10 proyectos publicados.'
  ),

  skills: [
    [L('Front-end development', 'Desarrollo front-end'), L('React, TypeScript, JavaScript, Next.js, HTML5, CSS3, Tailwind CSS, Flutter, REST APIs, Supabase, reusable components, responsive layouts, accessibility, web performance', 'React, TypeScript, JavaScript, Next.js, HTML5, CSS3, Tailwind CSS, Flutter, APIs REST, Supabase, componentes reutilizables, maquetación responsive, accesibilidad, rendimiento web')],
    [L('UX/UI & product design', 'Diseño UX/UI y de producto'), L('User-centered design, UX research, information architecture, interaction design, wireframing, interactive prototyping, usability and heuristic evaluation, UX writing, accessibility, responsive design, design systems, Figma, FigJam', 'Diseño centrado en el usuario, investigación UX, arquitectura de información, diseño de interacción, wireframing, prototipado interactivo, usabilidad y evaluación heurística, UX writing, accesibilidad, diseño responsive, sistemas de diseño, Figma, FigJam')],
    [L('Product & collaboration', 'Producto y colaboración'), L('Requirements gathering, feature prioritization, roadmaps, stakeholder communication, Agile, Scrum, Kanban', 'Relevamiento de requerimientos, priorización de funcionalidades, roadmaps, comunicación con stakeholders, Agile, Scrum, Kanban')]
  ],

  experience: [
    {
      role: L('Front-End Developer & UX/UI Designer', 'Desarrolladora Front-End y Diseñadora UX/UI'),
      where: L('Freelance, remote', 'Freelance, remoto'),
      when: L('2023 – Present', '2023 – Actualidad'),
      bullets: [
        L('Build interfaces with React, TypeScript and Tailwind CSS and integrate REST APIs and Supabase, applying accessibility, usability and web performance best practices.', 'Construcción de interfaces con React, TypeScript y Tailwind CSS e integración de APIs REST y Supabase, con buenas prácticas de accesibilidad, usabilidad y rendimiento web.'),
        L('Design and build responsive web apps, mobile products and landing pages, taking research and client requirements to wireframes, interactive prototypes and implemented interfaces.', 'Diseño y desarrollo de aplicaciones web, productos móviles y landing pages responsive, llevando la investigación y los requerimientos de clientes a wireframes, prototipos interactivos e interfaces implementadas.'),
        L('Development, UX/UI and product of MODO YA, a local-commerce marketplace with two apps and four roles, and of UcoBot, my own AI and CRM platform, both within Codea Desarrollos.', 'Desarrollo, UX/UI y producto de MODO YA, un marketplace de comercio local con dos apps y cuatro roles, y de UcoBot, mi propia plataforma de IA y CRM, ambos dentro de Codea Desarrollos.'),
        L('Create reusable components, design patterns and design systems that keep design and implementation consistent.', 'Creación de componentes, patrones de diseño y sistemas de diseño reutilizables que mantienen la consistencia entre diseño e implementación.')
      ]
    },
    {
      role: L('Product Manager', 'Product Manager'),
      where: L('Freelance, remote', 'Freelance, remoto'),
      when: L('2022 – 2025', '2022 – 2025'),
      bullets: [
        L('Partnered with clients and development teams to gather requirements and turn business needs into prioritized features.', 'Trabajo con clientes y equipos de desarrollo para relevar requerimientos y traducir necesidades de negocio en funcionalidades priorizadas.'),
        L('Defined product roadmaps, prioritized backlogs and tracked delivery with Scrum and Kanban.', 'Definición de roadmaps de producto, priorización de backlogs y seguimiento de entregas con Scrum y Kanban.'),
        L('Communicated with stakeholders across the product lifecycle, from discovery to implementation.', 'Comunicación con stakeholders durante todo el ciclo de vida del producto, del descubrimiento a la implementación.')
      ]
    },
    {
      role: L('Receptionist & Administrative Assistant', 'Recepcionista y Asistente Administrativa'),
      where: L('Car dealership, Mendoza', 'Concesionario de autos, Mendoza'),
      when: L('Jun 2026 – Present', 'Jun 2026 – Actualidad'),
      bullets: []
    }
  ],

  // Cada proyecto enlaza a su caso en el portfolio.
  projects: [
    {
      name: 'MODO YA',
      slug: 'modo-ya',
      what: L('Local-commerce marketplace, mobile and web', 'Marketplace de comercio local, móvil y web'),
      meta: L('Development, UX/UI and product · Team of two · Flutter, Supabase, Mercado Pago · 2026, about 2 months · Pre-launch', 'Desarrollo, UX/UI y producto · Equipo de dos · Flutter, Supabase, Mercado Pago · 2026, aprox. 2 meses · Prelanzamiento'),
      text: L('Two apps that share one delivery engine for customers, restaurants, riders and admins, with in-app card payments, live order tracking and access by role.', 'Dos apps que comparten un motor de envíos para clientes, locales, riders y administración, con pago con tarjeta en la app, seguimiento en vivo y acceso por rol.')
    },
    {
      name: L('Quality Portal', 'Portal de Calidad'),
      slug: 'quality-portal',
      what: L('Quality management system for car dealerships', 'Sistema de gestión de calidad para concesionarios'),
      meta: L('End-to-end development and UX/UI · React, TypeScript, Supabase, Figma · 2026, about 1 month · In use', 'Desarrollo y UX/UI de punta a punta · React, TypeScript, Supabase, Figma · 2026, aprox. 1 mes · En uso'),
      text: L('Replaced four Power BI dashboards and six spreadsheets with one portal: 12 modules, six roles with their own permissions, automatic sync from the team’s Excel files and early detection of unhappy customers.', 'Reemplazó cuatro tableros de Power BI y seis planillas por un portal: 12 módulos, seis roles con permisos propios, sincronización automática desde los Excel del equipo y detección temprana de clientes disconformes.')
    },
    {
      name: 'UcoBot',
      slug: 'ucobot',
      what: L('My own B2B SaaS for businesses that sell over chat, AI and CRM', 'SaaS B2B propio para negocios que venden por chat, IA y CRM'),
      meta: L('Development, UX/UI and product · Within Codea Desarrollos · Next.js, Figma · About 1 month · Live', 'Desarrollo, UX/UI y producto · Dentro de Codea Desarrollos · Next.js, Figma · Aprox. 1 mes · Publicado'),
      text: L('Inbox, bots, automations, bookings and point of sale, designed and built so a technical platform can be run without writing code.', 'Bandeja de conversaciones, bots, automatizaciones, reservas y caja, diseñados y desarrollados para operar una plataforma técnica sin escribir código.')
    },
    {
      name: 'Padel Hub',
      slug: 'padel-hub',
      what: L('Court booking platform', 'Plataforma de reservas de canchas'),
      meta: L('Front-end development and UX/UI · Team of two · React, Tailwind CSS, Supabase · 2026, about 3 months · Working demo', 'Desarrollo front-end y UX/UI · Equipo de dos · React, Tailwind CSS, Supabase · 2026, aprox. 3 meses · Demo funcional'),
      text: L('A player app to book courts and join matches at their level, and a club dashboard for availability, clients and payments: 25 screens taken from design to React.', 'Una app para que el jugador reserve y se sume a partidos de su nivel, y un panel para que el club gestione disponibilidad, clientes y cobros: 25 pantallas llevadas del diseño a React.')
    },
    {
      name: L('Websites', 'Sitios web'),
      what: L('Estudio AGV (law practice) and Codea Desarrollos (software studio)', 'Estudio AGV (estudio jurídico) y Codea Desarrollos (estudio de software)'),
      meta: L('Development and design · Next.js, Tailwind CSS, HTML, CSS, JavaScript · Live', 'Desarrollo y diseño · Next.js, Tailwind CSS, HTML, CSS, JavaScript · Publicados'),
      text: L('Professional sites with clear content structure, quick contact and responsive layouts.', 'Sitios profesionales con contenido claro, contacto rápido y diseño responsive.')
    },
    {
      name: L('UX concept studies', 'Casos conceptuales de UX'),
      slug: 'turno',
      what: L('Turno (health), Ruta del Vino (tourism), Alcancía (fintech)', 'Turno (salud), Ruta del Vino (turismo), Alcancía (fintech)'),
      meta: L('Research, UX/UI and prototyping · Figma, FigJam, JavaScript · 3 to 4 weeks each', 'Investigación, UX/UI y prototipado · Figma, FigJam, JavaScript · 3 a 4 semanas cada uno'),
      text: L('Three end-to-end case studies, from secondary research to a usable prototype, focused on accessibility, interaction design and behavioral design.', 'Tres casos de punta a punta, de la investigación secundaria a un prototipo usable, con foco en accesibilidad, diseño de interacción y diseño de comportamiento.')
    }
  ],

  education: EDUCATION,
  languages: L('Spanish (native) · English (intermediate)', 'Español (nativo) · Inglés (intermedio)'),

  labels: {
    summary: L('Profile', 'Perfil profesional'),
    skills: L('Skills', 'Competencias'),
    experience: L('Experience', 'Experiencia profesional'),
    projects: L('Selected projects', 'Proyectos seleccionados'),
    education: L('Education', 'Formación'),
    languages: L('Languages', 'Idiomas'),
    case: L('Case study', 'Caso'),
    page: L('Page', 'Página'),
    of: L('of', 'de'),
    title: L('Résumé', 'Currículum')
  }
};
