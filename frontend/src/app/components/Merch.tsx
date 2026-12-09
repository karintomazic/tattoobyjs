import { optimizedImage } from "@/lib/images";
import { preprocessRichText } from "@/lib/richTextUtils";
import type { ImageRecord, MerchContentRecord } from "@/types/pocketbase";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";
import MerchSlider from "./MerchSlider";

interface MerchProps {
  items: MerchContentRecord[];
  images: ImageRecord[];
}

export default function Merch({ items, images }: MerchProps) {
  // Skip entries without an uploaded image, so no broken images show
  const sliderImages = images
    .filter((item) => item.img)
    .map((item, index, all) => ({
      id: item.id,
      alt: `Merch, slika ${index + 1} od ${all.length}`,
      image: optimizedImage(item, item.img, {
        sizes: "(min-width: 768px) 50vw, 100vw",
      }),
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
          <MerchSlider images={sliderImages} />
        </div>
      </GeneralContainer>
    </div>
  );
}
