import { Contact } from "./Contact";
import { Credentials, Process } from "./Credentials";
import { FloatingButtons, Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { Services } from "./Services";

export function HungChangPage() {
  return (
    <div className="hc-site">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Process />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
