"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { TimelineContentBlock } from "../../model/letter";

interface TimelineBlockProps {
  block: TimelineContentBlock;
}

export function TimelineBlock({
  block,
}: TimelineBlockProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section>
      <header className="mb-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--wine)]">
          Nuestra historia
        </p>

        <h3 className="font-romantic text-4xl font-semibold md:text-5xl">
          {block.title}
        </h3>

        {block.description && (
          <p className="mt-4 leading-7 text-black/60">
            {block.description}
          </p>
        )}
      </header>

      <div className="relative">
        <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[var(--wine)]/20 md:left-1/2" />

        <div className="space-y-12">
          {block.items.map((item, index) => {
            const showOnLeft = index % 2 === 0;

            return (
              <motion.article
                key={item.id}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: showOnLeft ? -25 : 25,
                      }
                }
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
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
                  <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                    <time className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]">
                      {item.date}
                    </time>

                    <h4 className="font-romantic mt-2 text-3xl font-semibold">
                      {item.title}
                    </h4>

                    <p className="mt-3 leading-7 text-black/60">
                      {item.description}
                    </p>

                    {item.image && (
                      <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 80vw, 320px"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute left-0 top-5 flex size-8 items-center justify-center rounded-full border-4 border-[var(--paper)] bg-[var(--wine)] text-white md:left-1/2 md:-translate-x-1/2">
                  <Heart
                    size={12}
                    fill="currentColor"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}