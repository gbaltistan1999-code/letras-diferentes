import { describe, expect, it } from "vitest";
import { getStyle } from "@/lib/fonts";
import { cleanName, personalize, styleGreeting } from "@/lib/phrases";

const G = "Bom dia";

describe("phrases", () => {
  it("cleans names", () => {
    expect(cleanName("  ana   maria ")).toBe("Ana maria");
    expect(cleanName("   ")).toBe("");
    expect(cleanName("x".repeat(30))).toHaveLength(20);
  });

  it("puts the name after a bare greeting", () => {
    expect(personalize("Bom dia! Que hoje seja leve.", "ana", G)).toBe("Bom dia, Ana! Que hoje seja leve.");
    expect(personalize("Um novo dia, uma nova chance. Bom dia!", "Ana", G)).toBe("Um novo dia, uma nova chance. Bom dia, Ana!");
  });

  it("puts the name first when the greeting already has a target", () => {
    expect(personalize("Bom dia, meu amor! Te amo.", "Ana", G)).toBe("Ana, bom dia, meu amor! Te amo.");
    expect(personalize("Bom dia e sextou!", "Ana", G)).toBe("Ana, bom dia e sextou!");
  });

  it("leaves the phrase alone without a name", () => {
    expect(personalize("Bom dia! Respira fundo.", "  ", G)).toBe("Bom dia! Respira fundo.");
  });

  it("styles only the greeting", () => {
    const styled = getStyle("negrito").transform("Bom dia, Ana", { accents: "plain" });
    expect(styleGreeting("Bom dia, Ana! Que hoje seja leve.", "negrito", G)).toBe(`${styled}! Que hoje seja leve.`);
    const lower = getStyle("negrito").transform("bom dia", { accents: "plain" });
    expect(styleGreeting("Ana, bom dia e sextou!", "negrito", G)).toBe(`Ana, ${lower} e sextou!`);
    expect(styleGreeting("Bom dia!", "normal", G)).toBe("Bom dia!");
    expect(styleGreeting("Sem saudação.", "negrito", G)).toBe("Sem saudação.");
  });
});

describe("phrases with several greetings", () => {
  const B = ["Feliz aniversário", "Parabéns", "Feliz 15 anos"] as const;

  it("puts the name after any bare greeting", () => {
    expect(personalize("Feliz aniversário! Muita paz.", "ana", B)).toBe("Feliz aniversário, Ana! Muita paz.");
    expect(personalize("Parabéns! Muita saúde.", "Ana", B)).toBe("Parabéns, Ana! Muita saúde.");
    expect(personalize("Feliz 15 anos! O mundo é seu.", "Bia", B)).toBe("Feliz 15 anos, Bia! O mundo é seu.");
    expect(personalize("Mais um ano, mais um motivo para comemorar!", "Ana", B)).toBe("Ana, mais um ano, mais um motivo para comemorar!");
  });

  it("styles the first greeting in the phrase", () => {
    const styled = getStyle("negrito").transform("Parabéns, Ana", { accents: "plain" });
    expect(styleGreeting("Parabéns, Ana! Feliz aniversário.", "negrito", B)).toBe(`${styled}! Feliz aniversário.`);
  });
});
