import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "microactivacion-de-respuesta-instantanea",
    number: "01",
    title: "Microactivación de Respuesta Instantánea",
    price: 500,
    level: { es: "Esencial", en: "Essential" },
    cover: "/images/cover-01.webp",
    tagline: {
      es: "Una puesta en marcha compacta para contestar al instante las consultas que más se repiten.",
      en: "A compact starting point that answers your most repeated questions the moment they arrive.",
    },
    description: {
      es: "Un sistema ligero que permite responder automáticamente mensajes básicos sin intervención humana.",
      en: "A lightweight system that responds to routine messages automatically, with no human intervention.",
    },
    deliverables: [
      {
        es: "Configuración de respuestas automáticas para hasta 10 mensajes base",
        en: "Automatic replies configured for up to 10 base messages",
      },
      {
        es: "Reglas de activación por palabra clave",
        en: "Keyword-based activation rules",
      },
      {
        es: "Redacción de respuestas optimizada para convertir",
        en: "Conversion-oriented reply copywriting",
      },
      {
        es: "Archivo de configuración listo para conectar con WhatsApp o redes",
        en: "Configuration file ready to connect with WhatsApp or social channels",
      },
    ],
    result: {
      es: "El negocio contesta de inmediato las consultas repetitivas y deja de depender de una persona para hacerlo.",
      en: "The business immediately handles repetitive inquiries without depending on someone to type every reply.",
    },
  },
  {
    slug: "personalizado",
    number: "02",
    title: "Personalizado",
    price: 0,
    level: { es: "A medida", en: "Custom" },
    cover: "/images/cover-02.webp",
    tagline: {
      es: "Un punto de partida flexible para operaciones que no encajan en un paquete fijo.",
      en: "A flexible starting point for operations that do not fit a fixed package.",
    },
    description: {
      es: "Diseñamos contigo un alcance específico cuando la operación necesita una combinación distinta de automatizaciones.",
      en: "We design a specific scope with you when your operation needs a different combination of automations.",
    },
    deliverables: [
      {
        es: "Diagnóstico inicial de la operación",
        en: "Initial operations assessment",
      },
      {
        es: "Propuesta de alcance y entregables",
        en: "Scope and deliverables proposal",
      },
      {
        es: "Cotización a medida con tiempos de entrega",
        en: "Custom quote with delivery timeline",
      },
    ],
    result: {
      es: "Recibes una ruta clara y cotizada para el proceso que quieres automatizar.",
      en: "You receive a clear, quoted path for the process you want to automate.",
    },
  },
  {
    slug: "ordenamiento-autonomo-de-solicitudes-entrantes",
    number: "03",
    title: "Ordenamiento Autónomo de Solicitudes Entrantes",
    price: 1150,
    level: { es: "Programado", en: "Scheduled" },
    cover: "/images/cover-03.webp",
    tagline: {
      es: "Convierte la bandeja desordenada en un flujo clasificado por tipo y urgencia.",
      en: "Turn a messy inbox into a flow classified by type and urgency.",
    },
    description: {
      es: "Sistema que organiza automáticamente los mensajes o solicitudes que recibe una empresa.",
      en: "A system that automatically organizes the messages or requests a company receives.",
    },
    deliverables: [
      {
        es: "Flujo de clasificación de mensajes",
        en: "Message classification flow",
      },
      {
        es: "Categorías personalizadas (ventas, soporte, urgente)",
        en: "Custom categories (sales, support, urgent)",
      },
      {
        es: "Lógica de priorización",
        en: "Prioritization logic",
      },
      {
        es: "Documento de estructura del sistema",
        en: "System structure document",
      },
    ],
    result: {
      es: "Los mensajes dejan de llegar revueltos y se presentan ordenados por tipo.",
      en: "Messages stop arriving as a pile and are presented in order by type.",
    },
  },
  {
    slug: "arquitectura-de-mensajeria-programada",
    number: "04",
    title: "Arquitectura de Mensajería Programada",
    price: 2400,
    level: { es: "Captación", en: "Acquisition" },
    cover: "/images/cover-04.webp",
    tagline: {
      es: "Una secuencia que acompaña al cliente en los momentos clave del proceso comercial.",
      en: "A sequence that accompanies the customer through the key moments of the sales process.",
    },
    description: {
      es: "Sistema que estructura el envío de mensajes en diferentes momentos del proceso comercial.",
      en: "A system that structures message delivery at different points in the sales process.",
    },
    deliverables: [
      {
        es: "Secuencia automatizada de hasta 5 etapas",
        en: "Automated sequence of up to 5 stages",
      },
      {
        es: "Flujo de seguimiento para clientes",
        en: "Customer follow-up flow",
      },
      {
        es: "Plantillas de comunicación listas para usar",
        en: "Ready-to-use communication templates",
      },
      {
        es: "Mapa del recorrido del cliente",
        en: "Customer journey map",
      },
    ],
    result: {
      es: "Cada cliente recibe seguimiento sin que el equipo tenga que escribirlo manualmente.",
      en: "Every customer receives follow-up without the team writing it by hand.",
    },
  },
  {
    slug: "motor-de-captura-y-filtrado-de-oportunidades",
    number: "05",
    title: "Motor de Captura y Filtrado de Oportunidades",
    price: 4900,
    level: { es: "Calificación", en: "Qualification" },
    cover: "/images/cover-05.webp",
    tagline: {
      es: "Pregunta, califica y separa las oportunidades reales de los contactos sin potencial.",
      en: "Ask, qualify, and separate real opportunities from contacts without potential.",
    },
    description: {
      es: "Sistema que identifica y separa clientes potenciales reales de contactos no calificados.",
      en: "A system that identifies and separates genuine prospects from unqualified contacts.",
    },
    deliverables: [
      {
        es: "Formulario inteligente de captura",
        en: "Smart capture form",
      },
      {
        es: "Sistema de clasificación de prospectos",
        en: "Lead classification system",
      },
      {
        es: "Filtro de calidad de oportunidades",
        en: "Opportunity quality filter",
      },
      {
        es: "Base estructurada de contactos",
        en: "Structured contact database",
      },
    ],
    result: {
      es: "Solo los contactos con potencial comercial real llegan al equipo de ventas.",
      en: "Only contacts with real commercial potential reach the sales team.",
    },
  },
  {
    slug: "sistema-de-recordatorios-operativos-inteligentes",
    number: "06",
    title: "Sistema de Recordatorios Operativos Inteligentes",
    price: 8750,
    level: { es: "Alertas", en: "Alerts" },
    cover: "/images/cover-06.webp",
    tagline: {
      es: "Alertas y tareas programadas para que ningún pendiente interno se pierda.",
      en: "Scheduled alerts and tasks so no internal to-do gets lost.",
    },
    description: {
      es: "Automatización que evita olvidos internos mediante alertas programadas.",
      en: "Automation that prevents internal oversights through scheduled alerts.",
    },
    deliverables: [
      {
        es: "Sistema de recordatorios automáticos",
        en: "Automated reminder system",
      },
      {
        es: "Configuración de tareas recurrentes",
        en: "Recurring task setup",
      },
      {
        es: "Alertas por correo o notificación",
        en: "Email or notification alerts",
      },
      {
        es: "Calendario operativo estructurado",
        en: "Structured operations calendar",
      },
    ],
    result: {
      es: "La empresa cumple sus tareas a tiempo sin perseguir cada pendiente a mano.",
      en: "The company completes tasks on time without chasing every item manually.",
    },
  },
  {
    slug: "sincronizacion-total-entre-herramientas-digitales",
    number: "07",
    title: "Sincronización Total entre Herramientas Digitales",
    price: 14300,
    level: { es: "Integración", en: "Integration" },
    cover: "/images/cover-07.webp",
    tagline: {
      es: "Un dato capturado una vez, actualizado en todas tus plataformas.",
      en: "Data captured once, updated across all your platforms.",
    },
    description: {
      es: "Conexión entre plataformas para que la información fluya automáticamente entre sistemas.",
      en: "Connections between platforms so information flows automatically across systems.",
    },
    deliverables: [
      {
        es: "Integración de 2 a 4 plataformas (CRM, correo, formularios)",
        en: "Integration of 2 to 4 platforms (CRM, email, forms)",
      },
      {
        es: "Flujo de datos automatizado",
        en: "Automated data flow",
      },
      {
        es: "Mapeo de campos de información",
        en: "Information field mapping",
      },
      {
        es: "Documento de arquitectura de integración",
        en: "Integration architecture document",
      },
    ],
    result: {
      es: "La información se mantiene actualizada en todos los sistemas, sin duplicidad.",
      en: "Information stays current across every system, with no duplication.",
    },
  },
  {
    slug: "sistema-de-seguimiento-conductual-de-clientes",
    number: "08",
    title: "Sistema de Seguimiento Conductual de Clientes",
    price: 21900,
    level: { es: "Conductual", en: "Behavioral" },
    cover: "/images/cover-08.webp",
    tagline: {
      es: "Reglas que reaccionan a lo que hace el cliente y activan el siguiente paso.",
      en: "Rules that react to what the customer does and trigger the next step.",
    },
    description: {
      es: "Automatización que responde según el comportamiento del cliente dentro del proceso de compra.",
      en: "Automation that responds to customer behavior throughout the buying process.",
    },
    deliverables: [
      {
        es: "Reglas basadas en el comportamiento del usuario",
        en: "User behavior rules",
      },
      {
        es: "Flujos de respuesta automática por acción",
        en: "Automatic response flows by action",
      },
      {
        es: "Segmentación dinámica de clientes",
        en: "Dynamic customer segmentation",
      },
      {
        es: "Sistema de seguimiento de interacción",
        en: "Interaction tracking system",
      },
    ],
    result: {
      es: "El sistema reacciona por sí solo al comportamiento de cada cliente.",
      en: "The system reacts on its own to each customer's behavior.",
    },
  },
  {
    slug: "infraestructura-de-automatizacion-multicanal",
    number: "09",
    title: "Infraestructura de Automatización Multicanal",
    price: 33750,
    level: { es: "Multicanal", en: "Omnichannel" },
    cover: "/images/cover-09.webp",
    tagline: {
      es: "Correo, WhatsApp, formularios y CRM operando como un solo sistema.",
      en: "Email, WhatsApp, forms, and CRM operating as a single system.",
    },
    description: {
      es: "Sistema que conecta varios canales de comunicación en una sola operación automatizada.",
      en: "A system that connects multiple communication channels into one automated operation.",
    },
    deliverables: [
      {
        es: "Integración de canales (correo, WhatsApp, formularios, CRM)",
        en: "Channel integration (email, WhatsApp, forms, CRM)",
      },
      {
        es: "Flujo centralizado de comunicación",
        en: "Centralized communication flow",
      },
      {
        es: "Panel de control básico",
        en: "Basic control panel",
      },
      {
        es: "Documentación de uso",
        en: "Usage documentation",
      },
    ],
    result: {
      es: "Todos los canales trabajan coordinados como una sola operación.",
      en: "All channels work together as one operation.",
    },
  },
  {
    slug: "plataforma-de-orquestacion-de-procesos-internos",
    number: "10",
    title: "Plataforma de Orquestación de Procesos Internos",
    price: 52600,
    level: { es: "Orquestación", en: "Orchestration" },
    cover: "/images/cover-10.webp",
    tagline: {
      es: "Los procesos que sostienen la operación diaria, diseñados y automatizados.",
      en: "The processes behind daily operations, designed and automated.",
    },
    description: {
      es: "Sistema que coordina procesos internos de la empresa de forma automatizada.",
      en: "A system that coordinates internal company processes automatically.",
    },
    deliverables: [
      {
        es: "Diseño de procesos internos digitalizados",
        en: "Digitized internal process design",
      },
      {
        es: "Automatización de flujos operativos",
        en: "Operational flow automation",
      },
      {
        es: "Panel de gestión de procesos",
        en: "Process management panel",
      },
      {
        es: "Manual operativo del sistema",
        en: "System operations manual",
      },
    ],
    result: {
      es: "Los procesos internos avanzan de forma automática, coordinada y ordenada.",
      en: "Internal processes run automatically, in a coordinated and orderly way.",
    },
  },
  {
    slug: "nucleo-de-operacion-inteligente-empresarial",
    number: "11",
    title: "Núcleo de Operación Inteligente Empresarial",
    price: 90000,
    level: { es: "Núcleo", en: "Core" },
    cover: "/images/cover-11.webp",
    tagline: {
      es: "La arquitectura completa para centralizar la operación y coordinar decisiones críticas.",
      en: "The complete architecture to centralize operations and coordinate critical decisions.",
    },
    description: {
      es: "Sistema avanzado que centraliza la operación de la empresa con lógica automatizada.",
      en: "An advanced system that centralizes company operations with automated logic.",
    },
    deliverables: [
      {
        es: "Arquitectura completa del sistema empresarial",
        en: "Complete enterprise system architecture",
      },
      {
        es: "Automatización de procesos críticos",
        en: "Critical process automation",
      },
      {
        es: "Integración de datos operativos",
        en: "Operational data integration",
      },
      {
        es: "Panel ejecutivo de control",
        en: "Executive control panel",
      },
      {
        es: "Documentación técnica completa",
        en: "Complete technical documentation",
      },
    ],
    result: {
      es: "La empresa opera desde un sistema central que ejecuta y coordina sus decisiones operativas.",
      en: "The company operates from a central system that executes and coordinates operational decisions.",
    },
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelated(slug: string, count = 4): Product[] {
  const index = products.findIndex((product) => product.slug === slug);
  if (index === -1) return products.slice(0, count);
  return Array.from({ length: count }, (_, offset) => products[(index + offset + 1) % products.length]);
}
