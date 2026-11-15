"use client";

import { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import usePocketBase from "@/hooks/usePocketBase";
import { fileUrl } from "@/lib/pocketbase";
import { preprocessRichText } from "@/lib/richTextUtils";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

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

export default function Merch() {
  const items = usePocketBase("merch_content");
  const items2 = usePocketBase("merch_images");
  const [isPlaying, setIsPlaying] = useState(true);

  // Start paused for people with "reduce motion" in their system
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  // Skip entries without an uploaded image, so no broken images show
  const sliderImages = items2
    .filter((item) => item.img)
    .map((item, index, all) => ({
      src: fileUrl(item, item.img),
      alt: `Merch, slika ${index + 1} od ${all.length}`,
    }));

  return (
    <div id="merch">
      <GeneralContainer>
        <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 lg:mx-0 lg:max-w-none items-center">
          {items.map((item) => (
            <div key={item.id} className="lg:pr-4 lg:pt-4">
              <div>
                <p className="text-base/7 font-semibold text-brand">
                  {item.subtitle}
                </p>
                <MainHeading>{item.title}</MainHeading>
                <p className="mt-6 text-balance text-xl/8 text-gray-700">
                  {item.text}
                </p>

                <div
                  className="mt-6 text-lg/8 text-gray-600"
                  dangerouslySetInnerHTML={{
                    __html: preprocessRichText(item.content),
                  }}
                />
              </div>
            </div>
          ))}
          <div className="relative min-w-0">
            {sliderImages.length > 1 && (
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gray-900 focus:shadow-lg"
              >
                {isPlaying ? "Ustavi predvajanje" : "Predvajaj"}
              </button>
            )}
            <Slider {...settings} autoplay={isPlaying}>
              {sliderImages.map((img, idx) => (
                <div key={idx}>
                  <img
                    className="h-[800px] rounded-xl max-h-[80vh] object-cover "
                    src={img.src}
                    alt={img.alt}
                    style={{ width: "100%" }}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </GeneralContainer>
    </div>
  );
}
