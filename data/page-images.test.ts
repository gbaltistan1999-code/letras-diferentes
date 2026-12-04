import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog";
import { pageImages } from "@/data/page-images";
import { stylePages } from "@/data/style-pages";

describe("page images for the sitemap", () => {
  it("only lists files that exist in /public", () => {
    for (const [page, images] of Object.entries(pageImages)) {
      for (const src of images) expect(existsSync(join(process.cwd(), "public", src)), `${page}: ${src}`).toBe(true);
    }
  });

  it("includes every blog cover and the images inside posts", () => {
    for (const p of blogPosts) expect(pageImages[`/blog/${p.slug}`]).toContain(p.cover.src);
    expect(pageImages["/blog/frases-para-status-do-whatsapp"]).toContain("/blog/frase-motivacional-status.webp");
  });

  it("includes the section images of style pages", () => {
    for (const p of stylePages)
      for (const s of p.sections) if (s.image) expect(pageImages[`/${p.slug}`], p.slug).toContain(s.image.src);
    expect(pageImages["/letras-cursivas"]).toContain("/images/letras-cursivas.webp");
  });

  it("style page images have alt text", () => {
    for (const p of stylePages) for (const s of p.sections) if (s.image) expect(s.image.alt.length, p.slug).toBeGreaterThan(20);
  });
});
