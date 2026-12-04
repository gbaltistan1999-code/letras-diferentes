import { describe, expect, it } from "vitest";
import { blogPosts, getBlogPost, getRelatedPosts, relatedScore } from "@/data/blog";

const related = (slug: string) => getRelatedPosts(getBlogPost(slug)!).map((p) => p.slug);

describe("blog posts", () => {
  it("every post has at least one topic", () => {
    for (const p of blogPosts) expect(p.topics.length, p.slug).toBeGreaterThan(0);
  });

  it("related posts: never itself, at most 6, most related first", () => {
    for (const post of blogPosts) {
      const list = getRelatedPosts(post);
      expect(list.map((p) => p.slug)).not.toContain(post.slug);
      expect(list.length).toBe(Math.min(6, blogPosts.length - 1));
      const scores = list.map((p) => relatedScore(post, p));
      expect([...scores].sort((a, b) => b - a)).toEqual(scores);
    }
  });

  it("same platform comes before same format", () => {
    const list = related("nomes-para-instagram");
    expect(list.slice(0, 3).sort()).toEqual(
      ["frases-de-aniversario", "frases-para-bio-do-instagram", "legendas-para-fotos-sozinha"].sort(),
    );
    expect(related("nomes-para-free-fire")[0]).toBe("nomes-para-roblox");
  });
});
