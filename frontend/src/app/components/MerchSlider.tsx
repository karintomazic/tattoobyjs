"use client";

import { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import type { OptimizedImageProps } from "@/lib/images";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplaySpeed: 2500,
  pauseOnHover: true,
  pauseOnFocus: true,
};

export interface SliderImage {
  id: string;
  alt: string;
  /** src, srcSet, … from optimizedImage(), made in Merch.tsx */
  image: OptimizedImageProps;
}

interface MerchSliderProps {
  images: SliderImage[];
}

/**
 * The merch image slider. It's the only part of the Merch section that
 * needs the browser (autoplay, the pause button), so only this small
 * component is a client component.
 */
export default function MerchSlider({ images }: MerchSliderProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  // Start paused for people with "reduce motion" in their system
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  return (
    <div className="relative min-w-0">
      {images.length > 1 && (
        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gray-900 focus:shadow-lg"
        >
          {isPlaying ? "Ustavi predvajanje" : "Predvajaj"}
        </button>
      )}
      <Slider {...settings} autoplay={isPlaying}>
        {images.map((img) => (
          <div key={img.id}>
            <img
              {...img.image}
              className="h-[800px] rounded-xl max-h-[80vh] object-cover "
              alt={img.alt}
              style={{ width: "100%" }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
