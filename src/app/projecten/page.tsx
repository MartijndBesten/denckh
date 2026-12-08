import type { Metadata } from "next";
import { Footer, Header } from "@/components/Header";
import { DeeghCase, KofferCase, LoflijnCase, LyevCase, TclpCase } from "@/components/Cases";
import { Portfolio } from "@/components/Portfolio";
import { PROJECTEN } from "@/lib/projecten";

const description = "Projecten van Denckh: websites en merken, apps en software, interactieve spellen en slimme techniek. Van Raadkoord. en Bijbelreis tot Kerckh., OKKIE. en Deegh.";

export const metadata: Metadata = {
  title: "Projecten: websites, apps en spellen van Denckh",
  description,
  alternates: { canonical: "/projecten/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Denckh",
    url: "/projecten/",
    title: "Wat er al vorm kreeg · Denckh",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "denckh. van idee naar vorm" }],
  },
};

// Het volledige openbare portfolio. Bovenaan alle projecten als kaarten per soort werk (B-103; gegevens uit de
// export van de projectcatalogus), daaronder vijf projecten uitgewerkt met de lijnanimatie (B-090).
export default function Projecten() {
  return (
    <main id="inhoud">
      <div className="section-shell price-page">
        <Header compact />
        <header className="price-page__header">
          <p className="eyebrow">projecten</p>
          <h1>Wat er al vorm kreeg.</h1>
          <p>Websites en merken, apps en software, spellen en slimme techniek. Eigen producten die je vandaag kunt gebruiken, en werk voor anderen. Kies een soort werk, of scroll door alles.</p>
        </header>
      </div>

      <section className="shell work-section" id="portfolio" aria-labelledby="portfolio-titel">
        <h2 id="portfolio-titel" className="visually-hidden">Alle projecten</h2>
        <Portfolio projecten={PROJECTEN} titel="Soort werk" />
      </section>

      <section className="shell projects" id="projecten" aria-labelledby="uitgewerkt-titel">
        <header className="projects__head">
          <h2 id="uitgewerkt-titel">Van lijn tot vorm.</h2>
          <p>Vijf projecten van dichtbij. Scroll, en kijk hoe een lijn elk project wordt.</p>
        </header>
        <DeeghCase />
        <KofferCase />
        <LoflijnCase />
        <LyevCase />
        <TclpCase />
      </section>

      <div className="shell"><Footer /></div>
    </main>
  );
}
