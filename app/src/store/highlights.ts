import parliament_flags from "@/assets/highlights/parliament-flags.webp";
import parliament from "@/assets/highlights/parliament.webp";
import parliament_exhibit from "@/assets/highlights/parliament-exhibit.webp";
import giving from "@/assets/highlights/giving.webp";
import catapult_meeting from "@/assets/highlights/catapult-meeting.webp";
import catapult from "@/assets/highlights/catapult.webp";
import atlas from "@/assets/highlights/atlas.webp";
import cern from "@/assets/highlights/cern.webp";
import station_f from "@/assets/highlights/station-f.webp";
import forum_3zero from "@/assets/highlights/forum-3zero.webp";
import fudesol from "@/assets/highlights/fudesol.webp";

export const highlights = {
  es: {
    title: "Liderazgo local",
    accent: "e internacional",
    visits: [
      {
        title: "Parlamento Europeo",
        body: "Visité el hemiciclo del Parlamento Europeo y recorrí el espacio interactivo donde se recrea una sesión parlamentaria.",
        place: "Estrasburgo, Francia",
        reference: null,
        date: "2020-02-19",
        photos: [
          {
            src: parliament,
            caption: "Vista del hemiciclo desde la tribuna de visitantes.",
            dated: true,
          },
          {
            src: parliament_flags,
            caption: "Banderas de la Unión Europea y de sus Estados miembros.",
            dated: true,
          },
          {
            src: parliament_exhibit,
            caption:
              "Una sesión parlamentaria recreada en la sala interactiva.",
            dated: true,
          },
        ],
      },
      {
        title: "Donaciones sin contacto",
        body: "En un evento benéfico en Londres vi cómo se preparaban y recargaban las terminales portátiles. Cada una permitía elegir un importe y donar acercando una tarjeta al lector.",
        place: "Londres, Reino Unido",
        reference: null,
        date: "2020-02-27",
        photos: [
          {
            src: giving,
            caption:
              "Terminales portátiles de donación con importes en libras, conectadas para su recarga.",
            dated: true,
          },
        ],
      },
      {
        title: "Connected Places Catapult",
        body: "Me reuní con el equipo de Connected Places Catapult, un centro británico de innovación en ciudades y transporte. En la presentación conocí a responsables de desarrollo internacional y de apoyo a pequeñas y medianas empresas.",
        place: "Reino Unido",
        reference: null,
        date: "2020-02-28",
        photos: [
          {
            src: catapult,
            caption:
              "Visita a Connected Places Catapult, parte de la red de Innovate UK.",
            dated: true,
          },
          {
            src: catapult_meeting,
            caption: "Reunión con el equipo de Connected Places Catapult.",
            dated: true,
          },
        ],
      },
      {
        title: "STATION F y La French Tech",
        body: "Asistí a las conferencias de La French Tech en STATION F, el campus de emprendimiento de París. Allí conocí el espacio de Google for Startups, donde los emprendedores encuentran apoyo para desarrollar sus proyectos.",
        place: "París, Francia",
        reference: {
          label: "El campus de STATION F",
          url: "https://stationf.co/",
        },
        date: "2022-09-06",
        photos: [
          {
            src: station_f,
            caption:
              "En el espacio de Google for Startups de STATION F, en París.",
            dated: true,
          },
        ],
      },
      {
        title: "Forum Mondial 3Zéro",
        body: "Esa tarde asistí al foro de Convergences en el Palais Brongniart. El encuentro planteó cómo reducir las emisiones de carbono y, al mismo tiempo, combatir la pobreza y la exclusión social.",
        place: "París, Francia",
        reference: {
          label: "El foro de 2022",
          url: "https://www.convergences.org/128883/",
        },
        date: "2022-09-06",
        photos: [
          {
            src: forum_3zero,
            caption:
              "En el salón del Palais Brongniart, junto al letrero del Forum Mondial 3Zéro.",
            dated: true,
          },
        ],
      },
      {
        title: "Visita al CERN",
        body: "En el CERN vi las pantallas que muestran el estado del Gran Colisionador de Hadrones y el recuento de eventos del experimento ATLAS. Cada evento registra lo que ocurre cuando chocan partículas.",
        place: "Suiza",
        reference: {
          label: "El experimento ATLAS",
          url: "https://home.cern/science/experiments/atlas",
        },
        date: "2022-09-15",
        photos: [
          {
            src: cern,
            caption:
              "Frente al emblema del CERN, con la chaqueta de FUDESOL y la bandera de Guatemala.",
            dated: true,
          },
          {
            src: atlas,
            caption:
              "Bajo las pantallas del experimento ATLAS y del Gran Colisionador de Hadrones.",
            dated: false,
          },
        ],
      },
    ],
    geneva: {
      year: 2022,
      place: "Ginebra, Suiza",
      title: "Global Shapers en Ginebra",
      body: "Como curador fundador del hub de Jalapa, participé en un encuentro de Global Shapers en Ginebra. Conversé con líderes de otros países sobre cómo organizar proyectos en nuestras comunidades. También visité el Palacio de las Naciones, sede de la ONU en Ginebra.",
      links: [
        {
          label: "Encuentro de Global Shapers",
          url: "https://www.instagram.com/p/Ci5VxpoLxSz/",
        },
        {
          label: "Visita a la ONU",
          url: "https://www.instagram.com/p/CiW5rtTogQQ/",
        },
      ],
    },
    garden: {
      year: 2024,
      place: "Guatemala",
      title: "Huertos Comunitarios",
      body: "Con FUDESOL impulsé huertos en Jalapa, Jutiapa y Santa Rosa. Trabajamos con las comunidades para adaptar los cultivos a los cambios del clima y mejorar la alimentación de las familias. El proyecto recibió el Premio Nacional de Innovación 2024 en la categoría de Desarrollo.",
      links: [
        {
          label: "Ver el premio",
          url: "https://pni.senacyt.gob.gt/index.php/historico?catid=9&id=21&view=article",
        },
        {
          label: "Ver publicación",
          url: "https://www.instagram.com/luist0r/p/DDKfQXXP-nu/",
        },
      ],
    },
    washington: {
      year: 2025,
      place: "Washington D. C.",
      title: "FUDS 33 en Georgetown",
      body: "En el programa de Innovación y Liderazgo en el Gobierno de Georgetown presenté FUDS 33, la propuesta de FUDESOL que combina agricultura orgánica y acompañamiento a las comunidades del Corredor Seco de Guatemala.",
      links: [
        {
          label: "Ver la presentación",
          url: "https://www.instagram.com/fudesol/reel/DS5sxA8EhS3/",
        },
        {
          label: "Proyecto en Georgetown",
          url: "https://lalp.georgetown.edu/es/features/ilg-2025-exceptional-leaders-committed-to-regional-transformation",
        },
        {
          label: "Una reflexión sobre Washington",
          url: "https://www.instagram.com/p/DTG-vA5kUTc/",
        },
      ],
    },
    interviews: {
      year: 2026,
      place: "Entrevistas",
      title: "Voces de Georgetown",
      body: "¿Cómo se sostiene un proyecto público cuando cambia el gobierno? En esta serie conversé con líderes de América Latina sobre innovación, inclusión y liderazgo.",
      links: [
        {
          label: "Ver la serie",
          url: "https://www.instagram.com/luist0r/reel/Df5n82MvndB/",
        },
        {
          label: "Innovación pública con Patricio Ovalle",
          url: "https://www.instagram.com/luist0r/reel/DgSa_Xst7R-/",
        },
        {
          label: "Inclusión con Marielos de Rueda",
          url: "https://www.instagram.com/luist0r/reel/DgIJ004xQD_/",
        },
        {
          label: "Liderazgo con Diane Garza",
          url: "https://www.instagram.com/luist0r/reel/DgK0reyRRQG/",
        },
      ],
    },
    field: {
      src: fudesol,
      caption: "Archivo de FUDESOL",
      alt: "Un dron frente a una parcela cultivada en Guatemala",
    },
  },
  en: {
    title: "Local and global",
    accent: "leadership",
    visits: [
      {
        title: "European Parliament",
        body: "I visited the European Parliament’s debating chamber and explored an interactive exhibit that recreates a parliamentary sitting.",
        place: "Strasbourg, France",
        reference: null,
        date: "2020-02-19",
        photos: [
          {
            src: parliament,
            caption: "The debating chamber seen from the visitors’ gallery.",
            dated: true,
          },
          {
            src: parliament_flags,
            caption: "Flags of the European Union and its member states.",
            dated: true,
          },
          {
            src: parliament_exhibit,
            caption:
              "A parliamentary sitting recreated in the interactive exhibition.",
            dated: true,
          },
        ],
      },
      {
        title: "Contactless giving",
        body: "At a charity event in London, I saw how portable donation terminals were set up and recharged. Donors could choose an amount and tap a card on the reader.",
        place: "London, United Kingdom",
        reference: null,
        date: "2020-02-27",
        photos: [
          {
            src: giving,
            caption:
              "Portable donation terminals charging, with suggested amounts in pounds.",
            dated: true,
          },
        ],
      },
      {
        title: "Connected Places Catapult",
        body: "I met with the team at Connected Places Catapult, a UK innovation centre for cities and transport. The presentation introduced the leads for international development and support for small and medium-sized businesses.",
        place: "United Kingdom",
        reference: null,
        date: "2020-02-28",
        photos: [
          {
            src: catapult,
            caption:
              "Visit to Connected Places Catapult, part of the Innovate UK network.",
            dated: true,
          },
          {
            src: catapult_meeting,
            caption: "Meeting with the Connected Places Catapult team.",
            dated: true,
          },
        ],
      },
      {
        title: "STATION F and La French Tech",
        body: "I attended La French Tech talks at STATION F, a startup campus in Paris. I also visited the Google for Startups space, where founders can get support as they build their companies.",
        place: "Paris, France",
        reference: {
          label: "The STATION F campus",
          url: "https://stationf.co/",
        },
        date: "2022-09-06",
        photos: [
          {
            src: station_f,
            caption: "At the Google for Startups space at STATION F in Paris.",
            dated: true,
          },
        ],
      },
      {
        title: "3Zero World Forum",
        body: "That afternoon, I attended the Convergences forum at the Palais Brongniart. The focus was on how to cut carbon emissions while tackling poverty and social exclusion.",
        place: "Paris, France",
        reference: {
          label: "The 2022 forum",
          url: "https://www.convergences.org/128883/",
        },
        date: "2022-09-06",
        photos: [
          {
            src: forum_3zero,
            caption:
              "Inside the Palais Brongniart, beside the 3Zero World Forum sign.",
            dated: true,
          },
        ],
      },
      {
        title: "Visiting CERN",
        body: "At CERN, I saw displays showing the status of the Large Hadron Collider and the ATLAS experiment’s event count. Each event records what happens when particles collide.",
        place: "Switzerland",
        reference: {
          label: "The ATLAS experiment",
          url: "https://home.cern/science/experiments/atlas",
        },
        date: "2022-09-15",
        photos: [
          {
            src: cern,
            caption:
              "In front of the CERN emblem, wearing a FUDESOL jacket with the Guatemalan flag.",
            dated: true,
          },
          {
            src: atlas,
            caption:
              "Beneath the ATLAS event counter and the Large Hadron Collider status display.",
            dated: false,
          },
        ],
      },
    ],
    geneva: {
      year: 2022,
      place: "Geneva, Switzerland",
      title: "Global Shapers in Geneva",
      body: "As founding curator of the Jalapa Hub, I took part in a Global Shapers gathering in Geneva. I exchanged ideas with leaders from other countries about turning conversations into projects in our communities. During the trip I also visited the Palais des Nations, home of the United Nations Office at Geneva.",
      links: [
        {
          label: "Global Shapers gathering",
          url: "https://www.instagram.com/p/Ci5VxpoLxSz/",
        },
        {
          label: "UN visit",
          url: "https://www.instagram.com/p/CiW5rtTogQQ/",
        },
      ],
    },
    garden: {
      year: 2024,
      place: "Guatemala",
      title: "Community gardens",
      body: "With FUDESOL, I helped develop community gardens in Jalapa, Jutiapa and Santa Rosa. We worked with local families to adapt farming practices to a changing climate and improve nutrition. The project won Guatemala’s 2024 National Innovation Award in the Development category.",
      links: [
        {
          label: "View the award",
          url: "https://pni.senacyt.gob.gt/index.php/historico?catid=9&id=21&view=article",
        },
        {
          label: "View post",
          url: "https://www.instagram.com/luist0r/p/DDKfQXXP-nu/",
        },
      ],
    },
    washington: {
      year: 2025,
      place: "Washington, D.C.",
      title: "FUDS 33 at Georgetown",
      body: "As part of Georgetown’s Innovation and Leadership in Government program, I presented FUDS 33, a FUDESOL initiative that combines organic farming with support for communities in Guatemala’s Dry Corridor.",
      links: [
        {
          label: "Watch the presentation",
          url: "https://www.instagram.com/fudesol/reel/DS5sxA8EhS3/",
        },
        {
          label: "Project at Georgetown",
          url: "https://lalp.georgetown.edu/es/features/ilg-2025-exceptional-leaders-committed-to-regional-transformation",
        },
        {
          label: "A reflection on Washington",
          url: "https://www.instagram.com/p/DTG-vA5kUTc/",
        },
      ],
    },
    interviews: {
      year: 2026,
      place: "Interviews",
      title: "Voces de Georgetown",
      body: "How can public projects survive a change in government? In this series, I interviewed Latin American leaders about public innovation, inclusion and leadership.",
      links: [
        {
          label: "Watch the series",
          url: "https://www.instagram.com/luist0r/reel/Df5n82MvndB/",
        },
        {
          label: "Public innovation with Patricio Ovalle",
          url: "https://www.instagram.com/luist0r/reel/DgSa_Xst7R-/",
        },
        {
          label: "Inclusion with Marielos de Rueda",
          url: "https://www.instagram.com/luist0r/reel/DgIJ004xQD_/",
        },
        {
          label: "Leadership with Diane Garza",
          url: "https://www.instagram.com/luist0r/reel/DgK0reyRRQG/",
        },
      ],
    },
    field: {
      src: fudesol,
      caption: "FUDESOL archive",
      alt: "A drone beside a cultivated field in Guatemala",
    },
  },
};
