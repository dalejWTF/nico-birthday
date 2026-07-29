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
          {
            id: "friendzone-13",
            date: "13 de noviembre de 2023",
            title: "La friendzoneada que me hiciste",
            description:
              "Solo podía decir, es difícil de conquistar jaja por cada intento, tu siempre encontrabas la forma de bajarme de la nube, pero yo siempre encontraba la forma de llegar a ti.",
            image: "/photos/timeline/13noviembre.webp",
          },
          {
            id: "basket-15",
            date: "15 de noviembre de 2023",
            title: "La conversación con tu futuro suegro",
            description:
              "Luego de jugar basket por la noche, tuve una conversación con tu suegro en la que me comentó de ti y yo aproveché para hacerte dar ganas de saber que dijo y nunca te lo dije.",
            image: "/photos/timeline/15noviembre.webp",
          },
          {
            id: "lasania-18",
            date: "18 de noviembre de 2023",
            title: "La lasaña con tus suegros",
            description:
              "Tan emocionado por verte ese fin de semana y tu tan ansiosa por pasar este momento y todo cambió cuando te dije que iría con mis papás a recogerte. Esa maravillosa noche de sábado, en la que la vida nos unía poco a poco",
            image: "/photos/timeline/18noviembre.webp",
          },
          {
            id: "elsi-deuna-noche",
            date: "02 de diciembre de 2023",
            title: "La cita y la propuesta",
            description:
              "Recuerdo ese día, llegué con una flor a decirte que teniamos una cita y no te dije la hora en la que nos veriamos; y ese mismo día más tarde tampoco supe como pedirte ser tu novio",
            image: "/photos/timeline/elsi.webp",
          },
          {
            id: "primer-viaje",
            date: "16 de diciembre de 2023",
            title: "El primer viaje",
            description:
              "La fecha mas esperada, el viajar contigo. Esa fecha estuve muy emocionado con poder pasar bastante tiempo contigo, el verte feliz, como disfrutabas cada momento. Desde que te vi, me encanta verte y admirarte pero algo que nunca olvidaré es la foca mas grande que hice, puntearte esa noche. ",
            image: "/photos/timeline/cuenca1.webp",
          },
          {
            id: "parrillada-amigos",
            date: "23 de diciembre de 2023",
            title: "La parrillada con amigos",
            description:
              "La noche en que conociste a mis amigos y compartimos un momento muy especial. Esa noche te enamoró mi sazón y te veías muy feliz.",
            image: "/photos/timeline/parrillada1.webp",
          },
          {
            id: "navidad-espejo-roto",
            date: "24 de diciembre de 2023",
            title: "Navidad y el espejo de la Chata",
            description:
              "Recuerdo este momento cuando solo me contaste que harían una reunión familiar y la foto que me enviaste en el espejo roto de la Chata; yo solo podía pensar en lo fabulosa que te veías y lo mucho que me gustas.",
            image: "/photos/timeline/espejoroto.webp",
          },
          {
            id: "aprobacion-familiar",
            date: "3 de febrero de 2024",
            title: "La aprobación familiar y el primer baile",
            description:
              "Recuerdo esa noche cuando le decías a tu tío que querías que entre un amigo tuyo y ni bien llegué me hicieron bailar.",
            image: "/photos/timeline/espejoroto.webp",
          },
        ],
      },
    ],
    finalPhrase:
      "Esto sería el inicio de esta aventura y de la historia que nunca tendrá un fin.",
  },
  {
    id: "nuestro-primer-beso",
    access: "public",
    number: 2,
    title: "El canelazo y el público que alentaba al primer beso",
    subtitle: "Como olvidar ese momento que nos unió para siempre",
    date: "25 de noviembre de 2023",
    coverImage: "/photos/covers/portada-beso.webp",
    introduction:
      "No solamente recuerdo el lugar, recuerdo la felicidad de compartirlo contigo.",
    content: [
      {
        id: "texto-beso",
        type: "text",
        paragraphs: [
          "Ese beso quedó grabado en mi memoria como uno de los momentos más especiales de nuestra historia. La emoción, la anticipación y la conexión que sentimos en ese instante fueron indescriptibles.",
          "Cada vez que veo este video recuerdo nuestras risas y lo bonito que pasamos esta noche; tanto que tu querías que me quede contigo",
        ],
      },
      {
        id: "video-beso",
        type: "video",
        title: "Nuestro beso",
        description:
          "Un pequeño recuerdo de nuestra historia",
        src: "/videos/primer-beso.mp4",
        poster: "/photos/videos/portada-beso.webp",
        mimeType: "video/mp4",
        caption:
          "noche lluviosa, música a todo volumen y un beso que nos unió para siempre.",
      },
    ],
    finalPhrase:
      "Cualquier plan en el que estés, es el mejor plan que la vida me puede dar.",
  },
  {
    id: "momentos-importantes",
    access: "public",
    number: 3,
    title: "Momentos importantes de tu vida",
    subtitle: "Siempre presente, siendo tu mayor admirador y apoyo incondicional",
    date: "",
    coverImage: "/photos/covers/wedding-cover.webp",
    introduction:
      "Me encanta ser parte de ti, ver como cumples todos tus objetivos, haciendo que tus sueños se hagan realidad y sobre todo, me encanta poder compartir este camino contigo.",
    content: [
      {
        id: "galeria-matrimonio",
        type: "gallery",
        variant: "carousel",
        title: "Cada momento importante, siempre estando contigo",
        description:
          "Fotografías de los días más importantes de tu vida en los que estuve presente.",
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