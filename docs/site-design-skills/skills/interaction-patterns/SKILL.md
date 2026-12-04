---
name: interaction-patterns
description: Especifica padrões de interação e comportamento para navegação, botões, formulários, menus, modais, feedback, estados e microinterações acessíveis.
---

# Interaction Patterns

## Objetivo

Garantir que cada controle comunique o que faz, responda de forma previsível e forneça feedback adequado.

## Modelo de interação

Para cada componente, defina:
- Gatilho: clique, toque, teclado, hover, gesto ou mudança de estado.
- Resultado esperado.
- Feedback imediato.
- Estados possíveis.
- Como cancelar ou desfazer, quando aplicável.
- Comportamento em teclado e tecnologias assistivas.

## Estados

Considere, conforme o componente:
- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Selected.
- Disabled.
- Loading.
- Success.
- Error.
- Empty.

Não implemente estados decorativos que não correspondam ao comportamento real.

## Navegação e controles

- Links navegam; botões executam ações.
- Use elementos HTML nativos antes de recriar controles.
- Mantenha foco visível.
- Garanta que todos os controles sejam operáveis por teclado.
- Use labels e nomes acessíveis.
- Não dependa apenas de hover.
- Evite ações destrutivas sem confirmação proporcional ao risco.
- Preserve contexto quando abrir menus, drawers ou diálogos.

## Formulários

- Associe labels aos campos.
- Informe formato e requisitos antes do envio.
- Valide no momento apropriado, sem interromper a digitação desnecessariamente.
- Mostre erros junto ao campo e em linguagem clara.
- Preserve dados já digitados quando houver erro.
- Indique carregamento e resultado do envio.
- Não use placeholder como substituto de label.

## Modais e drawers

- Use para tarefas focadas ou conteúdo contextual, não para qualquer informação.
- Gerencie foco e retorno do foco ao elemento de origem.
- Permita fechamento por teclado quando apropriado.
- Evite diálogos empilhados.
- Em telas estreitas, avalie apresentação em tela cheia ou drawer.

## Microinterações e animações

- Use movimento para indicar causa e efeito, estado ou continuidade.
- Mantenha duração curta e consistente.
- Evite animação contínua sem finalidade.
- Respeite `prefers-reduced-motion`.
- Não faça a animação atrasar ações importantes.
- Prefira transições de propriedades performáticas e evite animar layout pesado.

## Feedback

Toda ação importante deve comunicar:
- Que foi reconhecida.
- Se está em andamento.
- Se foi concluída.
- Se falhou e como recuperar.

## Checklist

- [ ] A ação e seu resultado são previsíveis?
- [ ] O controle tem semântica correta?
- [ ] Estados estão implementados e testados?
- [ ] Teclado e foco funcionam?
- [ ] O feedback é claro?
- [ ] Movimento respeita preferências de acessibilidade?
