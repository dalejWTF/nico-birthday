import type { LetterContentBlock } from "../model/letter";

import { GalleryBlock } from "./content/GalleryBlock";
import { TextBlock } from "./content/TextBlock";
import { TimelineBlock } from "./content/TimelineBlock";
import { VideoBlock } from "./content/VideoBlock";

interface LetterContentRendererProps {
  blocks: readonly LetterContentBlock[];
}

export function LetterContentRenderer({
  blocks,
}: LetterContentRendererProps) {
  return (
    <div className="space-y-14">
      {blocks.map((block) => {
        switch (block.type) {
          case "text":
            return <TextBlock key={block.id} block={block} />;

          case "timeline":
            return <TimelineBlock key={block.id} block={block} />;

          case "video":
            return <VideoBlock key={block.id} block={block} />;

          case "gallery":
            return <GalleryBlock key={block.id} block={block} />;

          default:
            return assertNever(block);
        }
      })}
    </div>
  );
}

function assertNever(value: never): never {
  throw new Error(
    `Tipo de contenido no soportado: ${JSON.stringify(value)}`,
  );
}