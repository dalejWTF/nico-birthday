"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Heart,
  X,
  ZoomIn,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import type { TimelineContentBlock } from "../../model/letter";

interface TimelineBlockProps {
  block: TimelineContentBlock;
}

interface SelectedImage {
  src: string;
  alt: string;
}

export function TimelineBlock({
  block,
}: TimelineBlockProps) {
  const reduceMotion = useReducedMotion();

  const [openItemId, setOpenItemId] = useState<
    string | null
  >(null);

  const [selectedImage, setSelectedImage] =
    useState<SelectedImage | null>(null);

  const handleToggle = (itemId: string) => {
    setOpenItemId((currentItemId) =>
      currentItemId === itemId ? null : itemId,
    );
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  /*
   * Cierra el visor con Escape y bloquea el scroll
   * mientras la imagen ampliada está abierta.
   */
  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [selectedImage]);

  return (
    <>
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
          {/* Línea vertical del timeline */}
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[var(--wine)]/20 md:left-1/2" />

          <div className="space-y-12">
            {block.items.map((item, index) => {
              const showOnLeft =
                index % 2 === 0;

              const isOpen =
                openItemId === item.id;

              const contentId =
                `timeline-content-${item.id}`;

              /*
               * Esta constante permite que TypeScript
               * confirme que imageSrc es string dentro
               * del bloque condicional y del onClick.
               */
              const imageSrc = item.image;

              return (
                <motion.article
                  key={item.id}
                  initial={
                    reduceMotion
                      ? {
                          opacity: 0,
                        }
                      : {
                          opacity: 0,
                          x: showOnLeft
                            ? -25
                            : 25,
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
                    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm">
                      {/* Encabezado desplegable */}
                      <button
                        type="button"
                        onClick={() =>
                          handleToggle(item.id)
                        }
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        className="
                          flex
                          w-full
                          items-center
                          justify-between
                          gap-4
                          p-6
                          text-left
                          transition-colors
                          hover:bg-black/[0.02]
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-inset
                          focus-visible:ring-[var(--wine)]
                        "
                      >
                        <div>
                          <time className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]">
                            {item.date}
                          </time>

                          <h4 className="font-romantic mt-2 text-3xl font-semibold">
                            {item.title}
                          </h4>
                        </div>

                        <ChevronDown
                          size={22}
                          aria-hidden="true"
                          className={`
                            shrink-0
                            text-[var(--wine)]
                            transition-transform
                            duration-300
                            ${
                              isOpen
                                ? "rotate-180"
                                : ""
                            }
                          `}
                        />
                      </button>

                      {/* Contenido desplegable */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={contentId}
                            initial={
                              reduceMotion
                                ? {
                                    opacity: 0,
                                  }
                                : {
                                    height: 0,
                                    opacity: 0,
                                  }
                            }
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={
                              reduceMotion
                                ? {
                                    opacity: 0,
                                  }
                                : {
                                    height: 0,
                                    opacity: 0,
                                  }
                            }
                            transition={{
                              duration:
                                reduceMotion
                                  ? 0
                                  : 0.3,
                              ease: "easeInOut",
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-black/5 px-6 pb-6 pt-5">
                              <p className="leading-7 text-black/60">
                                {item.description}
                              </p>

                              {/* Imagen pulsable */}
                              {imageSrc && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedImage({
                                      src: imageSrc,
                                      alt: item.title,
                                    })
                                  }
                                  aria-label={`Ampliar imagen de ${item.title}`}
                                  className="
                                    group
                                    relative
                                    mt-5
                                    block
                                    aspect-[4/3]
                                    w-full
                                    cursor-zoom-in
                                    overflow-hidden
                                    rounded-2xl
                                    border-0
                                    bg-transparent
                                    p-0
                                    outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-[var(--wine)]
                                    focus-visible:ring-offset-2
                                  "
                                >
                                  <Image
                                    src={imageSrc}
                                    alt={item.title}
                                    fill
                                    sizes="
                                      (max-width: 768px) 80vw,
                                      320px
                                    "
                                    className="
                                      object-cover
                                      transition-transform
                                      duration-500
                                      group-hover:scale-105
                                    "
                                  />

                                  {/* Capa al pasar el cursor */}
                                  <span
                                    aria-hidden="true"
                                    className="
                                      absolute
                                      inset-0
                                      flex
                                      items-center
                                      justify-center
                                      bg-black/0
                                      transition-colors
                                      duration-300
                                      group-hover:bg-black/20
                                    "
                                  >
                                    <span
                                      className="
                                        flex
                                        size-12
                                        scale-90
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-white/90
                                        text-[var(--wine)]
                                        opacity-0
                                        shadow-lg
                                        backdrop-blur-sm
                                        transition-all
                                        duration-300
                                        group-hover:scale-100
                                        group-hover:opacity-100
                                      "
                                    >
                                      <ZoomIn size={22} />
                                    </span>
                                  </span>
                                </button>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Punto central del timeline */}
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

      {/* Visor de imagen a pantalla completa */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${selectedImage.alt}`}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
            onClick={closeImage}
            className="
              fixed
              inset-0
              z-[100]
              flex
              cursor-zoom-out
              items-center
              justify-center
              bg-black/85
              p-4
              backdrop-blur-sm
              md:p-10
            "
          >
            {/* Botón de cerrar */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                closeImage();
              }}
              aria-label="Cerrar imagen ampliada"
              className="
                absolute
                right-4
                top-4
                z-20
                flex
                size-12
                items-center
                justify-center
                rounded-full
                border-0
                bg-white/90
                text-black
                shadow-lg
                transition-transform
                hover:scale-105
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
                md:right-8
                md:top-8
              "
            >
              <X size={24} />
            </button>

            {/* Contenedor de la imagen */}
            <motion.div
              initial={
                reduceMotion
                  ? {
                      opacity: 0,
                    }
                  : {
                      opacity: 0,
                      scale: 0.9,
                      y: 20,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={
                reduceMotion
                  ? {
                      opacity: 0,
                    }
                  : {
                      opacity: 0,
                      scale: 0.92,
                      y: 15,
                    }
              }
              transition={{
                duration: reduceMotion
                  ? 0
                  : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="
                relative
                h-[85vh]
                w-full
                max-w-6xl
                cursor-default
                overflow-hidden
                rounded-2xl
              "
            >
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}