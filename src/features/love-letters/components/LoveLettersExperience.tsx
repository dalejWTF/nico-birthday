"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { SecretLetterDialog } from "@/features/secret-letter/components/SecretLetterDialog";
import { useBackgroundMusic } from "@/features/audio/components/BackgroundMusicProvider";

import { loveLetters } from "../data/letters";
import type { LoveLetter } from "../model/letter";
import {
  EnvelopeScene,
  type EnvelopeStage,
} from "./EnvelopeScene";
import { LetterDialog } from "./LetterDialog";
import { LettersDeck } from "./LettersDeck";

export function LoveLettersExperience() {
  const [selectedLetter, setSelectedLetter] =
    useState<LoveLetter | null>(null);

  const [envelopeStage, setEnvelopeStage] =
    useState<EnvelopeStage>("closed");

  const [isEnvelopeOpen, setIsEnvelopeOpen] =
    useState(false);

  const { playMusic } =
    useBackgroundMusic();


  // ---------------------------------------------------------
  // NUEVO: Intentar reproducir música al cargar la página
  // ---------------------------------------------------------
  useEffect(() => {
    // 1. Intentamos reproducir inmediatamente
    void playMusic();

    // 2. Fallback: Si el navegador bloqueó el autoplay, 
    // reproducimos en la primera interacción en cualquier parte de la página
    const handleFirstInteraction = () => {
      void playMusic();
      // Una vez que suena, quitamos los eventos para no llamarlo innecesariamente
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
    };

    document.addEventListener("click", handleFirstInteraction);
    document.addEventListener("touchstart", handleFirstInteraction);

    return () => {
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, [playMusic]);
  
  const deckIsVisible =
    envelopeStage === "opened";

  const headerContent = deckIsVisible
    ? {
      eyebrow: "UN REGALITO PARA TI",
      title: "Como conocí a este precioso ser de luz",
      description:
        "Desliza para recorrer los recuerdos y toca una carta para descubrir lo que guarda.",
    }
    : {
      eyebrow: "FELIZ CUMPLEAÑOS, MI AMOR",
      title: "Tengo algo para ti",
      description:
        "Preparé este pequeño regalo para que veas nuestra historia contada desde mi punto de vista.",
    };

  /*
   * Bloquea el scroll de la página cuando una carta
   * pública o secreta está abierta.
   */
  useEffect(() => {
    if (!selectedLetter) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [selectedLetter]);

  /*
   * Permite cerrar cualquier carta con Escape.
   */
  useEffect(() => {
    function closeWithEscape(
      event: KeyboardEvent,
    ) {
      if (event.key === "Escape") {
        setSelectedLetter(null);
      }
    }

    window.addEventListener(
      "keydown",
      closeWithEscape,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        closeWithEscape,
      );
    };
  }, []);

  return (
    <>
      <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-10">
        <BackgroundDecoration />

        {/* Encabezado dinámico */}
        <header className="relative z-10 mb-8 flex min-h-[220px] w-full max-w-2xl items-center justify-center text-center">
          <AnimatePresence
            mode="wait"
            initial={false}
          >
            <motion.div
              key={
                deckIsVisible
                  ? "letters-header"
                  : "birthday-header"
              }
              initial={{
                opacity: 0,
                y: 18,
                filter: "blur(5px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -14,
                filter: "blur(4px)",
              }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--wine)]">
                {headerContent.eyebrow}
              </p>

              <h1 className="font-romantic text-5xl font-semibold leading-[0.95] text-[#302125] sm:text-6xl md:text-7xl">
                {headerContent.title}
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-black/60 md:text-base">
                {headerContent.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </header>

        {/* Sobre y mazo de cartas */}
        <EnvelopeScene
          isOpen={isEnvelopeOpen}
          onOpen={() => {
            setIsEnvelopeOpen(true);
//            void playMusic();
          }}
          onStageChange={setEnvelopeStage}
        >
          <LettersDeck
            letters={loveLetters}
            onOpenLetter={setSelectedLetter}
          />
        </EnvelopeScene>
      </main>

      {/* Carta expandida */}
      <AnimatePresence mode="wait">
        {selectedLetter &&
          (selectedLetter.access ===
            "public" ? (
            <LetterDialog
              key={selectedLetter.id}
              letter={selectedLetter}
              onClose={() => {
                setSelectedLetter(null);
              }}
            />
          ) : (
            <SecretLetterDialog
              key={selectedLetter.id}
              letter={selectedLetter}
              onClose={() => {
                setSelectedLetter(null);
              }}
            />
          ))}
      </AnimatePresence>
    </>
  );
}

function BackgroundDecoration() {
  return (
    <>
      <div className="pointer-events-none absolute -left-40 top-0 size-96 rounded-full bg-[var(--rose)]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-[var(--gold)]/15 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl" />
    </>
  );
}