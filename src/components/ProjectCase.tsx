import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";
import { PROJECTEN } from "@/lib/projecten";

// Projectpagina met echte schermafbeeldingen (B-085). Zelfde opbouw als /projecten/deegh/: idee, Denckh, vorm.
export type Shot = { src: string; alt: string; width: number; height: number; /** Liggend beeld (desktop) in plaats van een telefoonscherm. */ breed?: boolean };
export type ProjectCaseProps = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  facts?: { idee: string; denckh: string; vorm: string };
  /** Eigen indeling in plaats van idee/Denckh/vorm (bijv. vraag, oplossing, achter de schermen, resultaat). */
  parts?: { title: string; text: string }[];
  /** Korte opsomming van wat Denckh maakte. */
  made?: string[];
  shots: Shot[];
  link: { label: string; href: string };
  /** Zelf proberen: een directe route naar de werkende versie. */
  /** Id uit de projectcatalogus: toont de gecontroleerde App Store-link als die er is. */
  projectId?: string;
  probeer?: { titel: string; tekst: string; label: string; href: string };
  source: string;
};

export function ProjectCase({ eyebrow, title, lead, facts, parts, made, shots, link, probeer, projectId, source }: ProjectCaseProps) {
  const appStore = projectId ? PROJECTEN.find((p) => p.id === projectId)?.appStore : undefined;
  return (
    <main id="inhoud">
      <div className="section-shell case-page">
        <Header compact />
        <Link className="back-link" href="/projecten/">← Alle projecten</Link>
        <header className="case-page__header">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
          <p className="case__links"><a className="link-draw" href={link.href} rel="noopener">{link.label} →</a>{appStore && <a className="link-draw" href={appStore} rel="noopener">Download in de App Store →</a>}</p>
        </header>
        <div className="case-page__shots">
          {shots.map((s) => (
            <Image key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} className={s.breed ? "is-breed" : undefined} sizes={s.breed ? "(max-width: 760px) 92vw, 736px" : "(max-width: 760px) 90vw, 360px"} />
          ))}
        </div>
        {probeer && (
          <aside className="case-page__try" aria-label="Zelf proberen">
            <p><strong>{probeer.titel}</strong>{probeer.tekst}</p>
            <a href={probeer.href} rel="noopener">{probeer.label} →</a>
          </aside>
        )}
        {facts && (
          <div className="case-page__facts">
            <section><h2>Idee</h2><p>{facts.idee}</p></section>
            <section><h2>Denckh</h2><p>{facts.denckh}</p></section>
            <section><h2>Vorm</h2><p>{facts.vorm}</p></section>
          </div>
        )}
        {parts && (
          <div className="case-page__parts">
            {parts.map((part) => <section key={part.title}><h2>{part.title}</h2><p>{part.text}</p></section>)}
          </div>
        )}
        {made && (
          <section className="case-page__made">
            <h2>Wat Denckh maakte</h2>
            <ul>{made.map((m) => <li key={m}>{m}</li>)}</ul>
          </section>
        )}
        <aside className="case-page__source"><strong>Over de beelden</strong><p>{source}</p></aside>
        <div className="case-page__next"><p>Heb je zelf iets dat vorm mag krijgen?</p><Link className="button button--dark" href="/#contact">Vertel het me</Link></div>
        <Footer />
      </div>
    </main>
  );
}
