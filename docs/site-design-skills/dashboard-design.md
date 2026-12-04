---
name: dashboard-design
description: Define padrões de UX e UI para dashboards analíticos, administrativos e SaaS, com foco em visualização de dados, navegação, densidade, estados e responsividade.
---

# Dashboard Design — Skill recomendada

## Skills existentes de referência

### 1. Data Dashboard — UX/UI Agent Skills

- Página: https://www.skills.sh/plugin87/ux-ui-agent-skills/data-dashboard
- Repositório: https://github.com/plugin87/ux-ui-agent-skills
- Instalação:
  ```bash
  npx skills add https://github.com/plugin87/ux-ui-agent-skills --skill data-dashboard
  ```
- Observação importante: a página informa que a skill depende do kit completo (gates, referências e biblioteca de design system). Instalar apenas a pasta via `npx skills add` pode deixá-la em modo de orientação, sem executar os gates.

### 2. UI/UX Design Pro

- Página: https://www.skills.sh/saifyxpro/ui-ux-design-pro-skill/ui-ux-design-pro
- Instalação:
  ```bash
  npx skills add https://github.com/saifyxpro/ui-ux-design-pro-skill --skill ui-ux-design-pro
  ```

Este documento resume regras práticas para dashboards. Consulte as skills originais para seus conteúdos e dependências completos.

## Objetivo

Permitir que a pessoa entenda rapidamente o estado do sistema, identifique desvios e execute ações com segurança. Um dashboard não deve ser apenas uma coleção de gráficos.

## Arquitetura da tela

1. **Navegação**
   - Agrupe páginas por tarefas ou áreas do produto.
   - Mantenha localização atual, hierarquia e acesso às ações globais claros.
   - Em telas menores, transforme a navegação lateral em menu compacto sem perder contexto.
2. **Cabeçalho**
   - Mostre o nome da página, contexto e período selecionado.
   - Coloque ações globais e filtros em posições previsíveis.
3. **Resumo**
   - Use KPIs para responder às perguntas mais importantes.
   - Cada indicador deve ter nome, valor, unidade, período e contexto de comparação quando relevante.
   - Não use cartões de KPI sem significado operacional.
4. **Conteúdo analítico**
   - Escolha o gráfico de acordo com a pergunta: tendência, comparação, distribuição ou relação.
   - Inclua título, unidade, legenda e intervalo temporal.
   - Evite 3D, excesso de cores e escalas que distorçam a leitura.
5. **Detalhamento**
   - Tabelas devem permitir localizar, ordenar e filtrar dados.
   - Priorize colunas relevantes e ofereça detalhes progressivos.
6. **Ações**
   - Diferencie ações primárias, secundárias e destrutivas.
   - Confirme operações irreversíveis e explique seus efeitos.

## Regras para visualização de dados

- Não escolha um gráfico apenas por estética.
- Linha: evolução ao longo do tempo.
- Barras: comparação entre categorias.
- Empilhado: composição quando a soma importa.
- Dispersão: relação entre variáveis.
- Tabela: valores exatos, comparação detalhada ou auditoria.
- Use cores com significado consistente; não atribua semântica diferente à mesma cor em telas distintas.
- Sempre forneça alternativa textual ou tabular para dados essenciais.
- Indique ausência de dados, dados atrasados e filtros ativos.

## Estados obrigatórios

Todo componente de dados deve considerar:

- Carregando: skeleton ou indicador proporcional ao contexto.
- Sucesso: dados com período e atualização identificáveis.
- Vazio: explicar por que não há dados e como começar.
- Erro: informar o que falhou e oferecer uma ação de recuperação.
- Parcial: indicar quais dados estão indisponíveis.
- Sem permissão: explicar a restrição sem expor informações privadas.

## Densidade e hierarquia

- Defina uma hierarquia clara entre resumo, análise e detalhe.
- Evite exibir todos os dados simultaneamente.
- Use alinhamento consistente para números e unidades.
- Preserve espaço em branco suficiente para separar grupos.
- Use filtros globais apenas quando afetarem de fato os módulos da página.

## Responsividade

- Não tente comprimir uma tabela desktop inteira em um celular.
- Em telas estreitas, priorize KPIs, gráficos essenciais e tarefas frequentes.
- Permita rolagem horizontal apenas em regiões justificadas, como tabelas largas.
- Mantenha filtros e ações acessíveis sem ocupar a tela toda.

## Checklist antes de entregar

- [ ] Os KPIs respondem a perguntas reais?
- [ ] Período, unidade e origem dos dados estão claros?
- [ ] Os gráficos correspondem ao tipo de análise?
- [ ] Existem estados de loading, vazio, erro e permissão?
- [ ] Filtros e ações são previsíveis?
- [ ] A tela continua utilizável em tablet e mobile?
- [ ] Acessibilidade, contraste e navegação por teclado foram testados?

## Quando carregar as skills originais

Use `data-dashboard` para tarefas centradas em dashboards e `ui-ux-design-pro` para decisões gerais de estilo, tipografia, tokens e acabamento. Verifique as dependências do kit completo antes de confiar em gates automatizados.
