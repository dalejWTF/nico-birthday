"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { SecretLetterDialog } from "@/features/secret-letter/components/SecretLetterDialog";

import { loveLetters } from "../data/letters";
import type { LoveLetter } from "../model/letter";

import { LetterDialog } from "./LetterDialog";
import { LettersDeck } from "./LettersDeck";

export function LoveLettersExperience() {
  const [selectedLetter, setSelectedLetter] =
    useState<LoveLetter | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (selectedLetter) {
      document.body.style.overflow = "hidden";
    }

    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedLetter(null);
      }
    };

    window.addEventListener("keydown", closeWithEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeWithEscape);
    };
  }, [selectedLetter]);

  return (
    <>
      <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-10">
        <BackgroundDecoration />

        <header className="relative z-10 mb-8 max-w-xl text-center">
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--wine)]"
          >
            Un regalo para ti
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="font-romantic text-5xl font-semibold md:text-7xl"
          >
            Cartas de nuestra historia
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-4 text-sm leading-6 text-black/60 md:text-base"
          >
            Desliza para recorrer nuestros recuerdos y toca una
            carta para descubrir lo que guarda en su interior.
          </motion.p>
        </header>

        <LettersDeck
          letters={loveLetters}
          onOpenLetter={setSelectedLetter}
        />
      </main>

      <AnimatePresence mode="wait">
        {selectedLetter &&
          (selectedLetter.access === "public" ? (
            <LetterDialog
              key={selectedLetter.id}
              letter={selectedLetter}
              onClose={() =>
                setSelectedLetter(null)
              }
            />
          ) : (
            <SecretLetterDialog
              key={selectedLetter.id}
              letter={selectedLetter}
              onClose={() =>
                setSelectedLetter(null)
              }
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
    </>
  );
}