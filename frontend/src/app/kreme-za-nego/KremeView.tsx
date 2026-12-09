import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { optimizedImage } from "@/lib/images";
import type { KremeRecord } from "@/types/pocketbase";
import { preprocessRichText } from "@/lib/richTextUtils";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface KremeViewProps {
  items: KremeRecord[];
}

/** The page itself: shows the records it gets as props (see page.tsx). */
export default function KremeView({ items }: KremeViewProps) {
  return (
    <>
      <Navigation />

      <main id="vsebina">
        <GeneralContainer className="overflow-hidden">
          <div className="max-w-4xl">
            <MainHeading>Kreme za nego</MainHeading>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="mx-auto grid max-w-4xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 pt-16"
            >
              <div className="lg:pr-8 lg:pt-4">
                <div className="lg:max-w-lg">
                  <p className="text-base/7 font-semibold text-brand">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-pretty text-2xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
                    {item.title}
                  </h3>

                  <div
                    className="mt-6 text-lg/8 text-gray-600"
                    dangerouslySetInnerHTML={{
                      __html: preprocessRichText(item.content),
                    }}
                  />
                </div>
              </div>
              <img
                alt={item.title}
                {...optimizedImage(item, item.img, {
                  sizes: "(min-width: 1024px) 50vw, 100vw",
                })}
                width={2432}
                height={1442}
                className="rounded-xl shadow-xl max-h-[400px] object-cover"
              />
            </div>
          ))}
        </GeneralContainer>
      </main>
      <Footer />
    </>
  );
}
