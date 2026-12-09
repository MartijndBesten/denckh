import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/diensten/", "/prijzen/", "/projecten/", "/projecten/deegh/", "/projecten/okkie/", "/projecten/kerckh/", "/projecten/lyev/", "/projecten/raadkoord/", "/projecten/bijbelreis/", "/projecten/ter-plaatse/", "/tijd/", "/tijd/privacy/", "/tijd/voorwaarden/", "/tijd/hulp/", "/ouderhulp/", "/preekhulp/", "/preekhulp/probeer/", "/privacy/"];
  // inhoudelijk gewijzigd na 17-10: homepage en projecten (B-089), Deegh-teksten (B-091), positionering (B-099)
  // Denckh 2.0 (B-103): portfolio en nieuwe projectpagina's op 8-12
  const changed: Record<string, string> = { "": "2026-12-08", "/projecten/": "2026-12-08", "/projecten/raadkoord/": "2026-12-08", "/projecten/bijbelreis/": "2026-12-08", "/projecten/ter-plaatse/": "2026-12-08", "/projecten/kerckh/": "2026-12-08", "/projecten/okkie/": "2026-12-08", "/projecten/lyev/": "2026-12-08", "/diensten/": "2026-11-02", "/prijzen/": "2026-11-02", "/projecten/deegh/": "2026-10-23", "/tijd/": "2026-12-09", "/tijd/privacy/": "2026-12-09", "/tijd/voorwaarden/": "2026-12-09", "/tijd/hulp/": "2026-12-09", "/ouderhulp/": "2026-10-29", "/preekhulp/": "2026-11-02", "/preekhulp/probeer/": "2026-11-02" };
  return routes.map((route) => ({ url: `https://denckh.nl${route || "/"}`, lastModified: new Date(changed[route] ?? "2026-10-17") }));
}
