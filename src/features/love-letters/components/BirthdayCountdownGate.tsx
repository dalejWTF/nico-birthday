"use client";

import {
  type PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from "react";
import { motion } from "motion/react";

interface BirthdayCountdownGateProps
  extends PropsWithChildren {
  targetDate?: string;
  utcOffset?: string;
}

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function BirthdayCountdownGate({
  targetDate,
  utcOffset = "-05:00",
  children,
}: BirthdayCountdownGateProps) {
  /*
   * Convierte:
   * 2026-08-04
   *
   * En:
   * 2026-08-04T00:00:00-05:00
   *
   * De esta manera la página se habilita a medianoche
   * según el horario configurado.
   */
  const targetTimestamp = useMemo(() => {
    if (
      !targetDate ||
      !DATE_PATTERN.test(targetDate)
    ) {
      return null;
    }

    const timestamp = Date.parse(
      `${targetDate}T00:00:00${utcOffset}`,
    );

    if (Number.isNaN(timestamp)) {
      return null;
    }

    return timestamp;
  }, [targetDate, utcOffset]);

  const [remainingMilliseconds, setRemainingMilliseconds] =
    useState<number | null>(null);

  useEffect(() => {
    if (targetTimestamp === null) {
      return;
    }

    const updateCountdown = () => {
      const difference =
        targetTimestamp - Date.now();

      setRemainingMilliseconds(
        Math.max(difference, 0),
      );
    };

    // Realiza el primer cálculo inmediatamente.
    updateCountdown();

    const intervalId = window.setInterval(
      updateCountdown,
      1000,
    );

    return () => {
      window.clearInterval(intervalId);
    };
  }, [targetTimestamp]);

  /*
   * La variable no existe o tiene un formato incorrecto.
   */
  if (targetTimestamp === null) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-5">
        <div className="max-w-lg rounded-3xl bg-white/70 p-8 text-center shadow-xl backdrop-blur-md">
          <p className="font-romantic text-4xl text-[#302125]">
            Fecha no configurada
          </p>

          <p className="mt-4 text-sm leading-6 text-black/60">
            Configura la variable{" "}
            <code className="rounded bg-black/5 px-2 py-1">
              NEXT_PUBLIC_BIRTHDAY_DATE
            </code>{" "}
            utilizando el formato YYYY-MM-DD.
          </p>
        </div>
      </main>
    );
  }

  /*
   * Evita mostrar valores incorrectos durante la
   * hidratación inicial del componente.
   */
  if (remainingMilliseconds === null) {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <p className="animate-pulse text-sm text-black/50">
          Preparando una sorpresa...
        </p>
      </main>
    );
  }

  /*
   * Cuando el contador llega a cero se monta la página real.
   */
  if (remainingMilliseconds <= 0) {
    return <>{children}</>;
  }

  const countdown = getCountdown(
    remainingMilliseconds,
  );

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-10">
      <CountdownBackground />

      <motion.section
        initial={{
          opacity: 0,
          y: 24,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-3xl text-center"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--wine)]">
          ALGO ESPECIAL ESTÁ POR LLEGAR
        </p>

        <h1 className="font-romantic text-5xl font-semibold leading-[0.95] text-[#302125] sm:text-6xl md:text-7xl">
          Una sorpresa para ti
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-black/60 md:text-base">
          Todavía no puedes abrirla, pero cada
          segundo que pasa nos acerca un poquito
          más.
        </p>
        
        <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-black/60 md:text-base">
          Como ya sabía que te ganaría las ganas, 
          puse este control para que no la veas 
          antes de tiempo amorcito.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <CountdownUnit
            value={countdown.days}
            label="Días"
          />

          <CountdownUnit
            value={countdown.hours}
            label="Horas"
          />

          <CountdownUnit
            value={countdown.minutes}
            label="Minutos"
          />

          <CountdownUnit
            value={countdown.seconds}
            label="Segundos"
          />
        </div>

        <time
          dateTime={`${targetDate}T00:00:00${utcOffset}`}
          className="mt-8 block text-xs uppercase tracking-[0.2em] text-black/40"
        >
          Disponible el{" "}
          {formatBirthdayDate(targetTimestamp)}
        </time>
      </motion.section>
    </main>
  );
}

interface CountdownUnitProps {
  value: number;
  label: string;
}

function CountdownUnit({
  value,
  label,
}: CountdownUnitProps) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/55 px-3 py-6 shadow-lg backdrop-blur-xl">
      <motion.span
        key={value}
        initial={{
          opacity: 0,
          y: 8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="block text-4xl font-semibold tabular-nums text-[#302125] sm:text-5xl"
      >
        {String(value).padStart(2, "0")}
      </motion.span>

      <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.25em] text-black/45">
        {label}
      </span>
    </div>
  );
}

function getCountdown(
  remainingMilliseconds: number,
): Countdown {
  const totalSeconds = Math.floor(
    remainingMilliseconds / 1000,
  );

  return {
    days: Math.floor(totalSeconds / 86_400),

    hours: Math.floor(
      (totalSeconds % 86_400) / 3_600,
    ),

    minutes: Math.floor(
      (totalSeconds % 3_600) / 60,
    ),

    seconds: totalSeconds % 60,
  };
}

function formatBirthdayDate(
  timestamp: number,
): string {
  return new Intl.DateTimeFormat("es-EC", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Guayaquil",
  }).format(timestamp);
}

function CountdownBackground() {
  return (
    <>
      <div className="pointer-events-none absolute -left-40 top-0 size-96 rounded-full bg-[var(--rose)]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-[var(--gold)]/15 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl" />
    </>
  );
}