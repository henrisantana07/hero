---
name: design-systems
description: Cria, documenta e aplica design systems com tokens, componentes reutilizáveis, variantes, estados e regras de consistência visual.
---

# Design Systems

## Objetivo

Manter uma linguagem visual e comportamental coerente em todas as páginas e componentes.

## Antes de criar

Inspecione:
- Tokens CSS, tema e variáveis existentes.
- Biblioteca de componentes e convenções de nomenclatura.
- Escalas de cor, tipografia, espaçamento, raio, sombra e elevação.
- Estados e variantes já implementados.
- Bibliotecas e padrões de ícones.
- Regras de acessibilidade existentes.

Não crie um segundo sistema paralelo se o projeto já tiver um sistema funcional.

## Tokens

Organize tokens por função, não apenas por aparência:
- Cor de superfície, texto, borda, ação e estado.
- Tipografia por função e escala.
- Espaçamento e dimensões.
- Raios e elevação.
- Breakpoints e larguras de conteúdo quando aplicável.
- Movimento, duração e easing.

Prefira tokens semânticos como `--color-surface` e `--color-text-primary` a nomes ligados a uma tela específica.

Exemplo ilustrativo:

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --radius-control: 0.5rem;
  --color-surface: #ffffff;
  --color-text-primary: #171717;
}
```

Adapte os valores à identidade já existente; não copie os valores do exemplo sem avaliação.

## Componentes

Cada componente reutilizável deve ter:
- Responsabilidade única e clara.
- API e nomes previsíveis.
- Variantes justificadas por uso real.
- Estados: padrão, hover, focus-visible, active, disabled, loading, erro ou sucesso, conforme aplicável.
- Comportamento responsivo documentado.
- Semântica e acessibilidade adequadas.

## Regras

- Prefira composição de componentes a componentes gigantes com muitas condições.
- Evite variantes quase idênticas que aumentem a complexidade.
- Não duplique estilos globais em componentes isolados.
- Mantenha ícones, tamanhos de toque e alinhamentos consistentes.
- Não codifique cores arbitrárias quando houver token semântico.
- Documente decisões que afetam múltiplas páginas.
- Não altere identidade visual sem autorização explícita.

## Validação

- Componentes equivalentes têm aparência e comportamento equivalentes?
- Estados estão cobertos?
- Tokens são usados de forma consistente?
- Há estilos duplicados ou conflitos?
- O componente funciona em diferentes contextos e larguras?
- A API continua simples para quem vai reutilizá-lo?

## Entrega

Ao introduzir ou alterar padrões globais, registre os tokens, variantes, estados e exemplos de uso. Informe impactos em componentes existentes.
