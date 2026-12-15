import { useLocation, useNavigate } from "react-router";

export type Language = "en" | "es";

export const LANGUAGE_PREFERENCE_KEY = "language-preference";

export const languagePath = (lang: Language) => (lang === "es" ? "/es/" : "/");

export const languageFromPath = (pathname: string): Language =>
  /^\/es(\/|$)/.test(pathname) ? "es" : "en";

export function saveLanguagePreference(lang: Language) {
  try {
    localStorage.setItem(LANGUAGE_PREFERENCE_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode); the URL still carries the language.
  }
}

// The language lives in the URL (/ = English, /es/ = Spanish) so each version
// can be indexed separately and linked with hreflang.
export function useLanguage() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  const setLanguage = (lang: Language) => {
    saveLanguagePreference(lang);
    navigate({ pathname: languagePath(lang), search, hash });
  };

  return { language: languageFromPath(pathname), setLanguage };
}

export const translations = {
  en: {
    seo: {
      title: "Luis Torres | Strategic Operations Leader in Guatemala",
      description: "Luis Torres, strategic operations leader in Guatemala: economic development, territorial intelligence and execution of high-impact projects.",
      jobTitle: "Strategic Operations Leader",
      locale: "en_US",
    },
    nav: {
      intro: "INTRO",
      experience: "EXPERIENCE",
      highlights: "HIGHLIGHTS",
      projects: "PROJECTS",
      process: "PROCESS",
      contact: "CONTACT"
    },
    hero: {
      driving: "DRIVING",
      scalable: "SCALABLE",
      impact: "IMPACT",
      desc: "Strategic Operations Leader specialized in executing complex visions and implementing high-impact development models.",
      view_projects: "View Projects",
      get_in_touch: "Get in Touch",
      vision: "Vision",
      vision_desc: "Strategic Execution",
      urban: "Luis",
      urban_desc: "Urban Intelligence"
    },
    experience: {
      title: "PROFESSIONAL EXPERIENCE",
      subtitle: "TRACK RECORD, NEWEST FIRST",
      table: {
        role: "Role",
        company: "Organization",
        period: "Period",
        location: "Location"
      },
      jobs: [
        {
          role: "Founder & General Manager",
          company: "FUDESOL (non-profit)",
          period: "2015 – Present",
          location: "Guatemala",
          desc: "Founded and leads the non-profit foundation behind his social-impact work, started as volunteer work in 2015 alongside his municipal consulting and formally incorporated in 2025: local economic development and sustainable agriculture programs that improve productivity and climate resilience for 700+ direct beneficiaries."
        },
        {
          role: "Municipal Consultant",
          company: "Municipal governments",
          period: "2015 – 2020",
          location: "Guatemala",
          desc: "Advised municipalities on planning and executing community development and social welfare projects, with a focus on measurable operational efficiency in education and economic empowerment."
        },
        {
          role: "Advisor",
          company: "Congress of the Republic of Guatemala",
          period: "2010 – 2015",
          location: "Guatemala City",
          desc: "Advised on political communication and positioning; designed regional strategies that raised voter intention by 35%."
        }
      ],
      ventures_title: "LEADERSHIP & VENTURES",
      ventures: [
        {
          role: "Founder",
          company: "PlusPlan",
          period: "2019 – Present",
          desc: "Strategy, data and technology consultancy; operates GT-INTEL and drone-based territorial analysis."
        },
        {
          role: "Founder & Leader",
          company: "Fuds Organic",
          period: "2020 – Present",
          desc: "Team that introduced organic farming practices in Jalapa, Jutiapa and Santa Rosa."
        },
        {
          role: "Founding Curator",
          company: "Global Shapers · Jalapa",
          period: "2022",
          desc: "Founded the Jalapa Hub of the World Economic Forum's Global Shapers Community and built its community of young leaders around local impact projects."
        }
      ],
      education: "EDUCATION",
      education_items: [
        "Universidad Rafael Landívar – B.A. International Relations and Political Science (2011)",
        "Universidad Complutense de Madrid – Strategic Political Communication Seminar (2019)",
        "University of Michigan – Successful Negotiation (2024)",
        "Georgetown University – Latin America Leadership Program (2025)",
        "MIT Professional Education – Digital Transformation (2025)"
      ],
      competencies: "COMPETENCIES",
      competency_items: ["Strategy", "Operations", "Public Policy", "Economic Development", "Territorial Intelligence", "Data Analysis", "AI Productivity", "Negotiation", "Partnerships"]
    },
    process: {
      title: "STRATEGIC",
      title_accent: "PROCESS",
      steps: [
        {
          title: "ANALYSIS",
          desc: "Deep dive into operational bottlenecks, system inefficiencies, and growth opportunities within the urban or organizational landscape."
        },
        {
          title: "STRATEGY",
          desc: "Designing robust architectures for scalable impact, combining technical precision with strategic foresight to meet complex objectives."
        },
        {
          title: "EXECUTION",
          desc: "High-precision implementation of defined roadmaps, managing cross-functional teams and complex variables with agility."
        },
        {
          title: "OPTIMIZATION",
          desc: "Continuous measurement and refinement of results to ensure long-term sustainability and maximum impact for all stakeholders."
        }
      ]
    },
    projects: {
      title: "STRATEGIC PROJECTS",
      subtitle: "Innovation // Execution // Impact",
      case_study: "Case Study",
      no_link: "Private project",
      items: {
        plus_plan: {
          tag: "STRATEGY, DATA & TECHNOLOGY",
          desc: "Political and strategic consulting firm in Guatemala for candidates, local governments and companies. It operates GT-INTEL, FlowWorld and drone-based territorial analysis."
        },
        gt_intel: {
          tag: "TERRITORIAL INTELLIGENCE",
          desc: "Territorial intelligence platform for Guatemala built on public sources: risk by department, digital conversation and the electoral map, every data point with its source and time. Operated by PlusPlan."
        },
        flowworld: {
          tag: "GLOBAL INTELLIGENCE",
          desc: "Global geopolitical intelligence platform: a world tension index across four pillars (geopolitics, economy, military, technology), AI-explained shifts between countries and exposure chains from event to company to bottleneck to the countries at risk. Built for PlusPlan's consulting."
        },
        mision_arg: {
          tag: "URBAN LAB & TECH HUB",
          desc: "Exploration of the Argentinian tech ecosystem, focusing on smart cities, urban laboratories, and the scaling of LatAm tech unicorns."
        },
        fuds: {
          tag: "SUSTAINABLE AGRI",
          desc: "Leading-edge organic agricultural practices implementation across multiple regions, increasing production by 50%."
        },
        gpt: {
          tag: "AI INVESTMENT SYSTEM",
          desc: "Monthly AI-driven asset selection model using macro-economic analysis and institutional flows to outperform benchmarks."
        },
        global: {
          tag: "LEADERSHIP & VISION",
          desc: "Strategic advisory and operational leadership for multi-stakeholder initiatives and high-impact economic models."
        }
      }
    },
    contact: {
      title: "LET'S",
      title_accent: "CONNECT",
      subtitle: "STRATEGIC PARTNERSHIPS, TECH VENTURES, OR SYSTEMIC SOLUTIONS.",
      form: {
        send: "SEND MESSAGE"
      }
    },
    footer: {
      desc: "Strategic Operations Leader specialized in executing complex visions and implementing high-impact development models.",
      navigate: "NAVIGATE",
      talk: "LET'S TALK",
      rights: "Luis Torres Portfolio",
      location: "Guatemala / Global"
    }
  },
  es: {
    seo: {
      title: "Luis Torres | Líder de Operaciones Estratégicas en Guatemala",
      description: "Luis Torres, líder de operaciones estratégicas en Guatemala: desarrollo económico, inteligencia territorial y ejecución de proyectos de alto impacto.",
      jobTitle: "Líder de Operaciones Estratégicas",
      locale: "es_GT",
    },
    nav: {
      intro: "INICIO",
      experience: "EXPERIENCIA",
      highlights: "TRAYECTORIA",
      projects: "PROYECTOS",
      process: "PROCESO",
      contact: "CONTACTO"
    },
    hero: {
      driving: "IMPULSANDO",
      scalable: "IMPACTO",
      impact: "ESCALABLE",
      desc: "Líder de Operaciones Estratégicas especializado en ejecutar visiones complejas e implementar modelos de desarrollo de alto impacto.",
      view_projects: "Ver Proyectos",
      get_in_touch: "Contacto",
      vision: "Visión",
      vision_desc: "Ejecución Estratégica",
      urban: "Luis",
      urban_desc: "Inteligencia Urbana"
    },
    experience: {
      title: "EXPERIENCIA PROFESIONAL",
      subtitle: "TRAYECTORIA, DE LO MÁS RECIENTE A LO MÁS ANTIGUO",
      table: {
        role: "Rol",
        company: "Organización",
        period: "Período",
        location: "Ubicación"
      },
      jobs: [
        {
          role: "Fundador y Gerente General",
          company: "FUDESOL (sin fines de lucro)",
          period: "2015 – Actualidad",
          location: "Guatemala",
          desc: "Fundó y dirige la fundación sin fines de lucro detrás de su trabajo de impacto social, iniciada como voluntariado en 2015 en paralelo a la consultoría municipal y constituida formalmente en 2025: programas de desarrollo económico local y agricultura sostenible que mejoran la productividad y la resiliencia climática de más de 700 beneficiarios directos."
        },
        {
          role: "Consultor Municipal",
          company: "Gobiernos municipales",
          period: "2015 – 2020",
          location: "Guatemala",
          desc: "Asesoró a municipalidades en la planificación y ejecución de proyectos de desarrollo comunitario y bienestar social, con foco en eficiencia operativa medible en educación y empoderamiento económico."
        },
        {
          role: "Asesor",
          company: "Congreso de la República de Guatemala",
          period: "2010 – 2015",
          location: "Ciudad de Guatemala",
          desc: "Asesoró en comunicación y posicionamiento político; diseñó estrategias regionales que elevaron la intención de voto en un 35%."
        }
      ],
      ventures_title: "LIDERAZGO Y EMPRENDIMIENTOS",
      ventures: [
        {
          role: "Fundador",
          company: "PlusPlan",
          period: "2019 – Actualidad",
          desc: "Consultora de estrategia, datos y tecnología; opera GT-INTEL y el análisis territorial con drones."
        },
        {
          role: "Fundador y Líder",
          company: "Fuds Organic",
          period: "2020 – Actualidad",
          desc: "Equipo que introdujo prácticas agrícolas orgánicas en Jalapa, Jutiapa y Santa Rosa."
        },
        {
          role: "Curador Fundador",
          company: "Global Shapers · Jalapa",
          period: "2022",
          desc: "Fundó el Hub de Jalapa de la Global Shapers Community del Foro Económico Mundial y formó su comunidad de jóvenes líderes alrededor de proyectos de impacto local."
        }
      ],
      education: "EDUCACIÓN",
      education_items: [
        "Universidad Rafael Landívar – Licenciatura en Relaciones Internacionales y Ciencia Política (2011)",
        "Universidad Complutense de Madrid – Seminario de Comunicación Política Estratégica (2019)",
        "Universidad de Michigan – Negociación Exitosa (2024)",
        "Universidad de Georgetown – Programa de Liderazgo para América Latina (2025)",
        "MIT Professional Education – Transformación Digital (2025)"
      ],
      competencies: "COMPETENCIAS",
      competency_items: ["Estrategia", "Operaciones", "Políticas Públicas", "Desarrollo Económico", "Inteligencia Territorial", "Análisis de Datos", "Productividad con IA", "Negociación", "Alianzas"]
    },
    process: {
      title: "PROCESO",
      title_accent: "ESTRATÉGICO",
      steps: [
        {
          title: "ANÁLISIS",
          desc: "Inmersión profunda en cuellos de botella operativos, ineficiencias del sistema y oportunidades de crecimiento dentro del entorno urbano u organizacional."
        },
        {
          title: "ESTRATEGIA",
          desc: "Diseño de arquitecturas robustas para un impacto escalable, combinando precisión técnica con previsión estratégica para cumplir objetivos complejos."
        },
        {
          title: "EJECUCIÓN",
          desc: "Implementación de alta precisión de hojas de ruta definidas, gestionando equipos multifuncionales y variables complejas con agilidad."
        },
        {
          title: "OPTIMIZACIÓN",
          desc: "Medición y refinamiento continuo de resultados para asegurar la sostenibilidad a largo plazo y el máximo impacto para todos los interesados."
        }
      ]
    },
    projects: {
      title: "PROYECTOS ESTRATÉGICOS",
      subtitle: "Innovación // Ejecución // Impacto",
      case_study: "Caso de Estudio",
      no_link: "Proyecto privado",
      items: {
        plus_plan: {
          tag: "ESTRATEGIA, DATOS Y TECNOLOGÍA",
          desc: "Consultora de asesoría política y estratégica en Guatemala para candidatos, gobiernos locales y empresas. Opera GT-INTEL, FlowWorld y el análisis territorial con drones."
        },
        gt_intel: {
          tag: "INTELIGENCIA TERRITORIAL",
          desc: "Plataforma de inteligencia territorial de Guatemala con fuentes públicas: riesgo por departamento, conversación digital y mapa electoral, cada dato con su fuente y su hora. La opera PlusPlan."
        },
        flowworld: {
          tag: "INTELIGENCIA GLOBAL",
          desc: "Plataforma de inteligencia geopolítica global: índice de tensión mundial en cuatro pilares (geopolítico, económico, militar y tecnológico), cambios entre países explicados con IA y cadenas de exposición de evento a empresa, cuello de botella y países en riesgo. Herramienta de consultoría de PlusPlan."
        },
        mision_arg: {
          tag: "LABORATORIO URBANO Y HUB TECNOLÓGICO",
          desc: "Exploración del ecosistema tecnológico argentino, centrado en ciudades inteligentes, laboratorios urbanos y el escalado de unicornios tecnológicos en LatAm."
        },
        fuds: {
          tag: "AGRICULTURA SOSTENIBLE",
          desc: "Implementación de prácticas agrícolas orgánicas de vanguardia en múltiples regiones, aumentando la producción en un 50%."
        },
        gpt: {
          tag: "SISTEMA DE INVERSIÓN IA",
          desc: "Modelo mensual de selección de activos impulsado por IA que utiliza análisis macroeconómico y flujos institucionales para superar los índices de referencia."
        },
        global: {
          tag: "LIDERAZGO Y VISIÓN",
          desc: "Asesoría estratégica y liderazgo operativo para iniciativas de múltiples partes interesadas y modelos económicos de alto impacto."
        }
      }
    },
    contact: {
      title: "VAMOS A",
      title_accent: "CONECTAR",
      subtitle: "ALIANZAS ESTRATÉGICAS, EMPRENDIMIENTOS TECNOLÓGICOS O SOLUCIONES SISTÉMICAS.",
      form: {
        send: "ENVIAR MENSAJE"
      }
    },
    footer: {
      desc: "Líder de Operaciones Estratégicas especializado en ejecutar visiones complejas e implementar modelos de desarrollo de alto impacto.",
      navigate: "NAVEGAR",
      talk: "HABLEMOS",
      rights: "Portafolio de Luis Torres",
      location: "Guatemala / Global"
    }
  }
};
