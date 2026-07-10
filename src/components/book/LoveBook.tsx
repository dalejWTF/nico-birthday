"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { A11y, EffectFlip, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-flip";
import "swiper/css/pagination";

const pages = [
  {
    id: 1,
    title: "Nuestra historia",
    description:
      "Para la mujer que convirtió una conversación en la historia más bonita de mi vida.",
  },
  {
    id: 2,
    title: "El primer mensaje",
    description:
      "En ese momento no sabía que aquel mensaje cambiaría mi vida para siempre.",
  },
  {
    id: 3,
    title: "Nuestra primera salida",
    description:
      "Recuerdo los nervios, tu sonrisa y las ganas de que aquel día no terminara.",
  },
  {
    id: 4,
    title: "Feliz cumpleaños, mi amor",
    description:
      "Gracias por cada recuerdo y por todos los capítulos que todavía nos quedan por escribir.",
  },
];

export function LoveBook() {
  return (
    <main className="min-h-dvh overflow-hidden px-4 py-8">
      <div className="mx-auto h-[80dvh] w-full max-w-4xl">
        <Swiper
          modules={[EffectFlip, Keyboard, Pagination, A11y]}
          effect="flip"
          grabCursor
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          slidesPerView={1}
          className="rounded-[2rem] shadow-2xl"
        >
          {pages.map((page, index) => (
            <SwiperSlide key={page.id}>
              <article className="flex h-full w-full flex-col items-center justify-center bg-[var(--paper)] px-8 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: false }}
                  className="max-w-xl"
                >
                  <Heart
                    className="mx-auto mb-6 text-[var(--wine)]"
                    size={34}
                    strokeWidth={1.5}
                  />

                  <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[var(--wine)]">
                    Página {index + 1}
                  </p>

                  <h1 className="font-romantic text-5xl font-semibold md:text-7xl">
                    {page.title}
                  </h1>

                  <p className="mt-6 text-base leading-8 text-black/70 md:text-lg">
                    {page.description}
                  </p>

                  <p className="mt-10 text-sm text-black/45">
                    Desliza para continuar
                  </p>
                </motion.div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </main>
  );
}