import type { Metadata } from "next";
import Link from "next/link";
import { Kring, TijdBalk, TijdVoet, mailto } from "./Onderdelen";

// Tijd. — product van Denckh. Eerste versie gratis voor iPhone/iPad (besluit Martijn 9-12-2026); Android later.
// Live in de App Store sinds 15-12-2026 (NL en BE): https://apps.apple.com/nl/app/tijd/id6843998762
const title = "Tijd. · Minder scherm. Meer samen.";
const APP_STORE = "https://apps.apple.com/nl/app/tijd/id6843998762";
const description = "Tijd. helpt ouders schermtijd samen te regelen: per kind en per toestel, met extra tijd en afspraken. Gratis voor iPhone en iPad. Een product van Denckh.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/tijd/" },
  openGraph: {
    type: "website", locale: "nl_NL", siteName: "Denckh", url: "/tijd/", title, description,
    images: [{ url: "/images/tijd/og-tijd.png", width: 1200, height: 630, alt: "Tijd. Minder scherm. Meer samen. Een product van Denckh." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/tijd/og-tijd.png"] },
};

const product = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Tijd.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS, iPadOS",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description,
  url: "https://denckh.nl/tijd/",
  inLanguage: "nl-NL",
  image: "https://denckh.nl/images/tijd/tijd-icoon-512.png",
  publisher: { "@id": "https://denckh.nl/#organisatie" },
};

type Functie = { kleur: string; kop: string; tekst: string; stand: "test" | "plan" };
const FUNCTIES: Functie[] = [
  { kleur: "var(--tj-k1)", kop: "Dag- en weekbudget per toestel", tekst: "Elk toestel van elk kind heeft eigen regels. Een iPhone en een iPad lopen niet door elkaar.", stand: "test" },
  { kleur: "var(--tj-k2)", kop: "Extra tijd en tijdelijke vrijgave", tekst: "Met een paar tikken geef je 15 minuten extra, tot een tijdstip of de rest van de dag. Kinderen vragen zelf om extra tijd.", stand: "test" },
  { kleur: "var(--tj-k3)", kop: "Eigen budget voor een app", tekst: "Voor apps die extra aandacht vragen, zoals WhatsApp, YouTube of games, stel je een apart budget in (tot vijf per toestel). Welke apps erbij horen, kies je op het toestel van je kind.", stand: "test" },
  { kleur: "var(--tj-k4)", kop: "Modi: huiswerk en nachtrust", tekst: "Sluit groepen apps af op vaste momenten, bijvoorbeeld tijdens huiswerk of 's nachts. Een modus maakt de regels alleen strenger.", stand: "test" },
  { kleur: "var(--tj-k5)", kop: "Oudermodus", tekst: "Gebruik het toestel van je kind zelf, met je eigen pincode, zonder dat het van het budget van je kind afgaat. Het stopt vanzelf.", stand: "test" },
  { kleur: "var(--tj-zon)", kop: "Taken en schermtijdbeloning", tekst: "Een taak levert extra minuten op zodra jij akkoord geeft. Geen dubbele beloning bij dubbel tikken.", stand: "test" },
];

const SCHERMEN: [string, string, string][] = [
  ["tijd-ouder-vandaag", "De gezinskring: wie heeft nog tijd", "Scherm Vandaag van de ouder: vier kinderen in een kring rond de zon, een aanvraag om 15 minuten en de tijd per toestel."],
  ["tijd-extra-tijd", "Extra tijd geven in een paar tikken", "Per toestel extra tijd geven: knoppen voor 5 tot 60 minuten, andere tijd of vrijgeven."],
  ["tijd-kind-vandaag", "Het kind ziet hoeveel tijd er nog is", "Scherm van het kind: nog 1 uur 25, genoeg tot ongeveer 15.00, met een knop om extra tijd te vragen."],
];

const VRAGEN: [string, string][] = [
  ["Is Tijd. al te downloaden?", "Ja. Tijd. staat gratis in de App Store voor iPhone en iPad, in Nederland en België. Zoek op \"Tijd.\" of gebruik de knop op deze pagina. Er is nog geen Android-versie."],
  ["Wat heb ik nodig?", "Een iPhone voor de ouder en voor elk kind een iPhone of iPad met een eigen Apple-account in jullie Apple-gezin (Delen met gezin). Op het toestel van het kind geef je eenmalig toestemming voor Schermtijd en koppel je het met een code uit de app van de ouder."],
  ["Wat kost het?", "De eerste versie is gratis: geen abonnement, geen aankopen in de app en geen advertenties."],
  ["Wat kan Apple wel en niet?", "Tijd. gebruikt Apple Schermtijd-technieken voor kinderen in jullie Apple-gezin. Wat Apple niet toestaat, kan Tijd. niet: bijvoorbeeld losse websites afsluiten buiten de lijsten die Apple ondersteunt. Per functie leggen we uit wat wel en niet kan."],
  ["Kan mijn kind het omzeilen?", "Geen enkel hulpmiddel is waterdicht. Tijd. is ontworpen om offline, na een herstart en bij klokwijzigingen veilig terug te vallen. We beloven geen onomzeilbaar systeem."],
  ["Hoe betrouwbaar is versie 1.0?", "Tijd. is net verschenen. Koppelen, regels, extra tijd vragen en geven werken; het daadwerkelijk afsluiten van apps op echte toestellen van kinderen is in onze eigen praktijktest nog niet bewezen. Daar werken we aan in de volgende update. Gebruik je al een ander hulpmiddel voor schermtijd, houd dat dan aan tot je zelf hebt gezien dat Tijd. bij jullie apps afsluit."],
  ["Hoe gaat het met onze gegevens?", "Zo min mogelijk, alleen wat nodig is om de app te laten werken, zonder advertenties of tracking. Zie de privacyverklaring."],
  ["Kan een tweede opvoeder meedoen, ook na een scheiding?", "Ja, dat is de bedoeling: meerdere opvoeders met eigen accounts, en per opvoeder bepaal je welke kinderen die ziet en wat per kind mag."],
];

export default function TijdPage() {
  return (
    <main id="inhoud" className="tj">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <a className="tj-skip" href="#functies">Direct naar de functies</a>
      <div className="shell">
        <TijdBalk />

        <section className="tj-hero" aria-labelledby="tj-titel">
          <div>
            <p className="tj-status">Gratis in de App Store · iPhone en iPad</p>
            <h1 id="tj-titel">Minder scherm. Meer samen.</h1>
            <p className="tj-lead">Tijd. helpt ouders om schermtijd samen te regelen: per kind en per toestel, met extra tijd en afspraken in plaats van ruzie.</p>
            <p className="tj-pos">Eén gezin. Alle opvoeders. Gratis.</p>
            <div className="tj-actions">
              <a className="tj-knop" href={APP_STORE}>Download in de App Store</a>
              <Link className="tj-knop tj-knop--rand" href="#functies">Bekijk de functies</Link>
            </div>
          </div>
          <div className="tj-kring"><Kring /></div>
        </section>

        <section className="tj-sec" id="functies" aria-labelledby="tj-functies">
          <header className="tj-head">
            <h2 id="tj-functies">Wat Tijd. doet.</h2>
            <p>Deze functies zitten in versie 1.0 voor iPhone en iPad. Ze zijn getest met voorbeeldgegevens. Het daadwerkelijk afsluiten van apps op echte toestellen van kinderen is nog niet bewezen; daar werken we aan in de volgende update. Tijd. werkt bovenop Apple Schermtijd; wat Apple niet toestaat, kan Tijd. niet.</p>
          </header>
          <ul className="tj-grid">
            {FUNCTIES.map((f) => (
              <li className="tj-card" key={f.kop}>
                <span className="tj-bol" style={{ background: f.kleur }} aria-hidden="true" />
                <h3>{f.kop}</h3>
                <p>{f.tekst}</p>
                <span className={`tj-badge${f.stand === "plan" ? " tj-badge--plan" : ""}`}>{f.stand === "test" ? "In versie 1.0" : "Gepland"}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="tj-sec" id="samen" aria-labelledby="tj-samen">
          <div className="tj-paneel">
            <div className="tj-twee">
              <div>
                <h2 id="tj-samen">Samen ouderschap.</h2>
                <p>Meerdere opvoeders hebben een eigen account in hetzelfde gezin. Samen beslissen kan, ook als jullie niet meer samenwonen.</p>
              </div>
              <div>
                <h3>Per kind bepaal je wat een opvoeder mag.</h3>
                <p>De hoofdouder kiest per opvoeder welke kinderen die ziet en of die limieten mag wijzigen, aanvragen beoordelen of de activiteit bekijken. Elke wijziging staat in het logboek.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="tj-sec" aria-labelledby="tj-platform">
          <header className="tj-head">
            <h2 id="tj-platform">iPhone en iPad.</h2>
            <p>Eén gezinsaccount voor alle toestellen. Ouders beheren alles vanaf hun eigen iPhone; elk toestel van een kind houdt eigen regels.</p>
          </header>
          <ul className="tj-grid">
            <li className="tj-card"><h3>Apple</h3><p>iPhone en iPad via Apple Schermtijd (Delen met gezin). Het kind gebruikt een eigen Apple-account in jullie gezin.</p></li>
            <li className="tj-card"><h3>Android</h3><p>Er is nog geen Android-versie.</p></li>
            <li className="tj-card"><h3>Gratis</h3><p>De eerste versie is gratis te downloaden en te gebruiken, zonder abonnement en zonder aankopen in de app.</p></li>
          </ul>
        </section>

        <section className="tj-sec" aria-labelledby="tj-taken">
          <header className="tj-head">
            <h2 id="tj-taken">Taken en schermtijdbeloning.</h2>
            <p>Een ouder zet een taak klaar, bijvoorbeeld tafel dekken. Het kind meldt dat het klaar is, de ouder keurt goed en het kind krijgt de afgesproken extra minuten. Per taak maximaal 60 minuten.</p>
          </header>
        </section>

        <section className="tj-sec" aria-labelledby="tj-schermen">
          <header className="tj-head">
            <h2 id="tj-schermen">Zo ziet het eruit.</h2>
            <p>Schermafbeeldingen uit versie 1.0, in de demomodus met een verzonnen gezin.</p>
          </header>
          <div className="tj-shots">
            {SCHERMEN.map(([src, t, alt]) => (
              <figure className="tj-shot" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element -- statische export, vaste afmetingen */}
                <img className="tj-shot__img" src={`/images/tijd/${src}.webp`} alt={alt} width={540} height={1173} loading="lazy" />
                <figcaption>{t}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="tj-sec" id="privacy" aria-labelledby="tj-privacy">
          <header className="tj-head">
            <h2 id="tj-privacy">Privacy en beveiliging.</h2>
            <p>Geen advertenties, geen tracking, geen verkoop van gegevens. Je kind heeft geen eigen account: een ouder koppelt het toestel met een eenmalige code.</p>
          </header>
          <ul className="tj-grid">
            <li className="tj-card"><h3>Weinig gegevens</h3><p>E-mailadres van ouders, namen van kinderen en toestellen, gebruik in minuten en je instellingen. Geen locatie, contacten, berichten of foto&apos;s.</p></li>
            <li className="tj-card"><h3>Keuzes blijven op het toestel</h3><p>Welke apps je afsluit, blijft op het toestel zelf. Apple geeft die keuzes alleen als afgeschermde verwijzing door.</p></li>
            <li className="tj-card"><h3>Beveiligd</h3><p>Versleutelde verbinding, wachtwoorden niet leesbaar opgeslagen, toegang per gezin en per opvoeder, en een logboek van wijzigingen.</p></li>
          </ul>
          <p className="tj-note"><Link href="/tijd/privacy/">Lees de privacyverklaring</Link> en de <Link href="/tijd/voorwaarden/">gebruiksvoorwaarden</Link>.</p>
        </section>

        <section className="tj-sec" id="faq" aria-labelledby="tj-faq">
          <header className="tj-head"><h2 id="tj-faq">Veelgestelde vragen.</h2></header>
          <div className="tj-faq">
            {VRAGEN.map(([v, a]) => (
              <details key={v}><summary>{v}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section className="tj-sec" id="contact" aria-labelledby="tj-contact">
          <div className="tj-paneel">
            <h2 id="tj-contact">Ondersteuning en contact.</h2>
            <p>Vragen of een probleem? Kijk bij <Link className="tj-lichtlink" href="/tijd/hulp/">hulp</Link> of mail naar <a className="tj-lichtlink" href={mailto("Tijd.")}>info@denckh.nl</a>. Ik reageer zelf.</p>
            <div className="tj-stores" aria-label="Beschikbaarheid">
              <a className="tj-knop tj-knop--licht" href={APP_STORE}>Download in de App Store</a>
              <span className="tj-knop tj-knop--licht" aria-disabled="true">Google Play: nog niet</span>
            </div>
          </div>
        </section>

        <TijdVoet />
      </div>
    </main>
  );
}
