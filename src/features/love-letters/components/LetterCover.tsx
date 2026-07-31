"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

import type { LoveLetter } from "../model/letter";

interface LetterCoverProps {
  letter: LoveLetter;
  onOpen: () => void;
}

export function LetterCover({
  letter,
  onOpen,
}: LetterCoverProps) {
  return (
    <motion.button
      type="button"
      layoutId={`letter-${letter.id}`}
      onClick={onOpen}
      whileTap={{ scale: 0.985 }}
      aria-label={`Abrir carta: ${letter.title}`}
      className="group relative h-full w-full overflow-hidden rounded-[2rem] bg-[var(--paper)] text-left shadow-[0_24px_70px_rgba(75,35,45,0.22)]"
    >
      <Image
        src={letter.coverImage}
        alt={`Portada de ${letter.title}`}
        fill
        priority={letter.number === 1}
        sizes="(max-width: 640px) 90vw, 390px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

      <div className="absolute inset-x-0 bottom-0 p-7 text-white">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs backdrop-blur-md">
            Carta {letter.number}
          </span>

          <Heart size={21} strokeWidth={1.5} />
        </div>

        <p className="mb-2 text-xs uppercase tracking-[0.22em] text-white/70">
          {letter.date}
        </p>

        <h2 className="font-romantic text-4xl font-semibold leading-none">
          {letter.title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-white/75">
          {letter.subtitle}
        </p>

        <div className="mt-6 border-t border-white/20 pt-4 text-center text-xs uppercase tracking-[0.2em] text-white/80">
          Toca para abrir
        </div>
      </div>
    </motion.button>
  );
}