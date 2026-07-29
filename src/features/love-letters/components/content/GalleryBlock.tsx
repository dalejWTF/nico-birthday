import { Camera } from "lucide-react";

import { AdaptiveImage } from "@/shared/ui/image/AdaptiveImage";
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
          {block.images.map((image) => {
            const isChat = block.variant === "chat";

            const aspectRatio = isChat
              ? 9 / 16
              : 4 / 5;

            return (
              <figure
                key={image.id}
                className={
                  isChat
                    ? "mx-auto w-full max-w-sm"
                    : ""
                }
              >
                <div
                  className={[
                    "relative overflow-hidden border border-black/5 bg-white",
                    isChat
                      ? "aspect-[9/16] rounded-3xl shadow-lg"
                      : "aspect-[4/5] rounded-2xl",
                  ].join(" ")}
                >
                  <AdaptiveImage
                    src={image.src}
                    alt={image.alt}
                    rotation={image.rotation}
                    fit={
                      isChat
                        ? "contain"
                        : image.fit ?? "auto"
                    }
                    containerAspectRatio={aspectRatio}
                    sizes={
                      isChat
                        ? "384px"
                        : "(max-width: 768px) 50vw, 350px"
                    }
                  />
                </div>

                {image.caption && (
                  <figcaption className="mt-3 text-center text-sm text-black/50">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}
    </section>
  );
}