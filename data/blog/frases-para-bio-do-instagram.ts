import { getStyle } from "@/lib/fonts";
import type { BlogPost } from "@/types";

const t = (styleId: string, text: string) => getStyle(styleId).transform(text);

export const frasesParaBio: BlogPost = {
  slug: "frases-para-bio-do-instagram",
  topics: ["instagram", "frases"],
  title: "Frases para bio do Instagram: 70 ideias curtas e por nicho",
  description:
    "70 frases para bio do Instagram prontas para copiar: curtas, de fé, amor-próprio, engraçadas e bios por nicho (moda, fitness, viagens, negócios e comida).",
  datePublished: "2026-11-15",
  dateModified: "2026-11-23",
  cover: {
    src: "/blog/frases-para-bio-do-instagram.png",
    alt: "Capa do artigo Frases para bio do Instagram, com a frase Seja luz em letra cursiva",
  },
  relatedTool: { href: "/letras-para-instagram", label: "Deixar minha bio com letras diferentes" },
  body: `
A bio do Instagram tem só 150 caracteres para dizer quem você é. Uma frase curta e marcante ajuda muito. Separamos 70 frases para bio do Instagram, organizadas por tema e por nicho (moda, fitness, viagens, negócios e comida), todas prontas para copiar — muitas já com letras diferentes e emojis para dar destaque.

> Toque em “Copiar” ao lado da frase, abra o Instagram, vá em Editar perfil > Bio e cole. Veja o passo a passo completo em [letras para Instagram](/letras-para-instagram).

## Frases curtas para bio

+ Menos pressa, mais presença.
+ Vivendo um dia de cada vez.
+ Sonhos grandes, passos firmes.
+ Café, fé e foco.
+ Em construção, com orgulho.
+ Leve como deve ser.
+ Aqui é sol, mesmo quando chove.
+ Coleciono momentos, não coisas.

## Frases de fé

+ Deus no comando, sempre.
+ Tudo no tempo de Deus.
+ Fé que move, gratidão que sustenta.
+ Caminhando com fé.
+ Recebo bênçãos para abençoar.
+ Ele cuida de cada detalhe.

## Frases de amor-próprio

+ Me escolhi primeiro.
+ Sendo a minha melhor versão.
+ Meu brilho não depende de ninguém.
+ Aprendendo a ser casa.
+ Gosto de quem eu estou me tornando.
+ Paz é o meu luxo.

Para a legenda da foto, veja as [legendas para fotos sozinha](/blog/legendas-para-fotos-sozinha), com mais frases de autoestima.

## Frases engraçadas para bio

Dica: o [texto riscado](/letras-riscadas) rende boas piadas, como “estou de d̶i̶e̶t̶a̶ férias”.

+ Especialista em adiar o despertador.
+ Profissional em pedir “só mais cinco minutinhos”.
+ Sigo a dieta: de segunda a segunda-feira.
+ Wi-Fi forte, paciência fraca.
+ Responde rápido: só no Free Fire.
+ Fofura? Às vezes. Fome? Sempre.

## Frases para perfil profissional

Em perfis de trabalho, a frase deve explicar o que você faz. Prefira texto normal para as palavras que as pessoas pesquisam.

+ Transformando ideias em design.
+ Fotografia que conta histórias.
+ Doces artesanais feitos com carinho.
+ Ajudo você a cuidar da sua saúde.
+ Encomendas pelo link abaixo.
+ Atendimento de segunda a sábado.

## Bio para Instagram por nicho

Perfis de nicho precisam dizer em poucos segundos sobre o que é a página. Uma estrutura que funciona: **emoji + o que você faz + um diferencial ou chamada**. Use letras diferentes só no slogan ou em uma palavra, e deixe o resto em texto normal para facilitar a leitura.

### Bio para Instagram de moda

+ ${t("cursiva-negrito", "Estilo")} é dizer quem você é sem falar nada ✨
+ 👗 Looks do dia · dicas de estilo · ${t("versalete", "moda real")}
+ ${t("largura-total", "OOTD")} todo dia 📸 | Moda acessível e consciente
+ Moda que cabe no seu corpo e no seu bolso 🛍️
+ ✦ ${t("negrito-sem-serifa", "Brechó online")} ✦ Peças únicas, envio para todo o Brasil 📦
+ Menos tendência, mais personalidade 🖤

### Bio para Instagram fitness

+ 💪 ${t("negrito-sem-serifa", "Treino")} · ${t("negrito-sem-serifa", "Foco")} · ${t("negrito-sem-serifa", "Disciplina")}
+ Um treino de cada vez 🏋️ Progresso > perfeição
+ ${t("cursiva-negrito", "Saúde")} é o melhor projeto 🥗💧
+ 🏃 Correndo atrás dos meus objetivos, literalmente
+ Personal trainer 📍 SP | Treinos online pelo link ⬇️
+ ${t("monoespacada", "No pain, no gain")} 🔥

### Bio para Instagram de viagens

+ ✈️ ${t("cursiva-negrito", "Colecionando lugares")}
+ 🌍 12 países · 1 mochila · infinitas histórias
+ 🗺️ Roteiros baratos e dicas reais | Próxima parada: ${t("versalete", "Japão")}
+ ${t("negrito-sem-serifa", "Viajar")} é investir em memórias 🧳
+ 📍 Onde tem praia, eu vou 🌊
+ Mochila nas costas e ${t("cursiva", "o mundo pela frente")} 🎒

### Bio para Instagram de negócios

+ 🍰 Doces artesanais | Encomendas pelo link ⬇️ | ${t("cursiva-negrito", "Feito com amor")}
+ Marketing digital para pequenos negócios 📈 ${t("versalete", "Resultados reais")}
+ 💇 Salão de beleza · Agende pelo link ⬇️ · ${t("negrito-sem-serifa", "Seg a Sáb")}
+ 📦 Enviamos para todo o Brasil | Pix e cartão 💳
+ ${t("negrito-sem-serifa", "Loja online")} 🛒 Novidades toda semana
+ Atendimento rápido e humano 🤝 Fale com a gente ⬇️

### Bio para Instagram de comida

+ 🍝 Receitas fáceis para o dia a dia
+ ${t("cursiva-negrito", "Comida de verdade")}, feita em casa 🏡
+ Comendo bem e contando tudo 😋 | Reviews de restaurantes 📍 BH
+ 🍔 ${t("negrito-sem-serifa", "Food lover")} · Sempre com fome
+ Cozinha afetiva 🥘 Receitas de vó com toque moderno
+ ${t("versalete", "Delivery")} de segunda a sábado 🛵 | Peça pelo link ⬇️

## Frases com letras diferentes

Use um estilo só em parte da bio, como o seu nome ou uma palavra-chave, para destacar sem atrapalhar a leitura. Veja mais opções em [letras cursivas](/letras-cursivas) e [letras bonitas](/letras-bonitas).

+ ${t("cursiva-negrito", "Gratidão")} sempre.
+ ${t("versalete", "Menos é mais")}
+ ${t("estrelas", "Brilhe sempre")}
+ ${t("coracoes", "Amor próprio")}
+ ${t("negrito-sem-serifa", "Foco")} · ${t("negrito-sem-serifa", "Força")} · ${t("negrito-sem-serifa", "Fé")}
+ ${t("japones", "Vivendo o agora")}
+ ${t("cursiva", "Seja luz")}
+ ${t("brilho-de-fada", "Sonhar alto")}

## Como montar uma bio que funciona

1. **Primeira linha:** quem você é ou o que você faz, em poucas palavras.
2. **Segunda linha:** uma frase da lista acima que combine com a sua personalidade.
3. **Destaque:** use letras diferentes em uma palavra ou no nome, não na bio inteira.
4. **Chamada:** se tiver link, termine com algo como “Veja o link abaixo”.

## Cuidados com letras diferentes na bio

- **Limite de 150 caracteres:** alguns símbolos estilizados podem ocupar mais espaço na contagem.
- **Busca:** o Instagram não encontra palavras escritas com letras estilizadas como palavras normais. Deixe o nome e a profissão em texto comum. Para ideias de nome de perfil, veja os [nomes para Instagram](/blog/nomes-para-instagram).
- **Acessibilidade:** leitores de tela podem ler letras estilizadas de forma confusa. Use os estilos como enfeite.
- **Compatibilidade:** se algum estilo virar quadradinho, entenda o porquê em [por que as letras diferentes viram quadradinhos](/blog/letras-diferentes-quadradinhos-unicode).

Quer testar outros estilos? Digite sua frase no [gerador de letras diferentes](/) e escolha entre dezenas de [fontes de letras estilosas](/fontes-de-letras-estilosas). E se a frase for virar tatuagem, compare as fontes em [letras para tatuagem](/letras-para-tatuagem).

## Perguntas frequentes

### Quantos caracteres cabem na bio do Instagram?

A bio aceita até 150 caracteres. Algumas letras estilizadas e símbolos ocupam mais espaço na contagem, então uma bio toda estilizada pode passar do limite antes do esperado.

### Como colocar letras diferentes na bio do Instagram?

Digite a frase no gerador de [letras para Instagram](/letras-para-instagram), escolha o estilo e toque em Copiar. Depois vá em **Editar perfil > Bio**, cole e salve.

### Como pular linha na bio do Instagram?

Ao editar a bio no app, toque na tecla Enter (↵) do teclado. Se o seu teclado não mostrar essa tecla, escreva a bio no bloco de notas com as quebras de linha, copie e cole no Instagram.

### A bio com letras diferentes aparece na busca do Instagram?

Não como texto comum. O Instagram não reconhece letras estilizadas como letras normais na busca, por isso deixe o seu nome e a sua profissão também em texto comum.
`,
};
