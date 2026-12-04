---
name: ecommerce-design
description: Orienta interfaces de e-commerce, vitrines, listagens, páginas de produto, carrinho, checkout, busca e experiência mobile com foco em confiança e conversão.
---

# E-commerce Design — Skills recomendadas

## Skills existentes de referência

### 1. Storefront Best Practices — Medusa

- Página: https://www.skills.sh/medusajs/medusa-agent-skills/storefront-best-practices
- Repositório: https://github.com/medusajs/medusa-agent-skills
- Instalação:
  ```bash
  npx skills add https://github.com/medusajs/medusa-agent-skills --skill storefront-best-practices
  ```

Abrange padrões de UI/UX de storefront, componentes, estrutura de layout, SEO, responsividade mobile, páginas de produto, listagens, navegação, carrinho e checkout. É a referência principal para a estrutura visual da loja.

### 2. E-Commerce Checkout Optimization — Nexscope

- Página: https://www.skills.sh/nexscope-ai/ecommerce-skills/ecommerce-checkout-optimization
- Repositório: https://github.com/nexscope-ai/ecommerce-skills
- Instalação:
  ```bash
  npx skills add https://github.com/nexscope-ai/ecommerce-skills --skill ecommerce-checkout-optimization -g
  ```

Focada em reduzir abandono de carrinho, fricção no checkout, métodos de pagamento e sinais de confiança. A listagem declara suporte a Shopify, WooCommerce, Amazon, Walmart, TikTok Shop, Etsy, eBay e BigCommerce.

### 3. Forms, Inputs, and Checkout — Hueyexe

- Página: https://www.skills.sh/hueyexe/frontend-agent-skills/forms-inputs-checkout
- Repositório: https://github.com/hueyexe/frontend-agent-skills
- Instalação:
  ```bash
  npx skills add https://github.com/hueyexe/frontend-agent-skills --skill forms-inputs-checkout
  ```

Complementa as anteriores com formulários, rótulos, agrupamento, validação, mensagens de erro, foco, teclado, acessibilidade e estados de envio.

Este arquivo organiza recomendações e regras resumidas; não é uma cópia integral dos SKILL.md originais.

## Objetivo

Ajudar o visitante a encontrar um produto, entender se ele atende à necessidade, confiar na loja e concluir a compra com o mínimo de fricção.

## Página inicial e navegação

- Organize categorias com nomes reconhecíveis.
- Disponibilize busca visível e útil.
- Destaque campanhas sem esconder categorias e produtos.
- Mantenha políticas de entrega, troca, devolução e atendimento fáceis de encontrar.
- Não use pop-ups intrusivos antes de o visitante entender a loja.

## Listagem e busca

- Exiba imagem, nome, preço e informação promocional de forma consistente.
- Permita filtros relevantes à categoria e ordenação compreensível.
- Mostre filtros ativos e ofereça limpar filtros.
- Preserve o contexto ao abrir um produto e voltar à listagem.
- Trate resultados vazios com sugestões de busca ou categorias alternativas.

## Página de produto

- Use imagens nítidas, múltiplos ângulos e zoom quando necessário.
- Mostre nome, preço, disponibilidade, variantes e condições de entrega.
- Deixe a seleção de tamanho, cor ou modelo explícita.
- Apresente CTA de adicionar ao carrinho com destaque.
- Exiba descrição, especificações, compatibilidade e cuidados em blocos escaneáveis.
- Mostre avaliações apenas quando forem autênticas.
- Não esconda custos ou condições importantes até o último passo.

## Carrinho

- Permita revisar produtos, variantes, quantidades e preços.
- Mostre subtotal, descontos, frete estimado e total quando disponíveis.
- Facilite alterar quantidade e remover itens.
- Preserve o carrinho durante a navegação e explique quando uma condição depende de estoque.
- Mantenha o próximo passo de checkout evidente.

## Checkout

- Solicite somente os dados necessários para concluir a compra.
- Divida o fluxo em etapas apenas quando isso reduzir a complexidade.
- Informe claramente o progresso e os dados já preenchidos.
- Valide campos junto ao contexto do erro, sem apagar dados válidos.
- Explique frete, prazo, impostos, descontos e total antes da confirmação.
- Ofereça métodos de pagamento disponíveis sem induzir escolhas enganosas.
- Evite exigir criação de conta quando uma opção de compra como visitante for viável.
- Exiba confirmação do pedido e próximos passos após a compra.

## Confiança, acessibilidade e mobile

- Identifique a loja e ofereça canais reais de suporte.
- Apresente políticas de privacidade, entrega e devolução.
- Use HTTPS e componentes de pagamento confiáveis; nunca simule selos de segurança.
- Garanta foco visível, labels, contraste e navegação por teclado.
- Em mobile, mantenha preço, variantes e CTA acessíveis sem cobrir conteúdo.
- Não dependa de hover para revelar funções essenciais.

## Checklist antes de entregar

- [ ] É fácil encontrar produtos por categoria e busca?
- [ ] Filtros e ordenação funcionam e são compreensíveis?
- [ ] A página de produto responde às dúvidas antes da compra?
- [ ] Preço, frete, prazo e disponibilidade são transparentes?
- [ ] Carrinho e checkout preservam dados e exibem erros úteis?
- [ ] O usuário consegue comprar pelo celular?
- [ ] Políticas, suporte e sinais de confiança são legítimos?

## Quando carregar as skills originais

Carregue `storefront-best-practices` para qualquer trabalho de loja virtual. Combine com `ecommerce-checkout-optimization` quando o foco for conversão/abandono e com `forms-inputs-checkout` quando houver formulários, validação ou checkout.
