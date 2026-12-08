import type { Metadata } from "next";
import { ProjectCase } from "@/components/ProjectCase";

const description = "Ter Plaatse is een politiespel voor het hele gezin in een 3D-versie van Houten. Meldingen komen binnen en jij beslist ter plaatse. In ontwikkeling; de demo speel je in de browser.";

export const metadata: Metadata = {
  title: "Ter Plaatse: politiespel in 3D",
  description,
  alternates: { canonical: "/projecten/ter-plaatse/" },
  openGraph: { type: "article", locale: "nl_NL", siteName: "Denckh", url: "/projecten/ter-plaatse/", title: "Ter Plaatse: politiespel in 3D · Denckh", description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "denckh. van idee naar vorm" }] },
};

// Geverifieerd op 8 december 2026 (docs/cases/ter-plaatse.md). Teksten komen overeen met de projectcatalogus.
export default function Case() {
  return (
    <ProjectCase
      eyebrow="eigen product · spel · in ontwikkeling"
      title={<>Jij beslist<br /><em>ter plaatse.</em></>}
      lead="Een politiespel voor het hele gezin, in een 3D-versie van Houten. Meldingen komen binnen, je rijdt erheen, praat met mensen en kiest wat het beste helpt."
      link={{ label: "Bekijk Ter Plaatse", href: "https://speelterplaatse.nl" }}
      probeer={{ titel: "Speel de demo.", tekst: "De eerste speelbare versie staat online. Er wordt nog aan gebouwd, dus niet alles is af.", label: "Open de demo", href: "https://speelterplaatse.nl/spelen" }}
      shots={[
        { src: "/images/projecten/terplaatse-home.webp", alt: "Startpagina van speelterplaatse.nl: Jij beslist ter plaatse, boven een nachtelijke 3D-weergave van Houten.", width: 1200, height: 750, breed: true },
        { src: "/images/projecten/terplaatse-menu.webp", alt: "Hoofdmenu van Ter Plaatse met de keuzes nieuwe dienst, speel op televisie, doe mee met een code, mijn carrière en ontdek de steden.", width: 1200, height: 750, breed: true },
        { src: "/images/projecten/terplaatse-start.webp", alt: "Ter Plaatse op de telefoon: politiespel voor het hele gezin, gratis te proberen, vanaf 8 jaar.", width: 540, height: 1169 },
      ]}
      parts={[
        { title: "Het idee", text: "Een spel dat je samen speelt in een stad die je kent, en waarin goed kijken en praten meer oplevert dan snel reageren." },
        { title: "De wereld", text: "Houten in 3D, opgebouwd uit open kaartgegevens: gebouwen, wegen en water liggen waar ze in het echt liggen. Je rijdt dus over het echte wegennet." },
        { title: "Het spel", text: "De meldingen en de mensen zijn verzonnen. Ter plaatse voer je een gesprek en maak je keuzes. Je krijgt punten voor hoe goed je helpt, niet voor hoe hard je rijdt." },
        { title: "Waar het nu staat", text: "De eerste speelbare versie staat online en werkt op tv, laptop en telefoon. Samen spelen kan nu op één scherm; meedoen met je eigen telefoon volgt later." },
      ]}
      made={[
        "Concept, naam en vormgeving",
        "Een 3D-stad in de browser, opgebouwd uit open kaartgegevens (3DBAG, BGT en BRT)",
        "Meldingen met gesprekken en keuzes, en een beoordeling op kwaliteit",
        "Spelvormen voor alleen, samen en in teams, en een weergave voor de televisie",
        "Voortgang die op je eigen apparaat wordt bewaard, zonder account",
        "De website speelterplaatse.nl",
      ]}
      source="Schermen van speelterplaatse.nl, opgenomen op 8 december 2026. De kaartgegevens komen uit openbare bronnen van de overheid."
    />
  );
}
