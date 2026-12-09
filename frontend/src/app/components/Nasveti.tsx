import { optimizedImage } from "@/lib/images";
import { preprocessRichText } from "@/lib/richTextUtils";
import type { NasvetiRecord } from "@/types/pocketbase";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface NasvetiProps {
  items: NasvetiRecord[];
}

export default function Nasveti({ items }: NasvetiProps) {
  return (
    <div id="nasveti">
      <GeneralContainer>
        {items.map((item) => (
          <div
            key={item.id}
            className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-x-8 gap-y-6 lg:mx-0 lg:max-w-none lg:grid-cols-2"
          >
            <div className="lg:pr-4 order-2 lg:order-1  lg:sticky top-4">
              <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-6 p-64 pb-[16rem] lg:pb-[35rem] shadow-lg ">
                <img
                  className="absolute inset-0 size-full object-cover brightness-125 saturate-0"
                  {...optimizedImage(item, item.img, {
                    sizes: "(min-width: 1024px) 50vw, 100vw",
                  })}
                  alt=""
                ></img>
              </div>
            </div>
            <div className="order-1 lg:order-2 ">
              <div className="text-base/7 text-gray-700 lg:max-w-lg">
                <p className="text-base/7 font-semibold text-brand mb-[0.8rem]">
                  {item.subtitle}
                </p>
                <MainHeading>{item.title}</MainHeading>
                <div
                  className="e-rte-content mt-8 space-y-8 text-gray-600"
                  dangerouslySetInnerHTML={{
                    __html: preprocessRichText(item.content),
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </GeneralContainer>
    </div>
  );
}
