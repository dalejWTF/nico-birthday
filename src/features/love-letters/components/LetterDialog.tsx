"use client";

import Image from "next/image";
import { CalendarDays, Heart, X } from "lucide-react";
import { motion } from "motion/react";

import type { PublicLoveLetter } from "../model/letter";
import { LetterContentRenderer } from "./LetterContentRenderer";

interface LetterDialogProps {
  letter: PublicLoveLetter;
  onClose: () => void;
}

export function LetterDialog({
  letter,
  onClose,
}: LetterDialogProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        layoutId={`letter-${letter.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`letter-title-${letter.id}`}
        onClick={(event) => event.stopPropagation()}
        className="relative mx-auto min-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[var(--paper)] shadow-2xl sm:min-h-0"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar carta"
          className="fixed right-6 top-6 z-30 flex size-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur-md sm:absolute"
        >
          <X size={21} />
        </button>

        <div className="relative h-[42dvh] min-h-[330px]">
          <Image
            src={letter.coverImage}
            alt={`Recuerdo de ${letter.title}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-12">
            <div className="mb-4 flex items-center gap-2 text-sm text-white/75">
              <CalendarDays size={17} />
              <span>{letter.date}</span>
            </div>

            <h2
              id={`letter-title-${letter.id}`}
              className="font-romantic max-w-2xl text-5xl font-semibold leading-none md:text-7xl"
            >
              {letter.title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 md:text-base">
              {letter.subtitle}
            </p>
          </div>
        </div>

        <div className="px-6 py-10 md:px-14 md:py-14">
          <p className="font-romantic text-3xl leading-10 text-[var(--wine)] md:text-4xl md:leading-[1.25]">
            {letter.introduction}
          </p>

          <div className="my-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-[var(--wine)]/15" />

            <Heart
              size={19}
              className="text-[var(--wine)]"
              strokeWidth={1.5}
            />

            <div className="h-px flex-1 bg-[var(--wine)]/15" />
          </div>

          <LetterContentRenderer blocks={letter.content} />

          {letter.finalPhrase && (
            <blockquote className="my-12 border-y border-[var(--wine)]/15 py-10 text-center">
              <Heart
                size={24}
                className="mx-auto mb-5 text-[var(--wine)]"
                fill="currentColor"
                strokeWidth={1}
              />

              <p className="font-romantic text-3xl font-semibold leading-10 text-[var(--wine)] md:text-4xl">
                “{letter.finalPhrase}”
              </p>
            </blockquote>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[var(--wine)] px-7 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
            >
              Guardar nuevamente la carta
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}