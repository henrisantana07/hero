---
name: layout-architecture
description: Define arquitetura de layout para páginas e interfaces web, incluindo templates, grids, colunas, alinhamento, largura de conteúdo, espaçamento e estrutura responsiva.
---

# Layout Architecture

## Objetivo

Criar estruturas de página claras, previsíveis e adaptáveis. Esta skill orienta a organização macro do conteúdo antes de ajustes decorativos ou microinterações.

## Diagnóstico inicial

Antes de alterar o layout, identifique:
- Tipo de página: landing page, dashboard, catálogo, detalhe, player, formulário ou conteúdo editorial.
- Hierarquia e prioridade das informações.
- Áreas persistentes: header, navegação lateral, conteúdo, footer e barras de ação.
- Densidade de informação e tarefas mais frequentes.
- Viewports e restrições do projeto.
- Grid, espaçamentos e componentes já existentes.

## Regras de estrutura

1. Organize a página em regiões semânticas e reconhecíveis.
2. Estabeleça uma hierarquia clara entre navegação, conteúdo principal e ações.
3. Use alinhamentos consistentes entre títulos, textos, cards e controles relacionados.
4. Defina uma largura máxima para conteúdo de leitura; evite linhas excessivamente longas.
5. Use grids para relações bidimensionais e Flexbox para alinhamento e distribuição em uma dimensão.
6. Evite posicionamento absoluto para estruturar conteúdo que precisa fluir.
7. Mantenha espaçamentos baseados em uma escala coerente, preferencialmente tokens do projeto.
8. Não crie colunas apenas para preencher espaço; cada coluna deve ter função.
9. Em dashboards, priorize tarefas e indicadores relevantes, não a quantidade de widgets.
10. Em páginas longas, agrupe seções por intenção e mantenha ritmo vertical consistente.

## Grid e colunas

- Defina colunas de acordo com o conteúdo e a largura disponível.
- Use CSS Grid quando houver alinhamento simultâneo de linhas e colunas.
- Use `minmax()`, `minmax(0, 1fr)`, `auto-fit` e `auto-fill` quando forem adequados.
- Evite larguras fixas que provoquem overflow.
- Garanta que filhos de grid/flex possam encolher quando necessário com `min-width: 0`.
- Mantenha gaps consistentes e evite misturar valores arbitrários.
- Para conteúdo principal + sidebar, defina uma proporção que preserve a prioridade do conteúdo.

Exemplo de grid adaptável:

```css
.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--space-4, 1rem);
}
```

## Templates por tipo de página

### Landing page
- Header com navegação e ação principal.
- Hero com proposta de valor e demonstração.
- Seções de benefícios, prova, funcionamento, oferta e FAQ.
- Footer com navegação secundária e informações legais.

### Dashboard
- Navegação persistente quando necessária.
- Cabeçalho de contexto e filtros.
- KPIs prioritários.
- Visualizações e tabelas organizadas por tarefa.
- Estados vazios, carregamento, erro e atualização.

### E-commerce
- Header com busca e navegação por categorias.
- Listagem com filtros, ordenação e cartões consistentes.
- Detalhe com galeria, informações e ação de compra.
- Carrinho e checkout com progressão clara.

### Aplicação com player
- Navegação e conteúdo principal.
- Player persistente sem encobrir conteúdo.
- Biblioteca e filas com hierarquia de informação.
- Comportamento adaptado para viewport estreito.

## Responsividade estrutural

- Não reduza apenas a escala do desktop; reorganize a hierarquia.
- Colunas secundárias podem virar painéis recolhíveis ou conteúdo abaixo do principal.
- Navegação lateral pode se transformar em drawer ou navegação inferior, conforme o contexto.
- Preserve a ordem lógica de leitura e foco.
- Evite scroll horizontal global; permita-o somente em componentes que o justifiquem.

## Checklist

- [ ] A estrutura corresponde à tarefa principal?
- [ ] Há uma hierarquia clara entre regiões?
- [ ] Grid e Flexbox foram usados com propósito?
- [ ] Larguras e gaps são consistentes?
- [ ] O conteúdo não estoura em telas estreitas?
- [ ] A ordem de leitura e navegação faz sentido?
- [ ] O layout usa os padrões existentes do projeto?
