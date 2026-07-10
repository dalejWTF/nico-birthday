"use client";

import Image from "next/image";
import {
  A11y,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { GalleryImage } from "@/features/love-letters/model/letter";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ImageCarouselProps {
  images: readonly GalleryImage[];
}

export function ImageCarousel({
  images,
}: ImageCarouselProps) {
  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      nested
      grabCursor
      navigation={images.length > 1}
      pagination={{
        clickable: true,
      }}
      spaceBetween={20}
      slidesPerView={1}
      className="overflow-hidden rounded-[2rem]"
    >
      {images.map((image) => (
        <SwiperSlide key={image.id}>
          <figure className="pb-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black/5 sm:aspect-[16/10]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 90vw, 720px"
                className="object-cover"
              />
            </div>

            {image.caption && (
              <figcaption className="font-romantic mt-4 px-5 text-center text-2xl italic text-black/60">
                {image.caption}
              </figcaption>
            )}
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}