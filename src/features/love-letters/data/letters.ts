import type { LoveLetter } from "../model/letter";

export const loveLetters: LoveLetter[] = [
  {
    id: "nuestra-linea-de-tiempo",
    access: "public",
    number: 1,
    title: "Cómo llegamos hasta aquí",
    subtitle: "Los momentos que construyeron nuestra historia",
    date: "Desde que nos conocimos",
    coverImage: "/photos/covers/timeline-cover.webp",
    introduction:
      "Todo comenzó con una conversación que parecía sencilla.",
    content: [
      {
        id: "historia-principal",
        type: "timeline",
        title: "Nuestra línea de tiempo",
        description:
          "Cada recuerdo fue formando la historia que hoy compartimos.",
        items: [
          {
            id: "primer-mensaje",
            date: "14 de febrero de 2021",
            title: "El primer mensaje",
            description:
              "En ese momento no imaginábamos todo lo que vendría después.",
            image: "/photos/timeline/01-primer-mensaje.webp",
          },
          {
            id: "primera-salida",
            date: "20 de marzo de 2021",
            title: "Nuestra primera salida",
            description:
              "Un día sencillo que terminó convirtiéndose en un recuerdo importante.",
            image: "/photos/timeline/02-primera-salida.webp",
          },
          {
            id: "matrimonio",
            date: "Fecha del matrimonio",
            title: "El día que dijimos sí",
            description:
              "El inicio de uno de los capítulos más hermosos de nuestra historia.",
            image: "/photos/timeline/03-matrimonio.webp",
          },
        ],
      },
    ],
    finalPhrase:
      "Nuestra historia todavía tiene muchas fechas por descubrir.",
  },
  {
    id: "nuestra-aventura",
    access: "public",
    number: 2,
    title: "Una aventura para recordar",
    subtitle: "Un viaje que quisiera volver a vivir contigo",
    date: "Fecha de la aventura",
    coverImage: "/photos/covers/adventure-cover.webp",
    introduction:
      "No solamente recuerdo el lugar, recuerdo la felicidad de compartirlo contigo.",
    content: [
      {
        id: "texto-aventura",
        type: "text",
        paragraphs: [
          "Esta aventura quedó guardada en nuestras fotografías y en nuestra memoria.",
          "Cada vez que veo este video recuerdo nuestras risas y todo lo que vivimos juntos.",
        ],
      },
      {
        id: "video-aventura",
        type: "video",
        title: "Nuestra aventura",
        description:
          "Un pequeño recuerdo de uno de los caminos que recorrimos juntos.",
        src: "/videos/nuestra-aventura.mp4",
        poster: "/photos/videos/aventura-poster.webp",
        mimeType: "video/mp4",
        caption:
          "El lugar era hermoso, pero mi parte favorita eras tú.",
      },
    ],
    finalPhrase:
      "Cualquier destino es especial cuando estoy contigo.",
  },
  {
    id: "nuestro-matrimonio",
    access: "public",
    number: 3,
    title: "El día que elegimos para siempre",
    subtitle: "Recuerdos de nuestro matrimonio",
    date: "Fecha del matrimonio",
    coverImage: "/photos/covers/wedding-cover.webp",
    introduction:
      "Ese día celebramos todo lo vivido y todo lo que queríamos construir.",
    content: [
      {
        id: "galeria-matrimonio",
        type: "gallery",
        variant: "carousel",
        title: "Nuestro matrimonio",
        description:
          "Fotografías de uno de los días más importantes de nuestra vida.",
        images: [
          {
            id: "matrimonio-01",
            src: "/photos/wedding/01.webp",
            alt: "Fotografía de nuestro matrimonio",
            caption: "El comienzo de nuestro para siempre.",
          },
          {
            id: "matrimonio-02",
            src: "/photos/wedding/02.webp",
            alt: "Fotografía juntos durante el matrimonio",
            caption: "Uno de los días más felices de mi vida.",
          },
          {
            id: "matrimonio-03",
            src: "/photos/wedding/03.webp",
            alt: "Recuerdo de la celebración del matrimonio",
            caption: "Volvería a elegirte una y otra vez.",
          },
        ],
      },
    ],
    finalPhrase:
      "Aquel día dije sí, pero sigo eligiéndote todos los días.",
  },
  {
    id: "carta-secreta",
    access: "secret",
    secretId: "birthday-letter",
    number: 5,
    title: "Solo para ti",
    subtitle: "Hay palabras que únicamente tú debes leer",
    date: "Una carta desde mi corazón",
    coverImage: "/photos/covers/secret-letter.webp",
  },
];