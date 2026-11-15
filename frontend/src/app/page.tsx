import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import DodatniNapotki from "./components/DodatniNapotki";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import LoadError from "./components/LoadError";
import Kontakt from "./components/Kontakt";
import Nasveti from "./components/Nasveti";
import AboutMe from "./components/AboutMe";
import DarilniBoni from "./components/DarilniBoni";
import Merch from "./components/Merch";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="vsebina">
        <LoadError />
        <Hero />
        <AboutMe />
        <Nasveti />
        <DodatniNapotki />
        <DarilniBoni />
        <FAQ />
        <Merch />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
