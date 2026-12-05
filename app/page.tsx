import Image from "next/image";
import Link from "next/link";
import { Examples, LinkGrid } from "@/components/ContentBlocks";
import { Faq } from "@/components/Faq";
import { Generator } from "@/components/Generator";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/data/blog";
import { hubGroups } from "@/data/hub";
import { getNavPage } from "@/data/style-pages";
import { homeFaqs } from "@/data/faqs";
import { CATEGORIES, getStyle, STYLES } from "@/lib/fonts";
import { buildMetadata, webApplicationSchema } from "@/lib/seo";

const title = "Letras Diferentes: Fonte de Letras para Copiar e Colar";
/** Style count rounded down to the nearest ten ("Mais de 60"), so it stays true as styles are added. */
const styleCountLabel = Math.floor(STYLES.length / 10) * 10;
const description = `Mais de ${styleCountLabel} estilos de letras diferentes e fonte de letras bonitas para copiar e colar no Instagram, WhatsApp, Free Fire e TikTok. Grátis e sem cadastro.`;

export const metadata = buildMetadata({ title, description, path: "/", absoluteTitle: true });

/**
 * Posts pinned to the homepage "Do blog" box (e.g. seasonal ones), shown first
 * until their `until` date (YYYY-MM-DD, exclusive). The homepage is static, so a
 * pin disappears at the first deploy on or after that date.
 * The rest of the 6 slots are filled with the newest posts.
 */
const PINNED_POSTS: { slug: string; until: string }[] = [{ slug: "frases-de-natal-e-ano-novo", until: "2027-01-07" }];
const HOME_POST_COUNT = 6;
const today = new Date().toISOString().slice(0, 10);
const activePins = PINNED_POSTS.filter((p) => today < p.until).map((p) => p.slug);
const homePosts = [
  ...activePins.map((slug) => blogPosts.find((p) => p.slug === slug)).filter((p) => p !== undefined),
  ...blogPosts.filter((p) => !activePins.includes(p.slug)),
].slice(0, HOME_POST_COUNT);

const linkDescriptions: Record<string, string> = {
  "letras-cursivas": "Estilo manuscrito, cursiva em negrito e itálico.",
  "letras-bonitas": "Combinações com molduras, corações e estrelas.",
  "nome-personalizado": "Seu nome em dezenas de estilos, com mais de 60 ideias.",
  "gerador-de-nick": "Nicks com símbolos: Free Fire, masculino, feminino e clã.",
  "nomes-para-free-fire-feminino": "Mais de 100 nicks femininos prontos para copiar.",
  "nomes-para-free-fire-masculino": "Mais de 100 nicks masculinos brabos para copiar.",
  "nomes-para-discord": "Mais de 100 nicks e nomes para servidor do Discord.",
  "nome-invisivel": "Espaço invisível para nick em branco e mensagem vazia.",
  "fontes-de-letras-estilosas": "Os estilos mais estilosos primeiro, com exemplos para copiar.",
  "letras-em-negrito": "6 tipos de negrito para Instagram, WhatsApp e jogos.",
  "letras-goticas": "Fraktur clássica e em negrito.",
  "letras-para-tatuagem": "Fontes para tatuagem com prévia em tom de pele.",
  "letras-pequenas": "Versalete, sobrescrito e subscrito.",
  "alfabeto-de-letras-diferentes": "O alfabeto de A a Z em 29 estilos, letra por letra.",
  "letras-para-instagram": "Bio, nome e legendas — com passo a passo.",
  "letras-para-whatsapp": "Fontes e formatação para mensagens, nome e recado.",
  "letras-para-tiktok": "Nome, bio e comentários, com contador e sugestões de @.",
  "letras-para-free-fire": "Nicks com ꧁꧂, 亗 e como trocar no jogo.",
  "letras-riscadas": "Texto riscado, cortado e sublinhado.",
  simbolos: "Estrelas, corações, flechas e enfeites.",
  "frases-de-bom-dia": "100 mensagens com o nome da pessoa e letras diferentes.",
};

/** Main style families offered by the generator, for the "Tipos" section. */
const fontTypes: { name: string; example: string; sample: string; text: string; href?: string }[] = [
  { name: "Cursiva", example: "cursiva", sample: "Bom dia", href: "/letras-cursivas", text: "Lembra a escrita à mão. Ideal para nomes e frases delicadas." },
  { name: "Gótica", example: "gotica", sample: "Lenda", href: "/letras-goticas", text: "Estilo medieval (fraktur), forte e marcante. Muito usada em nicks." },
  { name: "Negrito", example: "negrito-sem-serifa", sample: "Destaque", href: "/letras-em-negrito", text: "Letras grossas para destacar uma palavra na bio ou na legenda." },
  { name: "Itálico", example: "italico", sample: "Gratidão", href: "/alfabeto-de-letras-diferentes#alfabeto-cursivo", text: "Letras inclinadas e discretas, boas para dar ênfase sem exagero." },
  { name: "Letras pequenas", example: "versalete", sample: "Menos é mais", href: "/letras-pequenas", text: "Versalete e sobrescrito para um visual minimalista." },
  { name: "Contorno", example: "contorno", sample: "Brasil", href: "/alfabeto-de-letras-diferentes#alfabeto-especial", text: "Letras com traço duplo, de aparência moderna e geométrica." },
  { name: "Letras bonitas", example: "coracoes", sample: "Te amo", href: "/letras-bonitas", text: "Estilos com molduras, corações e estrelas para enfeitar." },
  { name: "Bolhas e riscadas", example: "bolhas", sample: "Fofura", href: "/letras-riscadas", text: "Letras dentro de círculos, além de texto riscado e sublinhado." },
];

const platforms = ["Instagram", "TikTok", "WhatsApp", "Facebook", "X (Twitter)", "Free Fire", "Discord", "Telegram"];

function HomeFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="mt-6">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        sizes="(min-width: 768px) 720px, 100vw"
        className="h-auto w-full rounded-2xl border border-line"
      />
      <figcaption className="mt-2 text-center text-sm text-ink-soft">{caption}</figcaption>
    </figure>
  );
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}

export default function HomePage() {
  const categoryCounts = CATEGORIES.map((c) => ({
    ...c,
    count: STYLES.filter((s) => s.category === c.id).length,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:pt-12">
      <header className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Grátis · Sem cadastro · Seu texto não sai do navegador
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-[2.6rem] sm:leading-tight">
          Letras Diferentes – Fonte de Letras para Copiar e Colar
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Digite seu texto e transforme em diferentes fontes de letras para copiar e colar, em{" "}
          {STYLES.length} estilos de letras diferentes. Toque em “Copiar” e cole no Instagram, no
          WhatsApp, no TikTok ou no nick do seu jogo. Aqui você encontra diferentes letras e estilos
          para deixar seu nome, nick ou bio com outra cara.
        </p>
      </header>

      <Generator sampleText="Letras Diferentes" showRandom wide />

      <article className="mx-auto mt-16 max-w-3xl space-y-14">
        <section aria-labelledby="o-que-e-fonte">
          <H2 id="o-que-e-fonte">O que é uma fonte de letras diferentes?</H2>
          <div className="prose-content mt-4">
            <p>
              As letras diferentes deste site não são fontes instaladas no celular ou no
              computador. Cada estilo é formado por caracteres do padrão Unicode — o mesmo que
              permite usar acentos, símbolos e emojis em qualquer aparelho. Como são caracteres, e
              não um arquivo de fonte, eles viajam junto com o texto.
            </p>
            <p>
              Por isso, você pode copiar e colar esses estilos no Instagram, no WhatsApp, no
              Facebook, no TikTok, no Free Fire e no Discord sem instalar nada. Basta que o
              aparelho de quem lê consiga exibir esses caracteres, o que acontece na maioria dos
              celulares atuais.
            </p>
            <p>
              O gerador de letras desta página transforma o que você digita em versões
              estilizadas: letras cursivas, góticas, em negrito, dentro de bolhas, riscadas, de
              cabeça para baixo e muito mais. Cada resultado sai pronto para colar onde a fonte
              normal não pode ser trocada, como bios, nomes de perfil, legendas e nicks, sem
              aplicativo e sem criar conta.
            </p>
          </div>
          <HomeFigure
            src="/images/letras-diferentes-estilos.webp"
            alt="A frase Letras Diferentes escrita em seis estilos: cursiva em negrito, gótica, negrito, bolhas, contorno e com corações"
            caption="O mesmo texto em seis estilos de letras diferentes. Todos copiam e colam como texto normal."
          />
        </section>

        <section aria-labelledby="como-usar-fonte">
          <H2 id="como-usar-fonte">Como usar a fonte de letras diferentes para copiar?</H2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Digite o texto", "Escreva seu nome, nick ou frase na caixa do gerador, no topo da página."],
              ["Escolha o estilo", "Role a lista ou filtre por categoria até achar o estilo ideal."],
              ["Copie", "Toque em “Copiar”. A confirmação “Copiado!” aparece no botão."],
              ["Cole", "No app de destino, pressione o campo de texto e escolha “Colar”: bio, status, legenda ou nick."],
            ].map(([step, text], i) => (
              <li key={step} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-semibold text-accent-strong">
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold">{step}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="tipos-fonte">
          <H2 id="tipos-fonte">Tipos de fonte de letras</H2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {fontTypes.map((type) => (
              <li key={type.name} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-semibold">
                  {type.href ? (
                    <Link href={type.href} className="hover:text-accent hover:underline">
                      {type.name}
                    </Link>
                  ) : (
                    type.name
                  )}
                </h3>
                <p aria-hidden="true" className="mt-1 font-[family-name:var(--font-symbols)] text-lg">
                  {getStyle(type.example).transform(type.sample)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{type.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="onde-usar-fonte">
          <H2 id="onde-usar-fonte">Onde usar as letras diferentes?</H2>
          <div className="prose-content mt-4">
            <p>
              A fonte de letras pode ser colada na maioria dos apps e sites que aceitam texto,
              incluindo:
            </p>
          </div>
          <ul className="mb-5 mt-1 flex flex-wrap gap-2">
            {platforms.map((p) => (
              <li key={p} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
                {p}
              </li>
            ))}
          </ul>
          <HomeFigure
            src="/images/onde-usar-letras-diferentes.webp"
            alt="Exemplos de letras diferentes no nome e na bio de um perfil, em mensagens de um grupo e no nick de um jogo"
            caption="As letras diferentes funcionam no perfil, nas conversas e no nick dos jogos."
          />
          <div className="prose-content mt-6">
            <p>
              <strong>Instagram:</strong> cole os estilos na bio e no nome do perfil para
              destacar sua apresentação. O nome de usuário (@) não aceita esses caracteres. Veja o
              passo a passo em <Link href="/letras-para-instagram">letras para Instagram</Link>.
            </p>
            <p>
              <strong>WhatsApp:</strong> use no seu nome, no recado (status de texto) e nas
              mensagens. Os estilos aparecem para quem tem um celular atualizado. Veja o passo a passo em{" "}
              <Link href="/letras-para-whatsapp">letras para WhatsApp</Link> e mensagens prontas nas{" "}
              <Link href="/frases-de-aniversario">frases de aniversário</Link> e nas{" "}
              <Link href="/blog/frases-de-natal-e-ano-novo">frases de Natal e Ano Novo</Link>.
            </p>
            <p>
              <strong>Free Fire e outros jogos:</strong> monte um nick com letras e símbolos e cole
              na tela de troca de nome. Teste antes de confirmar, porque o jogo pode recusar alguns
              caracteres. Crie o seu no <Link href="/gerador-de-nick">gerador de nick</Link> ou veja
              mais dicas em <Link href="/letras-para-free-fire">letras para Free Fire</Link>. Para um
              nick em branco, use o <Link href="/nome-invisivel">nome invisível</Link>.
            </p>
            <p>
              <strong>TikTok:</strong> funciona no nome exibido, na bio e nas legendas dos vídeos.
              Assim como no Instagram, o nome de usuário só aceita caracteres comuns.
            </p>
            <p>
              <strong>Discord:</strong> o nome de exibição e o apelido do servidor aceitam letras
              diferentes e símbolos; o nome de usuário, não. Veja ideias em{" "}
              <Link href="/nomes-para-discord">nomes para Discord</Link>.
            </p>
            <p>
              <strong>Roblox:</strong> o nome de usuário só aceita letras sem acento, números e um
              sublinhado, e o filtro recusa a maioria das letras estilizadas. Veja{" "}
              <Link href="/blog/nomes-para-roblox">nomes para Roblox</Link> que o jogo aceita.
            </p>
            <p>
              <strong>Facebook:</strong> use em publicações, comentários e na bio. Para o nome do
              perfil, a rede costuma recusar caracteres especiais.
            </p>
            <p>
              Vai fazer uma tatuagem escrita? Veja a página de{" "}
              <Link href="/letras-para-tatuagem">fonte de letras para tatuagem</Link>, com prévia
              das letras em tom de pele.
            </p>
            <p>
              <strong>Atenção às exceções:</strong> campos de nome de usuário (como o @ do Instagram
              e do TikTok) geralmente aceitam só letras comuns, números e alguns sinais, e jogos
              podem recusar certos símbolos no nick.
            </p>
          </div>
        </section>

        <section aria-labelledby="como-funciona">
          <H2 id="como-funciona">Como as letras diferentes funcionam?</H2>
          <div className="prose-content mt-4">
            <p>
              Quando você muda a fonte em um editor de texto, só a aparência muda; ao copiar
              para outro app, a fonte se perde. As letras deste gerador são diferentes: cada uma
              é um caractere próprio do <strong>Unicode</strong>, o padrão internacional que
              define os caracteres de todos os idiomas e símbolos usados em computadores e
              celulares.
            </p>
            <p>
              Boa parte dos estilos usa o bloco{" "}
              <a href="https://www.unicode.org/charts/PDF/U1D400.pdf" target="_blank" rel="noopener noreferrer">
                Mathematical Alphanumeric Symbols
              </a>
              , criado para fórmulas matemáticas, que tem alfabetos completos em negrito,
              cursiva, gótica e outros. Os estilos em bolhas e quadrados vêm dos blocos de
              caracteres envolvidos (Enclosed Alphanumerics), e os estilos riscados e
              sublinhados usam sinais combináveis, que desenham uma linha sobre a letra anterior.
            </p>
            <p>
              O Unicode não tem versões estilizadas de letras com acento. Por isso, por padrão,
              o gerador deixa “á”, “ã”, “ç” e as demais letras acentuadas na forma normal e
              estiliza o resto da palavra: “coração” continua com a acentuação certa e aparece
              bem em qualquer aparelho. Se preferir tudo estilizado, marque a opção “Estilizar
              também as letras com acento” — o gerador estiliza a letra e encaixa o acento por
              cima, mas em algumas fontes ele pode aparecer ao lado. Mais detalhes no site do{" "}
              <a href="https://home.unicode.org/" target="_blank" rel="noopener noreferrer">
                Unicode Consortium
              </a>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="categorias">
          <H2 id="categorias">Categorias de letras diferentes</H2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {categoryCounts.map((c) => {
              const sample = STYLES.find((s) => s.category === c.id)!;
              return (
                <li key={c.id} className="rounded-xl border border-line bg-surface p-4">
                  <p className="font-semibold">
                    {c.label} <span className="text-sm font-normal text-ink-soft">({c.count})</span>
                  </p>
                  <p aria-hidden="true" className="mt-1 font-[family-name:var(--font-symbols)] text-lg">
                    {sample.transform("Exemplo")}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <Examples
          heading="Letras diferentes para copiar agora"
          examples={[
            { styleId: "cursiva-negrito", text: "Coração" },
            { styleId: "gotica", text: "Lenda" },
            { styleId: "moldura-classica", text: "Nick" },
            { styleId: "versalete", text: "você é incrível" },
          ]}
        />

        <section aria-labelledby="limitacoes">
          <H2 id="limitacoes">Limitações de compatibilidade</H2>
          <div className="prose-content mt-4">
            <ul>
              <li>
                <strong>Quadradinhos ou “?”:</strong> aparecem quando o aparelho não tem desenho
                para aquele caractere. Estilos como negrito, cursiva e versalete são os mais
                compatíveis; símbolos raros podem falhar em sistemas antigos. Entenda o motivo em{" "}
                <Link href="/blog/letras-diferentes-quadradinhos-unicode">
                  por que as letras diferentes viram quadradinhos
                </Link>
                .
              </li>
              <li>
                <strong>Campos restritos:</strong> nomes de usuário, e-mails e alguns campos de
                jogos aceitam só caracteres comuns.
              </li>
              <li>
                <strong>Limite de caracteres:</strong> alguns símbolos podem ocupar mais espaço na
                contagem do que uma letra comum.
              </li>
              <li>
                <strong>Busca:</strong> textos estilizados normalmente não são encontrados pela
                busca das plataformas como palavras normais.
              </li>
              <li>
                <strong>Acentos:</strong> letras acentuadas ficam normais por padrão. Se você
                ativar a opção de estilizá-las, em algumas fontes o acento pode ficar
                levemente deslocado.
              </li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="acessibilidade">
          <H2 id="acessibilidade">Acessibilidade: use com moderação</H2>
          <div className="prose-content mt-4">
            <p>
              Pessoas cegas ou com baixa visão usam leitores de tela, que nem sempre entendem
              letras estilizadas. Muitos leem cada caractere pelo nome técnico (“letra matemática
              negrito L…”) ou simplesmente pulam o texto. Para que todos entendam o seu
              conteúdo:
            </p>
            <ul>
              <li>use estilos em palavras curtas, como enfeite;</li>
              <li>deixe informações importantes (contato, preço, datas) em texto comum;</li>
              <li>evite escrever parágrafos inteiros com letras estilizadas.</li>
            </ul>
          </div>
        </section>

        <Faq items={homeFaqs} />

        <section aria-labelledby="estilos" className="mt-14">
          <H2 id="estilos">Estilos e guias por tema</H2>
          <p className="mt-2 text-ink-soft">
            Prefere ver tudo em uma página só? Veja a lista de <Link href="/estilos-de-letras" className="text-accent underline underline-offset-2">todos os estilos de letras</Link>, com um exemplo de cada.
          </p>
          {hubGroups.map((g) => (
            <LinkGrid
              key={g.id}
              level={3}
              heading={g.heading}
              id={`estilos-${g.id}`}
              links={g.items.map((i) => ({
                href: `/${i.slug}`,
                label: getNavPage(i.slug)?.navLabel ?? i.slug,
                description: linkDescriptions[i.slug],
              }))}
            />
          ))}
        </section>

        <LinkGrid
          heading="Do blog"
          id="do-blog"
          links={homePosts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title, description: p.excerpt ?? p.description }))}
        />
        <p className="mt-4">
          <Link href="/blog" className="font-semibold text-accent hover:underline">
            Ver todos os artigos do blog
          </Link>
        </p>

        <section aria-labelledby="conclusao" className="rounded-2xl bg-warm p-6">
          <H2 id="conclusao">Pronto para deixar seu texto com outra cara?</H2>
          <p className="mt-3 text-ink-soft">
            Volte ao <a href="#conteudo" className="text-accent underline underline-offset-2">gerador no topo da página</a>,
            digite seu nome ou frase e teste os estilos no app onde vai usar. Tem dúvidas?
            Veja as <Link href="/perguntas-frequentes" className="text-accent underline underline-offset-2">perguntas frequentes</Link>.
          </p>
        </section>
      </article>

      <JsonLd data={webApplicationSchema({ name: "Gerador de Letras Diferentes", description, path: "/" })} />
    </div>
  );
}
