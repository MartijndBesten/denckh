// Het openbare portfolio. De gegevens komen uit src/data/projecten.json: een gecontroleerde export met alleen
// vrijgegeven velden uit de besloten projectcatalogus (repo denckh-instagram, tools/catalogus.mjs).
// Niet met de hand bewerken: wijzig de catalogus en draai de export opnieuw.
import data from "@/data/projecten.json";

export type Categorie = "Websites & merken" | "Apps & software" | "Interactieve spellen & ervaringen" | "Slimme techniek & automatisering";

export type Project = {
  id: string;
  naam: string;
  categorie: Categorie;
  /** Eigen product, werk voor een opdrachtgever, eigen project … */
  soort: string;
  /** Korte regel boven de naam: van wat naar wat. */
  kern: string;
  tekst: string;
  /** Alleen bij werk dat nog niet af of algemeen beschikbaar is. */
  status?: string;
  url?: string;
  /** Gecontroleerde pagina in de App Store. */
  appStore?: string;
  urlLabel?: string;
  /** Eigen pagina op denckh.nl. */
  pagina?: string;
  beeld?: { src: string; alt: string };
  /** Schematische vorm als er geen beeld getoond mag of kan worden. */
  vorm?: string;
  uitgelicht?: boolean;
};

export const CATEGORIEEN = data.categorieen as Categorie[];
export const PROJECTEN = data.projecten as Project[];
export const UITGELICHT = PROJECTEN.filter((p) => p.uitgelicht);
