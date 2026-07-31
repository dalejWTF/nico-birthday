"use client";

import { HeartHandshake, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { PromisesContentBlock } from "../../model/letter";

interface PromisesBlockProps {
  block: PromisesContentBlock;
}

export function PromisesBlock({ block }: PromisesBlockProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[var(--wine)] px-6 py-10 text-white shadow-xl md:px-10 md:py-14">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_42%)]"
      />

      <div className="relative mx-auto max-w-4xl">
        <header className="mx-auto max-w-2xl text-center">
          <HeartHandshake className="mx-auto" size={34} />

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/65">
            Todo lo que todavía nos espera
          </p>

          <h3 className="font-romantic mt-3 text-4xl font-semibold md:text-5xl">
            {block.title}
          </h3>

          {block.description && (
            <p className="mt-4 leading-7 text-white/70">
              {block.description}
            </p>
          )}
        </header>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {block.promises.map((promise, index) => (
            <motion.article
              key={promise.id}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 24,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
                amount: 0.35,
              }}
              className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
            >
              <Sparkles size={19} className="text-white/80" />

              <h4 className="font-romantic mt-5 text-3xl font-semibold">
                {promise.title}
              </h4>

              <p className="mt-3 leading-7 text-white/70">
                {promise.description}
              </p>
            </motion.article>
          ))}
        </div>

        {block.closingMessage && (
          <motion.p
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.96,
                  }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            className="font-romantic mx-auto mt-10 max-w-2xl text-center text-3xl"
          >
            {block.closingMessage}
          </motion.p>
        )}
      </div>
    </section>
  );
}
