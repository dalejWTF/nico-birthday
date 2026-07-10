"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

interface BackgroundMusicContextValue {
  isEnabled: boolean;
  isPlaying: boolean;
  playMusic: () => Promise<void>;
  pauseMusic: () => void;
  toggleMusic: () => Promise<void>;
  pauseForMedia: () => void;
  resumeAfterMedia: () => Promise<void>;
}

const BackgroundMusicContext =
  createContext<BackgroundMusicContextValue | null>(
    null,
  );

interface BackgroundMusicProviderProps {
  children: ReactNode;
}

export function BackgroundMusicProvider({
  children,
}: BackgroundMusicProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  /*
   * Guarda si la música estaba sonando antes
   * de reproducir un video.
   */
  const wasPlayingBeforeMediaRef =
    useRef(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const isEnabled =
    process.env.NEXT_PUBLIC_ENABLE_MUSIC ===
    "true";

  const audioPath =
    process.env.NEXT_PUBLIC_AUDIO_PATH ?? "";

  const playMusic =
    useCallback(async (): Promise<void> => {
      if (!isEnabled || !audioPath) {
        return;
      }

      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        /*
         * Puede ocurrir si play() no se ejecuta
         * como consecuencia directa de una
         * interacción del usuario.
         */
        console.warn(
          "No fue posible reproducir la música:",
          error,
        );

        setIsPlaying(false);
      }
    }, [audioPath, isEnabled]);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggleMusic =
    useCallback(async (): Promise<void> => {
      const audio = audioRef.current;

      if (!audio) {
        return;
      }

      if (audio.paused) {
        await playMusic();
        return;
      }

      pauseMusic();
    }, [pauseMusic, playMusic]);

  /*
   * Se ejecuta cuando empieza un video.
   */
  const pauseForMedia = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      wasPlayingBeforeMediaRef.current =
        false;
      return;
    }

    wasPlayingBeforeMediaRef.current =
      !audio.paused;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  /*
   * Solo reanuda la música si estaba sonando
   * antes de comenzar el video.
   */
  const resumeAfterMedia =
    useCallback(async (): Promise<void> => {
      if (
        !wasPlayingBeforeMediaRef.current
      ) {
        return;
      }

      wasPlayingBeforeMediaRef.current =
        false;

      await playMusic();
    }, [playMusic]);

  const contextValue = useMemo(
    () => ({
      isEnabled,
      isPlaying,
      playMusic,
      pauseMusic,
      toggleMusic,
      pauseForMedia,
      resumeAfterMedia,
    }),
    [
      isEnabled,
      isPlaying,
      pauseForMedia,
      pauseMusic,
      playMusic,
      resumeAfterMedia,
      toggleMusic,
    ],
  );

  return (
    <BackgroundMusicContext.Provider
      value={contextValue}
    >
      {children}

      {isEnabled && audioPath && (
        <audio
          ref={audioRef}
          src={audioPath}
          loop
          preload="metadata"
          onPlay={() => {
            setIsPlaying(true);
          }}
          onPause={() => {
            setIsPlaying(false);
          }}
          onEnded={() => {
            setIsPlaying(false);
          }}
        />
      )}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic(): BackgroundMusicContextValue {
  const context = useContext(
    BackgroundMusicContext,
  );

  if (!context) {
    throw new Error(
      "useBackgroundMusic debe utilizarse dentro de BackgroundMusicProvider.",
    );
  }

  return context;
}