import type { TextContentBlock } from "../../model/letter";

interface TextBlockProps {
  block: TextContentBlock;
}

export function TextBlock({ block }: TextBlockProps) {
  return (
    <section className="space-y-6 text-base leading-8 text-black/70">
      {block.paragraphs.map((paragraph, index) => (
        <p key={`${block.id}-${index}`}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}