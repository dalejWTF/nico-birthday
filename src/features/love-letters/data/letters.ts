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
    subtitle: "Siempre presente, siendo tu mayor admirador y apoyo incondicional. Posdata: No siempre fueron mis mejores fotos, pero si las que más me gustaron.",
    date: "",
    coverImage: "/photos/covers/carousel.webp",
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
            id: "evento-01",
            src: "/photos/memories/1.webp",
            alt: "Fotografía 1",
            caption: "El primer viaje a Cuenca.",
          },
          {
            id: "evento-02",
            src: "/photos/memories/2.webp",
            alt: "Fotografía 2",
            caption: "Uno de los días más felices de mi vida.",
          },
          {
            id: "evento-03",
            src: "/photos/memories/3.webp",
            alt: "Fotografía 3",
            caption: "La resaca y el picnic inesperado.",
          },
          {
            id: "evento-04",
            src: "/photos/memories/4.webp",
            alt: "Fotografía 4",
            caption: "Primeras fotos en las que me presentas a Joaquín.",
            rotation: 270
          },
          {
            id: "evento-05",
            src: "/photos/memories/5.webp",
            alt: "Fotografía 5",
            caption: "El bautizo de Dylan.",
            fit: "cover"
          },
          {
            id: "evento-06",
            src: "/photos/memories/6.webp",
            alt: "Fotografía 6",
            caption: "Tu gira de fin de carrera al Decameron.",
          },
          {
            id: "evento-07",
            src: "/photos/memories/7.webp",
            alt: "Fotografía 7",
            caption: "La poderosa y Zamora con la promesa del por siempre.",
          },
          {
            id: "evento-08",
            src: "/photos/memories/8.webp",
            alt: "Fotografía 8",
            caption: "El día de tu incorporación y el que casi no llego a tiempo.",
          },
          {
            id: "evento-09",
            src: "/photos/memories/9.webp",
            alt: "Fotografía 9",
            caption: "Cenita para festejar a la doctora más hermosa del mundo.",
          },
          {
            id: "evento-10",
            src: "/photos/memories/10.webp",
            alt: "Fotografía 10",
            caption: "Primera vez viendo al Barce y el saludo del Kitu que te marcó.",
            rotation: 90
          },
          {
            id: "evento-11",
            src: "/photos/memories/11.webp",
            alt: "Fotografía 11",
            caption: "Taita José y el frío que no soportabas.",
          },
          {
            id: "evento-12",
            src: "/photos/memories/12.webp",
            alt: "Fotografía 12",
            caption: "El glamping y tu cumpleaños feliz.",
          },
          {
            id: "evento-13",
            src: "/photos/memories/13.webp",
            alt: "Fotografía 13",
            caption: "El internado y la rotación que más te marcó.",
          },
          {
            id: "evento-14",
            src: "/photos/memories/14.webp",
            alt: "Fotografía 14",
            caption: "Senderiando por el Pucará por sus caminos alternos.",
          },
          {
            id: "evento-15",
            src: "/photos/memories/15.webp",
            alt: "Fotografía 15",
            caption: "El cumpleaños que mas recuerdo y la carne que descubriste que te encanta",
          },
          {
            id: "evento-16",
            src: "/photos/memories/16.webp",
            alt: "Fotografía 16",
            caption: "Mismo día, foto que te tomas y foto que me envías.",
          },
          {
            id: "evento-17",
            src: "/photos/memories/17.webp",
            alt: "Fotografía 17",
            caption: "Primer viaje a Quito con Eli, conociendo culturas y lugares nuevos.",
          },
          {
            id: "evento-18",
            src: "/photos/memories/18.webp",
            alt: "Fotografía 18",
            caption: "La mitad del mundo con mi mundo entero.",
          },
          {
            id: "evento-19",
            src: "/photos/memories/19.webp",
            alt: "Fotografía 19",
            caption: "El Cajas y el vino que nos quitaron y nunca devolvieron.",
          },
          {
            id: "evento-20",
            src: "/photos/memories/20.webp",
            alt: "Fotografía 20",
            caption: "Foto rápida antes de que venga el cirujano.",
          },
          {
            id: "evento-21",
            src: "/photos/memories/21.webp",
            alt: "Fotografía 21",
            caption: "La cena mas especial y el día de nuestro compromiso.",
          },
          {
            id: "evento-22",
            src: "/photos/memories/22.webp",
            alt: "Fotografía 22",
            caption: "El paisaje mas bonito del mundo y los Guayacanes.",
          },
          {
            id: "evento-23",
            src: "/photos/memories/23.webp",
            alt: "Fotografía 23",
            caption: "Nuestro matrimonio civil, el momento que marcó nuestra vida.",
          },
          {
            id: "evento-24",
            src: "/photos/memories/24.webp",
            alt: "Fotografía 24",
            caption: "Cena bonita por nuestro segundo 14 de febrero.",
          },

          {
            id: "evento-25",
            src: "/photos/memories/25.webp",
            alt: "Fotografía 25",
            caption: "Mismo lugar, misma ropa, diferente fecha; el lugar de nuestra primera cita.",
          },
          {
            id: "evento-26",
            src: "/photos/memories/26.webp",
            alt: "Fotografía 26",
            caption: "Quito, nuestro viaje de concierto y merecido descanso.",
          },
          {
            id: "evento-27",
            src: "/photos/memories/27.webp",
            alt: "Fotografía 27",
            caption: "Final del internado, entraste y saliste siendo la mejor como siempre, marcando corazones y personas.",
          },
          {
            id: "evento-28",
            src: "/photos/memories/28.webp",
            alt: "Fotografía 28",
            caption: "El momento mas feliz de tu carrera, aprobaste el CACES!",
          },
          {
            id: "evento-29",
            src: "/photos/memories/29.webp",
            alt: "Fotografía 29",
            caption: "La fotografa más hermosa del mundo en el matrimonio de Alex",
          },
          {
            id: "evento-30",
            src: "/photos/memories/30.webp",
            alt: "Fotografía 30",
            caption: "El columpio más extremo y la felicidad tuya al subirte, que me hizo sentir que estaba en el cielo.",
          },
          {
            id: "evento-31",
            src: "/photos/memories/31.webp",
            alt: "Fotografía 31",
            caption: "Fotito de la muñeca en el depar, desde ese día te dije mi ardillita.",
          },
          {
            id: "evento-32",
            src: "/photos/memories/32.webp",
            alt: "Fotografía 32",
            caption: "La defensa de tu tesis y la confianza que tuviste para defenderla.",
          },
          {
            id: "evento-33",
            src: "/photos/memories/33.webp",
            alt: "Fotografía 33",
            caption: "La felicidad de tus ojos, la felicidad de tu corazon y el orgullo de toda la familia, finalmente cumpliste tu primer sueño.",
          },
          {
            id: "evento-34",
            src: "/photos/memories/34.webp",
            alt: "Fotografía 34",
            caption: "La doctora más hermosa del mundo presumiendo su título.",
          },
          {
            id: "evento-35",
            src: "/photos/memories/35.webp",
            alt: "Fotografía 35",
            caption: "El segundo cumpleaños junto a ti! La sorpresa inesperada y la alegría que me llenó el corazón.",
          },
          {
            id: "evento-36",
            src: "/photos/memories/36.webp",
            alt: "Fotografía 36",
            caption: "Baños, el puente de vidrio y tu felicidad de conocer nuevos lugares.",
          },
          {
            id: "evento-37",
            src: "/photos/memories/37.webp",
            alt: "Fotografía 37",
            caption: "Senderiando andamos, la niña más bonita del mundo.",
          },
          {
            id: "evento-38",
            src: "/photos/memories/38.webp",
            alt: "Fotografía 38",
            caption: "Guayaquil City, el pasaporte y tu felicidad al renovarlo",
          },
          {
            id: "evento-39",
            src: "/photos/memories/39.webp",
            alt: "Fotografía 39",
            caption: "El matrimonio e invitación inesperada; se casó Karina.",
          },
          {
            id: "evento-40",
            src: "/photos/memories/40.webp",
            alt: "Fotografía 40",
            caption: "La despedida de soltera, tu felicidad con tus más que familia, hermanas.",
          },
          {
            id: "evento-41",
            src: "/photos/memories/41.webp",
            alt: "Fotografía 41",
            caption: "Aventurita en la Cueva Shiriguana",
          },
          {
            id: "evento-42",
            src: "/photos/memories/42.webp",
            alt: "Fotografía 42",
            caption: "El SÍ ACEPTO que nunca olvidaré y que siempre lo elegiré.",
          },
          {
            id: "evento-43",
            src: "/photos/memories/43.webp",
            alt: "Fotografía 43",
            caption: "Fin de año, el Groot que no queríamos quemar.",
          },
          {
            id: "evento-44",
            src: "/photos/memories/41.webp",
            alt: "Fotografía 44",
            caption: "Catamayo, piscina y Hostería Puesta de Sol.",
          },
          {
            id: "evento-45",
            src: "/photos/memories/45.webp",
            alt: "Fotografía 45",
            caption: "Inicio de Rural, Olmedo City y el calor que te atormenta.",
          },
          {
            id: "evento-46",
            src: "/photos/memories/46.webp",
            alt: "Fotografía 46",
            caption: "Cuenca Tour y la primera vez en el Chimborazo.",
          },
          {
            id: "evento-47",
            src: "/photos/memories/47.webp",
            alt: "Fotografía 47",
            caption: "La Chocolatera, la parada que no puede faltar si estamos en Cuenca por sus desayunos.",
          },
          {
            id: "evento-48",
            src: "/photos/memories/48.webp",
            alt: "Fotografía 48",
            caption: "La Huerta, las papas y los patacones más ricos que hemos comido.",
          },
          {
            id: "evento-49",
            src: "/photos/memories/49.webp",
            alt: "Fotografía 49",
            caption: "Tena, tormenta eléctrica y las cuevas más emocionantes.",
          },
          {
            id: "evento-50",
            src: "/photos/memories/50.webp",
            alt: "Fotografía 50",
            caption: "Cuenca, matri de Gaby y el pastel decorativo que voló.",
          },
          {
            id: "evento-51",
            src: "/photos/memories/51.webp",
            alt: "Fotografía 51",
            caption: "Tu, el presente, media rural, siendo preciosa como siempre",
          },
          {
            id: "evento-52",
            src: "/photos/memories/52.webp",
            alt: "Fotografía 52",
            caption: "Juanita, la punta con café y el calor de Olmedo",
          },
        ],
      },
    ],
    finalPhrase:
      "Son algunas fotos de los momentos que he compartido contigo, en los que te he visto emocionarte, reir, llorar y muchas emociones más.",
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