import type { MetadataRoute } from "next";
import { authorPath, authors } from "@/data/authors";
import { blogPosts } from "@/data/blog";
import { pageImages } from "@/data/page-images";
import { navPages } from "@/data/style-pages";
import { absoluteUrl } from "@/lib/seo";

/**
 * Last real content change of pages that aren't blog posts (blog posts use
 * their datePublished/dateModified). Update a page's date when its content
 * changes in a meaningful way (new section, new image, new title); leave it
 * for small fixes. Pages not listed are sent without a date.
 */
const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-05",
  "/estilos-de-letras": "2026-12-05",
  "/alfabeto-de-letras-diferentes": "2026-12-05",
  "/frases-de-aniversario": "2026-12-05",
  "/frases-de-bom-dia": "2026-12-05",
  "/gerador-de-nick": "2026-12-05",
  "/letras-para-tatuagem": "2026-12-05",
  "/letras-para-tiktok": "2026-12-05",
  "/letras-para-whatsapp": "2026-12-05",
  "/nomes-para-discord": "2026-12-05",
  "/nomes-para-free-fire-feminino": "2026-12-05",
  "/nomes-para-free-fire-masculino": "2026-12-05",
  "/nome-invisivel": "2026-11-19",
  "/simbolos": "2026-12-05",
  "/letras-cursivas": "2026-12-05",
  "/letras-pequenas": "2026-12-05",
  "/letras-bonitas": "2026-12-04",
  "/letras-em-negrito": "2026-12-04",
  "/letras-goticas": "2026-12-04",
  "/letras-riscadas": "2026-12-04",
  "/nome-personalizado": "2026-12-04",
  "/fontes-de-letras-estilosas": "2026-12-04",
  "/letras-para-instagram": "2026-12-04",
  "/letras-para-free-fire": "2026-12-04",
  "/perguntas-frequentes": "2026-11-28",
  "/politica-de-privacidade": "2026-11-23",
  "/politica-de-cookies": "2026-11-23",
  "/sobre-nos": "2026-11-16",
  "/termos-de-uso": "2026-11-14",
  "/contato": "2026-11-14",
  "/aviso-legal": "2026-11-14",
};

/** Only canonical, indexable pages, with their content images (image sitemap entries). */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { path: string; priority: number; lastModified?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/estilos-de-letras", priority: 0.8 },
    ...navPages.map((p) => ({ path: `/${p.slug}`, priority: 0.8 })),
    { path: "/blog", priority: 0.6, lastModified: blogPosts[0]?.dateModified ?? blogPosts[0]?.datePublished },
    ...blogPosts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, lastModified: p.dateModified ?? p.datePublished })),
    ...authors.map((a) => ({ path: authorPath(a), priority: 0.4 })),
    { path: "/perguntas-frequentes", priority: 0.6 },
    { path: "/sobre-nos", priority: 0.4 },
    { path: "/contato", priority: 0.3 },
    { path: "/politica-de-privacidade", priority: 0.2 },
    { path: "/termos-de-uso", priority: 0.2 },
    { path: "/politica-de-cookies", priority: 0.2 },
    { path: "/aviso-legal", priority: 0.2 },
  ];
  return entries.map((e) => ({ ...e, lastModified: e.lastModified ?? PAGE_UPDATED[e.path] })).map((e) => ({
    url: absoluteUrl(e.path),
    priority: e.priority,
    ...(e.lastModified ? { lastModified: e.lastModified } : {}),
    ...(pageImages[e.path]?.length ? { images: pageImages[e.path].map((src) => absoluteUrl(src)) } : {}),
  }));
}
