import type { Metadata } from "next";
import { ProjectCase } from "@/components/ProjectCase";

const description = "Bijbelreis is een interactieve atlas voor naast je eigen Bijbel: volg de reizen op de kaart, met tijdlijn, wie-is-wie, speurtocht en lesroutes. Een eigen product van Denckh.";

export const metadata: Metadata = {
  title: "Bijbelreis: interactieve Bijbelatlas",
  description,
  alternates: { canonical: "/projecten/bijbelreis/" },
  openGraph: { type: "article", locale: "nl_NL", siteName: "Denckh", url: "/projecten/bijbelreis/", title: "Bijbelreis: interactieve Bijbelatlas · Denckh", description, images: [{ url: "/og.png", width: 1200, height: 630, alt: "denckh. van idee naar vorm" }] },
};

// Geverifieerd op 8 december 2026 (docs/cases/bijbelreis.md). Teksten komen overeen met de projectcatalogus.
export default function Case() {
  return (
    <ProjectCase
      eyebrow="eigen product · web en app"
      title={<>Op reis door de Bijbel,<br /><em>met de kaart erbij.</em></>}
      lead="Een interactieve atlas voor naast je eigen Bijbel. Je volgt de reizen stap voor stap op de kaart en ziet waar het gebeurde, hoe ver het was en wie erbij hoorde."
      link={{ label: "Bekijk Bijbelreis", href: "https://bijbelreis.nl" }}
      projectId="bijbelreis"
      probeer={{ titel: "Begin de reis.", tekst: "De atlas opent in de browser. Je hebt geen account nodig.", label: "Open Bijbelreis", href: "https://bijbelreis.nl" }}
      shots={[
        { src: "/images/projecten/bijbelreis-home.webp", alt: "Startpagina van bijbelreis.nl: Op reis door de Bijbel, met knoppen voor verhalen, reis, wie is wie, tijdlijn, speurtocht en paspoort.", width: 1200, height: 750, breed: true },
        { src: "/images/projecten/bijbelreis-start.webp", alt: "Bijbelreis op de telefoon: begin de reis bij Abraham, of kies een geschiedenis.", width: 540, height: 1169 },
        { src: "/images/projecten/bijbelreis-lessen.webp", alt: "Lesroutes van Bijbelreis: samen de Bijbel ontdekken in vier stappen, met routes zoals De aartsvaders in vier weken en Jozef in drie weken.", width: 1200, height: 750, breed: true },
      ]}
      parts={[
        { title: "De vraag", text: "Bijbelverhalen spelen zich af op plekken die voor kinderen abstract blijven. Waar lag Ur? Hoe ver was het naar Egypte? Wie was familie van wie?" },
        { title: "De oplossing", text: "Een atlas die meeloopt met het verhaal. Elke geschiedenis heeft een route op de kaart, in stappen, met de stand van toen en van nu. De Bijbel zelf blijft ernaast open liggen." },
        { title: "Voor thuis en voor groepen", text: "Kinderen en ouders lezen samen. Voor de zondagsschool, club, catechisatie en de klas zijn er lesroutes met vragen en een presentatie voor het digibord." },
        { title: "Het resultaat", text: "Bijbelreis staat op bijbelreis.nl en als app in de App Store. De app begint met één vraag: wat lees je vandaag?" },
      ]}
      made={[
        "Concept, naam, beeldmerk en huisstijl",
        "166 geschiedenissen van de schepping tot Openbaring, elk met een route op de kaart",
        "Wie is wie, een tijdlijn, een speurtocht en een stempelpaspoort",
        "Hoe ver? Nederland op ware grootte over de kaart gelegd",
        "Lesroutes met vragen en een presentatie voor groepen",
        "De website bijbelreis.nl en de app voor de iPhone",
      ]}
      source="Schermen van bijbelreis.nl, opgenomen op 8 december 2026."
    />
  );
}
