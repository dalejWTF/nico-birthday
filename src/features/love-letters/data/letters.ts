import { romanticExtraLetter } from "./romantic-extra-letter";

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
      "Todo comenzó con una conversación random cuando pensábamos que  ese sentir era individual",
    content: [
      {
        id: "historia-principal",
        type: "timeline",
        title: "Como se dió todo?",
        description:
          "Pues fue tan rápido y perfecto que no hay manera de explicar, así que vamos narrándola mientras ambos recordamos cada momento vivido",
        items: [
          {
            id: "primer-mensaje",
            date: "19 de octubre de 2023",
            title: "La tesis y Julio",
            description:
              "En ese momento no imaginábamos todo lo que vendría después. No entendíamos como una frase cualquiera de un sentir, podía mover los hilos del destino para hacernos unir sin tener conocimiento de como se darian las cosas.",
            image: "/photos/timeline/primermensaje.webp",
          },
          {
            id: "primera-salida",
            date: "4 de noviembre de 2023",
            title: "Basket, la excusa perfecta",
            description:
              "La pasión de un deporte que nos unió y nos permitió conocernos mejor. Ese día descubrimos que teníamos mucho en común y que nuestra conexión iba más allá de lo superficial.",
            image: "/photos/timeline/comonovio.webp",
          },
          {
            id: "pedir-whatsapp",
            date: "10 de noviembre de 2023",
            title: "El helado que nunca llegó",
            description:
              "La jugada maestra para poder tener tu whatsapp y asi poder escribirte y estar mas conectado contigo. El helado y el Zaymi de tapadera para que me lo des y así poder tener tu contacto.",
            image: "/photos/timeline/whatsapp.webp",
          },
        ],
      },
    ],
    finalPhrase:
      "Esto sería el inicio de esta aventura y de la historia que nunca tendrá un fin.",
  },
  {
    id: "nuestra-aventura",
    access: "public",
    number: 2,
    title: "El canelazo y el público que alentaba al primer beso",
    subtitle: "Como olvidar ese momento que nos unió para siempre",
    date: "24 de noviembre de 2023",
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
        src: "/videos/primer-beso.mp4",
        poster: "/photos/videos/portada-beso.webp",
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
  romanticExtraLetter,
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