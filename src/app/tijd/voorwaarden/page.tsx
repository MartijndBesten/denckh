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
          <p className="tj-status">Versie voor de testfase · 8 december 2026</p>
          <h1>Gebruiksvoorwaarden Tijd.</h1>
          <p>Tijd. is nog niet openbaar beschikbaar. Deze voorwaarden gelden voor het testen van de app. Vóór publicatie komt een definitieve versie, inclusief abonnementsvoorwaarden.</p>
          <h2>Wat Tijd. is</h2>
          <p>Een hulpmiddel voor ouders om schermtijd voor hun kinderen samen te regelen. Het vervangt geen opvoeding en geen toezicht.</p>
          <h2>Geen garantie op onomzeilbaarheid</h2>
          <p>Tijd. gebruikt de technieken die Apple en Google toestaan. Geen enkel hulpmiddel is waterdicht, en wat die platforms niet toestaan, kan Tijd. niet. Beperkingen staan per functie op de productpagina.</p>
          <h2>Account en gebruik</h2>
          <p>Je bent ouder of wettelijk vertegenwoordiger van de kinderen die je toevoegt. Je houdt je wachtwoord en pincode geheim en geeft toegang aan een andere opvoeder alleen als je dat bewust wilt. Je gebruikt de app niet voor toezicht op volwassenen zonder hun medeweten.</p>
          <h2>Abonnement</h2>
          <p>Tijd. wordt een betaald product met één abonnement per gezin. Prijs en looptijd zijn nog niet vastgesteld en er zijn nog geen aankopen mogelijk. Betalen en opzeggen gaat straks via Apple of Google.</p>
          <h2>Aansprakelijkheid</h2>
          <p>Tijd. wordt zonder garantie geleverd in de testfase. Denckh is niet aansprakelijk voor schade door het niet of niet tijdig werken van een limiet, voor zover de wet dat toestaat.</p>
          <h2>Contact</h2>
          <p><a href={mailto("Voorwaarden Tijd.")}>info@denckh.nl</a> · Denckh · Vlierweg 54, Houten · KvK 83176896.</p>
          <p><Link href="/tijd/">← Terug naar Tijd.</Link></p>
        </article>
        <TijdVoet />
      </div>
    </main>
  );
}
