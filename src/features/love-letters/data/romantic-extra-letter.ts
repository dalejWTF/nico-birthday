import type { LoveLetter } from "../model/letter";

export const romanticExtraLetter: LoveLetter = {
  id: "todo-lo-que-aun-nos-espera",
  access: "public",
  number: 4,
  title: "Lo vivido y todo lo que nos espera",
  subtitle: "Una pausa antes de llegar a la última carta",
  date: "Nuestra historia continúa",
  coverImage: "/photos/covers/future-cover.webp",
  introduction:
    "Hasta ahora te he mostrado algunos recuerdos, pero mi parte favorita sigue siendo todo lo que aún nos falta por vivir.",
  content: [
    {
      id: "contador-de-nuestra-historia",
      type: "relationship-counter",
      title: "Desde que comenzó lo nuestro",
      description:
        "Cada segundo ha sido una pequeña parte de esta historia que seguimos escribiendo.",
      startDate: "2023-10-19T00:00:00-05:00",
      finalPhrase:
        "Y todavía siento que apenas estamos comenzando.",
    },
    {
      id: "lugares-importantes",
      type: "memory-map",
      title: "Lugares que guardan nuestra historia",
      description:
        "No son únicamente lugares. Son escenarios donde una parte de nosotros quedó para siempre.",
      memories: [
        {
          id: "lugar-primer-mensaje",
          date: "19 de octubre de 2023",
          title: "Donde todo comenzó",
          place: "Una conversación inesperada",
          description:
            "Sin planearlo, una conversación cualquiera terminó moviendo los hilos que nos unirían.",
          image: "/photos/memories/inicio.webp",
        },
        {
          id: "lugar-basket",
          date: "4 de noviembre de 2023",
          title: "La excusa perfecta",
          place: "La cancha de basket",
          description:
            "El lugar donde empezamos a conocernos mejor y descubrimos que había algo especial entre nosotros.",
          image: "/photos/memories/basket.webp",
        },
        {
          id: "lugar-primer-beso",
          date: "24 de noviembre de 2023",
          title: "El beso que cambió todo",
          place: "Nuestro canelazo",
          description:
            "Ese momento confirmó lo que ambos sentíamos y abrió la puerta a todo lo que vino después.",
          image: "/photos/memories/primer-beso.webp",
        },
      ],
    },
    {
      id: "razones-para-elegirte",
      type: "reasons",
      title: "Razones por las que te elegiría otra vez",
      description:
        "Descúbrelas una por una. Cada una guarda algo que amo de ti.",
      reasons: [
        {
          id: "razon-01",
          text: "Porque haces que cualquier lugar pueda sentirse como hogar.",
        },
        {
          id: "razon-02",
          text: "Porque contigo puedo ser completamente yo.",
        },
        {
          id: "razon-03",
          text: "Porque conviertes los días normales en recuerdos importantes.",
        },
        {
          id: "razon-04",
          text: "Porque tu forma de amar me da tranquilidad y fuerza.",
        },
        {
          id: "razon-05",
          text: "Porque incluso en los momentos difíciles seguimos eligiéndonos.",
        },
        {
          id: "razon-06",
          text: "Porque no imagino un futuro que no quiera construir contigo.",
        },
      ],
      completionMessage:
        "Estas son solo algunas. La lista real no tendría final.",
    },
    {
      id: "mensaje-con-mi-voz",
      type: "audio",
      title: "Cierra los ojos y escúchame",
      description:
        "Hay palabras que quería decirte con mi propia voz. Busca un lugar tranquilo y presiona reproducir.",
      src: "/audios/mensaje-para-ti.mp3",
      poster: "/photos/audio/nuestra-foto.webp",
      finalMessage:
        "Te elegiría en esta vida y en todas las que pudieran existir.",
    },
    {
      id: "promesas-para-el-futuro",
      type: "promises",
      title: "Tres promesas para nuestra historia",
      description:
        "No puedo saber exactamente qué traerán los próximos años, pero sí puedo decidir cómo quiero vivirlos contigo.",
      promises: [
        {
          id: "promesa-01",
          title: "Seguir eligiéndote",
          description:
            "No solo en los días fáciles, sino también cuando amar signifique tener paciencia, escuchar y permanecer.",
        },
        {
          id: "promesa-02",
          title: "Crear más recuerdos",
          description:
            "Seguir buscando aventuras, celebrando lo pequeño y guardando momentos que algún día volveremos a mirar.",
        },
        {
          id: "promesa-03",
          title: "Construir contigo",
          description:
            "Seguir haciendo equipo, cuidando nuestros sueños y construyendo un hogar donde ambos podamos crecer.",
        },
      ],
      closingMessage:
        "Mi futuro favorito sigue siendo cualquiera en el que estés tú.",
    },
  ],
  finalPhrase:
    "Ahora queda una última carta. Una que solo tú puedes abrir.",
};