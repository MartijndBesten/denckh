"use client";

// Het portfolio als kaarten, te filteren op de vier soorten werk. Eén component voor de homepage (een selectie)
// en /projecten/ (alles). Beelden zijn echte schermafbeeldingen; waar geen beeld getoond mag worden staat een
// schematische vorm in dezelfde lijn als de rest van de site.
import Link from "next/link";
import { useMemo, useState } from "react";
import { linePath } from "@/lib/ink/geometry";
import { SHAPES } from "@/lib/ink/shapes";
import { CATEGORIEEN, type Categorie, type Project } from "@/lib/projecten";

const KORT: Record<Categorie, string> = {
  "Websites & merken": "Websites & merken",
  "Apps & software": "Apps & software",
  "Interactieve spellen & ervaringen": "Spellen & ervaringen",
  "Slimme techniek & automatisering": "Slimme techniek",
};

const W = 300, H = 186;

function Vorm({ vorm }: { vorm: string }) {
  const shape = useMemo(() => (SHAPES[vorm] ?? SHAPES.website)({ w: W, h: H }), [vorm]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="pf-card__vorm">
      <path d={linePath(shape.outline, shape.closed)} />
      {shape.details.map((d, i) => <path key={i} d={d} className={i === shape.details.length - 1 ? "is-accent" : undefined} />)}
    </svg>
  );
}

function Kaart({ p, eager }: { p: Project; eager: boolean }) {
  const intern = Boolean(p.pagina);
  const href = p.pagina ?? p.url;
  const beeld = (
    <div className={`pf-card__beeld${p.beeld ? "" : " pf-card__beeld--vorm"}`}>
      {p.beeld
        // Statische export zonder beeldoptimalisatie: daarom zelf een kleinere variant (-720) naast het origineel aanbieden.
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={p.beeld.src} srcSet={`${p.beeld.src.replace(/\.webp$/, "-720.webp")} 720w, ${p.beeld.src} 1200w`} alt={p.beeld.alt} width={1200} height={750} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px" loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
        : <Vorm vorm={p.vorm ?? "website"} />}
    </div>
  );
  return (
    <li className="pf-card" data-categorie={p.categorie}>
      {href ? (intern ? <Link href={href} tabIndex={-1} aria-hidden="true">{beeld}</Link> : <a href={href} rel="noopener" tabIndex={-1} aria-hidden="true">{beeld}</a>) : beeld}
      <p className="pf-card__meta"><span>{KORT[p.categorie]}</span><span>{p.soort}</span>{p.status && <span className="pf-card__status">{p.status}</span>}</p>
      <h3>{p.naam}</h3>
      <p className="pf-card__kern">{p.kern}</p>
      <p className="pf-card__tekst">{p.tekst}</p>
      <p className="case__links">
        {p.pagina && <Link className="link-draw" href={p.pagina}>Bekijk het project<span className="visually-hidden"> {p.naam}</span></Link>}
        {p.url && <a className="link-draw" href={p.url} rel="noopener">{p.urlLabel ?? p.url.replace(/^https:\/\//, "").replace(/\/$/, "")}</a>}
        {p.appStore && <a className="link-draw" href={p.appStore} rel="noopener">App Store<span className="visually-hidden"> – {p.naam} voor de iPhone</span></a>}
      </p>
    </li>
  );
}

export function Portfolio({ projecten, titel }: { projecten: Project[]; titel: string }) {
  const [keuze, setKeuze] = useState<Categorie | "alles">("alles");
  const aanwezig = CATEGORIEEN.filter((c) => projecten.some((p) => p.categorie === c));
  const zichtbaar = keuze === "alles" ? projecten : projecten.filter((p) => p.categorie === keuze);
  return (
    <div className="pf">
      <div className="pf__filter" role="group" aria-label={titel}>
        <button type="button" aria-pressed={keuze === "alles"} onClick={() => setKeuze("alles")}>Alles <span>{projecten.length}</span></button>
        {aanwezig.map((c) => (
          <button key={c} type="button" aria-pressed={keuze === c} onClick={() => setKeuze(c)}>
            <b className="pf__lang">{c}</b><b className="pf__kort" aria-hidden="true">{KORT[c]}</b> <span>{projecten.filter((p) => p.categorie === c).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">{zichtbaar.length} projecten getoond</p>
      <ul className="pf__grid">
        {zichtbaar.map((p, i) => <Kaart key={p.id} p={p} eager={i < 2} />)}
      </ul>
    </div>
  );
}
