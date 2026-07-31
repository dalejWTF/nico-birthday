"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Heart,
  Sparkles,
} from "lucide-react";

import type { SecretLetterContent } from "../model/secret-letter";
import { ScrollRevealParagraph } from "./ScrollRevealParagraph";

interface SecretLetterReaderProps {
  content: SecretLetterContent;
}

export function SecretLetterReader({
  content,
}: SecretLetterReaderProps) {
  const scrollContainerRef =
    useRef<HTMLDivElement>(null);

  /*
   * Obtiene el progreso del scroll del contenedor interno,
   * no el progreso del scroll de toda la página.
   */
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
  });

  /*
   * Suaviza el movimiento de la barra de progreso.
   */
  const progress = useSpring(
    scrollYProgress,
    {
      stiffness: 120,
      damping: 24,
      mass: 0.25,
    },
  );

  /*
   * Cada vez que se abre la carta, comienza desde arriba.
   */
  useEffect(() => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [content.id]);

  return (
    <motion.div
      ref={scrollContainerRef}
      layoutScroll
      className="
        no-scrollbar
        relative
        h-full
        touch-pan-y
        overflow-x-hidden
        overflow-y-auto
        overscroll-contain
        bg-[var(--paper)]
        [-webkit-overflow-scrolling:touch]
      "
    >
      {/* Barra de progreso */}
      <div className="sticky top-0 z-30 h-1 bg-[var(--wine)]/10">
        <motion.div
          style={{
            scaleX: progress,
          }}
          className="h-full origin-left bg-[var(--wine)]"
        />
      </div>

      {/* Portada de la carta */}
      <header className="relative flex min-h-[92dvh] items-center justify-center overflow-hidden px-7 py-24 text-center md:px-16">
        <div className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-[var(--rose)]/20 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 bottom-10 size-72 rounded-full bg-[var(--gold)]/15 blur-3xl" />

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="relative z-10 max-w-xl"
        >
          <div className="mx-auto mb-7 flex size-16 items-center justify-center rounded-full border border-[var(--wine)]/15 bg-white/70 text-[var(--wine)] shadow-sm">
            <Heart
              size={28}
              fill="currentColor"
              strokeWidth={1}
            />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--wine)]">
            {content.date}
          </p>

          <h2 className="font-romantic text-5xl font-semibold leading-none text-[#432b31] md:text-7xl">
            {content.title}
          </h2>

          <p className="font-romantic mt-8 text-3xl italic text-[var(--wine)]">
            {content.salutation}
          </p>

          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-14"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-black/40">
              Desliza lentamente para leer
            </p>

            <span
              aria-hidden="true"
              className="mt-3 block text-xl text-[var(--wine)]/50"
            >
              ↓
            </span>
          </motion.div>
        </motion.div>
      </header>

      {/* Contenido de la carta */}
      <main className="mx-auto max-w-2xl px-7 md:px-14">
        {content.paragraphs.map(
          (paragraph, index) => (
            <ScrollRevealParagraph
              key={`${content.id}-${index}`}
              containerRef={
                scrollContainerRef
              }
            >
              {paragraph}
            </ScrollRevealParagraph>
          ),
        )}

        <ScrollRevealParagraph
          containerRef={scrollContainerRef}
          emphasis
        >
          {content.closing}
        </ScrollRevealParagraph>
      </main>

      {/* Firma y mensaje final */}
      <footer className="relative flex min-h-[90dvh] items-center justify-center overflow-hidden px-7 py-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--rose)]/10 to-[var(--wine)]/10" />

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.45,
            root: scrollContainerRef,
          }}
          transition={{
            duration: 0.9,
          }}
          className="relative z-10 max-w-xl"
        >
          <Sparkles
            className="mx-auto mb-7 text-[var(--gold)]"
            size={32}
            strokeWidth={1.4}
          />

          <p className="font-romantic text-4xl italic text-[var(--wine)] md:text-5xl">
            {content.signature}
          </p>

          {content.postscript && (
            <p className="font-romantic mt-12 text-2xl leading-9 text-black/55 md:text-3xl">
              P. D. {content.postscript}
            </p>
          )}

          <motion.div
            initial={{
              scale: 0,
              opacity: 0,
            }}
            whileInView={{
              scale: 1,
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.8,
              root: scrollContainerRef,
            }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 12,
              delay: 0.2,
            }}
          >
            <Heart
              className="mx-auto mt-12 text-[var(--wine)]"
              size={25}
              fill="currentColor"
              strokeWidth={1}
            />
          </motion.div>
        </motion.div>
      </footer>
    </motion.div>
  );
}