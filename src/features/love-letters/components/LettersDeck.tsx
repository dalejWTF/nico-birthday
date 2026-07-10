"use client";

import { useState } from "react";
import { CardStackSwiper } from "@/shared/ui/swiper/CardStackSwiper";

import type { LoveLetter } from "../model/letter";
import { LetterCover } from "./LetterCover";

interface LettersDeckProps {
  letters: readonly LoveLetter[];
  onOpenLetter: (letter: LoveLetter) => void;
}

export function LettersDeck({
  letters,
  onOpenLetter,
}: LettersDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (letters.length === 0) {
    return (
      <p className="text-center text-black/50">
        Todavía no existen cartas para mostrar.
      </p>
    );
  }

  return (
    <section className="flex w-full flex-col items-center">
      <div className="h-[510px] w-[340px] max-w-[90vw] sm:h-[560px] sm:w-[390px]">
        <CardStackSwiper
          items={letters}
          onIndexChange={setActiveIndex}
          renderItem={(letter) => (
            <LetterCover
              letter={letter}
              onOpen={() => onOpenLetter(letter)}
            />
          )}
        />
      </div>

      <footer className="mt-8 text-center">
        <p className="text-sm font-medium text-[var(--wine)]">
          Carta {activeIndex + 1} de {letters.length}
        </p>

        <p className="mt-2 text-xs text-black/45">
          Desliza hacia cualquier lado
        </p>
      </footer>
    </section>
  );
}