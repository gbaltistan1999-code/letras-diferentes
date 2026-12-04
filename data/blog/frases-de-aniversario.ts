import { getStyle } from "@/lib/fonts";
import type { BlogPost } from "@/types";

/** Styled phrases built in code, so editors can't break the Unicode letters. */
const t = (id: string, text: string) => getStyle(id).transform(text, { accents: "plain" });

const aniversarioStyled = [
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

export const frasesDeAniversario: BlogPost = {
  slug: "frases-de-aniversario",
  topics: ["frases", "whatsapp", "instagram"],
  title: "Frases de aniversário: 80 mensagens para copiar (com letras diferentes)",
  metaTitle: "Frases de Aniversário: 80 Mensagens Curtas para Copiar",
  description:
    "Frases de aniversário curtas para copiar: mensagens para amiga, mãe, pai, namorado, filho, religiosas e engraçadas, com letras diferentes e símbolos.",
  excerpt:
    "Mais de 80 frases de aniversário para copiar: curtas, para amigos, família, amor, religiosas, engraçadas e com letras diferentes, além de símbolos de festa.",
  datePublished: "2026-12-02",
  cover: {
    src: "/blog/frases-de-aniversario.png",
    alt: "Capa do artigo Frases de aniversário, com ícones de bolo, balão e confete",
  },
  relatedTool: { href: "/", label: "Escrever minha mensagem com letras diferentes" },
  body: `
Esqueceu o que escrever no parabéns? Aqui você encontra mais de 80 frases de aniversário prontas para copiar: curtas, para amiga, para a mãe, para o namorado, para o filho, religiosas, engraçadas e com letras diferentes para a mensagem se destacar no meio de tantos "parabéns, felicidades".

> Toque em **Copiar** ao lado da frase e cole no WhatsApp, no Instagram ou onde quiser. No final tem símbolos de festa, como 🎂 🎈 🎉 ✨, para enfeitar a mensagem.

## Frases de aniversário curtas

+ Feliz aniversário! Que o seu novo ano seja incrível.
+ Parabéns! Muita saúde, paz e alegria para você.
+ Que hoje seja só o começo de um ano maravilhoso.
+ Mais um ano de vida, mais um motivo para comemorar!
+ Felicidades hoje e sempre. Parabéns!
+ Que todos os seus sonhos se realizem. Feliz aniversário!
+ Hoje o dia é seu. Aproveite cada minuto!
+ Parabéns pelo seu dia! Você merece o mundo.
+ Que a vida te dê tudo de bom que você dá aos outros.
+ Feliz aniversário! Que não faltem sorrisos neste novo ciclo.

## Frases de aniversário para amiga e amigo

+ Feliz aniversário, amiga! Obrigada por deixar a minha vida mais leve.
+ Parabéns para a pessoa que transforma qualquer dia comum em história.
+ Amizade como a nossa merece bolo, festa e muitos anos pela frente!
+ Feliz aniversário para quem é irmã que a vida me deu.
+ Que o seu novo ano seja tão incrível quanto a nossa amizade.
+ Parabéns, amigo! Conte comigo hoje e em todos os outros dias.
+ Feliz aniversário! Que venham mais risadas, viagens e fofocas juntos.
+ Hoje é dia de comemorar a pessoa que eu mais gosto de ter por perto.
+ Parabéns, amizade! Você sabe que é especial, mas hoje eu faço questão de lembrar.
+ Feliz aniversário para quem sempre acredita em mim. Agora é a minha vez de acreditar em você.

## Frases de aniversário para a mãe e o pai

+ Feliz aniversário, mãe! Tudo o que eu sou tem um pouco de você.
+ Parabéns, mãe! Obrigado por cada abraço, conselho e oração.
+ Mãe, que o seu dia seja tão lindo quanto o seu coração.
+ Feliz aniversário para a mulher mais forte que eu conheço.
+ Parabéns, pai! Você é o meu exemplo e o meu herói.
+ Feliz aniversário, pai! Obrigado por nunca soltar a minha mão.
+ Pai, que Deus te dê muitos anos de vida, saúde e alegria.
+ Feliz aniversário para quem me ensinou o que é amor de verdade.

## Frases de aniversário para a família

+ Feliz aniversário, irmã! Brigamos muito, mas te amo mais ainda.
+ Parabéns, irmão! Que a vida seja generosa com você.
+ Feliz aniversário, vó! A senhora é o coração da nossa família.
+ Parabéns, vô! Obrigado por cada história e cada conselho.
+ Feliz aniversário, tia! Que o seu dia seja cheio de carinho.
+ Parabéns, prima! Que esse novo ano traga muitas conquistas.
+ Família reunida, bolo na mesa e você no centro. Feliz aniversário!
+ Feliz aniversário para quem faz a nossa família mais feliz.

## Frases de aniversário para namorado e namorada

+ Feliz aniversário, meu amor! Hoje eu comemoro a sua vida e a sorte de ter você.
+ Parabéns, amor! Que eu esteja ao seu lado em todos os seus aniversários.
+ Feliz aniversário para quem tem o sorriso mais lindo do mundo.
+ O mundo ganhou um presente no dia em que você nasceu. E eu também.
+ Parabéns, vida! Que esse ano seja tão especial quanto você é para mim.
+ Feliz aniversário, meu amor. Obrigado por fazer os meus dias melhores.
+ Hoje é o seu dia, mas quem ganhou o presente fui eu: você.
+ Feliz aniversário! Te amo hoje, amanhã e em todos os próximos aniversários.

## Frases de aniversário para filho e filha

+ Feliz aniversário, filho! Ver você crescer é o meu maior orgulho.
+ Parabéns, filha! Você é a minha maior alegria.
+ Feliz aniversário, meu bebê! Que Deus te guie em cada passo.
+ Filho, que a vida te dê coragem para sonhar e força para conquistar.
+ Parabéns, princesa! Que o seu dia seja mágico.
+ Feliz aniversário para quem me ensinou o amor mais puro que existe.

## Frases de aniversário religiosas

+ Feliz aniversário! Que Deus abençoe o seu novo ano de vida.
+ Que o Senhor te dê saúde, paz e sabedoria. Parabéns!
+ Agradeço a Deus pela sua vida. Feliz aniversário!
+ Que a mão de Deus esteja sobre você hoje e sempre.
+ Parabéns! Que este novo ciclo seja cheio das bênçãos de Deus.
+ Feliz aniversário! Que Deus realize os desejos do seu coração.
+ Mais um ano de vida é mais uma prova do amor de Deus. Parabéns!
+ Que o Espírito Santo ilumine os seus caminhos neste novo ano.

## Frases de aniversário engraçadas

+ Parabéns! Você não está ficando velho, está ficando vintage.
+ Feliz aniversário! Já pode comer bolo sem culpa: hoje não conta.
+ Mais um ano de vida e ainda sem saber fazer imposto de renda. Parabéns!
+ Não se preocupe com a idade. Eu também não vou contar para ninguém.
+ Feliz aniversário! A festa é sua, mas o docinho é meu.
+ Parabéns! As velinhas já custam mais do que o bolo.
+ Feliz aniversário para quem está um ano mais perto de reclamar do joelho.
+ Parabéns! Pode deixar que eu cuido do bolo. De comer, no caso.

## Frases de aniversário com letras diferentes

Para o status do WhatsApp, o Story do Instagram ou a mensagem no grupo, o "feliz aniversário" em letras diferentes chama muito mais atenção:

${aniversarioStyled.map((s) => `+ ${s}`).join("\n")}

Quer escrever o nome do aniversariante assim? Digite no [gerador de letras diferentes](/) e escolha o estilo. A [letra cursiva](/letras-cursivas), as [letras em negrito](/letras-em-negrito) e as [letras bonitas](/letras-bonitas) combinam muito com mensagens de parabéns.

## Frases de aniversário para status e legenda

Para quem faz aniversário e quer postar sobre o próprio dia:

+ Hoje é o meu dia! Obrigado, Deus, por mais um ano.
+ Mais um ano de vida, de aprendizado e de gratidão.
+ Aniversariante do dia, aceito parabéns e bolo.
+ Novo ciclo, mesma essência. Feliz aniversário para mim!
+ Gratidão por cada mensagem de carinho de hoje.
+ Mais velho, mais sábio e com mais vontade de comemorar.

Mais ideias para o status em [frases para status do WhatsApp](/blog/frases-para-status-do-whatsapp).

## Símbolos de aniversário para copiar

Copie e coloque antes e depois da sua mensagem:

+ 🎂 🎉 🎈 🎁 🥳
+ 🎊 🍰 🧁 🕯️ 🍾
+ ✨ ⭐ ★ ✧ ⋆
+ ♡ ❤ 💖 💕 💐
+ 👑 🌸 🦋 🌷 🎀

Quer mais? Veja todos os [símbolos para copiar](/simbolos).

## Como mandar sua mensagem de aniversário

![Mão segurando um celular com a mensagem Feliz aniversário, Ana! em letra cursiva em uma conversa, cercado de balões, confete e um bolo com velas](/blog/frases-de-aniversario-whatsapp.webp "Um feliz aniversário em letra cursiva se destaca na conversa.")

1. Escolha a frase e toque em **Copiar**.
2. **No WhatsApp:** cole na conversa ou no grupo, ou crie um status de texto na aba **Atualizações** e marque a pessoa.
3. **No Instagram:** cole na legenda de uma foto ou no texto de um Story e marque o @ do aniversariante.
4. Se quiser, troque o nome da pessoa por letras diferentes ou acrescente um símbolo, como 🎂 ou ✨.

> **Dica:** vai organizar a festa? Crie um grupo com um nome divertido, como 🎈 Niver da Ana 🎈. Veja mais ideias em [nomes para grupo de WhatsApp](/blog/nomes-para-grupo-de-whatsapp).

## Dicas para uma mensagem de aniversário especial

- **Coloque o nome da pessoa:** "Feliz aniversário, Ana!" soa muito mais carinhoso do que uma frase genérica.
- **Lembre de um momento:** uma viagem, uma piada interna ou algo que vocês viveram juntos deixa a mensagem única.
- **Combine com uma foto:** a frase vira legenda de uma foto de vocês dois.
- **Mande cedo:** uma mensagem logo de manhã mostra que você lembrou da data.
- **Use letras diferentes com moderação:** o nome em cursiva ou negrito destaca sem atrapalhar a leitura.
- **Teste os símbolos:** se alguém vir quadradinhos, troque o estilo. Entenda em [por que as letras diferentes viram quadradinhos](/blog/letras-diferentes-quadradinhos-unicode).

## Perguntas frequentes

### Como escrever Feliz Aniversário com letras diferentes?

Digite "Feliz aniversário" no [gerador de letras diferentes](/), escolha o estilo que preferir, como cursiva ou negrito, e toque em Copiar. Depois é só colar no WhatsApp ou no Instagram.

### Qual a melhor frase de aniversário curta?

Uma frase simples com o nome da pessoa funciona muito bem, como "Feliz aniversário, Ana! Que o seu novo ano seja incrível." O que deixa a mensagem especial é o toque pessoal.

### As letras diferentes funcionam no WhatsApp e no Instagram?

Sim. Elas funcionam nas mensagens, no status, nas legendas, nos Stories e no nome de grupos. Só o nome de usuário do Instagram (o @) não aceita letras estilizadas.

### O que escrever no aniversário de alguém que não conheço bem?

Prefira uma frase curta e educada, como "Parabéns! Muita saúde, paz e alegria para você." Ela serve para colegas de trabalho, vizinhos e conhecidos.
`,
};
