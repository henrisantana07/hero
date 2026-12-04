---
name: carousel-design
description: Projeta e implementa carrosséis, sliders e trilhos horizontais com navegação por toque, scroll snap, controles acessíveis, indicadores, responsividade e estados.
---

# Carousel Design

## Objetivo

Usar carrosséis somente quando a navegação horizontal oferecer vantagem real sobre uma grade ou lista. Não esconder conteúdo essencial em um carrossel sem necessidade.

## Escolha do padrão

Prefira:
- **Grid:** quando comparação simultânea entre itens for importante.
- **Lista:** quando leitura sequencial e conteúdo textual forem prioritários.
- **Trilho horizontal:** quando descoberta rápida e navegação lateral fizerem sentido.
- **Carrossel com slides:** quando cada item for uma unidade de conteúdo em destaque.

Antes de implementar, confirme quantidade de itens, conteúdo, comportamento esperado e prioridade mobile/desktop.

## Estrutura

Um carrossel deve ter:
- Região identificada por título.
- Janela/viewport.
- Trilha de itens.
- Controles anterior/próximo quando necessários.
- Indicadores quando ajudarem a entender posição ou quantidade.
- Rótulos acessíveis.
- Estado de início e fim claramente tratado.

## Comportamento

- Permita swipe/toque em dispositivos móveis.
- Considere CSS Scroll Snap para trilhos nativos.
- Evite autoplay por padrão; se existir, forneça pausa e respeite redução de movimento.
- Não avance automaticamente enquanto o usuário interage.
- Desabilite ou oculte controles de navegação quando não houver movimento possível.
- Preserve foco e ordem de leitura.
- Não capture gestos verticais de rolagem da página.
- Evite loop infinito se isso prejudicar orientação ou acessibilidade.

## Exemplo de trilho com Scroll Snap

```css
.carousel-viewport {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-inline: contain;
  scrollbar-width: thin;
}

.carousel-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(min(80vw, 18rem), 1fr);
  gap: 1rem;
}

.carousel-item {
  scroll-snap-align: start;
}
```

Ajuste a largura dos itens conforme a quantidade visível desejada e os padrões do projeto.

## Controles e acessibilidade

- Use botões reais com nomes como “Próximo item” e “Item anterior”.
- Indique posição quando isso for útil.
- Não dependa apenas de pontos pequenos como controles.
- Mantenha foco visível.
- Garanta que conteúdo fora da viewport continue acessível por teclado quando aplicável.
- Evite anunciar cada movimento de forma excessiva para leitores de tela.
- Respeite `prefers-reduced-motion`.

## Responsividade

- Em mobile, deixe evidente que há conteúdo além da borda quando esse padrão não for óbvio.
- Use peek de próximo card com moderação.
- Não permita que controles fixos cubram o conteúdo.
- Ajuste quantidade de itens visíveis de acordo com o espaço.
- Verifique cards com títulos longos e alturas diferentes.

## Validação

Teste:
- Arrastar e swipe.
- Botões anterior/próximo.
- Teclado e foco.
- Primeiro e último item.
- Redução de movimento.
- Conteúdo curto e longo.
- Mobile, tablet e desktop.
- Ausência de overflow global involuntário.

## Critério de aceite

O usuário entende que existe conteúdo horizontal, consegue navegar por diferentes meios e não perde acesso ao conteúdo ou ao contexto.
