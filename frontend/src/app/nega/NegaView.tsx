import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { optimizedImage } from "@/lib/images";
import type { NegaRecord } from "@/types/pocketbase";
import { preprocessRichText } from "@/lib/richTextUtils";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface NegaViewProps {
  items: NegaRecord[];
}

/** The page itself: shows the records it gets as props (see page.tsx). */
export default function NegaView({ items }: NegaViewProps) {
  return (
    <>
      <Navigation />
      <main id="vsebina">
        {items.map((item) => (
          <div key={item.id} className="divide-y divide-gray-100">
            <GeneralContainer>
              <div className="text-base/7 text-gray-700">
                <p className="font-semibold text-brand mb-[0.8rem]">
                  {item.subtitle}
                </p>
                <MainHeading>{item.title}</MainHeading>
                <p className="mt-6 text-xl/8">{item.text1}</p>
                <div className="mt-10 ">
                  <div
                    className="e-rte-content mt-8 space-y-8 text-gray-600"
                    dangerouslySetInnerHTML={{
                      __html: preprocessRichText(item.content1),
                    }}
                  />
                </div>
                <figure className="mt-12">
                  <img
                    {...optimizedImage(item, item.img1, {
                      sizes: "(min-width: 1280px) 1280px, 100vw",
                    })}
                    alt=""
                    className="aspect-video rounded-xl bg-gray-100 object-cover max-h-[500px] w-full"
                  />
                </figure>
                <div className="mt-10 ">
                  <div
                    className="e-rte-content mt-8 space-y-8 text-gray-600"
                    dangerouslySetInnerHTML={{
                      __html: preprocessRichText(item.content2),
                    }}
                  />
                </div>
                <figure>
                  <img
                    {...optimizedImage(item, item.img2, {
                      sizes: "(min-width: 1280px) 1280px, 100vw",
                    })}
                    alt=""
                    className="aspect-video rounded-xl bg-gray-100 object-cover max-h-[500px] w-full"
                  />
                </figure>
                <div className="mt-16 ">
                  <div
                    className="e-rte-content mt-8 space-y-8 text-gray-600"
                    dangerouslySetInnerHTML={{
                      __html: preprocessRichText(item.content3),
                    }}
                  />
                </div>
              </div>
            </GeneralContainer>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
