"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

interface ScrollRevealParagraphProps {
  children: string;
  containerRef: RefObject<HTMLDivElement | null>;
  emphasis?: boolean;
}

export function ScrollRevealParagraph({
  children,
  containerRef,
  emphasis = false,
}: ScrollRevealParagraphProps) {
  const paragraphRef =
    useRef<HTMLParagraphElement>(null);

  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: paragraphRef,
    offset: [
      "start 0.9",
      "center 0.45",
    ],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [0, 0.45, 1],
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [38, 0],
  );

  const filter = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [
      "blur(8px)",
      "blur(2px)",
      "blur(0px)",
    ],
  );

  return (
    <section className="flex min-h-[48dvh] items-center py-10">
      <motion.p
        ref={paragraphRef}
        style={
          reduceMotion
            ? undefined
            : {
                opacity,
                y,
                filter,
              }
        }
        className={
          emphasis
            ? "font-romantic text-3xl font-semibold leading-[1.45] text-[var(--wine)] md:text-5xl"
            : "font-romantic text-2xl leading-[1.65] text-[#4d353b] md:text-4xl"
        }
      >
        {children}
      </motion.p>
    </section>
  );
}