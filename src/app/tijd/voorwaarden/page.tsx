import type { Metadata } from "next";
import Link from "next/link";
import { TijdBalk, TijdVoet, mailto } from "../Onderdelen";

export const metadata: Metadata = {
  title: "Tijd. · Gebruiksvoorwaarden",
  description: "Gebruiksvoorwaarden voor Tijd., een product van Denckh.",
  alternates: { canonical: "/tijd/voorwaarden/" },
};

export default function TijdVoorwaarden() {
  return (
    <main id="inhoud" className="tj">
      <div className="shell">
        <TijdBalk />
        <article className="tj-legal">
          <p className="tj-status">Versie 1.0 · 9 december 2026</p>
          <h1>Gebruiksvoorwaarden Tijd.</h1>
          <p>Deze voorwaarden gelden voor het gebruik van de app Tijd. van Denckh.</p>
          <h2>Wat Tijd. is</h2>
          <p>Een hulpmiddel voor ouders om schermtijd voor hun kinderen samen te regelen. Het vervangt geen opvoeding en geen toezicht.</p>
          <h2>Gratis</h2>
          <p>Tijd. is gratis te downloaden en te gebruiken. Er zijn geen abonnementen en geen aankopen in de app. Mocht Denckh later betaalde onderdelen toevoegen, dan gebeurt dat alleen na een duidelijke aankondiging in de app en nooit automatisch.</p>
          <h2>Geen garantie op onomzeilbaarheid</h2>
          <p>Tijd. gebruikt de technieken die Apple toestaat (Schermtijd en Delen met gezin). Geen enkel hulpmiddel is waterdicht, en wat Apple niet toestaat, kan Tijd. niet.</p>
          <h2>Account en gebruik</h2>
          <p>Je bent ouder of wettelijk vertegenwoordiger van de kinderen die je toevoegt. Je houdt je wachtwoord, herstelcode en pincode geheim en geeft toegang aan een andere opvoeder alleen als je dat bewust wilt. Je gebruikt de app niet voor toezicht op anderen zonder hun medeweten of op volwassenen.</p>
          <h2>Beschikbaarheid</h2>
          <p>We doen ons best om Tijd. betrouwbaar beschikbaar te houden, maar kunnen geen ononderbroken werking garanderen. Bij een storing vallen de toestellen van kinderen terug op de laatst bekende regels.</p>
          <h2>Aansprakelijkheid</h2>
          <p>Tijd. wordt geleverd zoals het is. Denckh is niet aansprakelijk voor schade door het niet of niet tijdig werken van een limiet, voor zover de wet dat toestaat.</p>
          <h2>Beëindigen</h2>
          <p>Je kunt op elk moment stoppen door je account in de app te verwijderen. Denckh mag een account blokkeren bij misbruik.</p>
          <h2>Wijzigingen</h2>
          <p>Wijzigen deze voorwaarden, dan staat de nieuwe versie op deze pagina met een nieuwe datum. Op deze voorwaarden is Nederlands recht van toepassing.</p>
          <h2>Contact</h2>
          <p><a href={mailto("Voorwaarden Tijd.")}>info@denckh.nl</a> · Denckh · Vlierweg 54, Houten · KvK 83176896.</p>
          <p><Link href="/tijd/">← Terug naar Tijd.</Link></p>
        </article>
        <TijdVoet />
      </div>
    </main>
  );
}
