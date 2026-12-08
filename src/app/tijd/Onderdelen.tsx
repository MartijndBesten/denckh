import Image from "next/image";
import Link from "next/link";
import "./tijd.css";

export const TIJD_MAIL = "info@denckh.nl";
export const mailto = (onderwerp: string, tekst = "") =>
  `mailto:${TIJD_MAIL}?subject=${encodeURIComponent(onderwerp)}${tekst ? `&body=${encodeURIComponent(tekst)}` : ""}`;

export function TijdBalk() {
  return (
    <header className="tj-bar">
      <Link className="tj-merk" href="/tijd/" aria-label="Tijd., naar de productpagina">
        <Image src="/images/tijd/tijd-icoon-180.png" alt="" width={180} height={180} />
        <span>Tijd.</span>
      </Link>
      <nav aria-label="Tijd. navigatie">
        <Link href="/tijd/#functies">Functies</Link>
        <Link href="/tijd/#samen">Samen ouderschap</Link>
        <Link href="/tijd/#privacy">Privacy</Link>
        <Link href="/tijd/#faq">Vragen</Link>
        <Link href="/tijd/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function TijdVoet() {
  return (
    <footer className="tj-foot">
      <nav aria-label="Tijd. juridisch en contact">
        <Link href="/tijd/privacy/">Privacyverklaring</Link>
        <Link href="/tijd/voorwaarden/">Gebruiksvoorwaarden</Link>
        <a href={mailto("Tijd.")}>{TIJD_MAIL}</a>
        <Link href="/">denckh.nl</Link>
      </nav>
      <p className="tj-door">
        Een product van <Image src="/brand/denckh-logo-signature.svg" alt="Denckh." width={1000} height={302} />
      </p>
      <p className="tj-note">Tijd. is in ontwikkeling en nog niet beschikbaar in de App Store of Google Play. Wat hierboven staat, beschrijft wat de app moet gaan doen; per onderdeel staat erbij hoever het is.</p>
    </footer>
  );
}

/** Decoratief: de gezinskring uit het app-icoon (een zon met de kleuren van de kinderen). Geen schermafbeelding. */
export function Kring() {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label="Een gele zon omringd door vier gekleurde bollen: het gezin">
      <defs>
        <radialGradient id="tjzon" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#ff9f3a" /></radialGradient>
      </defs>
      <rect width="320" height="320" rx="72" fill="#1f2457" />
      <circle cx="160" cy="160" r="62" fill="url(#tjzon)" />
      <circle cx="238" cy="92" r="40" fill="#ff9e8a" />
      <circle cx="96" cy="100" r="22" fill="#d7c4ff" />
      <circle cx="82" cy="216" r="34" fill="#8ec1ff" />
      <circle cx="196" cy="240" r="28" fill="#8fdcc0" />
    </svg>
  );
}
