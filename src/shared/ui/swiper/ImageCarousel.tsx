"use client";

import { useState } from "react";
import { Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { AdaptiveImage } from "@/shared/ui/image/AdaptiveImage";

import "swiper/css";
import "swiper/css/navigation";

interface CarouselImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  rotation?: 0 | 90 | 180 | 270;
  fit?: "auto" | "contain" | "cover";
}

interface ImageCarouselProps {
  images: CarouselImage[];
}

const CAROUSEL_ASPECT_RATIO = 16 / 10;

export function ImageCarousel({
  images,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  const currentImage = images[activeIndex];

  return (
    <div className="w-full">
      {/* Carrusel: contiene únicamente las imágenes */}
      <div className="relative">
        <Swiper
          modules={[Navigation, Keyboard]}
          navigation={images.length > 1}
          keyboard={{
            enabled: true,
          }}
          loop={images.length > 1}
          spaceBetween={20}
          slidesPerView={1}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          className="gallery-carousel"
          /* 
           * NUEVO: Modificamos el color nativo de las flechas de Swiper
           * utilizando tu variable CSS de color vino.
           */
          style={{
            "--swiper-navigation-color": "var(--wine)",
          } as React.CSSProperties}
        >
          {images.map((image, index) => (
            <SwiperSlide key={image.id}>
              {/* 
               * NUEVO: Cambiamos "bg-white border border-black/5" por "bg-transparent".
               * Esto hace que el fondo adopte automáticamente el beige de la tarjeta.
               */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-transparent">
                <AdaptiveImage
                  src={image.src}
                  alt={image.alt}
                  rotation={image.rotation}
                  fit={image.fit ?? "auto"}
                  containerAspectRatio={CAROUSEL_ASPECT_RATIO}
                  sizes="(max-width: 768px) 100vw, 700px"
                  priority={index === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Indicador dentro de la imagen */}
        {images.length > 1 && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 -translate-x-1/2">
            <span className="inline-flex min-w-14 items-center justify-center rounded-full bg-black/55 px-3 py-1 text-xs font-medium tracking-wider text-white shadow-md backdrop-blur-sm">
              {activeIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </div>

      {/* Texto fuera del carrusel */}
      <div className="mt-4 min-h-14 px-2">
        {currentImage?.caption && (
          <p className="text-center font-romantic text-xl italic leading-7 text-black/50">
            {currentImage.caption}
          </p>
        )}
      </div>
    </div>
  );
}