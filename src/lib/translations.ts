export type Lang = 'en' | 'es'

export const translations = {
  en: {
    nav: {
      links: [
        { href: '#about', label: 'About' },
        { href: '#experience', label: 'Experience' },
        { href: '#capabilities', label: 'Capabilities' },
        { href: '#education', label: 'Education' },
        { href: '#recognition', label: 'Recognition' },
      ],
      cta: 'CONTACT →',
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
      cta1: 'GET IN TOUCH',
      cta2: 'VIEW EXPERIENCE',
      stats: [
        { value: '$50M+', unit: 'MXN', label: 'P&L impact' },
        { value: '9', unit: 'ppl', label: 'team led' },
        { value: '60%', unit: '', label: 'infra cost cut' },
      ],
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
    capabilities: {
      label: '03 / Capabilities',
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
      label: '04 / Education',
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
      label: '05 / Recognition',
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
    footer: 'Edgar Lozano Nieto',
  },

  // ─────────────────────────────────────────────────
  // ESPAÑOL
  // ─────────────────────────────────────────────────
  es: {
    nav: {
      links: [
        { href: '#about', label: 'Sobre Mí' },
        { href: '#experience', label: 'Experiencia' },
        { href: '#capabilities', label: 'Capacidades' },
        { href: '#education', label: 'Educación' },
        { href: '#recognition', label: 'Reconocimientos' },
      ],
      cta: 'CONTACTO →',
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
      cta1: 'CONTÁCTAME',
      cta2: 'VER EXPERIENCIA',
      stats: [
        { value: '$50M+', unit: 'MXN', label: 'impacto P&L' },
        { value: '9', unit: 'pers.', label: 'equipo liderado' },
        { value: '60%', unit: '', label: 'reducción infraestructura' },
      ],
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
    capabilities: {
      label: '03 / Capacidades',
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
      label: '04 / Educación',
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
      label: '05 / Reconocimientos',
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
    footer: 'Edgar Lozano Nieto',
  },
} as const
