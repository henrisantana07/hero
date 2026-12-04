---
name: responsive-design
description: Planeja e valida interfaces responsivas com abordagem mobile-first, breakpoints orientados ao conteúdo, CSS Grid, Flexbox, container queries e acessibilidade em diferentes dispositivos.
---

# Responsive Design

## Objetivo

Fazer a interface funcionar de forma confortável em diferentes larguras, densidades e modos de interação. Responsividade significa reorganizar a experiência, não apenas encolher elementos.

## Inspeção

Identifique:
- Viewports mínimos e máximos suportados.
- Componentes com largura fixa.
- Navegação e barras persistentes.
- Conteúdo que pode quebrar, truncar ou transbordar.
- Imagens, tabelas, gráficos, menus e carrosséis.
- Pontos em que o conteúdo deixa de caber naturalmente.

## Estratégia

1. Comece pelo fluxo de conteúdo mais estreito.
2. Adicione espaço e colunas conforme a largura disponível.
3. Escolha breakpoints quando o conteúdo exigir, não por modelos específicos de aparelhos.
4. Prefira unidades fluidas e limites com `clamp()`, `min()` e `max()`.
5. Use CSS Grid para estruturas bidimensionais e Flexbox para distribuição unidimensional.
6. Considere container queries quando o componente depende do espaço do próprio contêiner.
7. Evite esconder conteúdo essencial para resolver overflow.

## Padrões CSS

```css
.page-shell {
  width: min(100% - 2rem, 80rem);
  margin-inline: auto;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}

.page-title {
  font-size: clamp(1.75rem, 4vw, 3rem);
}
```

Os valores são exemplos; priorize tokens e breakpoints do projeto.

## Regras por componente

- **Header:** reduza itens visíveis de forma planejada; use menu acessível quando necessário.
- **Sidebar:** transforme em drawer, painel recolhível ou navegação inferior conforme a frequência de uso.
- **Cards:** ajuste colunas, conteúdo e ações; evite texto espremido.
- **Tabelas:** preserve dados essenciais; considere rolagem interna, colunas prioritárias ou visualização alternativa.
- **Formulários:** mantenha labels visíveis e controles com largura adequada.
- **Imagens:** use dimensões responsivas, proporção definida e `object-fit` apropriado.
- **Player fixo:** reserve espaço para não encobrir conteúdo nem controles do sistema.
- **Carrosséis:** garanta gesto de swipe, controles acessíveis e conteúdo parcialmente visível somente quando isso indicar continuidade.

## Acessibilidade e toque

- Não dependa de hover para revelar funções essenciais.
- Mantenha áreas de toque confortáveis.
- Garanta foco visível e ordem de tabulação lógica.
- Não bloqueie zoom.
- Respeite orientação e zoom de texto.
- Teste em teclado e toque.

## Validação mínima

Verifique pelo menos:
- Uma largura estreita de celular.
- Uma largura comum de celular.
- Tablet ou janela intermediária.
- Desktop amplo.

Além dos tamanhos, teste conteúdo real: títulos longos, nomes extensos, ausência de imagem, listas vazias e estados de erro.

## Critérios de aceite

Sem overflow horizontal involuntário, conteúdo essencial acessível, hierarquia preservada, navegação utilizável e componentes adaptados ao espaço disponível.
