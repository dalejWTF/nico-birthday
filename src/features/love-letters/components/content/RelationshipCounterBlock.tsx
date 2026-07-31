"use client";

import { useEffect, useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { RelationshipCounterContentBlock } from "../../model/letter";

interface RelationshipCounterBlockProps {
  block: RelationshipCounterContentBlock;
}

interface ElapsedTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const EMPTY_TIME: ElapsedTime = {
  years: 0,
  months: 0,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

function calculateElapsedTime(startDate: Date, currentDate: Date): ElapsedTime {
  if (
    Number.isNaN(startDate.getTime()) ||
    currentDate.getTime() < startDate.getTime()
  ) {
    return EMPTY_TIME;
  }

  const cursor = new Date(startDate);

  let years = currentDate.getFullYear() - startDate.getFullYear();
  cursor.setFullYear(startDate.getFullYear() + years);

  if (cursor > currentDate) {
    years -= 1;
    cursor.setFullYear(startDate.getFullYear() + years);
  }

  let months =
    (currentDate.getFullYear() - cursor.getFullYear()) * 12 +
    currentDate.getMonth() -
    cursor.getMonth();

  const monthCursor = new Date(cursor);
  monthCursor.setMonth(cursor.getMonth() + months);

  if (monthCursor > currentDate) {
    months -= 1;
    monthCursor.setMonth(monthCursor.getMonth() - 1);
  }

  const remainingMilliseconds =
    currentDate.getTime() - monthCursor.getTime();

  const totalSeconds = Math.floor(remainingMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function RelationshipCounterBlock({
  block,
}: RelationshipCounterBlockProps) {
  const reduceMotion = useReducedMotion();
  const startDate = useMemo(() => new Date(block.startDate), [block.startDate]);

  const [elapsed, setElapsed] = useState<ElapsedTime>(EMPTY_TIME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateCounter = () => {
      setElapsed(calculateElapsedTime(startDate, new Date()));
    };

    updateCounter();

    const timer = window.setInterval(updateCounter, 1_000);

    return () => {
      window.clearInterval(timer);
    };
  }, [startDate]);

  const values = [
    { label: "Años", value: elapsed.years },
    { label: "Meses", value: elapsed.months },
    { label: "Días", value: elapsed.days },
    { label: "Horas", value: elapsed.hours },
    { label: "Minutos", value: elapsed.minutes },
    { label: "Segundos", value: elapsed.seconds },
  ];

  return (
    <section className="overflow-hidden rounded-[2rem] border border-[var(--wine)]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm md:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[var(--wine)] text-white shadow-lg"
        >
          <Heart size={22} fill="currentColor" />
        </motion.div>

        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--wine)]">
          Nuestra historia lleva
        </p>

        <h3 className="font-romantic mt-3 text-4xl font-semibold md:text-5xl">
          {block.title ?? "El tiempo más bonito"}
        </h3>

        {block.description && (
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-black/60">
            {block.description}
          </p>
        )}

        <div
          aria-live="polite"
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6"
        >
          {values.map((item, index) => (
            <motion.div
              key={item.label}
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
              transition={{
                delay: index * 0.06,
              }}
              viewport={{
                once: true,
                amount: 0.4,
              }}
              className="rounded-2xl border border-black/5 bg-[var(--paper)]/70 px-3 py-4"
            >
              <strong className="block text-2xl font-semibold tabular-nums text-[var(--wine)]">
                {mounted ? String(item.value).padStart(2, "0") : "00"}
              </strong>

              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-black/45">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {block.finalPhrase && (
          <p className="font-romantic mt-8 text-2xl text-[var(--wine)]">
            {block.finalPhrase}
          </p>
        )}
      </div>
    </section>
  );
}
