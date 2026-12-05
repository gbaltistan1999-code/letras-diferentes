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
    // nomes-para-instagram is ["instagram", "nomes"]: posts sharing "instagram"
    // must all come before posts that only share "nomes".
    const list = getRelatedPosts(getBlogPost("nomes-para-instagram")!);
    const instagram = list.map((p) => p.topics.includes("instagram"));
    expect(instagram.slice(0, 3)).toEqual([true, true, true]);
    expect(instagram.indexOf(false) === -1 || !instagram.slice(instagram.indexOf(false)).includes(true)).toBe(true);
    expect(list.map((p) => p.slug)).toContain("frases-para-bio-do-instagram");
    expect(related("nomes-para-free-fire")[0]).toBe("nomes-para-roblox");
  });
});
