import type { Metadata } from "next";
import { ProjectCase } from "@/components/ProjectCase";

const description = "Raadkoord. is een muziekquiz en muziekbingo om samen te spelen: thuis, in de kerk of op de clubavond. Op het web en als iPhone-app. Een eigen product van Denckh.";

export const metadata: Metadata = {
  title: "Raadkoord. muziekquiz en muziekbingo",
  description,
  alternates: { canonical: "/projecten/raadkoord/" },
  openGraph: { type: "article", locale: "nl_NL", siteName: "Denckh", url: "/projecten/raadkoord/", title: "Raadkoord. muziekquiz en muziekbingo · Denckh", description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "denckh. van idee naar vorm" }] },
};

// Geverifieerd op 8 december 2026 (docs/cases/raadkoord.md). Teksten komen overeen met de projectcatalogus.
export default function Case() {
  return (
    <ProjectCase
      eyebrow="eigen product · spel"
      title={<>Samen muziek raden,<br /><em>één lied tegelijk.</em></>}
      lead="Een muziekquiz en muziekbingo voor thuis, in de kerk of op de clubavond. Iedereen doet mee op zijn eigen telefoon."
      link={{ label: "Bekijk Raadkoord.", href: "https://raadkoord.nl" }}
      projectId="raadkoord"
      probeer={{ titel: "Speel het zelf.", tekst: "Je begint meteen in de browser, zonder iets te installeren en zonder account.", label: "Open Raadkoord.", href: "https://raadkoord.nl/speel" }}
      shots={[
        { src: "/images/projecten/raadkoord-home.webp", alt: "Startpagina van raadkoord.nl: Samen muziek raden, één lied tegelijk, met een telefoon waarop muziekquiz en muziekbingo te kiezen zijn.", width: 1200, height: 750, breed: true },
        { src: "/images/projecten/raadkoord-spel.webp", alt: "Keuzescherm van Raadkoord. op de telefoon: Kerst, muziekquiz, muziekbingo en meedoen met een spelcode.", width: 540, height: 1169 },
        { src: "/images/projecten/raadkoord-doe.webp", alt: "Scherm Doe mee van Raadkoord.: vul de spelcode van het grote scherm in, of scan de QR-code.", width: 540, height: 1169 },
      ]}
      parts={[
        { title: "De vraag", text: "Samen muziek raden is leuk, maar het vraagt meestal om losse lijstjes, een quizmaster en geknutsel met een scherm. Kan dat in één keer goed, voor een groep die elkaar net wel of net niet kent?" },
        { title: "De oplossing", text: "Eén spel dat je direct start. Het grote scherm toont een spelcode, iedereen doet mee op zijn eigen telefoon en niemand hoeft een account te maken of iets te installeren." },
        { title: "Voor wie", text: "Voor een avond thuis, de jeugdvereniging, catechisatie, een kerkavond, het koor of een ouderenmiddag. Met psalmen, christelijke muziek en een kersteditie." },
        { title: "Het resultaat", text: "Raadkoord. staat op raadkoord.nl en als app in de App Store. De muziek zelf speel je af via je eigen muziekdienst; Raadkoord. levert het spel eromheen." },
      ]}
      made={[
        "Concept, naam, logo en huisstijl",
        "Muziekquiz waarbij iedereen op zijn eigen telefoon antwoordt, met een spelcode en een groot scherm",
        "Muziekbingo met kaarten om te printen of op de telefoon",
        "Een kennisquiz die ook zonder internet werkt",
        "Een bibliotheek met psalmen en liederen, elk met een korte uitleg",
        "Een kersteditie, een handleiding en een snelstartgids",
        "De website raadkoord.nl en de app voor de iPhone",
      ]}
      source="Schermen van raadkoord.nl, opgenomen op 8 december 2026."
    />
  );
}
