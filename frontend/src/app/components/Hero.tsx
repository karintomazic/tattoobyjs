import Link from "next/link";
import { optimizedImage } from "@/lib/images";
import { merriweather } from "@/lib/fonts";
import type { HeroRecord } from "@/types/pocketbase";

interface HeroProps {
  items: HeroRecord[];
}

export default function Hero({ items }: HeroProps) {
  return (
    <div className="mx-0 sm:mx-8 my-0 pb-10 relative isolate overflow-hidden h-[85vh]">
      {items.map((item) => (
        <div
          key={item.id}
          className="relative h-full flex justify-center items-center"
        >
          {/* Background image */}
          <img
            // The first thing visitors see: priority loads it before
            // anything else instead of lazily
            {...optimizedImage(item, item.hero_image, {
              sizes: "100vw",
              priority: true,
              // The hero's original (1920px, ~700 KB) is the best source:
              // its PocketBase thumb (2048x0) is an enlarged, bigger copy
              thumb: null,
            })}
            alt=""
            className="absolute inset-0 -z-20 size-full object-cover sm:rounded-3xl"
          />
          {/* Gray overlay */}
          <div className="absolute inset-0 bg-gray-900/60 -z-10 pointer-events-none sm:rounded-3xl"></div>

          {/* Content stays above overlay */}
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-0">
            <div className="mx-auto max-w-2xl py-20 sm:py-12 lg:py-12">
              <div className="text-center">
                <div className="mb-10 flex justify-center">
                  <a
                    href="#kontakt"
                    className="rounded-full px-3 py-1 text-sm md:text-base text-white ring-1 ring-white hover:bg-white/10 transition-colors"
                  >
                    Kontaktiraj me ali si zagotovi svoj termin
                  </a>
                </div>
                <h1
                  className={`mb-10 text-balance text-4xl sm:text-5xl lg:text-7xl font-semibold text-white md:tracking-[.02rem] md:leading-[6rem] ${merriweather.className}`}
                >
                  <span className="block">{item.heading1}</span>
                  <span className="block">{item.heading2}</span>
                </h1>
                <div className="my-10 flex items-center justify-center gap-x-6">
                  <Link
                    href="/portfolio"
                    className="rounded-md py-3 px-8 bg-brand text-md font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Portfolio
                  </Link>
                  <Link href="/nega" className="text-md font-semibold text-white">
                    Nega tattoja <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="flex justify-center text-white font-light tracking-wide space-x-4">
                  <div className="relative text-xs sm:text-base pr-4 after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:bg-white">
                    {item.text1}
                  </div>
                  <div className="relative text-xs sm:text-base pr-4 after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:bg-white">
                    {item.text2}
                  </div>
                  <div className="text-xs sm:text-base">{item.text3}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
