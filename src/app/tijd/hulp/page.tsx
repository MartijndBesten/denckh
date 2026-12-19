import type { Metadata } from "next";
import Link from "next/link";
import { TijdBalk, TijdVoet, mailto } from "../Onderdelen";

export const metadata: Metadata = {
  title: "Tijd. · Hulp",
  description: "Hulp bij Tijd.: beginnen, een toestel van je kind koppelen, wachtwoord vergeten en account verwijderen.",
  alternates: { canonical: "/tijd/hulp/" },
};

const APP_STORE = "https://apps.apple.com/nl/app/tijd/id6843998762";

const STAPPEN: [string, string][] = [
  ["Wat heb ik nodig?", "Een iPhone voor jezelf en voor elk kind een iPhone of iPad (iOS 17.4 of nieuwer). Je kind heeft een eigen Apple-account in jullie Apple-gezin: Instellingen → je naam → Gezin. Is je kind jonger dan 13, dan maak je dat account daar aan als ouder."],
  ["Beginnen", "Installeer Tijd. uit de App Store op je eigen iPhone (zoek op Tijd. of gebruik de link onderaan). Wil je eerst rondkijken, kies dan Demo als ouder: dan zie je een verzonnen gezin en wordt er niets afgesloten. Kies daarna Ik ben ouder en maak een gezin aan. Voeg daarna je kinderen toe. Bewaar de herstelcode die je krijgt: daarmee zet je een nieuw wachtwoord als je het vergeten bent."],
  ["Het toestel van je kind koppelen", "Installeer Tijd. op de iPhone of iPad van je kind (vanaf het account van je kind; bij Vraag om te kopen keur jij het goed). Kies daar Dit is het toestel van een kind, geef met je eigen Apple-account toestemming voor Schermtijd en vul de koppelcode in die je in je eigen app bij het kind ziet."],
  ["Een tweede opvoeder", "Ga naar Gezin → Tweede ouder uitnodigen. De ander installeert Tijd., kiest Uitnodiging en vult de code in. Per opvoeder bepaal je welke kinderen die ziet en wat die mag."],
  ["Wachtwoord vergeten", "Kies bij Inloggen Wachtwoord vergeten? Met een bevestigd e-mailadres krijg je een herstelmail; anders gebruik je je herstelcode."],
  ["Een toestel ontkoppelen", "Open bij het kind het toestel en kies Ontkoppelen. Het toestel verliest dan de regels van Tijd."],
  ["Account verwijderen", "Gezin → Account → Account verwijderen. Alleen de hoofdouder kan het gezin verwijderen; alle gegevens worden direct gewist."],
  ["Apps voor een budget kiezen", "Welke apps bij een budget of groep horen, kies je op het toestel van je kind zelf: Apps → Apps beheren (ouder), na ontgrendelen door een ouder. Apple geeft die keuze niet door aan je eigen telefoon. Zonder gekozen apps sluit Tijd. niets af."],
  ["Het werkt niet zoals verwacht", "Controleer op het toestel van je kind of Schermtijd aan staat (Instellingen → Schermtijd), of er apps gekozen zijn en of het toestel internet heeft. Het toestel van je kind moet een kinderaccount in jullie Apple-gezin gebruiken; met een volwassen Apple-account kan Apple geen toestemming voor Schermtijd geven. Tijd. 1.0 is nieuw en het afsluiten van apps is op echte toestellen nog niet bewezen: houd een ander hulpmiddel voor schermtijd aan tot je hebt gezien dat het bij jullie werkt. Lukt het niet, mail ons met het type toestel en wat je ziet."],
];

export default function TijdHulp() {
  return (
    <main id="inhoud" className="tj">
      <div className="shell">
        <TijdBalk />
        <article className="tj-legal">
          <h1>Hulp bij Tijd.</h1>
          {STAPPEN.map(([kop, tekst]) => (
            <section key={kop}><h2>{kop}</h2><p>{tekst}</p></section>
          ))}
          <h2>Downloaden</h2>
          <p>Tijd. is gratis voor iPhone en iPad (iOS 17.4 of nieuwer) in Nederland en België: <a href={APP_STORE}>Tijd. in de App Store</a>.</p>
          <h2>Contact</h2>
          <p>Vraag of probleem? Mail naar <a href={mailto("Hulp Tijd.")}>info@denckh.nl</a>. Je krijgt binnen twee werkdagen antwoord.</p>
          <p><Link href="/tijd/">← Terug naar Tijd.</Link></p>
        </article>
        <TijdVoet />
      </div>
    </main>
  );
}
