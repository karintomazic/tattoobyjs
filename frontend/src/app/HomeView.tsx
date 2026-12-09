import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import DodatniNapotki from "./components/DodatniNapotki";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Kontakt from "./components/Kontakt";
import Nasveti from "./components/Nasveti";
import AboutMe from "./components/AboutMe";
import DarilniBoni from "./components/DarilniBoni";
import Merch from "./components/Merch";
import type {
  AboutRecord,
  DarilniBoniRecord,
  DodatniNapotkiRecord,
  FaqRecord,
  HeroRecord,
  ImageRecord,
  MerchContentRecord,
  NasvetiRecord,
} from "@/types/pocketbase";

export interface HomeViewProps {
  hero: HeroRecord[];
  about: AboutRecord[];
  nasveti: NasvetiRecord[];
  napotki: DodatniNapotkiRecord[];
  boni: DarilniBoniRecord[];
  faqs: FaqRecord[];
  merch: MerchContentRecord[];
  merchImages: ImageRecord[];
}

/**
 * The homepage itself. It only shows the content it gets as props:
 * page.tsx loads it from PocketBase, and Storybook passes in fake data.
 */
export default function HomeView(props: HomeViewProps) {
  return (
    <>
      <Navigation />
      <main id="vsebina">
        <Hero items={props.hero} />
        <AboutMe items={props.about} />
        <Nasveti items={props.nasveti} />
        <DodatniNapotki items={props.napotki} />
        <DarilniBoni items={props.boni} />
        <FAQ faqs={props.faqs} />
        <Merch items={props.merch} images={props.merchImages} />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
