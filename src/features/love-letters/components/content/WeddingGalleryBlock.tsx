import { Camera, Heart } from "lucide-react";

import { ImageCarousel } from "@/shared/ui/swiper/ImageCarousel";
import type { GalleryContentBlock } from "../../model/letter";

interface WeddingGalleryBlockProps {
  block: GalleryContentBlock;
}

export function WeddingGalleryBlock({
  block,
}: WeddingGalleryBlockProps) {
  return (
    <section>
      <header className="mb-7 text-center">
        <div className="mb-4 flex items-center justify-center gap-3 text-[var(--wine)]">
          <Camera size={20} />
          <Heart size={17} fill="currentColor" />
        </div>

        <h3 className="font-romantic text-4xl font-semibold md:text-5xl">
          {block.title}
        </h3>

        {block.description && (
          <p className="mx-auto mt-4 max-w-xl leading-7 text-black/60">
            {block.description}
          </p>
        )}
      </header>

      <ImageCarousel images={block.images} />
    </section>
  );
}