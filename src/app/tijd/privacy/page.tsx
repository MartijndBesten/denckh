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
          <p className="tj-status">Versie 1.0 · 9 december 2026</p>
          <h1>Privacyverklaring Tijd.</h1>
          <p>Tijd. is een app voor ouders om schermtijd van hun kinderen samen te regelen. Deze verklaring beschrijft welke gegevens de app verwerkt, waarom en hoe lang.</p>
          <h2>Wie is verantwoordelijk</h2>
          <p>Denckh · Vlierweg 54, Houten · KvK 83176896. Contact: <a href={mailto("Privacy Tijd.")}>info@denckh.nl</a>.</p>
          <h2>Welke gegevens</h2>
          <ul>
            <li>Ouders en opvoeders: e-mailadres, weergegeven naam, een niet-leesbare vorm van het wachtwoord en van de herstelcode, en of het e-mailadres is bevestigd.</li>
            <li>Kinderen: de naam die de ouder invult (een voornaam of bijnaam volstaat). Een kind heeft geen account bij Tijd.</li>
            <li>Toestellen: de naam van het toestel, het type (iPhone of iPad) en het gebruik in minuten per dag, per budget.</li>
            <li>Instellingen en afspraken: limieten, vrijgaven, modi, taken, aanvragen om extra tijd en een logboek van wijzigingen.</li>
            <li>Meldingen: een technisch token om een melding naar een toestel te sturen.</li>
          </ul>
          <p>Tijd. verzamelt geen locatie, contacten, berichten, foto&apos;s, browsegeschiedenis of advertentie-ID&apos;s, en gebruikt geen advertentie-, tracking- of analysediensten. Welke apps een ouder kiest of afsluit, blijft op het toestel: Apple geeft die keuze alleen als afgeschermde verwijzing door en de server krijgt alleen aantallen.</p>
          <h2>Waarvoor</h2>
          <p>Alleen om de app te laten werken: instellingen van de telefoon van een ouder naar het toestel van een kind brengen, gebruik en resterende tijd tonen, aanvragen en beloningen afhandelen, meldingen sturen, je account beveiligen en herstellen, en een logboek tonen. Grondslag: de uitvoering van de overeenkomst (de gebruiksvoorwaarden).</p>
          <h2>Wie verwerkt de gegevens</h2>
          <ul>
            <li>Cloudflare: hosting van de server en de database (opslag in de Europese Unie).</li>
            <li>Resend: verzending van e-mails voor het bevestigen van je e-mailadres en het herstellen van je wachtwoord.</li>
            <li>Apple: bezorging van pushmeldingen.</li>
          </ul>
          <p>Deze partijen verwerken gegevens alleen in opdracht van Denckh. Er is geen verkoop of doorgifte aan andere partijen. Waar een verwerker buiten de EU is gevestigd, gelden de standaardcontractbepalingen of het EU-VS-gegevensprivacykader.</p>
          <h2>Bewaren en verwijderen</h2>
          <p>Gegevens blijven bewaard zolang het gezinsaccount bestaat. De hoofdouder kan het account in de app verwijderen (Gezin → Account → Account verwijderen); dan worden het gezin, alle kinderprofielen, toestellen, instellingen, taken en het logboek direct gewist. Een kinderprofiel of een opvoeder kun je ook los verwijderen. Back-ups van de database worden na maximaal 30 dagen overschreven.</p>
          <h2>Kinderen</h2>
          <p>Tijd. is bedoeld voor ouders en opvoeders. Een ouder koppelt het toestel van een kind met een eenmalige code. Op het toestel van het kind is geen registratie, geen e-mailadres en geen reclame.</p>
          <h2>Beveiliging</h2>
          <p>Versleutelde verbindingen, wachtwoorden en codes niet leesbaar opgeslagen, toegang per gezin en per opvoeder, en een logboek van wijzigingen.</p>
          <h2>Je rechten</h2>
          <p>Je mag vragen welke gegevens we hebben, ze laten aanpassen, verwijderen of overdragen. Mail naar <a href={mailto("Privacyverzoek Tijd.")}>info@denckh.nl</a>; we reageren binnen een maand. Kom je er met ons niet uit, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
          <p><Link href="/tijd/">← Terug naar Tijd.</Link></p>
        </article>
        <TijdVoet />
      </div>
    </main>
  );
}
