import { blogPosts } from "@/data/blog";
import { stylePages } from "@/data/style-pages";
import { parseMarkdown } from "@/lib/markdown";

/**
 * Content images per page, for the image entries in the sitemap. Blog posts
 * (cover + images in the body) and style pages (section `image`) are read
 * automatically; add the images of the other pages here when you put a new
 * image on them. data/page-images.test.ts checks that every file exists in /public.
 */
const staticPageImages: Record<string, string[]> = {
  "/": ["/images/letras-diferentes-estilos.webp", "/images/onde-usar-letras-diferentes.webp"],
  "/alfabeto-de-letras-diferentes": ["/images/alfabeto-de-letras-diferentes.webp"],
  "/estilos-de-letras": ["/images/estilos-de-letras.webp"],
  "/frases-de-aniversario": ["/images/frases-de-aniversario-whatsapp.webp"],
  "/frases-de-bom-dia": ["/images/frases-de-bom-dia-whatsapp.webp"],
  "/gerador-de-nick": ["/images/como-criar-nick.webp"],
  "/letras-para-tatuagem": ["/images/letras-para-tatuagem.webp"],
  "/letras-para-tiktok": ["/images/letras-para-tiktok.webp", "/images/como-usar-letras-tiktok.webp"],
  "/letras-para-whatsapp": ["/images/letras-para-whatsapp.webp", "/images/como-usar-letras-whatsapp.webp"],
  "/nome-invisivel": ["/images/nome-invisivel-copiar.webp", "/images/como-colocar-nome-invisivel.webp"],
  "/nomes-para-discord": ["/images/nomes-para-discord.webp"],
  "/nomes-para-free-fire-feminino": ["/images/nomes-para-free-fire-feminino.webp"],
  "/nomes-para-free-fire-masculino": ["/images/nomes-para-free-fire-masculino.webp"],
};

function blogImages(): Record<string, string[]> {
  return Object.fromEntries(
    blogPosts.map((p) => [
      `/blog/${p.slug}`,
      [p.cover.src, ...parseMarkdown(p.body).flatMap((b) => (b.type === "img" ? [b.src] : []))],
    ]),
  );
}

function stylePageImages(): Record<string, string[]> {
  return Object.fromEntries(
    stylePages
      .map((p) => [`/${p.slug}`, p.sections.flatMap((s) => (s.image ? [s.image.src] : []))] as const)
      .filter(([, images]) => images.length > 0),
  );
}

/** Site-relative image paths for a page path ("/", "/letras-para-tiktok", "/blog/…"). */
export const pageImages: Record<string, string[]> = { ...staticPageImages, ...stylePageImages(), ...blogImages() };
