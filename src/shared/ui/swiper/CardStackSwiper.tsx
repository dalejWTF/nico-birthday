"use client";

import type { ReactNode } from "react";
import { A11y, EffectCards, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-cards";

interface Identifiable {
  id: string;
}

interface CardStackSwiperProps<T extends Identifiable> {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  onIndexChange?: (index: number) => void;
}

export function CardStackSwiper<T extends Identifiable>({
  items,
  renderItem,
  onIndexChange,
}: CardStackSwiperProps<T>) {
  return (
    <Swiper
      modules={[EffectCards, Keyboard, A11y]}
      effect="cards"
      grabCursor
      rewind={items.length > 1}
      watchOverflow
      slidesPerView={1}
      slidesPerGroup={1}
      keyboard={{
        enabled: true,
      }}
      cardsEffect={{
        perSlideOffset: 10,
        perSlideRotate: 2,
        rotate: true,
        slideShadows: false,
      }}
      onRealIndexChange={(swiper) => {
        onIndexChange?.(swiper.realIndex);
      }}
      className="h-full w-full"
    >
      {items.map((item, index) => (
        <SwiperSlide key={item.id}>
          {renderItem(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}