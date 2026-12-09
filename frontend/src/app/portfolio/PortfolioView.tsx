import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { optimizedImage } from "@/lib/images";
import type { ImageRecord, PortfolioTextRecord } from "@/types/pocketbase";
import { preprocessRichText } from "@/lib/richTextUtils";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface PortfolioViewProps {
  images: ImageRecord[];
  itemsText: PortfolioTextRecord[];
}

/** The page itself: shows the records it gets as props (see page.tsx). */
export default function PortfolioView({
  images,
  itemsText,
}: PortfolioViewProps) {
  // Skip entries without an uploaded image, so no broken images show
  const items = images.filter((item) => item.img);

  return (
    <div>
      <Navigation />
      <main id="vsebina">
        <GeneralContainer>
          {itemsText.map((item) => (
            <div key={item.id} className="mb-12">
              <p className="text-base/7 font-semibold text-brand mb-[0.8rem]">
                {item.subtitle}
              </p>
              <MainHeading>{item.title}</MainHeading>
              <p className="mt-6 text-xl/8 text-gray-700"> {item.text}</p>
              <div
                className="mt-6 text-base/7 text-gray-600"
                dangerouslySetInnerHTML={{
                  __html: preprocessRichText(item.content),
                }}
              />
            </div>
          ))}

          {/*
            Masonry layout with plain CSS columns: 1 column on phones,
            2 from 750px, 3 from 1024px. break-inside-avoid keeps an image
            from being split between two columns.
          */}
          <div className="columns-1 min-[750px]:columns-2 lg:columns-3 gap-4">
            {items.map((item, index) => (
              <img
                key={item.id}
                {...optimizedImage(item, item.img, {
                  sizes: "(min-width: 1024px) 33vw, (min-width: 750px) 50vw, 100vw",
                })}
                alt={`Tattoo ${index + 1}`}
                className="mb-4 w-full break-inside-avoid rounded-lg shadow-md"
              />
            ))}
          </div>
        </GeneralContainer>
      </main>

      <Footer />
    </div>
  );
}
