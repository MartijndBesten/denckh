import type { Metadata } from "next";
import Link from "next/link";
import { Kring, TijdBalk, TijdVoet, mailto } from "./Onderdelen";

// Tijd. — product van Denckh. Alleen functies die in de app zijn gebouwd en lokaal getest worden als "in test" genoemd;
// niets is al bewezen op echte kindtoestellen, dus de pagina zegt dat. Geen prijzen, geen store-links tot de apps bestaan.
const title = "Tijd. · Minder scherm. Meer samen.";
const description = "Tijd. helpt ouders schermtijd samen te regelen: één gezin, één abonnement, op Apple én Android. In ontwikkeling; testen alleen op uitnodiging. Een product van Denckh.";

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
  operatingSystem: "iOS, Android",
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
  { kleur: "var(--tj-k3)", kop: "Eigen budget voor een app", tekst: "Voor een app of groep die extra aandacht vraagt, zoals WhatsApp of games, stel je een apart budget in.", stand: "test" },
  { kleur: "var(--tj-k4)", kop: "Modi: huiswerk en nachtrust", tekst: "Sluit groepen apps af op vaste momenten, bijvoorbeeld tijdens huiswerk of 's nachts. Een modus maakt de regels alleen strenger.", stand: "test" },
  { kleur: "var(--tj-k5)", kop: "Oudermodus", tekst: "Gebruik het toestel van je kind zelf, met je eigen pincode, zonder dat het van het budget van je kind afgaat. Het stopt vanzelf.", stand: "test" },
  { kleur: "var(--tj-zon)", kop: "Taken en schermtijdbeloning", tekst: "Een taak levert extra minuten op zodra jij akkoord geeft. Geen dubbele beloning bij dubbel tikken.", stand: "test" },
];

const VRAGEN: [string, string][] = [
  ["Is Tijd. al te downloaden?", "Nee. Tijd. is in ontwikkeling en wordt eerst getest binnen één gezin. Meedoen aan de test kan alleen op uitnodiging; de app zelf en de gezinsgegevens zijn besloten en niet openbaar. Zodra de app in de App Store en Google Play staat, vind je de links hier."],
  ["Werkt het op iPhone én Android?", "Dat is het doel: één gezin, ook als vader een iPhone heeft, moeder een Android-telefoon en de kinderen allebei. Instellingen die je op het ene platform wijzigt, blijven op het andere behouden. De Apple-app en de Android-app worden apart gebouwd; wat al werkt op echte kindertoestellen, melden we pas als het bewezen is."],
  ["Wat kost het?", "Eén abonnement per gezin, ongeacht het aantal toestellen en opvoeders binnen de grenzen van de app. De prijs is nog niet bepaald. Er zijn nog geen aankopen mogelijk."],
  ["Kunnen we dubbel betalen als we iPhone én Android gebruiken?", "Dat willen we uitsluiten: er is één abonnement per gezin, op welk platform het ook is afgesloten. Of dat in de praktijk sluitend is, bewijzen we met testaankopen voordat de apps verschijnen."],
  ["Wat kan Apple wel en niet?", "Tijd. gebruikt Apple Schermtijd-technieken voor kinderen in jullie Apple-gezin. Wat Apple niet toestaat, kan Tijd. niet: bijvoorbeeld losse websites afsluiten buiten de lijsten die Apple ondersteunt. Per functie leggen we uit wat wel en niet kan."],
  ["Kan mijn kind het omzeilen?", "Geen enkel hulpmiddel is waterdicht. Tijd. is ontworpen om offline, na een herstart en bij klokwijzigingen veilig terug te vallen, maar dat wordt pas op echte kindertoestellen definitief gecontroleerd. We beloven dus geen onomzeilbaar systeem."],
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
            <p className="tj-status">In ontwikkeling · nog niet in de winkels · testen alleen op uitnodiging</p>
            <h1 id="tj-titel">Minder scherm. Meer samen.</h1>
            <p className="tj-lead">Tijd. helpt ouders om schermtijd samen te regelen: per kind en per toestel, met extra tijd en afspraken in plaats van ruzie.</p>
            <p className="tj-pos">Eén gezin. Eén abonnement. Apple én Android.</p>
            <div className="tj-actions">
              <a className="tj-knop" href={mailto("Tijd. testgezin", "Hallo,\n\nIk wil graag op de hoogte blijven van Tijd.\n\nMet vriendelijke groet,\n")}>Houd me op de hoogte</a>
              <Link className="tj-knop tj-knop--rand" href="#functies">Bekijk de functies</Link>
            </div>
          </div>
          <div className="tj-kring"><Kring /></div>
        </section>

        <section className="tj-sec" id="functies" aria-labelledby="tj-functies">
          <header className="tj-head">
            <h2 id="tj-functies">Wat Tijd. doet.</h2>
            <p>Alles hieronder is in de app gebouwd en getest op een computer. Het werkt nog niet bewezen op de toestellen van kinderen; dat is de volgende stap.</p>
          </header>
          <ul className="tj-grid">
            {FUNCTIES.map((f) => (
              <li className="tj-card" key={f.kop}>
                <span className="tj-bol" style={{ background: f.kleur }} aria-hidden="true" />
                <h3>{f.kop}</h3>
                <p>{f.tekst}</p>
                <span className={`tj-badge${f.stand === "plan" ? " tj-badge--plan" : ""}`}>{f.stand === "test" ? "Gebouwd · praktijktest volgt" : "Gepland"}</span>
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
            <h2 id="tj-platform">Apple én Android.</h2>
            <p>Eén backend, één gezinsaccount en één abonnement voor iPhone, iPad en Android. Onbekende instellingen van het andere platform blijven bewaard als je op het ene platform iets wijzigt.</p>
          </header>
          <ul className="tj-grid">
            <li className="tj-card"><h3>Apple</h3><p>iPhone en iPad via Apple Schermtijd-technieken. In ontwikkeling, nog niet getest op een echt kindertoestel.</p></li>
            <li className="tj-card"><h3>Android</h3><p>Telefoon en tablet. In ontwikkeling door een aparte sessie van dezelfde ontwikkelaar; nog niet beschikbaar.</p></li>
            <li className="tj-card"><h3>Eén abonnement</h3><p>Betaald via Apple of Google, geldend voor het hele gezin. Prijs volgt later; er zijn nog geen aankopen.</p></li>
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
            <p>De schermafbeeldingen komen uit de app met fictieve gezinsgegevens, zodra de eerste testversie ze heeft opgeleverd.</p>
          </header>
          <div className="tj-shots">
            {["De gezinskring: wie heeft nog tijd", "Extra tijd geven in twee tikken", "Taken en beloningen"].map((t) => (
              <figure className="tj-shot" key={t}>
                <div className="tj-shot__frame">Schermafbeelding volgt</div>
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
            <p>Vragen, een idee of zin om mee te testen? Mail naar <a className="tj-lichtlink" href={mailto("Tijd.")}>info@denckh.nl</a>. Ik reageer zelf.</p>
            <div className="tj-stores" aria-label="Beschikbaarheid">
              <span className="tj-knop tj-knop--licht" aria-disabled="true">App Store: nog niet beschikbaar</span>
              <span className="tj-knop tj-knop--licht" aria-disabled="true">Google Play: nog niet beschikbaar</span>
            </div>
          </div>
        </section>

        <TijdVoet />
      </div>
    </main>
  );
}
