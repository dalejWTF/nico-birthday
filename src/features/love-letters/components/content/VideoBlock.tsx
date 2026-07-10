import { Film } from "lucide-react";

import type { VideoContentBlock } from "../../model/letter";

interface VideoBlockProps {
  block: VideoContentBlock;
}

export function VideoBlock({
  block,
}: VideoBlockProps) {
  return (
    <section>
      <header className="mb-6">
        <div className="mb-3 flex items-center gap-2 text-[var(--wine)]">
          <Film size={20} />

          <span className="text-xs font-semibold uppercase tracking-[0.22em]">
            Una aventura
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

      <div className="overflow-hidden rounded-[2rem] bg-black shadow-xl">
        <video
          controls
          playsInline
          preload="metadata"
          poster={block.poster}
          className="aspect-video w-full object-contain"
          aria-label={block.title}
        >
          <source
            src={block.src}
            type={block.mimeType ?? "video/mp4"}
          />

          Tu navegador no permite reproducir este video.
        </video>
      </div>

      {block.caption && (
        <p className="font-romantic mt-4 text-center text-2xl italic text-black/55">
          {block.caption}
        </p>
      )}
    </section>
  );
}