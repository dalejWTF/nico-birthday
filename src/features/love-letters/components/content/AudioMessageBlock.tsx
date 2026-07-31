"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Heart, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// NUEVO: Importamos tu hook del contexto de música
import { useBackgroundMusic } from "@/features/audio/components/BackgroundMusicProvider";
import type { AudioContentBlock } from "../../model/letter";

interface AudioMessageBlockProps {
  block: AudioContentBlock;
}

function formatTime(value: number) {
  if (!Number.isFinite(value)) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function AudioMessageBlock({
  block,
}: AudioMessageBlockProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduceMotion = useReducedMotion();

  // NUEVO: Obtenemos las funciones para controlar la música de fondo
  const { pauseForMedia, resumeAfterMedia } = useBackgroundMusic();

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // NUEVO: Limpieza por si el componente se desmonta (cierran la carta) mientras suena el audio
  useEffect(() => {
    return () => {
      void resumeAfterMedia();
    };
  }, [resumeAfterMedia]);

  async function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setHasEnded(false);
      } catch {
        setIsPlaying(false);
      }

      return;
    }

    audio.pause();
    setIsPlaying(false);
  }

  function restartAudio() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.currentTime = 0;
    setCurrentTime(0);
    setHasEnded(false);
    void audio.play();
  }

  function handleSeek(value: number) {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.currentTime = value;
    setCurrentTime(value);
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-sm">
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[280px] overflow-hidden bg-[var(--wine)]">
          {block.poster ? (
            <>
              <Image
                src={block.poster}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/10" />
            </>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_45%)]" />
          )}

          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <motion.div
              animate={
                isPlaying && !reduceMotion
                  ? {
                      scale: [1, 1.08, 1],
                    }
                  : undefined
              }
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mb-4 flex size-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"
            >
              <Heart size={20} fill="currentColor" />
            </motion.div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              Un mensaje para ti
            </p>

            <h3 className="font-romantic mt-2 text-4xl font-semibold">
              {block.title}
            </h3>
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 md:p-9">
          {block.description && (
            <p className="leading-7 text-black/60">{block.description}</p>
          )}

          <audio
            ref={audioRef}
            src={block.src}
            preload="metadata"
            onLoadedMetadata={(event) => {
              setDuration(event.currentTarget.duration);
            }}
            onTimeUpdate={(event) => {
              setCurrentTime(event.currentTarget.currentTime);
            }}
            onPlay={() => {
              setIsPlaying(true);
              setHasEnded(false);
              // NUEVO: Pausar la música de fondo al iniciar
              pauseForMedia();
            }}
            onPause={() => {
              setIsPlaying(false);
              // NUEVO: Reanudar la música de fondo al pausar
              void resumeAfterMedia();
            }}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
              // Nota: onPause también se dispara cuando termina el audio (onEnded), 
              // por lo que resumeAfterMedia() ya se habrá ejecutado.
            }}
          />

          <div className="mt-7 rounded-3xl bg-[var(--paper)]/70 p-5">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pausar mensaje" : "Reproducir mensaje"}
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[var(--wine)] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--wine)]/20"
              >
                {isPlaying ? (
                  <Pause size={22} fill="currentColor" />
                ) : (
                  <Play size={22} fill="currentColor" className="translate-x-0.5" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-black/45">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(event) => {
                    handleSeek(Number(event.target.value));
                  }}
                  aria-label="Progreso del audio"
                  className="w-full accent-[var(--wine)]"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 text-xs font-medium text-black/45">
              <span className="flex items-center gap-2">
                <Volume2 size={15} />
                Mejor con audífonos
              </span>

              {currentTime > 0 && (
                <button
                  type="button"
                  onClick={restartAudio}
                  className="flex items-center gap-2 text-[var(--wine)] transition-opacity hover:opacity-70"
                >
                  <RotateCcw size={14} />
                  Repetir
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {hasEnded && block.finalMessage && (
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 16,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                className="mt-6 rounded-2xl border border-[var(--wine)]/10 bg-[var(--wine)]/[0.04] p-5 text-center"
              >
                <p className="font-romantic text-2xl text-[var(--wine)]">
                  {block.finalMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}