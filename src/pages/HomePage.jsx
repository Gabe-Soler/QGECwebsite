import SiteHeader from "../components/SiteHeader";
import SkipLink from "../components/SkipLink";
import About from "../sections/About";
import Faq from "../sections/Faq";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import Sponsors from "../sections/Sponsors";
import Team from "../sections/Team";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <About />
        <Sponsors />
        <Team />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
