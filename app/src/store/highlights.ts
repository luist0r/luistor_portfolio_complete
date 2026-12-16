import shapers from "@/assets/highlights/global-shapers.webp";
import forumGeneva from "@/assets/highlights/forum-geneva.webp";
import huertos from "@/assets/highlights/huertos.webp";
import riego from "@/assets/highlights/riego.webp";
import ejote from "@/assets/highlights/ejote.webp";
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
        paired: true,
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
      id: "global-shapers",
      date: "2022-09-04",
      photos: [
        {
          src: shapers,
          caption: "Luis Torres en el encuentro de Global Shapers en Ginebra.",
          dated: true,
        },
        {
          src: forumGeneva,
          caption: "Frente al emblema del Foro Económico Mundial, en Suiza.",
          dated: true,
        },
      ],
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
      id: "huertos",
      date: "2024",
      photos: [
        {
          src: huertos,
          caption:
            "Agricultores preparan los surcos para la siembra. Foto de FUDESOL.",
          dated: false,
        },
        {
          src: riego,
          caption:
            "Instalación del sistema de riego en una parcela. Foto de FUDESOL.",
          dated: false,
        },
        {
          src: ejote,
          caption: "Cosecha de ejote francés. Foto de FUDESOL.",
          dated: false,
        },
        {
          src: fudesol,
          caption:
            "Dron junto a una parcela de cultivo en Guatemala. Foto de FUDESOL.",
          dated: false,
        },
      ],
      place: "Guatemala",
      title: "Huertos Comunitarios",
      body: "Con FUDESOL impulsé huertos en Jalapa, Jutiapa y Santa Rosa para mejorar la alimentación de las familias. En el Corredor Seco, FUDESOL combina el riego por goteo con cubiertas sobre el suelo para conservar la humedad. Huertos Comunitarios recibió el Premio Nacional de Innovación 2024 en la categoría de Desarrollo.",
      links: [
        {
          label: "Ver el premio",
          url: "https://pni.senacyt.gob.gt/index.php/historico?catid=9&id=21&view=article",
        },
        {
          label: "Conocer FUDESOL",
          url: "https://fudesol.web.app/",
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
        paired: true,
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
      id: "global-shapers",
      date: "2022-09-04",
      photos: [
        {
          src: shapers,
          caption: "Luis Torres at the Global Shapers gathering in Geneva.",
          dated: true,
        },
        {
          src: forumGeneva,
          caption: "Outside the World Economic Forum in Switzerland.",
          dated: true,
        },
      ],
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
      id: "huertos",
      date: "2024",
      photos: [
        {
          src: huertos,
          caption: "Farmers prepare rows for planting. Photo by FUDESOL.",
          dated: false,
        },
        {
          src: riego,
          caption:
            "Setting up irrigation lines in the field. Photo by FUDESOL.",
          dated: false,
        },
        {
          src: ejote,
          caption: "Freshly harvested French beans. Photo by FUDESOL.",
          dated: false,
        },
        {
          src: fudesol,
          caption:
            "A drone beside a cultivated field in Guatemala. Photo by FUDESOL.",
          dated: false,
        },
      ],
      place: "Guatemala",
      title: "Community gardens",
      body: "With FUDESOL, I helped start community gardens in Jalapa, Jutiapa and Santa Rosa to improve family nutrition. In Guatemala’s Dry Corridor, FUDESOL combines drip irrigation with mulch to retain moisture in the soil. Community Gardens won Guatemala’s 2024 National Innovation Award in the Development category.",
      links: [
        {
          label: "View the award",
          url: "https://pni.senacyt.gob.gt/index.php/historico?catid=9&id=21&view=article",
        },
        {
          label: "Explore FUDESOL",
          url: "https://fudesol.web.app/",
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
  },
};
