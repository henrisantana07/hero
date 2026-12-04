---
name: typography
description: Define hierarquia tipográfica, escala, legibilidade, escolha de fontes, largura de leitura, line-height e comportamento responsivo de textos em interfaces.
---

# Typography

## Objetivo

Usar tipografia para comunicar hierarquia, personalidade e legibilidade sem prejudicar a leitura ou a consistência da interface.

## Inspeção

Antes de alterar fontes, identifique:
- Fontes já carregadas e licenças/forma de distribuição.
- Pesos realmente disponíveis.
- Escala tipográfica atual.
- Tokens e estilos globais.
- Idiomas e caracteres necessários.
- Contextos de leitura: títulos, corpo, metadados, números, código e controles.

## Hierarquia

Defina papéis claros:
- Display/hero.
- Título de página.
- Título de seção.
- Título de componente.
- Corpo principal e secundário.
- Label, legenda e metadado.
- Texto de controle.

Evite criar tamanhos isolados para cada elemento. Use uma escala coerente e tokens semânticos.

## Regras de legibilidade

- Use line-height proporcional ao tamanho e ao tipo de texto.
- Limite a largura de parágrafos longos.
- Evite blocos inteiros em caixa alta.
- Não use peso ultraleve em textos pequenos.
- Garanta contraste suficiente.
- Não use cor ou tamanho como único indicador de significado.
- Mantenha números alinhados em tabelas quando comparação for importante.
- Reserve fontes display para títulos e fontes altamente estilizadas para usos pontuais.
- Evite muitas famílias tipográficas na mesma interface.

## Responsividade

- Use escalas fluidas com limites claros quando apropriado.
- Permita quebra natural de títulos.
- Evite alturas fixas em blocos de texto.
- Verifique títulos longos, palavras extensas e idiomas diferentes.
- Não reduza o texto até ficar ilegível para evitar quebra de layout.

Exemplo:

```css
.heading-xl {
  font-size: clamp(2rem, 5vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.body-copy {
  max-width: 68ch;
  line-height: 1.6;
}
```

## Fontes e carregamento

- Prefira fontes locais ou fontes confiáveis com licença compatível.
- Carregue apenas pesos e estilos necessários.
- Use fallback adequado.
- Considere `font-display: swap`.
- Evite mudanças de layout durante o carregamento.
- Não introduza uma nova fonte sem explicar o impacto visual e de desempenho.

## Checklist

- [ ] Cada nível tipográfico tem função reconhecível?
- [ ] Títulos e parágrafos são legíveis em mobile?
- [ ] Pesos utilizados existem nos arquivos carregados?
- [ ] Contraste e line-height são adequados?
- [ ] Há consistência entre páginas?
- [ ] A fonte carrega sem prejudicar desempenho?
