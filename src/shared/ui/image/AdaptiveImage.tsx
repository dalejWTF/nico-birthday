"use client";

import { useState } from "react";
import Image from "next/image";

type ImageRotation = 0 | 90 | 180 | 270;
type ImageFit = "auto" | "contain" | "cover";

interface AdaptiveImageProps {
  src: string;
  alt: string;
  sizes: string;
  containerAspectRatio: number;
  rotation?: ImageRotation;
  fit?: ImageFit;
  priority?: boolean;
}

export function AdaptiveImage({
  src,
  alt,
  sizes,
  containerAspectRatio,
  rotation = 0,
  fit = "auto",
  priority = false,
}: AdaptiveImageProps) {
  const [isVisualPortrait, setIsVisualPortrait] = useState<boolean | null>(
    null,
  );

  const isQuarterTurn = rotation === 90 || rotation === 270;

  /*
   * Al rotar 90° o 270°, el contenedor interno debe intercambiar
   * proporcionalmente su ancho y alto.
   */
  const wrapperWidth = isQuarterTurn
    ? `${100 / containerAspectRatio}%`
    : "100%";

  const wrapperHeight = isQuarterTurn
    ? `${containerAspectRatio * 100}%`
    : "100%";

  const shouldContain =
    fit === "contain" ||
    (fit === "auto" && (isVisualPortrait === null || isVisualPortrait));

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width: wrapperWidth,
        height: wrapperHeight,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={[
          "object-center transition-opacity duration-300",
          shouldContain ? "!object-contain" : "!object-cover",
          isVisualPortrait === null ? "opacity-0" : "opacity-100",
        ].join(" ")}
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget;

          const originalIsPortrait = naturalHeight > naturalWidth;

          /*
           * Una imagen vertical girada 90° pasa a ser horizontal.
           * Una horizontal girada 90° pasa a ser vertical.
           */
          const visualIsPortrait = isQuarterTurn
            ? !originalIsPortrait
            : originalIsPortrait;

          setIsVisualPortrait(visualIsPortrait);
        }}
      />
    </div>
  );
}