---
name: interface-review
description: Audita interfaces web e revisa resultados de implementação quanto a consistência visual, layout, responsividade, acessibilidade, interação, conteúdo e desempenho.
---

# Interface Review

## Objetivo

Avaliar a interface como um produto funcional, não apenas como uma imagem. Identificar problemas, priorizar correções e confirmar que mudanças não introduziram regressões.

## Escopo da revisão

### Visual
- Hierarquia e ponto focal.
- Alinhamento, espaçamento e consistência.
- Tipografia e legibilidade.
- Cores, contraste e estados.
- Uso de imagens, ícones, bordas e sombras.

### Layout
- Estrutura de regiões.
- Grid e colunas.
- Largura máxima e densidade.
- Comportamento em viewports estreitos.
- Overflow e elementos sobrepostos.

### Interação
- Links e botões.
- Estados de foco, hover, active, disabled e loading.
- Formulários e mensagens.
- Menus, modais e navegação.
- Teclado, toque e gestos.

### Acessibilidade
- HTML semântico.
- Nomes acessíveis.
- Contraste.
- Foco visível e ordem de tabulação.
- Alternativas textuais.
- Redução de movimento.

### Qualidade técnica
- Reutilização de componentes.
- Tokens e estilos duplicados.
- Console e erros de runtime.
- Imagens, fontes e animações.
- Impacto no carregamento e estabilidade visual.

## Método

1. Entenda o objetivo da tela e as tarefas do usuário.
2. Inspecione os padrões existentes do projeto.
3. Compare desktop e mobile.
4. Execute fluxos reais, não apenas inspeção estática.
5. Registre cada problema com evidência e impacto.
6. Priorize por severidade:
   - **Crítico:** bloqueia tarefa, acessibilidade ou funcionamento.
   - **Alto:** prejudica fortemente compreensão ou uso.
   - **Médio:** inconsistência ou fricção perceptível.
   - **Baixo:** refinamento cosmético sem impacto relevante.
7. Corrija e repita os testes afetados.

## Relatório

Para cada achado, informe:
- Local/componente.
- Problema observado.
- Impacto para o usuário.
- Severidade.
- Correção recomendada ou aplicada.

Separe problemas confirmados de hipóteses. Não declare acessibilidade, desempenho ou compatibilidade como aprovados sem teste correspondente.

## Checklist final

- [ ] Objetivo da página está claro.
- [ ] Hierarquia visual é consistente.
- [ ] Layout funciona nos viewports relevantes.
- [ ] Não há overflow involuntário.
- [ ] Componentes seguem o design system.
- [ ] Interações e estados funcionam.
- [ ] Teclado e foco foram testados.
- [ ] Contraste e semântica foram revisados.
- [ ] Console e runtime não apresentam erros introduzidos.
- [ ] Limitações e itens não testados estão documentados.
