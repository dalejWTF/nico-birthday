"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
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
  onStageChange?: (stage: EnvelopeStage) => void;
  children: ReactNode;
}

const OPENING_DURATION_MS = 1_100;

/**
 * Evita que React Strict Mode muestre dos veces
 * el confeti inicial durante el desarrollo.
 */
let birthdayConfettiShown = false;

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

  const confettiEnabled =
    process.env.NEXT_PUBLIC_ENABLE_CONFETTI !==
    "false";

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  /**
   * Confeti inicial después de que el sobre
   * termina su animación de entrada.
   */
  useEffect(() => {
    if (
      !confettiEnabled ||
      reduceMotion ||
      birthdayConfettiShown
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (birthdayConfettiShown) {
        return;
      }

      birthdayConfettiShown = true;
      launchBirthdayConfetti();
    }, 850);

    return () => {
      window.clearTimeout(timer);
    };
  }, [confettiEnabled, reduceMotion]);

  /**
   * Secuencia de apertura del sobre.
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

  return (
    <section className="relative flex min-h-[360px] w-full items-center justify-center">
      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          <motion.div
            key="envelope"
            initial={{
              opacity: 0,
              y: 24,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -24,
              scale: 0.94,
              filter: reduceMotion
                ? "blur(0px)"
                : "blur(5px)",
            }}
            transition={{
              duration: reduceMotion
                ? 0.1
                : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex w-full justify-center"
          >
            <EnvelopeArtwork
              stage={stage}
              onOpen={onOpen}
              reduceMotion={reduceMotion}
            />
          </motion.div>
        ) : (
          <motion.div
            key="letters-deck"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 45,
              scale: reduceMotion ? 1 : 0.95,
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
                : 0.65,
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
  stage: Exclude<EnvelopeStage, "opened">;
  onOpen: () => void;
  reduceMotion: boolean;
}

function EnvelopeArtwork({
  stage,
  onOpen,
  reduceMotion,
}: EnvelopeArtworkProps) {
  const isOpening = stage === "opening";

  function handleOpen() {
    if (!isOpening) {
      onOpen();
    }
  }

  return (
    <motion.button
      type="button"
      onClick={handleOpen}
      disabled={isOpening}
      aria-label="Abrir sobre con las cartas"
      aria-busy={isOpening}
      whileHover={
        !isOpening && !reduceMotion
          ? {
              y: -5,
              scale: 1.01,
            }
          : undefined
      }
      whileTap={
        !isOpening && !reduceMotion
          ? {
              scale: 0.98,
            }
          : undefined
      }
      className="
        relative
        h-[310px]
        w-[360px]
        max-w-[94vw]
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
      {/* Destello durante la apertura */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          isOpening
            ? {
                opacity: [0, 0.65, 0],
                scale: [0.75, 1.25, 1.6],
              }
            : {
                opacity: 0,
                scale: 0.75,
              }
        }
        transition={{
          duration: reduceMotion ? 0.1 : 0.85,
          times: [0, 0.5, 1],
          ease: "easeOut",
        }}
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          z-0
          size-[320px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(239,212,193,0.42)_40%,transparent_72%)]
          blur-xl
        "
      />

      {/* Sombra inferior: shadow off */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          isOpening
            ? {
                opacity: 0,
                scaleX: 0.58,
                scaleY: 0.6,
                filter: "blur(34px)",
              }
            : {
                opacity: 0.22,
                scaleX: 1,
                scaleY: 1,
                filter: "blur(20px)",
              }
        }
        transition={{
          duration: reduceMotion ? 0.1 : 0.58,
          ease: "easeOut",
        }}
        className="
          pointer-events-none
          absolute
          bottom-2
          left-1/2
          z-0
          h-10
          w-[76%]
          -translate-x-1/2
          rounded-full
          bg-[#4d302a]
        "
      />

      {/* Conjunto completo del sobre */}
      <motion.div
        initial={false}
        animate={
          isOpening
            ? {
                y: -8,
                scale: 0.98,
              }
            : {
                y: 0,
                scale: 1,
              }
        }
        transition={{
          duration: reduceMotion ? 0.1 : 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-10"
      >
        {/* Cuerpo rectangular base */}
        <motion.div
          initial={false}
          animate={
            isOpening
              ? {
                  opacity: [1, 1, 0],
                  y: [0, 0, 12],
                  scale: [1, 1, 0.97],
                  boxShadow:
                    "0 0 0 rgba(72,42,33,0)",
                }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  boxShadow:
                    "0 24px 65px rgba(72,42,33,0.17)",
                }
          }
          transition={{
            duration: reduceMotion ? 0.1 : 1,
            times: [0, 0.7, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            bottom-0
            left-1/2
            z-20
            h-[172px]
            w-[320px]
            -translate-x-1/2
            overflow-hidden
            rounded-[1.8rem]
            border
            border-[#d8bfaa]
            bg-[#ead7c4]
          "
        >
          {/* Iluminación del papel */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0.03))]
            "
          />

          {/* Textura de papel */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              opacity-20
              [background-image:radial-gradient(rgba(105,73,55,0.16)_0.7px,transparent_0.7px)]
              [background-size:12px_12px]
            "
          />
        </motion.div>

        {/* Solapa posterior */}
        <motion.div
          initial={false}
          animate={
            isOpening
              ? {
                  rotateX: -170,
                  opacity: [1, 1, 0],
                }
              : {
                  rotateX: 0,
                  opacity: 1,
                }
          }
          transition={{
            duration: reduceMotion ? 0.1 : 0.82,
            times: [0, 0.7, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformPerspective: 1_200,
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
          className="
            absolute
            bottom-[50px]
            left-1/2
            z-30
            h-[124px]
            w-[320px]
            -translate-x-1/2
            origin-top
          "
        >
          <svg
            viewBox="0 0 320 124"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="
              h-full
              w-full
              overflow-visible
              drop-shadow-[0_3px_7px_rgba(72,42,33,0.05)]
            "
          >
            <defs>
              <linearGradient
                id="envelope-flap-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#f3e4d6"
                />

                <stop
                  offset="100%"
                  stopColor="#ead5c2"
                />
              </linearGradient>
            </defs>

            <path
              d="
                M 24 0
                H 296
                Q 320 0 320 24
                L 320 44
                L 160 124
                L 0 44
                L 0 24
                Q 0 0 24 0
                Z
              "
              fill="url(#envelope-flap-gradient)"
              stroke="#d8bfaa"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            <path
              d="
                M 25 2
                H 295
                Q 316 2 317 23
              "
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/*
         * Bolsillo frontal.
         *
         * Es hermano de la solapa y utiliza z-[35],
         * por lo que cubre la parte inferior de esta.
         */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            isOpening
              ? {
                  opacity: [1, 1, 0],
                  y: [0, 0, 10],
                  scale: [1, 1, 0.98],
                }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }
          }
          transition={{
            duration: reduceMotion ? 0.1 : 1,
            times: [0, 0.7, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            pointer-events-none
            absolute
            bottom-0
            left-1/2
            z-[35]
            h-[172px]
            w-[320px]
            -translate-x-1/2
            overflow-hidden
            rounded-[1.8rem]
          "
        >
          <div
            className="absolute inset-0 bg-[#dfc8b1]"
            style={{
              clipPath:
                "polygon(0% 100%, 0% 0%, 50% 60%, 100% 0%, 100% 100%)",
            }}
          />

          <div
            className="absolute inset-0 opacity-25"
            style={{
              clipPath:
                "polygon(0% 100%, 0% 0%, 50% 60%, 100% 0%, 100% 100%)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0))",
            }}
          />
        </motion.div>

        {/* Sello DN centrado en el cuerpo del sobre */}
        <motion.div
          initial={false}
          animate={
            isOpening
              ? {
                  scale: 0.65,
                  opacity: 0,
                  y: -16,
                  rotate: -8,
                }
              : {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                }
          }
          transition={{
            duration: reduceMotion ? 0.1 : 0.34,
            ease: "easeOut",
          }}
          className="
            absolute
            bottom-[54px]
            left-1/2
            z-50
            -translate-x-1/2
          "
        >
          <motion.div
            animate={
              !isOpening && !reduceMotion
                ? {
                    scale: [1, 1.045, 1],
                  }
                : undefined
            }
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              flex
              size-16
              items-center
              justify-center
              rounded-full
              border-[3px]
              border-[#f3e3d4]
              bg-[#7a2e48]
              text-white
              shadow-[0_10px_25px_rgba(122,46,72,0.34)]
            "
          >
            <span className="font-romantic text-xl font-semibold tracking-[0.08em]">
              DN
            </span>
          </motion.div>
        </motion.div>

        {/* Subtítulo inferior */}
        <motion.p
          initial={false}
          animate={
            isOpening
              ? {
                  opacity: 0,
                  y: 8,
                }
              : {
                  opacity: 1,
                  y: 0,
                }
          }
          transition={{
            duration: reduceMotion ? 0.1 : 0.3,
          }}
          className="
            pointer-events-none
            absolute
            bottom-[18px]
            left-1/2
            z-50
            w-[250px]
            -translate-x-1/2
            text-center
            text-[10px]
            font-medium
            uppercase
            tracking-[0.34em]
            text-[#856b5d]
          "
        >
          04 de agosto de 2026
        </motion.p>
      </motion.div>
    </motion.button>
  );
}

/**
 * Confeti más abundante, dividido en varias ráfagas
 * para cubrir tanto los laterales como la parte superior.
 */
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

  // Ráfaga izquierda
  void confetti({
    ...baseOptions,
    particleCount: 100,
    spread: 82,
    startVelocity: 42,
    angle: 62,
    origin: {
      x: 0.12,
      y: 0.72,
    },
  });

  // Ráfaga derecha
  void confetti({
    ...baseOptions,
    particleCount: 100,
    spread: 82,
    startVelocity: 42,
    angle: 118,
    origin: {
      x: 0.88,
      y: 0.72,
    },
  });

  // Explosión central
  window.setTimeout(() => {
    void confetti({
      ...baseOptions,
      particleCount: 85,
      spread: 115,
      startVelocity: 35,
      origin: {
        x: 0.5,
        y: 0.42,
      },
    });
  }, 160);

  // Lluvia superior
  window.setTimeout(() => {
    void confetti({
      ...baseOptions,
      particleCount: 75,
      spread: 125,
      startVelocity: 22,
      gravity: 0.7,
      origin: {
        x: 0.5,
        y: 0.08,
      },
    });
  }, 380);

  // Ráfaga final
  window.setTimeout(() => {
    void confetti({
      ...baseOptions,
      particleCount: 60,
      spread: 95,
      startVelocity: 30,
      origin: {
        x: 0.5,
        y: 0.58,
      },
    });
  }, 650);
}