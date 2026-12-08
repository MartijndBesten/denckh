import type { Metadata } from "next";
import Link from "next/link";
import { TijdBalk, TijdVoet, mailto } from "../Onderdelen";

export const metadata: Metadata = {
  title: "Tijd. · Privacyverklaring",
  description: "Hoe Tijd., een product van Denckh, met gegevens omgaat.",
  alternates: { canonical: "/tijd/privacy/" },
};

export default function TijdPrivacy() {
  return (
    <main id="inhoud" className="tj">
      <div className="shell">
        <TijdBalk />
        <article className="tj-legal">
          <p className="tj-status">Versie voor de testfase · 8 december 2026</p>
          <h1>Privacyverklaring Tijd.</h1>
          <p>Tijd. is nog in ontwikkeling en wordt getest binnen één gezin. Deze tekst beschrijft hoe de app nu met gegevens omgaat. De definitieve versie komt vóór de publicatie in de App Store en Google Play.</p>
          <h2>Wie is verantwoordelijk</h2>
          <p>Denckh · Vlierweg 54, Houten · KvK 83176896. Contact: <a href={mailto("Privacy Tijd.")}>info@denckh.nl</a>.</p>
          <h2>Welke gegevens</h2>
          <ul>
            <li>Ouders: e-mailadres, weergegeven naam en een niet-leesbare vorm van het wachtwoord.</li>
            <li>Kinderen: de naam die de ouder invult (een voornaam of bijnaam volstaat). Een kind heeft geen account.</li>
            <li>Toestellen: de naam van het toestel, het type en het gebruik in minuten per dag.</li>
            <li>Instellingen en afspraken: limieten, vrijgaven, taken, aanvragen en een logboek van wijzigingen.</li>
            <li>Meldingen: een technisch token om een melding naar het toestel te sturen.</li>
            <li>Abonnement: of het gezin een abonnement heeft en bij welke winkel. Betaalgegevens verwerken Apple en Google; Denckh ziet die niet.</li>
          </ul>
          <p>Tijd. verzamelt geen locatie, contacten, berichten, foto&apos;s of advertentie-ID&apos;s, en gebruikt geen advertentie- of analysediensten van derden. Welke apps een ouder afsluit, blijft op het toestel; de server krijgt alleen aantallen.</p>
          <h2>Waarvoor</h2>
          <p>Alleen om de app te laten werken: instellingen van de telefoon van een ouder naar het toestel van een kind brengen, aanvragen en beloningen afhandelen en een logboek tonen.</p>
          <h2>Waar staan de gegevens</h2>
          <p>Bij Cloudflare (een Amerikaans bedrijf) in een database die alleen voor Denckh toegankelijk is. Meldingen lopen via Apple en Google. Er is geen verkoop of doorgifte aan andere partijen.</p>
          <h2>Bewaren en verwijderen</h2>
          <p>Gegevens blijven bewaard zolang het gezinsaccount bestaat. Verwijderen van het account in de app is in ontwikkeling; tot die functie er is, kun je verwijdering vragen via <a href={mailto("Verwijderen account Tijd.")}>info@denckh.nl</a>.</p>
          <h2>Kinderen</h2>
          <p>Tijd. is voor ouders. Ouders koppelen het toestel van hun kind met een eenmalige code. Er is geen openbare registratie voor kinderen.</p>
          <h2>Je rechten</h2>
          <p>Je mag vragen welke gegevens we hebben, ze laten aanpassen of verwijderen. Kom je er met ons niet uit, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
          <p><Link href="/tijd/">← Terug naar Tijd.</Link></p>
        </article>
        <TijdVoet />
      </div>
    </main>
  );
}
