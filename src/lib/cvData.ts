// Single source of truth for every fact/number EDGAR.AI (and the rest of the site)
// can reference. Update a number here once — translations and the AI system prompt
// both read from this file, so nothing about Edgar's track record is hardcoded twice.

export const cvData = {
  identity: {
    name: 'Edgar Lozano Nieto',
    location: 'Mexico City, Mexico',
    email: 'edgar.lozano8383@gmail.com',
    phone: '+52 442 109 0746',
    bookingUrl: 'https://calendar.app.google/XoN1UQ4fU62udwxBA',
    currentTitle: {
      en: 'Head of Advanced Analytics',
      es: 'Director de Analítica Avanzada',
    },
    currentCompany: 'Price Shoes',
    summary: {
      en: 'AI and strategy executive leading a 9-person team and ~$100K USD AI infrastructure budget at a billion-dollar-scale retailer. Owns the full AI agenda — agentic ecosystem, data infrastructure, model governance, Board-level reporting — built from zero.',
      es: 'Ejecutivo de IA y estrategia que lidera un equipo de 9 personas y un presupuesto de infraestructura de IA de ~$100K USD en un retailer de escala billonaria. Dueño de toda la agenda de IA — ecosistema agéntico, infraestructura de datos, gobernanza de modelos, reportes al Consejo — construida desde cero.',
    },
  },

  // Headline metrics — the numbers most likely to change as Edgar's track record grows.
  metrics: {
    plImpact: {
      value: '$50M+ MXN',
      en: 'Verified P&L impact from AI-driven demand forecasting and promotional optimization systems.',
      es: 'Impacto verificado en P&L generado por sistemas de IA de pronóstico de demanda y optimización promocional.',
    },
    teamSize: {
      value: '9 people',
      en: 'Cross-functional team led: data scientists, data engineers, analysts, business liaison, interns.',
      es: 'Equipo multifuncional liderado: científicos de datos, ingenieros de datos, analistas, enlace de negocio e interns.',
    },
    aiInfraBudget: {
      value: '$100K USD/yr',
      en: 'Annual AI infrastructure budget owned end-to-end (roadmap, vendors, Board reporting).',
      es: 'Presupuesto anual de infraestructura de IA administrado de extremo a extremo (roadmap, proveedores, reportes al Consejo).',
    },
    infraCostReduction: {
      value: '60%',
      en: 'Infrastructure cost reduction via query optimization, orchestration redesign, and cluster tuning.',
      es: 'Reducción de costo de infraestructura mediante optimización de queries, rediseño de orquestación y ajuste de clústeres.',
    },
    forecastAccuracyGain: {
      value: '10+ percentage points',
      en: 'Forecast accuracy improvement from an ML demand forecasting system with demand reconstruction (correcting stockout distortions), generating ~$50M MXN in estimated incremental annual profit.',
      es: 'Mejora en precisión de pronóstico de un sistema de ML con reconstrucción de demanda (corrige distorsiones por agotamiento de stock), generando ~$50M MXN en utilidad incremental anual estimada.',
    },
    promoOptimization: {
      value: '+$8M MXN',
      en: 'Incremental profit in six months from a SKU decision system classifying products across 14 commercial archetypes (catalog lifecycle, inventory aging, sell-through velocity, margin).',
      es: 'Utilidad incremental en seis meses generada por un sistema de decisión que clasifica SKUs en 14 arquetipos comerciales (ciclo de vida, antigüedad de inventario, velocidad de venta, margen).',
    },
    skuAutomation: {
      value: '10,000+ SKUs',
      en: 'Product attributes standardized via a multimodal generative AI system, resolving structural data quality constraints.',
      es: 'Atributos de producto estandarizados mediante un sistema de IA generativa multimodal, resolviendo restricciones estructurales de calidad de datos.',
    },
    reportingAutomationSavings: {
      value: '$2.4M MXN/yr',
      en: 'Verified annual savings from automating reporting workflows as part of an organizational restructuring.',
      es: 'Ahorros anuales verificados por automatizar flujos de reportes como parte de una reestructuración organizacional.',
    },
    akyaGasSavings: {
      value: '$23M MXN/yr',
      en: "Annual savings delivered for Mexico's largest private gas station network via a 3-tier spare-parts supply model (centralized purchasing, vendor restitution, maintenance policies) plus a geospatial warehouse-placement optimization model.",
      es: 'Ahorros anuales generados para la red gasolinera privada más grande de México mediante un modelo de abastecimiento de refacciones de 3 niveles (compra centralizada, restitución a proveedor, pólizas de mantenimiento) y un modelo de optimización geoespacial para ubicación de bodegas.',
    },
    akyaLoanPortfolio: {
      value: '$8B MXN',
      en: 'Loan portfolio supported by strategic plans (DCF/multiples valuations), contributing a 10% ROE improvement for client institutions.',
      es: 'Cartera de crédito apoyada por planes estratégicos (valuaciones DCF/múltiplos), contribuyendo a una mejora del 10% en ROE para instituciones clientes.',
    },
    multilevelBreakeven: {
      value: '<6 months',
      en: 'Time to reach full operating capacity and break-even for a data-driven multilevel commercial model (geoanalytics + commercial segmentation), against a 12-month plan.',
      es: 'Tiempo para alcanzar plena capacidad operativa y punto de equilibrio de un modelo comercial multinivel basado en datos (geoanalítica + segmentación comercial), frente a un plan de 12 meses.',
    },
  },

  // Career timeline — most recent first. Used to build the "where I've worked" narrative.
  experience: [
    {
      company: 'Price Shoes',
      period: '2024 – Present',
      roles: [
        {
          title: { en: 'Head of Advanced Analytics', es: 'Director de Analítica Avanzada' },
          period: 'Apr 2025 – Present',
        },
        {
          title: { en: 'Senior Business Strategy Consultant', es: 'Consultor Senior de Estrategia de Negocio' },
          period: 'Apr 2024 – Apr 2025',
        },
      ],
      highlights: {
        en: [
          'Built the AI function from zero: agentic ecosystem, Lakehouse data infrastructure (Databricks + AWS S3, Medallion Architecture), Unity Catalog governance, Board-level reporting.',
          'ML demand forecasting with demand reconstruction → +10pp accuracy, ~$50M MXN incremental annual profit.',
          '14-archetype SKU decision system → +$8M MXN incremental profit in 6 months.',
          'Multimodal GenAI for product attribute standardization across 10,000+ SKUs.',
          '60% infrastructure cost reduction via query/orchestration/cluster optimization.',
          'Production conversational AI (agentic, vector search) for context-aware product recommendations.',
          'Agentic monitoring system with semantic layer for near real-time commercial performance tracking.',
          'Designed and executed a data-driven multilevel commercial model (geoanalytics + segmentation) — break-even in <6 months vs. a 12-month plan.',
          'Led restructuring automating reporting workflows ($2.4M MXN/yr savings) and defined vendor strategy for a new consumer credit product.',
        ],
        es: [
          'Construyó la función de IA desde cero: ecosistema agéntico, infraestructura Lakehouse (Databricks + AWS S3, Arquitectura Medallión), gobernanza Unity Catalog, reportes al Consejo.',
          'Pronóstico de demanda con ML y reconstrucción de demanda → +10pp de precisión, ~$50M MXN de utilidad incremental anual.',
          'Sistema de decisión de SKUs en 14 arquetipos → +$8M MXN de utilidad incremental en 6 meses.',
          'IA generativa multimodal para estandarizar atributos de producto en más de 10,000 SKUs.',
          'Reducción de 60% en costo de infraestructura mediante optimización de queries/orquestación/clústeres.',
          'IA conversacional en producción (agéntica, búsqueda vectorial) para recomendaciones de producto con contexto.',
          'Sistema agéntico de monitoreo con capa semántica para seguimiento casi en tiempo real del desempeño comercial.',
          'Diseñó y ejecutó un modelo comercial multinivel basado en datos (geoanalítica + segmentación) — punto de equilibrio en menos de 6 meses vs. un plan de 12 meses.',
          'Lideró reestructuración que automatizó flujos de reportes ($2.4M MXN/año en ahorros) y definió la estrategia de proveedores para un nuevo producto de crédito al consumidor.',
        ],
      },
    },
    {
      company: 'Akya',
      period: 'Aug 2021 – Apr 2024',
      roles: [
        { title: { en: 'Business Analyst Consultant', es: 'Consultor Analista de Negocio' }, period: 'Aug 2021 – Apr 2024' },
      ],
      highlights: {
        en: [
          "Oxxo Gas (Mexico's largest gas station network): designed a 3-tier spare-parts supply model by criticality (centralized purchasing backed by a rotation/risk model, vendor restitution via institutional schedules, maintenance-policy coverage) plus a geospatial optimization model to minimize warehouse count while covering 100% of demand → $23M MXN/yr in savings.",
          'Fintual: estimated initial investment for a fund distributor transforming into a brokerage at >$200M MXN, vs. a $120M MXN budget — the analysis stopped the project before capital was committed.',
          'RadioShack: participated in an M&A due diligence / transactional analysis project.',
          'Directed financial feasibility for a successful CNBV bank and brokerage authorization (regulatory-grade financial models, investment documentation, M&A due diligence).',
          'Deployed demand forecasting and commercial performance models across 500+ retail locations.',
          'Structured strategic plans supporting an $8B MXN loan portfolio (DCF/multiples), contributing to a 10% ROE improvement.',
          'Started part-time while finishing university, promoted to full-time in 2022 based on performance, before graduating.',
        ],
        es: [
          'Oxxo Gas (la red gasolinera más grande de México): diseñó un modelo de abastecimiento de refacciones de 3 niveles por criticidad (compra centralizada respaldada por un modelo de rotación/riesgo, restitución a proveedor vía tabuladores institucionalizados, cobertura vía pólizas de mantenimiento) más un modelo de optimización geoespacial para minimizar el número de bodegas cubriendo el 100% de la demanda → $23M MXN/año en ahorros.',
          'Fintual: estimó la inversión inicial para que una distribuidora de fondos se transformara en Casa de Bolsa en más de $200M MXN, frente a un presupuesto de $120M MXN — el análisis detuvo el proyecto antes de comprometer capital.',
          'RadioShack: participó en un proyecto de due diligence / análisis transaccional de M&A.',
          'Dirigió la viabilidad financiera para la autorización exitosa de un banco y casa de bolsa ante la CNBV (modelos financieros de grado regulatorio, documentación de inversión, due diligence de M&A).',
          'Desplegó modelos de pronóstico de demanda y desempeño comercial en más de 500 puntos de venta.',
          'Estructuró planes estratégicos que apoyaron una cartera de crédito de $8B MXN (DCF/múltiplos), contribuyendo a una mejora del 10% en ROE.',
          'Comenzó medio tiempo mientras terminaba la universidad; ascendido a tiempo completo en 2022 por desempeño, antes de graduarse.',
        ],
      },
    },
    {
      company: 'Cosphere Consulting Group',
      period: 'Jun 2019 – Jan 2020',
      roles: [
        { title: { en: 'Junior Strategy Consultant', es: 'Consultor Junior de Estrategia' }, period: 'Jun 2019 – Jan 2020' },
      ],
      highlights: {
        en: [
          "Fashion Crystals (growth-stage Mexican jewelry company): ran market research and built a BI model analyzing historical data from multiple angles, across a 15-initiative improvement portfolio.",
          'One of the 15 initiatives — closing 6 unprofitable stores — produced significant savings.',
          'Earned the trust of the client team and leadership to lead the foundational market-analysis workstream, becoming the go-to reference for internal/external company information — in his first job.',
        ],
        es: [
          'Fashion Crystals (joyera mexicana en etapa de crecimiento): realizó investigación de mercado y construyó un modelo de BI para analizar información histórica desde múltiples ángulos, dentro de un portafolio de 15 iniciativas.',
          'Una de las 15 iniciativas — el cierre de 6 tiendas no rentables — generó ahorros significativos.',
          'Ganó la confianza del equipo y directivos del cliente para liderar el frente fundacional de análisis de mercado, convirtiéndose en referencia para cualquier información interna/externa de la compañía — en su primer empleo.',
        ],
      },
    },
  ],

  education: [
    {
      institution: 'ITAM (Instituto Tecnológico Autónomo de México)',
      period: '2017 – 2022',
      detail: {
        en: 'Double degree: B.S. Business Engineering + B.S. Economics. GPA 9.2/10, graduated with honors. Exempted all three entrance-exam subjects (top ~3-5% of applicants). Academic Excellence Award 5 consecutive years (2017–2021).',
        es: 'Doble título: Ing. en Administración + Lic. en Economía. GPA 9.2/10, graduado con honores. Exentó las tres materias de examen de admisión (top ~3-5% de aspirantes). Premio de Excelencia Académica 5 años consecutivos (2017–2021).',
      },
    },
    {
      institution: 'Thornton Academy (Maine, USA)',
      period: '2014 – 2017',
      detail: {
        en: "Magna Cum Laude (GPA 3.96-4.0), Top 10% of Class, All-Academic Team (Maine), AP distinctions in Economics/Calculus/Statistics, U.S. Presidential Award for Educational Excellence (signed by the U.S. President), Maine State Champion Class A (American football).",
        es: 'Magna Cum Laude (GPA 3.96-4.0), Top 10% of Class, All-Academic Team (Maine), distinciones AP en Economía/Cálculo/Estadística, Premio Presidencial de EE.UU. a la Excelencia Educativa (firmado por el Presidente de EE.UU.), Campeón Estatal de Maine Clase A (fútbol americano).',
      },
    },
  ],

  recognition: {
    en: [
      'U.S. Presidential Award for Educational Excellence (2017), signed by the President of the United States.',
      'ITAM Academic Excellence Award, 5 consecutive years (2017–2021).',
      'State Champion, Querétaro — National Knowledge Competition (zone and state level).',
      'Two-time national champion, American football (Mexico, ONEFA youth league) + State Champion (USA).',
      'United Nations Model — Best Delegate, twice (once competing up a level, in a high-school committee while still in middle school).',
      'Chess — multiple-time zone champion and state-level qualifier.',
      'Captain of school soccer, basketball, and volleyball teams; most advanced piano student.',
      'Selected among the top 10,000 students nationally for a Bicentennial scholarship (Mexican federal government) — could not participate due to a budget cut unrelated to merit.',
    ],
    es: [
      'Premio Presidencial de EE.UU. a la Excelencia Educativa (2017), firmado por el Presidente de los Estados Unidos.',
      'Premio de Excelencia Académica ITAM, 5 años consecutivos (2017–2021).',
      'Campeón Estatal de Querétaro — Olimpiada del Conocimiento (nivel zona y estatal).',
      'Dos veces campeón nacional de fútbol americano (México, liga juvenil ONEFA) + Campeón Estatal (EE.UU.).',
      'Modelo de Naciones Unidas — Mejor Delegado en dos ocasiones (una de ellas compitiendo en un comité de nivel preparatoria mientras aún estaba en secundaria).',
      'Ajedrez — múltiples veces campeón de zona y clasificado a nivel estatal.',
      'Capitán de los equipos escolares de fútbol, básquetbol y vóleibol; alumno más avanzado en piano.',
      'Seleccionado entre los 10,000 estudiantes más destacados a nivel nacional para una beca del Bicentenario (gobierno federal mexicano) — no pudo participar por un recorte presupuestal ajeno al mérito.',
    ],
  },

  skills: {
    aiAndDecisionSystems: ['Demand forecasting', 'Demand reconstruction', 'Promotional optimization', 'Multimodal GenAI', 'LLMs / RAG', 'Agentic systems', 'ML at scale'],
    governanceAndMlops: ['Unity Catalog', 'Model registry', 'Data lineage', 'Access governance', 'LLMOps', 'FinOps'],
    dataEngineering: ['Databricks', 'PySpark', 'Delta Lake', 'Medallion Architecture', 'AWS S3', 'SQL', 'Python', 'R', 'Java', 'Solidity'],
    businessStrategy: ['P&L ownership', 'Commercial model design', 'Investment cases', 'Vendor management', 'M&A due diligence', 'Change management'],
    analyticalThinking: ['Hypothesis-driven structuring', 'Financial modeling (DCF)', 'Statistical analysis', 'Market sizing', 'Econometric methods'],
    tools: ['Microsoft Office', 'Qlik Sense', 'Power BI'],
    certifications: ['Ethereum', 'Bloomberg Market Concepts'],
    languages: { en: ['Spanish (native)', 'English (professional fluency)'], es: ['Español (nativo)', 'Inglés (dominio profesional)'] },
  },

  values: {
    en: ['Integrity', 'Effort', 'Discipline', 'Responsibility', 'Courage', 'Loyalty', 'Commitment'],
    es: ['Integridad', 'Esfuerzo', 'Disciplina', 'Responsabilidad', 'Valentía', 'Lealtad', 'Compromiso'],
  },

  contact: {
    en: 'Open to executive AI & strategy roles, Mexico and globally.',
    es: 'Disponible para roles ejecutivos en IA y estrategia, México y global.',
  },

  testimonials: [
    {
      name: 'Salomón Ambe',
      role: {
        en: 'Director of Consulting, Cosphere Consulting Group',
        es: 'Director de Consultoría, Cosphere Consulting Group',
      },
      quote: {
        en: "Edgar is a high-performer who knows how to work under pressure. His analytical skills let him identify and solve problems creatively, and his curiosity and drive to excel make him learn extremely fast. On top of that, he's an exceptional human being with very solid values.",
        es: 'Edgar es una persona de alto rendimiento que sabe trabajar bajo presión, sus habilidades analíticas le permiten identificar y resolver problemas de manera creativa, su curiosidad y deseo de sobresalir lo hacen aprender muy rápido y, además, es un ser humano excepcional con valores muy sólidos.',
      },
    },
    {
      name: 'Irene Rivadeneyra Wozniak',
      role: {
        en: 'Professor of Economics, Boston University · Professor at ITAM',
        es: 'Maestra en Economía por Boston University · Maestra en el ITAM',
      },
      quote: {
        en: 'I met Edgar in my Macroeconomics class, where he stood out for his timely and sharp contributions, as well as for consistently scoring top marks on exams — which is not common at ITAM. I had the chance to see his perspectives and his distinctive way of approaching problems, always showing great creativity and genuine interest in the subject.',
        es: 'Conocí a Edgar en mi clase de Macroeconomía, donde destacó por sus intervenciones oportunas e inteligentes en el aula, así como por obtener consistentemente excelentes calificaciones en los exámenes, lo cual no es algo común en el ITAM. Tuve la oportunidad de conocer sus puntos de vista y su particular manera de abordar los problemas, siempre demostrando una gran creatividad e interés en la materia.',
      },
    },
  ],

  // Independent ventures — founded and built solo, end-to-end. Evidence that the
  // strategy/leadership track record is backed by hands-on technical execution.
  ventures: [
    {
      name: 'ARIA',
      tagline: { en: 'The AI Operating System for Modern Organizations', es: 'El Sistema Operativo de IA para Organizaciones Modernas' },
      description: {
        en: 'Founder, building solo. A modular multi-agent AI platform — specialized agents (COO, CFO, CMO, CTO) operating continuously via Telegram and WhatsApp, no app required. Started as a personal intelligence system, designed to scale into a multi-tenant B2B SaaS for LATAM. Production agents already run automated financial monitoring and daily intelligence briefings on a sub-$100/month infrastructure budget.',
        es: 'Fundador, construido en solitario. Plataforma modular de agentes de IA — agentes especializados (COO, CFO, CMO, CTO) que operan de forma continua vía Telegram y WhatsApp, sin necesidad de una app. Comenzó como un sistema de inteligencia personal, diseñado para escalar a un SaaS B2B multi-tenant para LATAM. Los agentes en producción ya ejecutan monitoreo financiero automatizado y briefings diarios con un presupuesto de infraestructura menor a $100 USD/mes.',
      },
      stack: ['Python', 'FastAPI', 'Claude (Haiku/Sonnet)', 'Supabase', 'Telegram', 'WhatsApp (Twilio)'],
    },
    {
      name: 'Zyra',
      tagline: { en: 'AI-powered commercial strategy builder for catalog retail', es: 'Copiloto de IA para estrategia comercial en retail de catálogo' },
      description: {
        en: 'Founder, building solo. A full-stack agentic copilot that turns natural-language requests into optimized commercial strategies — an LLM agent for intent extraction, a linear-programming optimization engine scoring across 6 dimensions and 17 commercial archetypes, and a semantic layer over retail data. Built on a governed Lakehouse architecture (Unity Catalog, Delta Lake), already running in production with its first catalog-retail client, compressing a multi-hour manual process into minutes.',
        es: 'Fundador, construido en solitario. Copiloto agéntico full-stack que convierte solicitudes en lenguaje natural en estrategias comerciales optimizadas — un agente LLM para extracción de intención, un motor de optimización por programación lineal que evalúa 6 dimensiones y 17 arquetipos comerciales, y una capa semántica sobre datos de retail. Construido sobre una arquitectura Lakehouse gobernada (Unity Catalog, Delta Lake), ya en producción con su primer cliente de retail de catálogo, comprimiendo un proceso manual de varias horas a minutos.',
      },
      stack: ['Next.js 14', 'FastAPI', 'Claude (Haiku/Sonnet)', 'Databricks / Delta Lake', 'PuLP (linear optimization)'],
    },
  ],

  // Qualitative narrative — leadership style, decision-making philosophy, vision.
  // Use these to answer "how does he think/lead" rather than "what did he build" questions.
  narrative: {
    beforeAfter: {
      en: 'Before Edgar, commercial decisions (demand, inventory, promotions) at Price Shoes were driven mainly by intuition and business "expertise." Some statistical models existed, but were heavily overridden by subjective user judgment — the model was a reference point, not a source of truth. Edgar replaced this with AI systems that govern these decisions systematically (demand reconstruction, 14-archetype SKU classification), reducing reliance on unauditable subjective judgment.',
      es: 'Antes de la llegada de Edgar, las decisiones comerciales (demanda, inventario, promociones) en Price Shoes se tomaban principalmente con intuición y "expertise" de negocio. Existían algunos modelos estadísticos, pero contaminados por el juicio subjetivo del usuario — el modelo era una referencia, no una fuente de verdad. Edgar lo reemplazó con sistemas de IA que gobiernan estas decisiones de forma sistemática (reconstrucción de demanda, clasificación de SKUs en 14 arquetipos), reduciendo la dependencia de juicio subjetivo no auditable.',
    },
    decisionFramework: {
      en: 'When facing a new, ambiguous problem, Edgar\'s first instinct is to think about the solution at a systemic level — defining governance and architecture — before thinking about pragmatic or technical implementation. This "system → governance/architecture → execution" order shows up across his work: Unity Catalog and Lakehouse governance were built as the foundation, not an afterthought.',
      es: 'Ante un problema nuevo y ambiguo, el primer instinto de Edgar es pensar la solución a nivel sistémico — definiendo gobierno y arquitectura — antes de pensar en la implementación pragmática o técnica. Este orden ("sistema → gobierno/arquitectura → ejecución") se repite en su trabajo: la gobernanza de Unity Catalog y Lakehouse se construyó como cimiento, no como añadido posterior.',
    },
    teamCulture: {
      en: "Beyond technical deliverables, Edgar introduced formal Project Management discipline to his 9-person team — running AI initiatives with the rigor of professional project management rather than ad hoc 'data work,' which is unusual for analytics/data teams that often operate informally.",
      es: 'Más allá de los entregables técnicos, Edgar introdujo en su equipo de 9 personas una disciplina de Administración Profesional de Proyectos — llevando las iniciativas de IA con el rigor de project management formal, algo inusual en equipos de analítica/datos que suelen operar de forma informal.',
    },
    adaptability: {
      en: "Edgar hasn't had a project fail outright, but has had to pivot due to shifting organizational priorities — reflecting the flexibility to reallocate resources and focus when the business changes direction, without losing continuity in building out the AI function.",
      es: 'Edgar no ha tenido un proyecto que "no funcionara", pero sí ha pivoteado por cambios de prioridades organizacionales — reflejo de su flexibilidad para reasignar recursos y foco cuando el negocio cambia de dirección, sin perder continuidad en la construcción de la función de IA.',
    },
    vision: {
      en: "The next wave of AI in retail won't be defined by bigger models, but by decision governance and architecture: the difference between an AI that suggests and one that decides comes down to whether the infrastructure (lineage, access control, model registry) exists to trust that decision without constant human oversight. In the coming years, the AI leader's role shifts from 'building models' to designing governed decision systems — where forecasting, inventory, pricing, and promotions operate as an interconnected, auditable, agentic system with human intervention only by exception. Competitive advantage won't come from having one better demand model, but from the architecture that lets dozens of those models be deployed, governed, and trusted simultaneously — exactly the foundation (Unity Catalog, Lakehouse, agentic monitoring) Edgar built from zero at Price Shoes.",
      es: 'La siguiente ola de IA en retail no se definirá por modelos más grandes, sino por gobernanza y arquitectura de decisión: la diferencia entre una IA que sugiere y una que decide está en si existe la infraestructura (linaje, control de acceso, registro de modelos) para confiar en esa decisión sin supervisión humana constante. En los próximos años, el rol del líder de IA pasará de "construir modelos" a diseñar sistemas de decisión gobernados — donde pronóstico, inventario, precios y promociones operan como un sistema agéntico interconectado, auditable, con intervención humana solo por excepción. La ventaja competitiva no vendrá de tener un mejor modelo de demanda, sino de la arquitectura que permite desplegar, gobernar y confiar en docenas de esos modelos simultáneamente — exactamente el fundamento (Unity Catalog, Lakehouse, monitoreo agéntico) que Edgar construyó desde cero en Price Shoes.',
    },
  },
} as const
