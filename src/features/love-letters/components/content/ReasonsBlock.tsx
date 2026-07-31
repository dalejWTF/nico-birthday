"use client";

import { useState } from "react";
import { Heart, Lock, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { ReasonsContentBlock } from "../../model/letter";

interface ReasonsBlockProps {
  block: ReasonsContentBlock;
}

export function ReasonsBlock({ block }: ReasonsBlockProps) {
  const reduceMotion = useReducedMotion();
  const [revealedCount, setRevealedCount] = useState(0);

  const completed = revealedCount === block.reasons.length;

  function revealReason(index: number) {
    if (index !== revealedCount) {
      return;
    }

    setRevealedCount((current) =>
      Math.min(current + 1, block.reasons.length),
    );
  }

  return (
    <section className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-sm md:p-9">
      <header className="mx-auto max-w-2xl text-center">
        <Sparkles className="mx-auto text-[var(--wine)]" size={28} />

        <h3 className="font-romantic mt-3 text-4xl font-semibold">
          {block.title}
        </h3>

        {block.description && (
          <p className="mt-3 leading-7 text-black/60">
            {block.description}
          </p>
        )}

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--wine)]">
          {revealedCount} de {block.reasons.length} descubiertas
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {block.reasons.map((reason, index) => {
          const revealed = index < revealedCount;
          const available = index === revealedCount;
          const locked = index > revealedCount;

          return (
            <motion.button
              key={reason.id}
              type="button"
              disabled={locked || revealed}
              onClick={() => revealReason(index)}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 18,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                delay: index * 0.05,
              }}
              className={`
                relative
                min-h-36
                overflow-hidden
                rounded-3xl
                border
                p-5
                text-left
                transition-all
                focus-visible:outline-none
                focus-visible:ring-4
                focus-visible:ring-[var(--wine)]/15
                ${
                  revealed
                    ? "border-[var(--wine)]/15 bg-[var(--wine)]/[0.04]"
                    : available
                      ? "cursor-pointer border-[var(--wine)]/20 bg-[var(--paper)] hover:-translate-y-1 hover:shadow-md"
                      : "cursor-not-allowed border-black/5 bg-black/[0.02]"
                }
              `}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]">
                  Razón {index + 1}
                </span>

                {revealed ? (
                  <Heart
                    size={18}
                    fill="currentColor"
                    className="text-[var(--wine)]"
                  />
                ) : locked ? (
                  <Lock size={17} className="text-black/25" />
                ) : (
                  <Sparkles size={18} className="text-[var(--wine)]" />
                )}
              </div>

              <div className="mt-5">
                {revealed ? (
                  <motion.p
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            scale: 0.96,
                          }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    className="font-romantic text-2xl leading-snug text-black/80"
                  >
                    {reason.text}
                  </motion.p>
                ) : (
                  <p className="text-sm font-medium text-black/40">
                    {available
                      ? "Toca para descubrirla"
                      : "Descubre primero la razón anterior"}
                  </p>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-8 text-center"
          >
            {block.completionMessage && (
              <p className="font-romantic text-3xl text-[var(--wine)]">
                {block.completionMessage}
              </p>
            )}

            <button
              type="button"
              onClick={() => setRevealedCount(0)}
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-black/45 transition-colors hover:text-[var(--wine)]"
            >
              <RotateCcw size={14} />
              Volver a descubrir
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
