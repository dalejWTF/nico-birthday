import type { LetterContentBlock } from "../model/letter";

import { AudioMessageBlock } from "./content/AudioMessageBlock";
import { GalleryBlock } from "./content/GalleryBlock";
import { MemoryMapBlock } from "./content/MemoryMapBlock";
import { PromisesBlock } from "./content/PromisesBlock";
import { ReasonsBlock } from "./content/ReasonsBlock";
import { RelationshipCounterBlock } from "./content/RelationshipCounterBlock";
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
            return (
              <TextBlock
                key={block.id}
                block={block}
              />
            );

          case "timeline":
            return (
              <TimelineBlock
                key={block.id}
                block={block}
              />
            );

          case "video":
            return (
              <VideoBlock
                key={block.id}
                block={block}
              />
            );

          case "gallery":
            return (
              <GalleryBlock
                key={block.id}
                block={block}
              />
            );

          case "relationship-counter":
            return (
              <RelationshipCounterBlock
                key={block.id}
                block={block}
              />
            );

          case "audio":
            return (
              <AudioMessageBlock
                key={block.id}
                block={block}
              />
            );

          case "reasons":
            return (
              <ReasonsBlock
                key={block.id}
                block={block}
              />
            );

          case "memory-map":
            return (
              <MemoryMapBlock
                key={block.id}
                block={block}
              />
            );

          case "promises":
            return (
              <PromisesBlock
                key={block.id}
                block={block}
              />
            );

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