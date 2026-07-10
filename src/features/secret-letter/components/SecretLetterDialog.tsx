"use client";

import type {
  FormEvent,
} from "react";
import {
  useEffect,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
} from "motion/react";
import {
  Heart,
  KeyRound,
  LockKeyhole,
  X,
} from "lucide-react";

import type { SecretLoveLetter } from "@/features/love-letters/model/letter";

import type { SecretLetterContent } from "../model/secret-letter";
import { SecretLetterReader } from "./SecretLetterReader";

interface SecretLetterDialogProps {
  letter: SecretLoveLetter;
  onClose: () => void;
}

interface ContentResponse {
  unlocked?: boolean;
  content?: SecretLetterContent;
  message?: string;
}

export function SecretLetterDialog({
  letter,
  onClose,
}: SecretLetterDialogProps) {
  const [password, setPassword] =
    useState("");

  const [content, setContent] =
    useState<SecretLetterContent | null>(
      null,
    );

  const [error, setError] = useState("");
  const [isChecking, setIsChecking] =
    useState(true);
  const [isUnlocking, setIsUnlocking] =
    useState(false);

  useEffect(() => {
    const controller =
      new AbortController();

    async function checkExistingSession() {
      try {
        const response = await fetch(
          `/api/secret-letter/content?secretId=${encodeURIComponent(
            letter.secretId,
          )}`,
          {
            cache: "no-store",
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          return;
        }

        const data =
          (await response.json()) as ContentResponse;

        if (data.content) {
          setContent(data.content);
        }
      } catch (requestError) {
        if (
          requestError instanceof Error &&
          requestError.name !== "AbortError"
        ) {
          setError(
            "No fue posible comprobar la carta.",
          );
        }
      } finally {
        setIsChecking(false);
      }
    }

    void checkExistingSession();

    return () => {
      controller.abort();
    };
  }, [letter.secretId]);

  async function handleUnlock(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!password.trim()) {
      setError(
        "Primero debes escribir nuestra clave.",
      );
      return;
    }

    setError("");
    setIsUnlocking(true);

    try {
      const response = await fetch(
        "/api/secret-letter/unlock",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            secretId: letter.secretId,
            password,
          }),
        },
      );

      const data =
        (await response.json()) as ContentResponse;

      if (!response.ok || !data.content) {
        setError(
          data.message ??
            "La clave no es correcta.",
        );
        return;
      }

      setContent(data.content);
      setPassword("");
    } catch {
      setError(
        "No fue posible abrir la carta. Inténtalo nuevamente.",
      );
    } finally {
      setIsUnlocking(false);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/65 p-3 backdrop-blur-md sm:p-6"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      onClick={onClose}
    >
      <motion.section
        layoutId={`letter-${letter.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="secret-letter-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="relative mx-auto h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[var(--paper)] shadow-2xl sm:h-[calc(100dvh-3rem)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar carta secreta"
          className="absolute right-5 top-5 z-50 flex size-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur-md"
        >
          <X size={21} />
        </button>

        <AnimatePresence mode="wait">
          {content ? (
            <motion.div
              key="reader"
              className="h-full"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
            >
              <SecretLetterReader
                content={content}
              />
            </motion.div>
          ) : (
            <motion.div
              key="unlock"
              className="flex h-full items-center justify-center overflow-y-auto px-6 py-20"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
              }}
            >
              <div className="w-full max-w-md text-center">
                <motion.div
                  initial={{
                    rotate: -4,
                    scale: 0.9,
                  }}
                  animate={{
                    rotate: 0,
                    scale: 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 170,
                    damping: 15,
                  }}
                  className="relative mx-auto mb-9 flex h-44 w-64 items-center justify-center rounded-2xl border border-[var(--wine)]/15 bg-[#fff8ed] shadow-xl"
                >
                  <div className="absolute inset-x-0 bottom-0 h-28 rounded-b-2xl bg-[var(--rose)]/20 [clip-path:polygon(0_100%,50%_20%,100%_100%)]" />

                  <div className="relative z-10 flex size-16 items-center justify-center rounded-full bg-[var(--wine)] text-white shadow-lg">
                    <LockKeyhole size={26} />
                  </div>
                </motion.div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--wine)]">
                  Contenido reservado
                </p>

                <h2
                  id="secret-letter-title"
                  className="font-romantic text-5xl font-semibold text-[#432b31]"
                >
                  Solo para ti
                </h2>

                <p className="mx-auto mt-5 max-w-sm leading-7 text-black/55">
                  Esta carta guarda algunas de
                  las palabras más importantes
                  que quiero decirte.
                </p>

                {isChecking ? (
                  <div className="mt-10">
                    <div className="mx-auto size-7 animate-spin rounded-full border-2 border-[var(--wine)]/20 border-t-[var(--wine)]" />

                    <p className="mt-4 text-sm text-black/45">
                      Comprobando nuestra clave…
                    </p>
                  </div>
                ) : (
                  <motion.form
                    onSubmit={handleUnlock}
                    animate={
                      error
                        ? {
                            x: [
                              0,
                              -7,
                              7,
                              -5,
                              5,
                              0,
                            ],
                          }
                        : {
                            x: 0,
                          }
                    }
                    className="mt-9"
                  >
                    <label
                      htmlFor="secret-password"
                      className="sr-only"
                    >
                      Clave de la carta
                    </label>

                    <div className="relative">
                      <KeyRound
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--wine)]/55"
                      />

                      <input
                        id="secret-password"
                        type="password"
                        value={password}
                        onChange={(event) => {
                          setPassword(
                            event.target.value,
                          );

                          if (error) {
                            setError("");
                          }
                        }}
                        autoComplete="off"
                        placeholder="Escribe nuestra clave"
                        className="h-14 w-full rounded-2xl border border-[var(--wine)]/15 bg-white py-3 pl-12 pr-4 text-center outline-none transition focus:border-[var(--wine)]/50 focus:ring-4 focus:ring-[var(--wine)]/10"
                      />
                    </div>

                    <div
                      aria-live="polite"
                      className="min-h-8"
                    >
                      {error && (
                        <p className="mt-3 text-sm text-red-700">
                          {error}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isUnlocking}
                      className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--wine)] px-7 font-semibold text-white shadow-lg transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Heart
                        size={18}
                        fill="currentColor"
                      />

                      {isUnlocking
                        ? "Abriendo carta…"
                        : "Abrir mi carta"}
                    </button>

                    <p className="mt-5 text-xs leading-5 text-black/40">
                      Pista: puede ser una fecha,
                      un lugar o una palabra que
                      solamente nosotros conocemos.
                    </p>
                  </motion.form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </motion.div>
  );
}