export type Lang = 'en' | 'es'

export const translations = {
  en: {
    nav: {
      links: [
        { href: '#about', label: 'About' },
        { href: '#experience', label: 'Experience' },
        { href: '#approach', label: 'Approach' },
        { href: '#ventures', label: 'Ventures' },
        { href: '#capabilities', label: 'Capabilities' },
        { href: '#education', label: 'Education' },
        { href: '#recognition', label: 'Recognition' },
        { href: '#testimonials', label: 'Testimonials' },
        { href: '#now', label: 'Now' },
      ],
      cta: 'CONTACT →',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      label: 'Mexico City, MX · AI & Data Leadership',
      subtitles: [
        'AI & Strategy Executive',
        'ML Systems Architect',
        'Commercial Intelligence Leader',
        'Data Infrastructure Builder',
      ],
      taglineMetric: '$50M+ MXN',
      taglineText: 'P&L impact from AI systems that replaced guesswork in demand, inventory, and commercial decisions.',
      cta2: 'VIEW EXPERIENCE',
      cta3: 'BOOK A CALL',
      stats: [
        { value: '$50M+', unit: 'MXN', label: 'P&L impact' },
        { value: '9', unit: 'ppl', label: 'team led' },
        { value: '60%', unit: '', label: 'infra cost cut' },
      ],
      efficiencyLine: 'Same operating principle at every scale: my own AI agents (ARIA) run in production for under $100/month.',
    },
    about: {
      label: '01 / About',
      heading: 'Building AI from zero.',
      subheading: 'Delivering at scale.',
      body: 'AI and strategy executive leading a 9-person team and ~$100K USD AI infrastructure budget at a billion-dollar-scale retailer. Owns the full AI agenda — from agentic ecosystem, data infrastructure, and model governance to Board-level reporting — built from zero, delivering',
      bodyMetric: '$50M+ MXN',
      bodyTail: 'in verified P&L impact. Combines quantitative rigor with hands-on AI execution to translate business complexity into scalable commercial decision systems.',
      metrics: [
        {
          value: '$50M+', unit: 'MXN',
          label: 'Verified P&L Impact',
          detail: 'From demand forecasting & promotional optimization systems',
        },
        {
          value: '9', unit: 'people',
          label: 'Cross-functional Team',
          detail: 'Data scientists, engineers, analysts, business liaison & interns',
        },
        {
          value: '$100K', unit: 'USD/yr',
          label: 'AI Infrastructure Budget',
          detail: 'Full ownership of roadmap, vendors & Board-level reporting',
        },
        {
          value: '60%', unit: 'reduction',
          label: 'Infrastructure Cost Cut',
          detail: 'Via query optimization, orchestration redesign & cluster tuning',
        },
      ],
    },
    experience: {
      label: '02 / Experience',
      heading: "Where I've created impact.",
      companies: [
        {
          company: 'Price Shoes',
          meta: 'Billion-dollar-scale retailer · Mexico City',
          roles: [
            {
              title: 'Head of Advanced Analytics',
              period: 'Apr 2025 – Present',
              bullets: [
                'Leads a cross-functional team of 9 (data scientists, data engineers, analysts, business liaison, interns), managing a ~$100K USD annual AI infrastructure budget and owning roadmap, vendor decisions, and Board-level reporting for an AI capability built from zero.',
                'Transformed commercial decision-making from manual, catalog-based planning to AI-driven systems governing demand, inventory, and promotions — the core drivers of revenue and capital efficiency.',
                'Deployed an ML-based demand forecasting system with demand reconstruction (correcting stockout distortions), improving forecast accuracy by 10+ percentage points and generating ~$50M MXN in estimated incremental annual profit.',
                'Designed and deployed a decision system classifying each SKU across 14 commercial archetypes — scoring catalog lifecycle, inventory aging, sell-through velocity, and margin — generating +$8M MXN incremental profit in six months.',
                'Built a multimodal generative AI system to automate product attribute standardization across 10,000+ SKUs, resolving structural data quality constraints and improving downstream ML performance.',
                'Implemented Databricks Unity Catalog for data governance — programmatic asset cataloging, domain classification, model registry, lineage tracking, and access control policies.',
                'Established end-to-end Lakehouse analytics infrastructure (Databricks + AWS S3, Medallion Architecture) and reduced infrastructure cost by 60% through query optimization, job orchestration redesign, cluster configuration tuning, and optimal on-premise/cloud workload distribution.',
                'Developed a production-ready Conversational AI system (agentic architecture, vector databases, semantic search) enabling context-aware product recommendations.',
                'Built an agentic monitoring system with a semantic layer powering dashboards and automated alerts for near real-time tracking of commercial performance signals.',
              ],
            },
            {
              title: 'Senior Business Strategy Consultant',
              period: 'Apr 2024 – Apr 2025',
              bullets: [
                'Designed and executed a data-driven Multilevel commercial model leveraging geoanalytics and commercial segmentation — reaching full operating capacity and break-even in under six months against a 12-month plan.',
                'Led organizational restructuring automating reporting workflows ($2.4M MXN in verified annual savings) and defined vendor strategy for a new consumer credit product, creating a net-new revenue stream.',
                'Operated as cross-functional advisor on Salesforce evaluation, Data Lake AI strategy, geoanalytics for expansion, and store rollout — managing multiple vendor relationships and stakeholder alignment.',
              ],
            },
          ],
        },
        {
          company: 'Akya',
          meta: 'Business Consulting · Mexico City',
          roles: [
            {
              title: 'Business Analyst Consultant',
              period: 'Aug 2021 – Apr 2024',
              bullets: [
                "Delivered $23M MXN in annual savings for Mexico's largest private gas company through structured efficiency diagnosis and implementation.",
                'Directed financial feasibility for a successful CNBV bank and brokerage authorization — regulatory-grade financial models, investment documentation, and M&A due diligence under direct regulatory scrutiny.',
                'Deployed demand forecasting and commercial performance models across 500+ retail locations — early-career application of ML to large-scale retail operations, three years before the current role.',
                'Structured strategic plans supporting an $8B MXN loan portfolio (DCF/multiples valuations) contributing to a 10% ROE improvement for client institutions.',
              ],
            },
          ],
        },
        {
          company: 'Cosphere Consulting Group',
          meta: 'Mexico City',
          roles: [
            {
              title: 'Junior Strategy Consultant',
              period: 'Jun 2019 – Jan 2020',
              bullets: [
                '15-initiative portfolio across process optimization, go-to-market strategy, and business intelligence.',
              ],
            },
          ],
        },
      ],
    },
    approach: {
      label: '03 / Approach',
      heading: 'First principles, not best practices.',
      subheading: 'How a real $23M MXN/year decision actually got made.',
      intro: "Most case studies skip straight to the result. Here's the reasoning behind one — the spare-parts supply model for Mexico's largest private gas station network.",
      steps: [
        {
          title: 'The obvious answers were both wrong',
          description: "Centralize all spare parts? Per-unit cost drops, but warehousing and logistics explode across 100+ stations nationwide. Let every station hold its own? Fast, but ties up working capital everywhere and produces inconsistent service. Neither extreme survives contact with the real network.",
        },
        {
          title: 'Classify by criticality before deciding where anything lives',
          description: "Before asking 'where should parts be stored,' the real question is 'what kind of part is this.' Built a rotation/risk model plus interviews with operations experts to split the catalog into three tiers: high/medium criticality (centralize), low criticality with active vendor relationships (restitution via institutional schedules), and parts already covered by maintenance policies.",
        },
        {
          title: 'Solve what remains as a location problem',
          description: 'For the centralized tier, the question becomes geospatial: which stations have physical space for a parts warehouse, and what is the minimum number of warehouses that covers 100% of demand without leaving any station stranded? Built a geospatial optimization model to answer exactly that.',
        },
        {
          title: 'Result',
          description: '$23M MXN per year in savings — not from one big idea, but from refusing to treat "spare parts" as a single problem with a single answer.',
        },
      ],
    },
    ventures: {
      label: '04 / Ventures',
      heading: 'What I build when no one assigns it.',
      subheading: 'Independent ventures, designed and built end-to-end — proof that the strategy is backed by hands-on execution.',
      projects: [
        {
          name: 'ARIA',
          tagline: 'The AI Operating System for Modern Organizations',
          description: 'A modular multi-agent platform — specialized agents (COO, CFO, CMO, CTO) operating continuously via Telegram and WhatsApp, no app required. Started as a personal intelligence system, designed to scale into a B2B SaaS for LATAM.',
          stack: ['Python / FastAPI', 'Claude (Haiku / Sonnet)', 'Supabase', 'Telegram & WhatsApp', 'Agentic orchestration'],
          status: 'Founder · In production · LATAM SaaS roadmap',
          highlights: [
            'Multi-agent architecture: dedicated agents for daily intelligence, financial monitoring, and reputation/content management',
            'Production agent runs automated financial monitoring across multiple institutions on a sub-$100/month infrastructure budget',
            'Three-phase venture model: personal tool → consulting practice → multi-tenant SaaS platform',
          ],
        },
        {
          name: 'Zyra',
          tagline: 'AI-powered commercial strategy builder for catalog retail',
          description: 'A full-stack agentic copilot that turns natural-language requests into optimized commercial strategies — combining an LLM agent, a linear-programming optimization engine, and a semantic layer over retail data. Designed, architected, and built solo, end-to-end.',
          stack: ['Next.js 14 / Tailwind', 'FastAPI', 'Claude (Haiku / Sonnet)', 'Databricks / Delta Lake', 'Linear optimization (PuLP)'],
          status: 'Founder · In production with first client',
          highlights: [
            'Agentic pipeline: natural-language intent → constraint extraction → optimization across 6 scoring dimensions and 17 commercial archetypes',
            'Compresses a multi-hour manual strategy-building process into minutes',
            'Built on a governed Lakehouse architecture (Unity Catalog, Delta Lake) — designed to be reusable across catalog retailers, not bespoke',
          ],
        },
      ],
    },
    capabilities: {
      label: '05 / Capabilities',
      heading: 'The full stack of impact.',
      categories: [
        {
          title: 'Decision Systems & AI',
          skills: ['Demand forecasting', 'Demand reconstruction', 'Promotional optimization', 'Multimodal GenAI', 'LLMs / RAG', 'Agentic systems', 'ML at scale'],
        },
        {
          title: 'Governance & MLOps',
          skills: ['Unity Catalog', 'Model registry', 'Data lineage', 'Access governance', 'LLMops', 'FinOps', '60% infra cost reduction'],
        },
        {
          title: 'Business Strategy',
          skills: ['P&L ownership', 'Commercial model design', 'Investment cases', 'Vendor management', 'M&A due diligence', 'Change management'],
        },
        {
          title: 'Analytical Thinking',
          skills: ['Hypothesis-driven structuring', 'Financial modeling (DCF)', 'Statistical analysis', 'Market sizing', 'Econometric methods'],
        },
        {
          title: 'Data Engineering',
          skills: ['Databricks', 'PySpark', 'Delta Lake', 'Medallion Architecture', 'AWS S3', 'Unity Catalog', 'SQL', 'GitHub'],
        },
        {
          title: 'Leadership',
          skills: ['Function-building from zero', 'Budget management', 'Board-level communication', 'Organizational transformation', 'Team development'],
        },
      ],
      languagesLabel: 'Languages',
      languages: [
        { lang: 'Spanish', level: 'native' },
        { lang: 'English', level: 'professional fluency' },
      ],
    },
    education: {
      label: '06 / Education',
      heading: 'Built on academic excellence.',
      schools: [
        {
          institution: 'ITAM',
          full: 'Instituto Tecnológico Autónomo de México',
          location: 'Mexico City',
          degree: 'Double degree: B.S. Business Engineering + B.S. Economics',
          period: '2017 – 2022',
          gpa: '9.2 / 10',
          tag: 'Graduated with Honors',
          honors: [
            'Academic Excellence Award — five consecutive years (2017–2021)',
            'Graduated with Honors',
          ],
        },
        {
          institution: 'Thornton Academy',
          full: 'Thornton Academy',
          location: 'Maine, USA',
          degree: 'High School Diploma',
          period: '2014 – 2017',
          gpa: '9.8 / 10',
          tag: 'Magna Cum Laude',
          honors: [
            'All-Academic Team, State of Maine',
            'AP distinctions: Economics, Calculus, Statistics',
          ],
        },
      ],
    },
    recognition: {
      label: '07 / Recognition',
      heading: 'A history of distinction.',
      awards: [
        {
          title: 'U.S. Presidential Award for Educational Excellence',
          description: 'Awarded and signed by the President of the United States; national recognition for academic distinction (2017)',
          icon: '🇺🇸',
          highlight: true,
        },
        {
          title: 'ITAM Academic Excellence Award ×5',
          description: 'Top student recognition every academic period, five consecutive years (2017–2021)',
          icon: '★',
          highlight: true,
        },
        {
          title: 'National Academic Competition — State Champion, Querétaro',
          description: "First place at state level in Mexico's Yearly Knowledge National Competition",
          icon: '🏆',
          highlight: false,
        },
        {
          title: 'National Champion — American Football',
          description: 'Two-time national champion (Mexico); State Champion (USA)',
          icon: '🏈',
          highlight: false,
        },
        {
          title: 'United Nations Model — Best Delegate ×2',
          description: 'Highest recognition for negotiation, diplomacy, and leadership in major national events',
          icon: '🌐',
          highlight: false,
        },
        {
          title: 'Chess — Zone Champion & State Qualifier',
          description: 'Multiple-time zone champion and state-level qualifier in competitive chess',
          icon: '♟',
          highlight: false,
        },
      ],
      cta: 'Open to executive AI & strategy roles · Mexico & globally',
    },
    testimonials: {
      label: '08 / Testimonials',
      heading: 'What people say after working with him.',
      subheading: 'Unsolicited words from people who managed, taught, or worked alongside him.',
    },
    now: {
      label: '09 / Now',
      heading: "What I'm building right now.",
      subheading: 'A live log, not a static résumé — because momentum is the thing a snapshot can’t show.',
      entries: [
        {
          date: '2026-06',
          tag: 'Portfolio',
          text: 'Shipped EDGAR.AI — a Claude-powered conversational assistant embedded in this site, with streaming responses and a single source of truth for every metric.',
        },
        {
          date: '2026-06',
          tag: 'ARIA',
          text: 'Agent CMO (V4) in active construction — a weekly content-generation flow, alongside the COO and CFO agents already running in production.',
        },
        {
          date: '2026-04',
          tag: 'Zyra',
          text: 'First catalog-retail client live in production — natural-language requests now compress a multi-hour strategy-building process into minutes.',
        },
      ],
    },
    footer: 'Edgar Lozano Nieto',
    chat: {
      label: 'EDGAR.AI',
      title: 'Ask EDGAR.AI',
      subtitle: "Ask me anything about Edgar's experience, impact, or fit for your team.",
      placeholder: 'Type a message…',
      welcome: "Hi! I'm EDGAR.AI. Ask me about Edgar's experience, impact, or why he'd be a great fit for your team.",
      suggestions: [
        'Give me 3 reasons to hire Edgar',
        "What's his biggest measurable impact?",
        'Is he a fit for an AI leadership role?',
      ],
      error: 'Something went wrong. Please try again.',
      send: 'Send',
    },
  },

  // ─────────────────────────────────────────────────
  // ESPAÑOL
  // ─────────────────────────────────────────────────
  es: {
    nav: {
      links: [
        { href: '#about', label: 'Sobre Mí' },
        { href: '#experience', label: 'Experiencia' },
        { href: '#approach', label: 'Forma de Pensar' },
        { href: '#ventures', label: 'Proyectos' },
        { href: '#capabilities', label: 'Capacidades' },
        { href: '#education', label: 'Educación' },
        { href: '#recognition', label: 'Reconocimientos' },
        { href: '#testimonials', label: 'Testimonios' },
        { href: '#now', label: 'Ahora' },
      ],
      cta: 'CONTACTO →',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
    },
    hero: {
      label: 'Ciudad de México · Liderazgo en IA y Datos',
      subtitles: [
        'Ejecutivo de IA y Estrategia',
        'Arquitecto de Sistemas ML',
        'Líder de Inteligencia Comercial',
        'Constructor de Infraestructura de Datos',
      ],
      taglineMetric: '$50M+ MXN',
      taglineText: 'de impacto en P&L mediante sistemas de IA que eliminaron la incertidumbre en decisiones de demanda, inventario y estrategia comercial.',
      cta2: 'VER EXPERIENCIA',
      cta3: 'AGENDAR LLAMADA',
      stats: [
        { value: '$50M+', unit: 'MXN', label: 'impacto P&L' },
        { value: '9', unit: 'pers.', label: 'equipo liderado' },
        { value: '60%', unit: '', label: 'reducción infraestructura' },
      ],
      efficiencyLine: 'El mismo principio operativo en cualquier escala: mis propios agentes de IA (ARIA) corren en producción por menos de $100 USD/mes.',
    },
    about: {
      label: '01 / Sobre Mí',
      heading: 'Construyendo IA desde cero.',
      subheading: 'Entregando resultados a escala.',
      body: 'Ejecutivo de IA y estrategia que lidera un equipo de 9 personas y un presupuesto de infraestructura de IA de ~$100K USD en un retailer de escala billonaria. Dueño de toda la agenda de IA — desde el ecosistema agéntico, infraestructura de datos y gobernanza de modelos hasta reportes al Consejo — construida desde cero, generando',
      bodyMetric: '$50M+ MXN',
      bodyTail: 'en impacto verificado de P&L. Combina rigor cuantitativo con ejecución práctica de IA para traducir la complejidad del negocio en sistemas de decisión comercial escalables.',
      metrics: [
        {
          value: '$50M+', unit: 'MXN',
          label: 'Impacto P&L Verificado',
          detail: 'Desde pronóstico de demanda y sistemas de optimización promocional',
        },
        {
          value: '9', unit: 'personas',
          label: 'Equipo Multifuncional',
          detail: 'Científicos de datos, ingenieros, analistas, enlace de negocio e interns',
        },
        {
          value: '$100K', unit: 'USD/año',
          label: 'Presupuesto de IA',
          detail: 'Gestión total de roadmap, proveedores y reportes al Consejo',
        },
        {
          value: '60%', unit: 'reducción',
          label: 'Reducción de Infraestructura',
          detail: 'Optimización de queries, rediseño de orquestación y tuning de clústeres',
        },
      ],
    },
    experience: {
      label: '02 / Experiencia',
      heading: 'Donde he creado impacto.',
      companies: [
        {
          company: 'Price Shoes',
          meta: 'Retailer de escala billonaria · Ciudad de México',
          roles: [
            {
              title: 'Director de Analítica Avanzada',
              period: 'Abr 2025 – Presente',
              bullets: [
                'Lidera un equipo multifuncional de 9 personas (científicos de datos, ingenieros de datos, analistas, enlace de negocio e interns), administrando un presupuesto anual de ~$100K USD en infraestructura de IA y siendo responsable del roadmap, decisiones de proveedores y reportes al Consejo para una capacidad de IA construida desde cero.',
                'Transformó la toma de decisiones comerciales — de planificación manual basada en catálogos a sistemas impulsados por IA que gobiernan demanda, inventario y promociones — los principales motores del desempeño de ingresos y eficiencia de capital.',
                'Desplegó un sistema de pronóstico de demanda basado en ML con reconstrucción de demanda (corrigiendo distorsiones por agotamiento de stock), mejorando la precisión del pronóstico en más de 10 puntos porcentuales y generando ~$50M MXN en utilidad incremental anual estimada.',
                'Diseñó y desplegó un sistema de decisión que clasifica cada SKU en 14 arquetipos comerciales — evaluando ciclo de vida del catálogo, antigüedad de inventario, velocidad de venta y margen — generando +$8M MXN en utilidad incremental en seis meses.',
                'Construyó un sistema de IA generativa multimodal para automatizar la estandarización de atributos de producto en más de 10,000 SKUs, resolviendo restricciones estructurales de calidad de datos y mejorando el desempeño de ML en procesos posteriores.',
                'Implementó Databricks Unity Catalog para gobernanza de datos — catalogación programática de activos, clasificación de dominios, registro de modelos, trazabilidad de linaje y políticas de control de acceso.',
                'Estableció la infraestructura analítica Lakehouse de extremo a extremo (Databricks + AWS S3, Arquitectura Medallión) y redujo el costo de infraestructura en un 60% mediante optimización de queries, rediseño de orquestación de jobs, ajuste de configuración de clústeres y distribución óptima de cargas entre on-premise y cloud.',
                'Desarrolló un sistema de IA Conversacional listo para producción (arquitectura agéntica, bases de datos vectoriales, búsqueda semántica) que permite recomendaciones de productos conscientes del contexto.',
                'Construyó un sistema agéntico de monitoreo con capa semántica que impulsa dashboards y alertas automatizadas para el seguimiento en tiempo casi real de señales de desempeño comercial.',
              ],
            },
            {
              title: 'Consultor Senior de Estrategia de Negocio',
              period: 'Abr 2024 – Abr 2025',
              bullets: [
                'Diseñó y ejecutó un modelo comercial Multinivel basado en datos aprovechando geoanalítica y segmentación comercial — alcanzando plena capacidad operativa y punto de equilibrio en menos de seis meses frente a un plan de 12 meses.',
                'Lideró una reestructuración organizacional que automatizó flujos de reportes ($2.4M MXN en ahorros anuales verificados) y definió la estrategia de proveedores para un nuevo producto de crédito al consumidor, creando una nueva fuente de ingresos.',
                'Actuó como asesor multifuncional en evaluación de Salesforce, estrategia de IA para Data Lake, geoanalítica para expansión y lanzamiento de tiendas — gestionando múltiples relaciones con proveedores y alineación de stakeholders.',
              ],
            },
          ],
        },
        {
          company: 'Akya',
          meta: 'Consultoría de Negocios · Ciudad de México',
          roles: [
            {
              title: 'Consultor Analista de Negocio',
              period: 'Ago 2021 – Abr 2024',
              bullets: [
                'Generó $23M MXN en ahorros anuales para la empresa privada de gas más grande de México mediante diagnóstico estructurado de eficiencia e implementación.',
                'Dirigió la viabilidad financiera para la autorización exitosa de un banco y casa de bolsa ante la CNBV — modelos financieros de grado regulatorio, documentación de inversión y due diligence de M&A bajo escrutinio regulatorio directo.',
                'Desplegó modelos de pronóstico de demanda y desempeño comercial en más de 500 puntos de venta — aplicación temprana de ML a operaciones retail a gran escala, tres años antes del rol actual.',
                'Estructuró planes estratégicos que apoyaron una cartera de crédito de $8B MXN (valuaciones DCF/múltiplos) contribuyendo a una mejora del 10% en ROE para instituciones clientes.',
              ],
            },
          ],
        },
        {
          company: 'Cosphere Consulting Group',
          meta: 'Ciudad de México',
          roles: [
            {
              title: 'Consultor Junior de Estrategia',
              period: 'Jun 2019 – Ene 2020',
              bullets: [
                'Portafolio de 15 iniciativas en optimización de procesos, estrategia go-to-market e inteligencia de negocio.',
              ],
            },
          ],
        },
      ],
    },
    approach: {
      label: '03 / Forma de Pensar',
      heading: 'Primeros principios, no mejores prácticas.',
      subheading: 'Cómo se tomó realmente una decisión de $23M MXN/año.',
      intro: 'La mayoría de los casos de éxito van directo al resultado. Aquí está el razonamiento detrás de uno — el modelo de abastecimiento de refacciones para la red gasolinera privada más grande de México.',
      steps: [
        {
          title: 'Las dos respuestas obvias estaban mal',
          description: '¿Centralizar todas las refacciones? El costo unitario baja, pero la logística y el almacenamiento se disparan en más de 100 estaciones a nivel nacional. ¿Que cada estación tenga su propio inventario? Es rápido, pero inmoviliza capital de trabajo en todas partes y genera un servicio inconsistente. Ningún extremo sobrevive al contacto con la red real.',
        },
        {
          title: 'Clasificar por criticidad antes de decidir dónde vive cada cosa',
          description: 'Antes de preguntar "dónde se guarda cada refacción", la pregunta real es "qué tipo de refacción es esta". Se construyó un modelo de rotación/riesgo más entrevistas con expertos operativos para dividir el catálogo en tres niveles: criticidad alta/media (centralizar), criticidad baja con proveedores activos (restitución vía tabuladores institucionalizados), y refacciones ya cubiertas por pólizas de mantenimiento.',
        },
        {
          title: 'Resolver lo que queda como un problema de ubicación',
          description: 'Para el nivel centralizado, la pregunta se vuelve geoespacial: ¿qué estaciones tienen espacio físico para una bodega de refacciones, y cuál es el número mínimo de bodegas que cubre el 100% de la demanda sin dejar ninguna estación desatendida? Se construyó un modelo de optimización geoespacial para responder exactamente eso.',
        },
        {
          title: 'Resultado',
          description: '$23M MXN al año en ahorros — no por una sola gran idea, sino por negarse a tratar "refacciones" como un solo problema con una sola respuesta.',
        },
      ],
    },
    ventures: {
      label: '04 / Proyectos Propios',
      heading: 'Lo que construyo cuando nadie me lo pide.',
      subheading: 'Proyectos propios, diseñados y construidos de punta a punta — prueba de que la estrategia está respaldada por ejecución real.',
      projects: [
        {
          name: 'ARIA',
          tagline: 'El Sistema Operativo de IA para Organizaciones Modernas',
          description: 'Plataforma modular de agentes de IA — agentes especializados (COO, CFO, CMO, CTO) que operan de forma continua vía Telegram y WhatsApp, sin necesidad de una app. Comenzó como un sistema de inteligencia personal, diseñado para escalar a un SaaS B2B para LATAM.',
          stack: ['Python / FastAPI', 'Claude (Haiku / Sonnet)', 'Supabase', 'Telegram & WhatsApp', 'Orquestación agéntica'],
          status: 'Fundador · En producción · Roadmap SaaS LATAM',
          highlights: [
            'Arquitectura multiagente: agentes dedicados para inteligencia diaria, monitoreo financiero y gestión de reputación/contenido',
            'Agente en producción ejecuta monitoreo financiero automatizado en múltiples instituciones con un presupuesto de infraestructura menor a $100 USD/mes',
            'Modelo de negocio en tres fases: herramienta personal → práctica de consultoría → plataforma SaaS multi-tenant',
          ],
        },
        {
          name: 'Zyra',
          tagline: 'Copiloto de IA para estrategia comercial en retail de catálogo',
          description: 'Copiloto agéntico full-stack que convierte solicitudes en lenguaje natural en estrategias comerciales optimizadas — combinando un agente LLM, un motor de optimización por programación lineal y una capa semántica sobre datos de retail. Diseñado, arquitectado y construido en solitario, de punta a punta.',
          stack: ['Next.js 14 / Tailwind', 'FastAPI', 'Claude (Haiku / Sonnet)', 'Databricks / Delta Lake', 'Optimización lineal (PuLP)'],
          status: 'Fundador · En producción con primer cliente',
          highlights: [
            'Pipeline agéntico: intención en lenguaje natural → extracción de restricciones → optimización en 6 dimensiones de scoring y 17 arquetipos comerciales',
            'Comprime un proceso manual de varias horas para construir estrategias a solo minutos',
            'Construido sobre una arquitectura Lakehouse gobernada (Unity Catalog, Delta Lake) — diseñada para ser reutilizable entre cadenas de retail de catálogo, no a la medida',
          ],
        },
      ],
    },
    capabilities: {
      label: '05 / Capacidades',
      heading: 'El stack completo de impacto.',
      categories: [
        {
          title: 'Sistemas de Decisión e IA',
          skills: ['Pronóstico de demanda', 'Reconstrucción de demanda', 'Optimización promocional', 'GenAI Multimodal', 'LLMs / RAG', 'Sistemas agénticos', 'ML a escala'],
        },
        {
          title: 'Gobernanza & MLOps',
          skills: ['Unity Catalog', 'Registro de modelos', 'Linaje de datos', 'Gobernanza de accesos', 'LLMops', 'FinOps', 'Reducción de infraestructura 60%'],
        },
        {
          title: 'Estrategia de Negocio',
          skills: ['Gestión de P&L', 'Diseño de modelos comerciales', 'Casos de inversión', 'Gestión de proveedores', 'Due diligence M&A', 'Gestión del cambio'],
        },
        {
          title: 'Pensamiento Analítico',
          skills: ['Estructuración basada en hipótesis', 'Modelado financiero (DCF)', 'Análisis estadístico', 'Dimensionamiento de mercado', 'Métodos econométricos'],
        },
        {
          title: 'Ingeniería de Datos',
          skills: ['Databricks', 'PySpark', 'Delta Lake', 'Arquitectura Medallión', 'AWS S3', 'Unity Catalog', 'SQL', 'GitHub'],
        },
        {
          title: 'Liderazgo',
          skills: ['Construcción de área desde cero', 'Gestión presupuestal', 'Comunicación a nivel de Consejo', 'Transformación organizacional', 'Desarrollo de equipos'],
        },
      ],
      languagesLabel: 'Idiomas',
      languages: [
        { lang: 'Español', level: 'nativo' },
        { lang: 'Inglés', level: 'dominio profesional' },
      ],
    },
    education: {
      label: '06 / Educación',
      heading: 'Excelencia académica como base.',
      schools: [
        {
          institution: 'ITAM',
          full: 'Instituto Tecnológico Autónomo de México',
          location: 'Ciudad de México',
          degree: 'Doble título: Ing. en Administración + Lic. en Economía',
          period: '2017 – 2022',
          gpa: '9.2 / 10',
          tag: 'Graduado con Honores',
          honors: [
            'Premio de Excelencia Académica — cinco años consecutivos (2017–2021)',
            'Graduado con Honores',
          ],
        },
        {
          institution: 'Thornton Academy',
          full: 'Thornton Academy',
          location: 'Maine, EE.UU.',
          degree: 'Preparatoria',
          period: '2014 – 2017',
          gpa: '9.8 / 10',
          tag: 'Magna Cum Laude',
          honors: [
            'All-Academic Team, Estado de Maine',
            'Distinciones AP: Economía, Cálculo, Estadística',
          ],
        },
      ],
    },
    recognition: {
      label: '07 / Reconocimientos',
      heading: 'Un historial de distinción.',
      awards: [
        {
          title: 'Premio Presidencial de EE.UU. a la Excelencia Educativa',
          description: 'Otorgado y firmado por el Presidente de los Estados Unidos; reconocimiento nacional por distinción académica (2017)',
          icon: '🇺🇸',
          highlight: true,
        },
        {
          title: 'Premio de Excelencia Académica ITAM ×5',
          description: 'Reconocimiento al estudiante más destacado en cada período académico, cinco años consecutivos (2017–2021)',
          icon: '★',
          highlight: true,
        },
        {
          title: 'Competencia Académica Nacional — Campeón Estatal de Querétaro',
          description: 'Primer lugar a nivel estatal en la Olimpiada Nacional del Conocimiento de México',
          icon: '🏆',
          highlight: false,
        },
        {
          title: 'Campeón Nacional — Fútbol Americano',
          description: 'Dos veces campeón nacional (México); Campeón Estatal (EE.UU.)',
          icon: '🏈',
          highlight: false,
        },
        {
          title: 'Modelo de Naciones Unidas — Mejor Delegado ×2',
          description: 'Máximo reconocimiento en negociación, diplomacia y liderazgo en eventos nacionales de gran escala',
          icon: '🌐',
          highlight: false,
        },
        {
          title: 'Ajedrez — Campeón de Zona y Clasificado Estatal',
          description: 'Múltiple campeón de zona y clasificado a nivel estatal en ajedrez competitivo',
          icon: '♟',
          highlight: false,
        },
      ],
      cta: 'Disponible para roles ejecutivos en IA y estrategia · México y global',
    },
    testimonials: {
      label: '08 / Testimonios',
      heading: 'Lo que dicen después de trabajar con él.',
      subheading: 'Palabras no solicitadas de personas que lo dirigieron, le dieron clase, o trabajaron a su lado.',
    },
    now: {
      label: '09 / Ahora',
      heading: 'Lo que estoy construyendo en este momento.',
      subheading: 'Un registro vivo, no un CV estático — porque el momentum es justo lo que una foto fija no puede mostrar.',
      entries: [
        {
          date: '2026-06',
          tag: 'Portfolio',
          text: 'Lancé EDGAR.AI — un asistente conversacional con Claude integrado en este sitio, con respuestas en streaming y una sola fuente de verdad para cada métrica.',
        },
        {
          date: '2026-06',
          tag: 'ARIA',
          text: 'Agente CMO (V4) en construcción activa — un flujo semanal de generación de contenido, junto a los agentes COO y CFO que ya operan en producción.',
        },
        {
          date: '2026-04',
          tag: 'Zyra',
          text: 'Primer cliente de retail de catálogo en producción — las solicitudes en lenguaje natural comprimen un proceso de horas a minutos.',
        },
      ],
    },
    footer: 'Edgar Lozano Nieto',
    chat: {
      label: 'EDGAR.AI',
      title: 'Pregúntale a EDGAR.AI',
      subtitle: 'Pregúntame lo que quieras sobre la experiencia, el impacto o el fit de Edgar para tu equipo.',
      placeholder: 'Escribe un mensaje…',
      welcome: '¡Hola! Soy EDGAR.AI. Pregúntame sobre la experiencia de Edgar, su impacto, o por qué sería una gran adición a tu equipo.',
      suggestions: [
        'Dame 3 razones para contratar a Edgar',
        '¿Cuál es su mayor impacto medible?',
        '¿Es un buen fit para un rol de liderazgo en IA?',
      ],
      error: 'Algo salió mal. Intenta de nuevo.',
      send: 'Enviar',
    },
  },
} as const
