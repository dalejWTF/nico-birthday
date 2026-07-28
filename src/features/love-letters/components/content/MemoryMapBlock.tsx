"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin, X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type {
  MemoryMapContentBlock,
  MemoryPoint,
} from "../../model/letter";

interface MemoryMapBlockProps {
  block: MemoryMapContentBlock;
}

export function MemoryMapBlock({ block }: MemoryMapBlockProps) {
  const reduceMotion = useReducedMotion();
  const [selectedMemory, setSelectedMemory] =
    useState<MemoryPoint | null>(null);

  useEffect(() => {
    if (!selectedMemory) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedMemory(null);
      }
    }

    window.addEventListener("keydown", closeWithEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeWithEscape);
    };
  }, [selectedMemory]);

  return (
    <>
      <section className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-sm md:p-10">
        <header className="mx-auto max-w-2xl text-center">
          <MapPin className="mx-auto text-[var(--wine)]" size={28} />

          <h3 className="font-romantic mt-3 text-4xl font-semibold">
            {block.title}
          </h3>

          {block.description && (
            <p className="mt-3 leading-7 text-black/60">
              {block.description}
            </p>
          )}
        </header>

        <div className="relative mx-auto mt-10 max-w-4xl">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[var(--wine)]/20 md:left-1/2" />

          <div className="space-y-10">
            {block.memories.map((memory, index) => {
              const showOnLeft = index % 2 === 0;
              const imageSrc = memory.image;

              return (
                <motion.article
                  key={memory.id}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: showOnLeft ? -24 : 24,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  className="relative grid pl-12 md:grid-cols-2 md:pl-0"
                >
                  <div
                    className={
                      showOnLeft
                        ? "md:col-start-1 md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }
                  >
                    <div className="overflow-hidden rounded-3xl border border-black/5 bg-[var(--paper)]/60">
                      {imageSrc && (
                        <button
                          type="button"
                          onClick={() => setSelectedMemory(memory)}
                          className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden"
                          aria-label={`Ampliar recuerdo de ${memory.title}`}
                        >
                          <Image
                            src={imageSrc}
                            alt={memory.title}
                            fill
                            sizes="(max-width: 768px) 82vw, 380px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />

                          <span className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-[var(--wine)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                            <ZoomIn size={18} />
                          </span>
                        </button>
                      )}

                      <div className="p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]">
                          {memory.date}
                        </p>

                        <h4 className="font-romantic mt-2 text-3xl font-semibold">
                          {memory.title}
                        </h4>

                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-black/45">
                          <MapPin size={15} />
                          {memory.place}
                        </p>

                        <p className="mt-3 leading-7 text-black/60">
                          {memory.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-0 top-5 flex size-8 items-center justify-center rounded-full border-4 border-[var(--paper)] bg-[var(--wine)] text-white md:left-1/2 md:-translate-x-1/2">
                    <MapPin size={13} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMemory?.image && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Recuerdo ampliado: ${selectedMemory.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedMemory(null)}
              aria-label="Cerrar recuerdo"
              className="absolute right-4 top-4 z-20 flex size-12 items-center justify-center rounded-full bg-white text-black shadow-lg md:right-8 md:top-8"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.92,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative h-[82vh] w-full max-w-6xl overflow-hidden rounded-3xl"
            >
              <Image
                src={selectedMemory.image}
                alt={selectedMemory.title}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
