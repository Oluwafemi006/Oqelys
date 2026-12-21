import { Header } from "@/components/Header";
import { About, Activities, Hero, News, Projects, Values } from "@/components/Sections";
import { Contact, Footer, Join } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Values />
        <Activities />
        <Projects />
        <News />
        <Join />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
