/**
 * Blog posts. To add a post:
 *   1. Create a file in this folder exporting a `BlogPost` (copy an existing one),
 *      with its `topics` (they pick the "Leia também" posts).
 *   2. Make its cover image:
 *        node scripts/blog-cover.mjs <slug> "Title line 1|Title line 2" "decorative text"
 *      and set `cover: { src: "/blog/<slug>.png", alt: "..." }` in the post.
 *   3. Add the post to the list below.
 * The blog page, post route, sitemap, share image and structured data update automatically.
 */
import type { BlogPost, BlogTopic } from "@/types";
import { frasesDeNatalEAnoNovo } from "./frases-de-natal-e-ano-novo";
import { comoMudarAFonteDoWhatsapp } from "./como-mudar-a-fonte-do-whatsapp";
import { frasesParaStatus } from "./frases-para-status-do-whatsapp";
import { nomesParaGrupoDeWhatsapp } from "./nomes-para-grupo-de-whatsapp";
import { frasesParaBio } from "./frases-para-bio-do-instagram";
import { quadradinhosUnicode } from "./letras-diferentes-quadradinhos-unicode";
import { nomesParaFreeFire } from "./nomes-para-free-fire";
import { nomesParaInstagram } from "./nomes-para-instagram";
import { frasesDeAniversario } from "./frases-de-aniversario";
import { nomesParaRoblox } from "./nomes-para-roblox";
import { legendasParaFotosSozinha } from "./legendas-para-fotos-sozinha";
import { frasesDeAmorParaNamorado } from "./frases-de-amor-para-namorado";

/** Newest first. */
export const blogPosts: BlogPost[] = [frasesDeAmorParaNamorado, legendasParaFotosSozinha, nomesParaRoblox, frasesDeAniversario, nomesParaInstagram, frasesDeNatalEAnoNovo, comoMudarAFonteDoWhatsapp, frasesParaStatus, nomesParaGrupoDeWhatsapp, nomesParaFreeFire, frasesParaBio, quadradinhosUnicode].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** Same platform weighs more than same format (frases, nomes, guias). */
const TOPIC_WEIGHT: Record<BlogTopic, number> = { instagram: 2, whatsapp: 2, jogos: 2, frases: 1, nomes: 1, guias: 1 };

/** How related two posts are: the weighted sum of the topics they share. */
export function relatedScore(a: BlogPost, b: BlogPost): number {
  return a.topics.filter((t) => b.topics.includes(t)).reduce((n, t) => n + TOPIC_WEIGHT[t], 0);
}

/**
 * "Leia também" posts: the most related to `post` first (see relatedScore),
 * newest first within the same score, then the newest of the rest.
 */
export function getRelatedPosts(post: BlogPost, limit = 6): BlogPost[] {
  const shared = (p: BlogPost) => relatedScore(post, p);
  return blogPosts
    .filter((p) => p.slug !== post.slug)
    .map((p, i) => ({ p, score: shared(p), i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map(({ p }) => p);
}

/** "15 de novembro de 2026" */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
