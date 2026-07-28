"use client";

import type { ReactNode } from "react";
import {
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

export type EnvelopeStage =
  | "closed"
  | "opening"
  | "opened";

interface EnvelopeSceneProps {
  isOpen: boolean;
  onOpen: () => void;
  onStageChange?: (
    stage: EnvelopeStage,
  ) => void;
  children: ReactNode;
}

const OPENING_DURATION_MS = 1_100;

export function EnvelopeScene({
  isOpen,
  onOpen,
  onStageChange,
  children,
}: EnvelopeSceneProps) {
  const [stage, setStage] =
    useState<EnvelopeStage>("closed");

  const reduceMotion = Boolean(
    useReducedMotion(),
  );

  const confettiTimerRef =
    useRef<number | null>(null);

  const confettiScheduledRef =
    useRef(false);

  const confettiEnabled =
    process.env
      .NEXT_PUBLIC_ENABLE_CONFETTI !==
    "false";

  /*
   * Notifica al componente padre el estado
   * actual del sobre.
   */
  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  /*
   * Controla la secuencia:
   *
   * closed -> opening -> opened
   */
  useEffect(() => {
    if (!isOpen) {
      setStage("closed");
      return;
    }

    setStage("opening");

    const duration = reduceMotion
      ? 120
      : OPENING_DURATION_MS;

    const timer = window.setTimeout(() => {
      setStage("opened");
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen, reduceMotion]);

  /*
   * Limpia el temporizador del confeti cuando
   * se desmonta el componente.
   */
  useEffect(() => {
    return () => {
      if (confettiTimerRef.current !== null) {
        window.clearTimeout(
          confettiTimerRef.current,
        );
      }
    };
  }, []);

  /*
   * Esta función solamente se ejecuta después
   * de una pulsación real sobre el sobre.
   */
  function handleUserOpen() {
    if (stage !== "closed") {
      return;
    }

    onOpen();

    if (
      !confettiEnabled ||
      reduceMotion ||
      confettiScheduledRef.current
    ) {
      return;
    }

    confettiScheduledRef.current = true;

    /*
     * Espera a que termine la animación del
     * sobre antes de mostrar el confeti.
     */
    confettiTimerRef.current =
      window.setTimeout(() => {
        launchBirthdayConfetti();
      }, OPENING_DURATION_MS + 150);
  }

  return (
    <section className="relative flex min-h-[360px] w-full items-center justify-center">
      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          <motion.div
            key="envelope"
            initial={{
              opacity: 0,
              y: 28,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -30,
              scale: 0.92,
              filter: reduceMotion
                ? "blur(0px)"
                : "blur(6px)",
            }}
            transition={{
              duration: reduceMotion
                ? 0.1
                : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex w-full justify-center"
          >
            <EnvelopeArtwork
              stage={stage}
              onOpen={handleUserOpen}
              reduceMotion={reduceMotion}
            />
          </motion.div>
        ) : (
          <motion.div
            key="letters-deck"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 45,
              scale: reduceMotion
                ? 1
                : 0.95,
              filter: reduceMotion
                ? "blur(0px)"
                : "blur(8px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: reduceMotion
                ? 0.1
                : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex w-full justify-center"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface EnvelopeArtworkProps {
  stage: Exclude<
    EnvelopeStage,
    "opened"
  >;
  onOpen: () => void;
  reduceMotion: boolean;
}

function EnvelopeArtwork({
  stage,
  onOpen,
  reduceMotion,
}: EnvelopeArtworkProps) {
  const [isHovered, setIsHovered] =
    useState(false);

  const [isFocused, setIsFocused] =
    useState(false);

  const isOpening =
    stage === "opening";

  /*
   * Se agita mientras:
   *
   * - No se está abriendo.
   * - El usuario no tiene activado reducir movimiento.
   * - No existe hover.
   * - No tiene foco de teclado.
   */
  const shouldShake =
    !isOpening &&
    !reduceMotion &&
    !isHovered &&
    !isFocused;

  function handleOpen() {
    if (isOpening) {
      return;
    }

    onOpen();
  }

  return (
    <div
      className="
        relative
        flex
        h-[340px]
        w-[380px]
        max-w-[94vw]
        items-center
        justify-center
      "
    >
      {/* Resplandor trasero */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          isOpening
            ? {
                opacity: [
                  0.15,
                  0.85,
                  0,
                ],
                scale: [
                  0.8,
                  1.3,
                  1.8,
                ],
              }
            : shouldShake
              ? {
                  opacity: [
                    0.12,
                    0.38,
                    0.12,
                  ],
                  scale: [
                    0.92,
                    1.08,
                    0.92,
                  ],
                }
              : {
                  opacity: 0.16,
                  scale: 1,
                }
        }
        transition={
          isOpening
            ? {
                duration: reduceMotion
                  ? 0.1
                  : 0.9,
                ease: "easeOut",
              }
            : shouldShake
              ? {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : {
                  duration: 0.25,
                }
        }
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          size-[320px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(239,212,193,0.48)_40%,transparent_72%)]
          blur-xl
        "
      />

      {/* Sombra inferior */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          isOpening
            ? {
                opacity: 0,
                scaleX: 0.5,
                filter: "blur(32px)",
              }
            : shouldShake
              ? {
                  opacity: [
                    0.2,
                    0.3,
                    0.2,
                  ],
                  scaleX: [
                    0.94,
                    1.05,
                    0.94,
                  ],
                  filter: "blur(20px)",
                }
              : {
                  opacity: 0.25,
                  scaleX: 1,
                  filter: "blur(20px)",
                }
        }
        transition={
          isOpening
            ? {
                duration: 0.5,
              }
            : shouldShake
              ? {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : {
                  duration: 0.25,
                }
        }
        className="
          pointer-events-none
          absolute
          bottom-7
          left-1/2
          h-10
          w-[70%]
          -translate-x-1/2
          rounded-full
          bg-[#4d302a]
        "
      />

      {/*
       * Este contenedor controla únicamente
       * la agitación y la salida.
       */}
      <motion.div
        initial={false}
        animate={
          isOpening
            ? {
                opacity: [
                  1,
                  1,
                  0,
                ],
                scale: [
                  1,
                  1.1,
                  0.78,
                ],
                y: [
                  0,
                  -15,
                  -55,
                ],
                rotate: [
                  0,
                  1,
                  -6,
                ],
                x: 0,
              }
            : shouldShake
              ? {
                  x: [
                    0,
                    -9,
                    9,
                    -7,
                    7,
                    -4,
                    4,
                    0,
                  ],
                  rotate: [
                    0,
                    -3,
                    3,
                    -2.3,
                    2.3,
                    -1,
                    1,
                    0,
                  ],
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }
              : {
                  x: 0,
                  rotate: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }
        }
        transition={
          isOpening
            ? {
                duration: reduceMotion
                  ? 0.1
                  : 0.95,
                times: [0, 0.45, 1],
                ease: [
                  0.22,
                  1,
                  0.36,
                  1,
                ],
              }
            : shouldShake
              ? {
                  duration: 0.72,
                  repeat: Infinity,
                  repeatDelay: 0.85,
                  ease: "easeInOut",
                }
              : {
                  duration: 0.2,
                  ease: "easeOut",
                }
        }
        className="relative z-10"
      >
        {/*
         * Este botón controla únicamente
         * hover, foco y pulsación.
         */}
        <motion.button
          type="button"
          onClick={handleOpen}
          onHoverStart={() => {
            setIsHovered(true);
          }}
          onHoverEnd={() => {
            setIsHovered(false);
          }}
          onFocus={() => {
            setIsFocused(true);
          }}
          onBlur={() => {
            setIsFocused(false);
          }}
          disabled={isOpening}
          aria-label="Abrir sobre con las cartas"
          aria-busy={isOpening}
          whileHover={
            !isOpening && !reduceMotion
              ? {
                  scale: 1.055,
                  y: -8,
                }
              : undefined
          }
          whileTap={
            !isOpening && !reduceMotion
              ? {
                  scale: 0.94,
                  rotate: -1,
                }
              : undefined
          }
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="
            relative
            touch-manipulation
            border-0
            bg-transparent
            p-0
            outline-none
            focus-visible:rounded-[2rem]
            focus-visible:ring-4
            focus-visible:ring-[var(--wine)]/20
            disabled:cursor-default
          "
        >
          <Image
            src="/sobre.webp"
            alt="Sobre cerrado"
            width={720}
            height={620}
            priority
            draggable={false}
            className="
              h-auto
              w-[340px]
              max-w-[88vw]
              select-none
              object-contain
              drop-shadow-[0_24px_30px_rgba(72,42,33,0.22)]
            "
          />
        </motion.button>
      </motion.div>

      {/* Texto inferior */}
      <motion.p
        initial={false}
        animate={
          isOpening
            ? {
                opacity: 0,
                y: 8,
              }
            : isHovered || isFocused
              ? {
                  opacity: 0.9,
                  y: 0,
                }
              : {
                  opacity: [
                    0.45,
                    1,
                    0.45,
                  ],
                  y: [
                    0,
                    -3,
                    0,
                  ],
                }
        }
        transition={
          isHovered || isFocused
            ? {
                duration: 0.2,
              }
            : {
                duration: 1.7,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          z-20
          -translate-x-1/2
          whitespace-nowrap
          text-xs
          font-semibold
          uppercase
          tracking-[0.25em]
          text-[var(--wine)]
        "
      >
        {isHovered || isFocused
          ? "Ábreme"
          : "Pulsa para abrir"}
      </motion.p>
    </div>
  );
}

function launchBirthdayConfetti() {
  const colors = [
    "#7a3346",
    "#a8526a",
    "#c79a62",
    "#d9a5af",
    "#ead7c4",
    "#fffaf3",
  ];

  const baseOptions = {
    colors,
    zIndex: 100,
    disableForReducedMotion: true,
    ticks: 280,
    gravity: 0.85,
    decay: 0.92,
    scalar: 1,
  };

  void confetti({
    ...baseOptions,
    particleCount: 90,
    spread: 82,
    startVelocity: 42,
    angle: 62,
    origin: {
      x: 0.12,
      y: 0.72,
    },
  });

  void confetti({
    ...baseOptions,
    particleCount: 90,
    spread: 82,
    startVelocity: 42,
    angle: 118,
    origin: {
      x: 0.88,
      y: 0.72,
    },
  });

  window.setTimeout(() => {
    void confetti({
      ...baseOptions,
      particleCount: 75,
      spread: 115,
      startVelocity: 35,
      origin: {
        x: 0.5,
        y: 0.42,
      },
    });
  }, 180);

  window.setTimeout(() => {
    void confetti({
      ...baseOptions,
      particleCount: 60,
      spread: 125,
      startVelocity: 22,
      gravity: 0.7,
      origin: {
        x: 0.5,
        y: 0.08,
      },
    });
  }, 400);
}