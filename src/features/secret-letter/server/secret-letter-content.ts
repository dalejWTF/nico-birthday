import "server-only";

import type { SecretLetterContent } from "../model/secret-letter";

const secretLetters: Record<string, SecretLetterContent> = {
  "birthday-letter": {
    id: "birthday-letter",
    title: "Una carta solamente para ti",
    date: "En tu cumpleaños",
    salutation: "Mi amor:",

    paragraphs: [
      "Hoy quise regalarte algo diferente. No solamente fotografías o recuerdos, sino un pequeño lugar donde pudiera guardar algunas de las palabras que muchas veces siento y no siempre sé cómo expresar.",

      "Cuando pienso en nuestra historia, no recuerdo únicamente los grandes momentos. También recuerdo las conversaciones sencillas, las risas inesperadas, los días normales y todas esas pequeñas cosas que terminaron convirtiéndose en una vida compartida.",

      "Gracias por haber llegado a mi vida y por permanecer a mi lado. Gracias por tu paciencia, por tu forma de cuidarme y por todas las veces en que has logrado hacer que incluso los días difíciles se sientan un poco más ligeros.",

      "Me gusta pensar en todo lo que hemos vivido, pero me emociona todavía más imaginar todo lo que nos falta por descubrir. Los lugares que conoceremos, las conversaciones que tendremos y todos los recuerdos que todavía no existen.",

      "No puedo prometerte una vida perfecta. Pero sí puedo prometerte que seguiré intentando construir contigo una historia que valga la pena recordar.",

      "En tu cumpleaños quiero recordarte lo importante que eres para mí. Quiero que nunca olvides que eres una parte fundamental de mi vida, de mis sueños y de la persona que quiero seguir siendo.",

      "Volvería a recorrer nuestra historia desde el primer mensaje, incluso con sus dificultades, si supiera que al final del camino volvería a encontrarte a ti.",
    ],

    closing:
      "Feliz cumpleaños, mi amor. Gracias por existir y por compartir tu vida conmigo.",

    signature: "Con todo mi amor, Daniel",

    postscript:
      "Nuestra historia todavía tiene muchas cartas por escribir.",
  },
};

export function getSecretLetterContent(
  secretId: string,
): SecretLetterContent | null {
  return secretLetters[secretId] ?? null;
}