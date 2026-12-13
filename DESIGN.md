---
name: Ilara Neves Advocacia
description: Identidade da Dra. Ilara Neves, Advocacia Trabalhista, aplicada à landing page da campanha de FGTS.
colors:
  marrom-900: "#1A0B07"
  marrom-800: "#2E1B15"
  cobre-600: "#8C5230"
  cobre-400: "#C27A4A"
  cobre-200: "#D9A273"
  creme-50: "#F7F1EA"
  creme-100: "#F3E9DF"
  texto: "#1A0B07"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontWeight: 500
  headline:
    fontFamily: "Playfair Display, Georgia, 'Times New Roman', serif"
    fontWeight: 500
  body:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontWeight: 500
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  btn: "8px"
components:
  button-primary:
    backgroundColor: "{colors.cobre-600}"
    textColor: "{colors.creme-50}"
    rounded: "{rounded.btn}"
    height: "48px"
  button-secondary:
    textColor: "{colors.cobre-600}"
    rounded: "{rounded.btn}"
    height: "48px"
---

# Design System: Ilara Neves Advocacia

## Overview

**Creative North Star: "A Carta Bem Escrita"**

Identidade derivada do monograma "IN" (I serifado + N cursivo formando uma balança da justiça), em cobre sobre marrom quase preto. Sensação: sóbria, acolhedora, premium sem ostentação.

A página deve parecer uma orientação pessoal escrita com cuidado pela própria Dra. Ilara, não um anúncio. As seções escuras, em marrom quase preto, abrem e fecham a página (hero e rodapé) e marcam a presença da marca; as seções claras, em creme, guardam a leitura longa. O cobre aparece como traço: botões, ícones, filetes, detalhes.

A imagem é sempre a Dra. Ilara em fotografia profissional real; até as fotos chegarem, usar espaço reservado claramente marcado, nunca foto de banco no lugar dela.

**Key Characteristics:**
- Monograma "IN" em cobre (fundo claro) ou creme (fundo escuro).
- Alternância de seções escuras (hero, faixa intermediária, rodapé) e claras (conteúdo longo).
- Títulos em Playfair Display 500; textos em Inter.
- Linhas finas de 1 px em cobre com baixa opacidade, ecoando os traços da logo.
- Movimento contido: no máximo, entrada suave de elementos.

## Logo

- Arquivos: `img/logo-ilara-cobre.svg` (fundos claros) e `img/logo-ilara-creme.svg` (fundos escuros), só com o monograma (viewBox 486 x 368). Os PNGs antigos ficam como reserva.
- O SVG veio de uma vetorização automática da arte: quando o designer enviar o arquivo vetorial original, trocar por ele.
- Tamanho mínimo: 40 px de altura no cabeçalho mobile, 56 px no desktop.
- Área de respiro: no mínimo a largura da barra do "I" em volta.
- Não aplicar a logo cobre sobre o marrom escuro em tamanho pequeno (contraste baixo). No escuro, usar a versão creme.
- Não distorcer, girar, aplicar sombra ou gradiente na logo.
- O hero pode ter o monograma grande em marca d'água (opacidade de 4 a 6%), como na arte original.

## Colors

Paleta de marrons quase pretos, cobre e cremes, tirada do monograma.

### Primary
- **Cobre 600** (#8C5230): cor da marca. Botões, ícones, detalhes e títulos em fundo claro.

### Secondary
- **Cobre 400** (#C27A4A): links e destaques pequenos sobre fundo escuro.
- **Cobre 200** (#D9A273): texto de apoio em destaque sobre fundo escuro.

### Neutral
- **Marrom 900** (#1A0B07): fundo das seções escuras (hero, rodapé) e texto principal sobre fundo claro.
- **Marrom 800** (#2E1B15): cartões e superfícies sobre o fundo escuro.
- **Creme 50** (#F7F1EA): fundo das seções claras.
- **Creme 100** (#F3E9DF): texto principal sobre fundo escuro; superfície de cartões nas seções claras.

### Named Rules

**The Contrast Rule.** Contraste conferido (WCAG):
- Cobre 600 sobre Marrom 900: 3,07, reprovado para texto. Só para elementos decorativos, botões (borda e fundo) ou texto muito grande.
- Cobre 400 sobre Marrom 900: 5,64, aprovado.
- Creme 100 sobre Marrom 900: 16,01, aprovado.
- Cobre 600 sobre Creme 50: 5,57, aprovado.
- Texto Creme 50 sobre botão Cobre 600: 5,57, aprovado.

**The Two Coppers Rule.** No claro, o cobre é o 600; no escuro, o 400. O 600 nunca carrega texto pequeno sobre o marrom.

## Typography

**Display Font:** Playfair Display, peso 500. Serifada clássica de alto contraste, conversando com o "I" da logo.

**Body Font:** Inter, 400 para texto e 500 a 600 para rótulos e botões.

- Corpo com 16 a 18 px no celular; altura de linha 1,6.
- Não usar fonte cursiva em texto. O cursivo fica só na logo.

### Hierarchy

Escala aplicada (computador / celular de 390 px):

| Papel | Fonte | Tamanho | Peso | Entrelinha |
| --- | --- | --- | --- | --- |
| Título principal (h1) | Playfair Display | 76 / 42 px | 500 | 1,02 |
| Frase da faixa escura | Playfair Display | 52 / 32 px | 500 | 1,3 |
| Título de seção (h2) | Playfair Display | 48 / 30 px | 500 | 1,1 (1,14 no escuro) |
| Pergunta do formulário | Playfair Display | 25 / 22 px | 500 | 1,3 |
| Título de item (passos, situações) | Inter | 20 / 18 px | 500 | 1,3 |
| Texto de abertura de seção | Inter | 20 / 18 px | 400 | 1,5 |
| Texto corrido, opções, listas | Inter | 16 px | 400 | 1,6 |
| Rótulo e metadado | Inter | 13 a 14 px | 400 ou 500 | 1,4 |

- Nos dados de fato (quem deposita, quanto, prazo), o rótulo recua (Inter 400, cor secundária) e o dado leva o peso (Inter 500, tinta).
- No marrom, o texto claro ganha um pouco mais de entrelinha e de espaço entre letras do que o mesmo texto no creme.
- A identificação da advogada assina o título (abaixo dele, depois de um filete cobre); nunca é um chapéu acima do título.

## Layout

- Celular primeiro: uma coluna, áreas de toque grandes. As versões maiores ampliam a mesma composição.
- Ritmo das seções: alternar seções escuras e claras. Hero e rodapé em Marrom 900; conteúdo longo (como funciona, situações, perguntas, formulário) em Creme 50 ou Creme 100, porque texto corrido se lê melhor em fundo claro, especialmente no celular.
- O pré-formulário mostra uma pergunta de cada vez, sem distrações ao redor.
- Seções compactas: todas as seções depois do hero têm a altura do conteúdo, com 96 a 128 px de espaço acima e abaixo; só o hero ocupa a primeira tela inteira.
- Sem fotos de banco: a página mostra só o retrato real da Dra. Ilara. O que antes era foto vira tipografia (o "8%" grande) ou lista.
- Rodapé em mastro: o nome e a linha "Advocacia trabalhista", uma fila de links e a linha legal, sem colunas.
- Passos numerados: um índice lido de cima para baixo, uma linha por passo, com número grande em cobre 600 na fonte dos títulos (01, 02, 03), o passo e a frase dele. Sem ícones e sem colunas de cartões.

## Elevation & Depth

Plano, com profundidade por camadas de tom (creme 50, creme 100, marrom 800, marrom 900) e filetes finos, sem sombras.

## Shapes

Cantos levemente arredondados: 8 px nos botões, um pouco mais nos cartões e quadros de foto. Divisores em linhas de 1 px de cobre com baixa opacidade.

## Components

- **Botão principal:** fundo Cobre 600, texto Creme 50, cantos de 8 px, altura mínima de 48 px. Hover: escurecer 8%.
- **Botão secundário:** contorno de 1 px em Cobre 600, fundo transparente.
- **Divisores:** linhas finas (1 px) em cobre com baixa opacidade.

## Do's and Don'ts

### Do:
- **Do** usar a logo creme em fundo escuro e a logo cobre em fundo claro.
- **Do** usar Cobre 400 (#C27A4A) para links e destaques pequenos no escuro, e Cobre 600 (#8C5230) no claro.
- **Do** manter o texto corrido nas seções claras.
- **Do** usar fotografias profissionais reais da Dra. Ilara; até chegarem, um espaço reservado claramente identificado.

### Don't:
- **Don't** usar gradientes chamativos, brilho dourado ou texturas de mármore.
- **Don't** usar clichês de advocacia: martelo, colunas gregas, livros empilhados.
- **Don't** usar animações fortes; no máximo, entrada suave de elementos. Desde 12/12 a página do FGTS não tem animações de rolagem: o passo a passo do extrato é uma lista numerada estática e a faixa escura é uma seção compacta.
- **Don't** escrever promessas de resultado (regra da OAB).
- **Don't** usar fonte cursiva em texto: o cursivo fica só na logo.
- **Don't** distorcer, girar, aplicar sombra ou gradiente na logo.
