import Image from "next/image";
import { Camera } from "lucide-react";

import { ImageCarousel } from "@/shared/ui/swiper/ImageCarousel";

import type { GalleryContentBlock } from "../../model/letter";

interface GalleryBlockProps {
  block: GalleryContentBlock;
}

export function GalleryBlock({
  block,
}: GalleryBlockProps) {
  return (
    <section>
      <header className="mb-7">
        <div className="mb-3 flex items-center gap-2 text-[var(--wine)]">
          <Camera size={20} />

          <span className="text-xs font-semibold uppercase tracking-[0.22em]">
            Momentos importantes
          </span>
        </div>

        <h3 className="font-romantic text-4xl font-semibold md:text-5xl">
          {block.title}
        </h3>

        {block.description && (
          <p className="mt-4 leading-7 text-black/60">
            {block.description}
          </p>
        )}
      </header>

      {block.variant === "carousel" ? (
        <ImageCarousel images={block.images} />
      ) : (
        <div
          className={
            block.variant === "chat"
              ? "space-y-5"
              : "grid grid-cols-2 gap-3 md:gap-5"
          }
        >
          {block.images.map((image) => (
            <figure
              key={image.id}
              className={
                block.variant === "chat"
                  ? "mx-auto w-full max-w-sm"
                  : ""
              }
            >
              <div
                className={
                  block.variant === "chat"
                    ? "relative aspect-[9/16] overflow-hidden rounded-3xl border border-black/5 bg-white shadow-lg"
                    : "relative aspect-[4/5] overflow-hidden rounded-2xl"
                }
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    block.variant === "chat"
                      ? "384px"
                      : "(max-width: 768px) 50vw, 350px"
                  }
                  className={
                    block.variant === "chat"
                      ? "object-contain"
                      : "object-cover"
                  }
                />
              </div>

              {image.caption && (
                <figcaption className="mt-3 text-center text-sm text-black/50">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}