import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LinkGrid } from "@/components/ContentBlocks";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PhraseBook, type PhraseSection } from "@/components/PhraseBook";
import { aniversarioSections } from "@/data/phrases/aniversario";
import { aniversarioPage } from "@/data/style-pages";
import { getStyle } from "@/lib/fonts";
import { buildMetadata, webApplicationSchema } from "@/lib/seo";
import type { FaqItem } from "@/types";

const path = `/${aniversarioPage.slug}`;
const title = "Frases de Aniversário: 100 Mensagens Curtas para Copiar";
const description =
  "Frases de aniversário para copiar: amiga, mãe, pai, namorado, filho, colega, 15 anos, religiosas e engraçadas, com o nome e letras diferentes.";

export const metadata = buildMetadata({
  title,
  description,
  path,
  absoluteTitle: true,
  image: { src: "/images/frases-de-aniversario.png", alt: "Frases de aniversário: mensagens para copiar, com ícones de bolo, balão e confete" },
});

/** Styled text built in code, so editors can't break the Unicode characters. */
const t = (id: string, text: string) => getStyle(id).transform(text, { accents: "plain" });

const STYLE_IDS = ["normal", "cursiva-negrito", "cursiva", "negrito-sem-serifa", "versalete", "gotica-negrito", "largura-total"];

const sections: PhraseSection[] = aniversarioSections.map((s) =>
  s.id === "namorado"
    ? {
        ...s,
        after: (
          <p>
            Para os outros dias do ano, veja as <Link href="/blog/frases-de-amor-para-namorado">frases de amor para namorado</Link>.
          </p>
        ),
      }
    : s.id === "para-mim"
      ? {
          ...s,
          after: (
            <p>
              Mais ideias para o status em <Link href="/blog/frases-para-status-do-whatsapp">frases para status do WhatsApp</Link>.
            </p>
          ),
        }
      : s,
);

const styled = [
  `🎂 ${t("cursiva-negrito", "Feliz aniversário")} 🎉`,
  `✨ ${t("versalete", "Parabéns pra você")} ✨`,
  `🎈 ${t("negrito-sem-serifa", "Feliz aniversário")} 🎈 Muitas felicidades!`,
  `${t("coracoes", "Feliz aniversário")}`,
  `🥳 ${t("negrito-italico", "Hoje o dia é seu")} 🥳`,
  `⭐ ${t("cursiva", "Mais um ano de vida")} ⭐`,
  `🎁 ${t("gotica-negrito", "Happy Birthday")} 🎁`,
  `${t("moldura-floral", "Parabéns")}`,
  `🎊 ${t("largura-total", "Parabéns")} 🎊`,
  `💖 ${t("cursiva-negrito", "Que seu dia seja lindo")} 💖`,
  `${t("estrelas", "Feliz aniversário")}`,
  `👑 ${t("versalete", "Aniversariante do dia")} 👑`,
];

const symbols = ["🎂 🎉 🎈 🎁 🥳", "🎊 🍰 🧁 🕯️ 🍾", "✨ ⭐ ★ ✧ ⋆", "♡ ❤ 💖 💕 💐", "👑 🌸 🦋 🌷 🎀"];

const faqs: FaqItem[] = [
  {
    question: "Como colocar o nome do aniversariante na frase?",
    answer:
      "Digite o nome no campo “Nome de quem vai receber”, no topo da página. Todas as frases mudam na hora, como “Feliz aniversário, Ana! Que o seu novo ano seja incrível.”. Depois é só tocar em Copiar na frase que quiser.",
  },
  {
    question: "Como escrever Feliz Aniversário com letras diferentes?",
    answer:
      "Escolha um estilo em “Estilo das letras”, como cursiva ou negrito. O “Feliz aniversário” e o “Parabéns” de todas as frases mudam para esse estilo, e o resto continua fácil de ler. Para estilizar outro texto, use o gerador de letras diferentes.",
  },
  {
    question: "Qual a melhor frase de aniversário curta?",
    answer:
      "Uma frase simples com o nome da pessoa funciona muito bem, como “Feliz aniversário, Ana! Que o seu novo ano seja incrível.”. O que deixa a mensagem especial é o toque pessoal.",
  },
  {
    question: "O que escrever no aniversário de alguém que não conheço bem?",
    answer:
      "Prefira uma frase curta e educada, como “Parabéns! Muita saúde, paz e alegria para você.”. Ela serve para colegas de trabalho, vizinhos e conhecidos.",
  },
  {
    question: "As letras diferentes funcionam no WhatsApp e no Instagram?",
    answer:
      "Sim. Elas funcionam nas mensagens, no status, nas legendas, nos Stories e no nome de grupos. Só o nome de usuário do Instagram (o @) não aceita letras estilizadas.",
  },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}

const total = aniversarioSections.reduce((n, s) => n + s.phrases.length, 0) + styled.length;

export default function AniversarioPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:pt-8">
      <Breadcrumbs items={[{ name: aniversarioPage.navLabel, path }]} />

      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Frases de Aniversário: 100 Mensagens para Copiar e Personalizar</h1>
        <p className="mt-3 text-ink-soft">
          Esqueceu o que escrever no parabéns? Aqui você encontra {total} frases de aniversário prontas para copiar: curtas,
          para amiga, para a mãe e o pai, para o namorado, para o filho, para colega de trabalho, de 15 anos, religiosas,
          engraçadas e para o seu próprio aniversário. Digite o nome do aniversariante e escolha um estilo de letra: todas as
          frases mudam na hora.
        </p>
      </header>

      <PhraseBook greeting="Feliz aniversário" alsoGreetings={["Parabéns", "Feliz 15 anos"]} sections={sections} styleIds={STYLE_IDS} />

      <article className="mt-12 space-y-12">
        <section aria-labelledby="letras-diferentes">
          <H2 id="letras-diferentes">Frases de aniversário com letras diferentes</H2>
          <p className="mt-2 text-ink-soft">
            Para o status do WhatsApp, o Story do Instagram ou a mensagem no grupo, o “feliz aniversário” em letras diferentes
            chama muito mais atenção:
          </p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {styled.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-lg leading-snug [overflow-wrap:anywhere]">{s}</p>
                <CopyButton text={s} label={`Copiar feliz aniversário com letras diferentes ${i + 1}`} />
              </li>
            ))}
          </ul>
          <div className="prose-content mt-4">
            <p>
              Quer escrever o nome do aniversariante assim? Digite no <Link href="/">gerador de letras diferentes</Link> e escolha
              o estilo. A <Link href="/letras-cursivas">letra cursiva</Link>, as{" "}
              <Link href="/letras-em-negrito">letras em negrito</Link> e as <Link href="/letras-bonitas">letras bonitas</Link>{" "}
              combinam muito com mensagens de parabéns.
            </p>
          </div>
        </section>

        <section aria-labelledby="simbolos">
          <H2 id="simbolos">Símbolos de aniversário para copiar</H2>
          <p className="mt-2 text-ink-soft">Copie e coloque antes e depois da sua mensagem:</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {symbols.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-xl tracking-wide">{s}</p>
                <CopyButton text={s} label={`Copiar símbolos de aniversário ${i + 1}`} />
              </li>
            ))}
          </ul>
          <div className="prose-content mt-4">
            <p>
              Quer mais? Veja todos os <Link href="/simbolos">símbolos para copiar</Link>.
            </p>
          </div>
        </section>

        <section aria-labelledby="como-mandar">
          <H2 id="como-mandar">Como mandar sua mensagem de aniversário</H2>
          <figure className="my-6">
            <Image
              src="/images/frases-de-aniversario-whatsapp.webp"
              alt="Mão segurando um celular com a mensagem Feliz aniversário, Ana! em letra cursiva em uma conversa, cercado de balões, confete e um bolo com velas"
              width={1200}
              height={675}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full rounded-2xl border border-line"
            />
            <figcaption className="mt-2 text-center text-sm text-ink-soft">Um feliz aniversário em letra cursiva se destaca na conversa.</figcaption>
          </figure>
          <div className="prose-content mt-4">
            <ol>
              <li>Digite o nome do aniversariante, escolha a frase e toque em <strong>Copiar</strong>.</li>
              <li>
                <strong>No WhatsApp:</strong> cole na conversa ou no grupo, ou crie um status de texto na aba{" "}
                <strong>Atualizações</strong> e marque a pessoa.
              </li>
              <li>
                <strong>No Instagram:</strong> cole na legenda de uma foto ou no texto de um Story e marque o @ do aniversariante.
              </li>
              <li>Se quiser, acrescente um símbolo, como 🎂 ou ✨.</li>
            </ol>
            <p>
              Vai organizar a festa? Crie um grupo com um nome divertido, como 🎈 Niver da Ana 🎈. Veja mais ideias em{" "}
              <Link href="/blog/nomes-para-grupo-de-whatsapp">nomes para grupo de WhatsApp</Link>.
            </p>
          </div>
        </section>

        <section aria-labelledby="dicas">
          <H2 id="dicas">Dicas para uma mensagem de aniversário especial</H2>
          <div className="prose-content mt-4">
            <ul>
              <li>
                <strong>Coloque o nome da pessoa:</strong> “Feliz aniversário, Ana!” soa muito mais carinhoso do que uma frase
                genérica.
              </li>
              <li>
                <strong>Lembre de um momento:</strong> uma viagem, uma piada interna ou algo que vocês viveram juntos deixa a
                mensagem única.
              </li>
              <li>
                <strong>Combine com uma foto:</strong> a frase vira legenda de uma foto de vocês dois.
              </li>
              <li>
                <strong>Mande cedo:</strong> uma mensagem logo de manhã mostra que você lembrou da data.
              </li>
              <li>
                <strong>Use letras diferentes com moderação:</strong> só o “Feliz aniversário” estilizado já destaca. Se alguém vir
                quadradinhos, entenda{" "}
                <Link href="/blog/letras-diferentes-quadradinhos-unicode">por que as letras diferentes viram quadradinhos</Link>.
              </li>
            </ul>
          </div>
        </section>

        <Faq items={faqs} />

        <LinkGrid
          heading="Veja também"
          links={[
            { href: "/frases-de-bom-dia", label: "Frases de bom dia", description: "100 mensagens com o nome da pessoa." },
            { href: "/blog/frases-de-amor-para-namorado", label: "Frases de amor para namorado", description: "100 mensagens românticas para copiar." },
            { href: "/letras-cursivas", label: "Letras cursivas", description: "O estilo que mais combina com um parabéns." },
            { href: "/simbolos", label: "Símbolos para copiar", description: "🎂 ✨ ♡ e centenas de outros enfeites." },
            { href: "/letras-para-whatsapp", label: "Letras para WhatsApp", description: "Fontes e formatação para mensagens e status." },
            { href: "/blog/nomes-para-grupo-de-whatsapp", label: "Nomes para grupo de WhatsApp", description: "Ideias para o grupo da festa." },
          ]}
        />
      </article>

      <JsonLd data={webApplicationSchema({ name: "Frases de aniversário personalizadas", description, path })} />
    </div>
  );
}
