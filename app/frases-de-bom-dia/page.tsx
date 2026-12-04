import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LinkGrid } from "@/components/ContentBlocks";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PhraseBook, type PhraseSection } from "@/components/PhraseBook";
import { bomDiaSections } from "@/data/phrases/bom-dia";
import { bomDiaPage } from "@/data/style-pages";
import { getStyle } from "@/lib/fonts";
import { buildMetadata, webApplicationSchema } from "@/lib/seo";
import type { FaqItem } from "@/types";

const path = `/${bomDiaPage.slug}`;
const title = "Frases de Bom Dia: 100 Mensagens Curtas para Copiar";
const description =
  "Frases de bom dia curtas para copiar: mensagens de bom dia para família, amigos, amor, de Deus, de motivação e engraçadas, com o nome da pessoa e letras diferentes.";

export const metadata = buildMetadata({
  title,
  description,
  path,
  absoluteTitle: true,
  image: { src: "/images/frases-de-bom-dia.png", alt: "Frases de bom dia: 100 mensagens para copiar, com ícones de sol, café e girassol" },
});

/** Styled text built in code, so editors can't break the Unicode characters. */
const t = (id: string, text: string) => getStyle(id).transform(text, { accents: "plain" });

const STYLE_IDS = ["normal", "cursiva-negrito", "cursiva", "negrito-sem-serifa", "versalete", "gotica-negrito", "largura-total"];

const sections: PhraseSection[] = bomDiaSections.map((s) =>
  s.id === "dias-da-semana"
    ? {
        ...s,
        after: (
          <p>
            Para mais frases por dia da semana, veja as{" "}
            <Link href="/blog/frases-para-status-do-whatsapp">frases para status do WhatsApp</Link>.
          </p>
        ),
      }
    : s,
);

const styled = [
  `☀️ ${t("cursiva-negrito", "Bom dia")} ☀️`,
  `☕ ${t("versalete", "Bom dia, família")} ☕`,
  `🌻 ${t("cursiva", "Bom dia, flor do dia")} 🌻`,
  `✨ ${t("negrito-sem-serifa", "Bom dia")} ✨ Que hoje seja leve`,
  `${t("coracoes", "Bom dia, amor")}`,
  `🙏 ${t("negrito-italico", "Bom dia, Deus abençoe")} 🙏`,
  `🌞 ${t("largura-total", "Bom dia")} 🌞`,
  `${t("moldura-floral", "Bom dia")}`,
  `🌷 ${t("cursiva-negrito", "Tenha um ótimo dia")} 🌷`,
  `${t("estrelas", "Bom dia")}`,
  `☁️ ${t("versalete", "Bora vencer mais um dia")} ☁️`,
  `💛 ${t("gotica-negrito", "Good morning")} 💛`,
];

const symbols = ["☀️ 🌞 🌅 🌤️ ☁️", "☕ 🥐 🍞 🍓 🍊", "🌻 🌷 🌸 🌼 🌹", "✨ ⭐ ★ ✧ ♡", "🙏 💛 💕 😊 🥰"];

const faqs: FaqItem[] = [
  {
    question: "Como colocar o nome da pessoa na frase de bom dia?",
    answer:
      "Digite o nome no campo “Nome de quem vai receber”, no topo da página. Todas as frases mudam na hora, como “Bom dia, Ana! Que hoje seja leve.”. Depois é só tocar em Copiar na frase que quiser.",
  },
  {
    question: "Como escrever Bom dia com letras diferentes?",
    answer:
      "Escolha um estilo em “Estilo das letras”, como cursiva ou negrito. O “Bom dia” de todas as frases muda para esse estilo, e o resto da frase continua fácil de ler. Para estilizar outro texto, use o gerador de letras diferentes.",
  },
  {
    question: "Qual a melhor frase de bom dia curta?",
    answer:
      "Uma frase simples e positiva funciona muito bem, como “Bom dia! Que hoje seja leve.”. Para alguém especial, coloque o nome da pessoa: a mensagem fica muito mais carinhosa.",
  },
  {
    question: "Qual a melhor hora para mandar mensagem de bom dia?",
    answer:
      "Entre 7h e 9h, quando a maioria das pessoas está acordando e olhando o celular. No grupo da família, evite mandar muito cedo para não acordar ninguém com a notificação.",
  },
  {
    question: "As letras diferentes funcionam no WhatsApp?",
    answer:
      "Sim. Elas funcionam nas mensagens, nos grupos, no status e no recado. Em celulares muito antigos, alguns estilos podem aparecer como quadradinhos; nesse caso, escolha cursiva ou negrito, que são os mais compatíveis.",
  },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}

const total = bomDiaSections.reduce((n, s) => n + s.phrases.length, 0) + styled.length;

export default function BomDiaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:pt-8">
      <Breadcrumbs items={[{ name: bomDiaPage.navLabel, path }]} />

      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Frases de Bom Dia: 100 Mensagens para Copiar e Personalizar</h1>
        <p className="mt-3 text-ink-soft">
          Mandar um bom dia é um jeito simples de lembrar alguém que você se importa. Aqui você encontra {total} frases e
          mensagens de bom dia prontas para copiar: curtas, para a família, para amigos, de amor, de Deus, de motivação,
          engraçadas e uma para cada dia da semana. Digite o nome da pessoa e escolha um estilo de letra: todas as frases
          mudam na hora.
        </p>
      </header>

      <PhraseBook greeting="Bom dia" sections={sections} styleIds={STYLE_IDS} />

      <article className="mt-12 space-y-12">
        <section aria-labelledby="letras-diferentes">
          <H2 id="letras-diferentes">Mensagens de bom dia com letras diferentes</H2>
          <p className="mt-2 text-ink-soft">No grupo da família ou no status, um bom dia em letras diferentes chama muito mais atenção:</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {styled.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-lg leading-snug [overflow-wrap:anywhere]">{s}</p>
                <CopyButton text={s} label={`Copiar bom dia com letras diferentes ${i + 1}`} />
              </li>
            ))}
          </ul>
          <div className="prose-content mt-4">
            <p>
              Quer escrever a sua própria mensagem assim? Digite no <Link href="/">gerador de letras diferentes</Link> ou no{" "}
              <Link href="/letras-para-whatsapp">conversor de letras para WhatsApp</Link> e escolha o estilo. A{" "}
              <Link href="/letras-cursivas">letra cursiva</Link> e as <Link href="/letras-em-negrito">letras em negrito</Link> são
              as que mais combinam com um bom dia.
            </p>
          </div>
        </section>

        <section aria-labelledby="simbolos">
          <H2 id="simbolos">Símbolos de bom dia para copiar</H2>
          <p className="mt-2 text-ink-soft">Copie e coloque antes e depois da sua mensagem:</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {symbols.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-xl tracking-wide">{s}</p>
                <CopyButton text={s} label={`Copiar símbolos de bom dia ${i + 1}`} />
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
          <H2 id="como-mandar">Como mandar uma mensagem de bom dia no WhatsApp</H2>
          <figure className="my-6">
            <Image
              src="/images/frases-de-bom-dia-whatsapp.webp"
              alt="Mão segurando um celular com a mensagem Bom dia, família! em letra cursiva em um grupo da família, com as respostas Bom dia! e Bom dia, Deus abençoe, ao lado de girassóis, uma xícara de café e o nascer do sol"
              width={1200}
              height={675}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full rounded-2xl border border-line"
            />
            <figcaption className="mt-2 text-center text-sm text-ink-soft">
              Um “Bom dia, família!” em letra cursiva se destaca no grupo.
            </figcaption>
          </figure>
          <div className="prose-content mt-4">
            <ol>
              <li>Digite o nome da pessoa (se quiser), escolha a frase e toque em <strong>Copiar</strong>.</li>
              <li>
                <strong>Na conversa ou no grupo:</strong> cole e envie. No grupo da família, uma frase curta é lida por todo
                mundo.
              </li>
              <li>
                <strong>No status:</strong> na aba <strong>Atualizações</strong>, toque no lápis, cole a frase, escolha a cor de
                fundo e envie.
              </li>
              <li>Se quiser, acrescente um símbolo, como ☀️ ou 🌻.</li>
            </ol>
            <p>
              Quer deixar o texto em negrito ou itálico sem copiar nada? Veja{" "}
              <Link href="/blog/como-mudar-a-fonte-do-whatsapp">como mudar a fonte do WhatsApp</Link> com os códigos do próprio
              app. E se o grupo da família ainda não tem um nome legal, veja os{" "}
              <Link href="/blog/nomes-para-grupo-de-whatsapp">nomes para grupo de WhatsApp</Link>.
            </p>
          </div>
        </section>

        <section aria-labelledby="dicas">
          <H2 id="dicas">Dicas para uma mensagem de bom dia especial</H2>
          <div className="prose-content mt-4">
            <ul>
              <li>
                <strong>Coloque o nome da pessoa:</strong> “Bom dia, Ana!” é muito mais carinhoso do que um bom dia genérico.
              </li>
              <li>
                <strong>Varie as frases:</strong> mandar a mesma mensagem todo dia perde a graça. Toque em Frase aleatória para
                uma ideia nova.
              </li>
              <li>
                <strong>Respeite o horário:</strong> no grupo, mande depois das 7h para não acordar ninguém.
              </li>
              <li>
                <strong>Combine com uma foto:</strong> uma foto do seu café ou do nascer do sol deixa a mensagem mais pessoal.
              </li>
              <li>
                <strong>Use letras diferentes com moderação:</strong> só o “Bom dia” estilizado já destaca. Se alguém vir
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
            { href: "/letras-para-whatsapp", label: "Letras para WhatsApp", description: "Fontes e formatação para mensagens e status." },
            { href: "/letras-cursivas", label: "Letras cursivas", description: "O estilo que mais combina com um bom dia." },
            { href: "/simbolos", label: "Símbolos para copiar", description: "☀️ ✨ ♡ e centenas de outros enfeites." },
            { href: "/blog/frases-para-status-do-whatsapp", label: "Frases para status do WhatsApp", description: "70 frases curtas por tema." },
            { href: "/blog/frases-de-aniversario", label: "Frases de aniversário", description: "Mais de 80 mensagens de parabéns." },
            { href: "/blog/nomes-para-grupo-de-whatsapp", label: "Nomes para grupo de WhatsApp", description: "+80 ideias para o grupo da família." },
          ]}
        />
      </article>

      <JsonLd data={webApplicationSchema({ name: "Frases de bom dia personalizadas", description, path })} />
    </div>
  );
}
