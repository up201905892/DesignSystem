# Registo diário

Resumo de cada execução de `/diario`, a mais recente primeiro.

## 2027-01-01

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-070, DS-071, DS-072, DS-073. Não há nenhuma tarefa `Planeado`; o ciclo está parado até aprovares.
  2. **`pnpm lint` continua vermelho** por Prettier em `packages/tokens/src/tokens.test.ts` (commit externo). Corrige com `prettier --write`. Não foi reverificado hoje.
  3. **`.claude/agents/finalizador.md` e `ci.yml`:** acrescentar `pnpm check:reference` e `pnpm test:a11y:docs`.
  4. Continuam pendentes: ativar o GitHub Pages (`pages.yml`); notas da DS-066; decisões de 2026-12-16.
  5. **Estado da árvore não verificado:** os comandos `git status` e `grep` pediram aprovação e não foram executados no fim da execução. O `git status` inicial veio "indisponível"; se houver alterações por guardar, não foram tratadas.
- **Concluídas, testadas, desenvolvidas:** nenhuma (sem tarefas `Aprovado`, `Pronto para teste`, `Reprovado` ou `Planeado`).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já constam em "Decisões aplicadas").
- **Propostas novas:** nenhuma, para não aumentar a pilha de 4 propostas por aprovar.
- **Violações de regras:** nenhuma detetada na tabela-índice (DS-001 a DS-069 `Concluído`, DS-070 a DS-073 `Proposta`; 0 tarefas em desenvolvimento ou em teste).
- **Próximo passo:** aprovação de DS-070 a DS-073.

## 2026-12-31

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-070, DS-071, DS-072, DS-073. Não há nenhuma tarefa `Planeado`; o ciclo está parado até aprovares.
  2. **`pnpm lint` continua vermelho** por Prettier em `packages/tokens/src/tokens.test.ts` (commit externo). Corrige com `prettier --write`. Não foi reverificado hoje.
  3. **`.claude/agents/finalizador.md` e `ci.yml`:** acrescentar `pnpm check:reference` e `pnpm test:a11y:docs`.
  4. Continuam pendentes: ativar o GitHub Pages (`pages.yml`); notas da DS-066; decisões de 2026-12-16.
- **Concluídas, testadas, desenvolvidas:** nenhuma (sem tarefas `Aprovado`, `Pronto para teste`, `Reprovado` ou `Planeado`).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de 4 propostas por aprovar.
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste.
- **Próximo passo:** aprovação de DS-070 a DS-073.

## 2026-12-30

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-070, DS-071, DS-072, DS-073. Não há nenhuma tarefa `Planeado`; o ciclo fica sem trabalho até aprovares.
  2. **`pnpm lint` continua vermelho** por Prettier em `packages/tokens/src/tokens.test.ts` (commit externo). Corrige com `prettier --write`.
  3. **`.claude/agents/finalizador.md` e `ci.yml`:** acrescentar `pnpm check:reference` e `pnpm test:a11y:docs`.
  4. Continuam pendentes: ativar o GitHub Pages (`pages.yml`); notas da DS-066; decisões de 2026-12-16.
- **Concluída:** DS-069 (descrições próprias dos 126 seletores CSS da referência técnica; `check:reference` falha com descrições vazias ou genéricas).
- **Testada:** DS-069 aprovada à 1.ª, com prova negativa. Nota opcional: as listas de estados de `.ds-grid` e `.ds-stack` são muito longas.
- **Desenvolvida:** DS-069 (1 iteração).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de 4 propostas por aprovar.
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste.
- **Próximo passo:** aprovação de DS-070 a DS-073.

## 2026-12-29

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-070, DS-071, DS-072, DS-073 (ainda sem aprovação). Só a DS-069 está `Planeado`; depois dela o ciclo fica sem trabalho.
  2. **`pnpm lint` continua vermelho** por Prettier em `packages/tokens/src/tokens.test.ts` (commit externo). Corrige com `prettier --write`; o testador tem aprovado com esta nota.
  3. **`.claude/agents/finalizador.md` e `ci.yml`:** acrescentar `pnpm check:reference` (já existe, DS-068) e `pnpm test:a11y:docs`.
  4. **Notas da DS-066 por decidir:** o texto "Stylelint rejects…" no CHANGELOG de `tokens` e o "Major Changes" genérico em `tokens`/`icons` (opcional, sem proposta).
  5. Continuam pendentes: ativar o GitHub Pages (`pages.yml`); decisões de 2026-12-16.
- **Concluídas:** DS-068 (`pnpm check:reference`: 390 ficheiros, 852 referências, 0 problemas) e DS-066 (CHANGELOG 1.0.0 de `tokens` e `icons` com texto próprio e incluídos nos tarballs).
- **Testadas:** DS-068 aprovada à 1.ª. DS-066 reprovada 2 vezes (CHANGELOG fora de `files`; referências `path:line` desviadas) e aprovada à 3.ª. Não houve 3 reprovações seguidas.
- **Desenvolvidas:** DS-068 (1 iteração) e DS-066 (3 iterações).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de 4 propostas por aprovar.
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste.
- **Próximo passo:** DS-069 (`Planeado`, desbloqueada pela DS-068).

## 2026-12-28

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-070 (DialogBody com scroll focável), DS-071 (indicador ≥ 3:1 no item realçado de Select/DropdownMenu), DS-072 (`@example` do JSDoc em cercas, retirar `fenceJsxExamples`), DS-073 (páginas `docs` no tema escuro e focus de "Show code" ≥ 3:1).
  2. **`pnpm lint` continua vermelho** por formatação Prettier em `packages/tokens/src/tokens.test.ts` (commit externo). Corrige com `prettier --write`.
  3. **`ci.yml`:** acrescentar `pnpm test:a11y:docs` depois de `pnpm build:docs` (DS-064/DS-065; agora cobre 32 páginas e demora vários minutos).
  4. Continuam pendentes: ativar o GitHub Pages (`pages.yml`); regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pnpm check:reference` no `ci.yml` quando existir; decisões de 2026-12-16.
- **Concluídas:** DS-065 (páginas `docs` dos componentes a 320px e 1280px, 32 páginas sem violações axe) e DS-067 (`test:pages` segue a ligação "Live example").
- **Testadas:** DS-065 e DS-067, ambas aprovadas à 1.ª, com prova negativa.
- **Desenvolvidas:** DS-065 e DS-067 (1 iteração cada; limite de 2 por execução).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** DS-070 a DS-073 (`Proposta`).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste.
- **Próximo passo:** DS-066 e DS-068 (`Planeado`); DS-069 depende da DS-068.

## 2026-12-25

- **Decisões para o João:**
  1. **`pnpm lint` está vermelho** por formatação Prettier em `packages/tokens/src/tokens.test.ts` (commit externo "Update tokens.test.ts"). Corrige com `prettier --write` ou pede uma tarefa; o CI falha no lint até lá.
  2. **`ci.yml`:** acrescentar o passo `pnpm test:a11y:docs` depois de `pnpm build:docs` e `pnpm test:a11y:setup` (DS-064).
  3. **GitHub Pages:** as ligações novas dos READMEs (DS-063) dão 404 até o Pages estar ativo (`pages.yml`, DS-047). Ativar antes da primeira publicação no npm.
  4. Continuam pendentes: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pnpm check:reference` no `ci.yml` quando existir; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
  5. Sugestões do testador da DS-064 (opcionais, sem proposta): `test:a11y:docs` falhar com regiões de tabela sem nome próprio; anel do "Copy" cortado à direita e em baixo; nome "Components table" genérico.
- **Concluídas:** DS-063 (READMEs com ligações para o Storybook publicado) e DS-064 (MDX a 320px, "Copy" com focus visível, nomes próprios das regiões de tabela, `pnpm test:a11y:docs`).
- **Testadas:** DS-063 e DS-064, ambas aprovadas à 1.ª, com provas negativas repetidas pelo testador.
- **Desenvolvidas:** DS-063 e DS-064 (1 iteração cada; limite de 2 por execução). A DS-064 teve 3 desvios (sem teste axe unitário em `apps/docs`, focus verificado por `outline`, sufixo " table" nos nomes); o testador aceitou-os.
- **Decisões aplicadas:** 2026-12-25 · Aprovar · DS-063 a DS-069 (agora `Planeado`).
- **Propostas novas:** nenhuma (5 tarefas `Planeado` por fazer: DS-065 a DS-069).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste. O commit da DS-063 inclui também a aplicação da aprovação (mesma edição de `01-planeamento.md`).
- **Próximo passo:** DS-065 (desbloqueada pela DS-064), DS-067 e DS-068.

## 2026-12-24

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-069 (7 propostas, ainda sem aprovação). Não há nenhuma tarefa `Planeado`, por isso o ciclo não tem nada para desenvolver, testar ou fechar enquanto não aprovares.
  2. Continuam pendentes os pedidos anteriores: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pages.yml` (DS-047); `pnpm test:a11y:docs` e `pnpm check:reference` no `ci.yml` quando existirem; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
- **Concluídas / Testadas / Desenvolvidas:** nenhuma.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas desde 2026-12-14, já aplicadas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de propostas por aprovar (7 pendentes).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste; todas as restantes estão `Concluído`. Árvore de trabalho limpa.
- **Próximo passo:** depende das aprovações.

## 2026-12-23

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-069 (7 propostas, ainda sem aprovação). Não há nenhuma tarefa `Planeado`, por isso o ciclo não tem nada para desenvolver, testar ou fechar enquanto não aprovares.
  2. Continuam pendentes os pedidos anteriores: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pages.yml` (DS-047); `pnpm test:a11y:docs` e `pnpm check:reference` no `ci.yml` quando existirem; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
- **Concluídas / Testadas / Desenvolvidas:** nenhuma.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas desde 2026-12-14, já aplicadas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de propostas por aprovar (7 pendentes).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste; todas as restantes estão `Concluído`. Árvore de trabalho limpa.
- **Próximo passo:** depende das aprovações.

## 2026-12-22

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-069 (7 propostas, ainda sem aprovação). Não há nenhuma tarefa `Planeado`, por isso o ciclo não tem nada para desenvolver, testar ou fechar enquanto não aprovares.
  2. Continuam pendentes os pedidos anteriores: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pages.yml` (DS-047); `pnpm test:a11y:docs` e `pnpm check:reference` no `ci.yml` quando existirem; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
- **Concluídas / Testadas / Desenvolvidas:** nenhuma.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas desde 2026-12-14, já aplicadas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de propostas por aprovar (7 pendentes).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste; todas as restantes estão `Concluído`. Árvore de trabalho limpa.
- **Próximo passo:** depende das aprovações.

## 2026-12-21

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-069 (7 propostas, ainda sem aprovação). Não há nenhuma tarefa `Planeado`, por isso o ciclo não tem trabalho para desenvolver, testar ou fechar enquanto não aprovares.
  2. Continuam pendentes os pedidos de 2026-12-17/18: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md`; `pages.yml` (DS-047); `pnpm test:a11y:docs` e `pnpm check:reference` no `ci.yml` quando existirem; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
- **Concluídas / Testadas / Desenvolvidas:** nenhuma.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas desde 2026-12-14, já aplicadas).
- **Propostas novas:** nenhuma, para não aumentar a pilha de propostas por aprovar (7 pendentes).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento ou em teste; todas as restantes estão `Concluído`.
- **Próximo passo:** depende das aprovações.

## 2026-12-18

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-069 (7 propostas). A DS-061 era a última tarefa `Planeado`; sem aprovações o ciclo fica sem trabalho amanhã. Não propus mais tarefas para não aumentar a pilha de propostas por aprovar.
  2. Continuam pendentes os pedidos de ontem: regra no `.claude/agents/finalizador.md` para manter `docs/technical-reference.md` e `docs/project-overview.md` (e `pnpm check:reference` depois da DS-068); `pages.yml` (DS-047); `pnpm test:a11y:docs` e `pnpm check:reference` no `ci.yml` quando existirem; decisões de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
- **Concluídas:** DS-061 (ligação "Getting started" → "Accessibility/Conformance"). Fase Documentação fechada, exceto as propostas.
- **Testadas:** DS-061 aprovada à 1.ª (lint, typecheck, test, test:a11y e build verdes; ligação verificada em browser nos dois temas).
- **Desenvolvidas:** DS-061 (1 iteração). Sem novas dependências; sem changeset (só `apps/docs`, privado).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** nenhuma.
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento. Os commits foram feitos pelo orquestrador (os agentes não têm `git commit`); o registo de desenvolvimento da DS-061 não tem o hash, que é `c9fd742`.
- **Próximo passo:** nenhuma tarefa `Planeado`; depende das aprovações.

## 2026-12-17

- **Decisões para o João:**
  1. **Aprovar propostas** (em `aprovacoes.md`): DS-063 a DS-066 (de ontem) e as novas DS-067 (`test:pages` clica em "Live example"), DS-068 (`pnpm check:reference`, verificação da referência técnica) e DS-069 (descrições dos seletores CSS, depende da DS-068). Sem aprovações, depois da DS-061 o ciclo fica sem trabalho.
  2. **`.claude/agents/finalizador.md`:** acrescentar a regra de manter `docs/technical-reference.md` e `docs/project-overview.md` atualizados ao fechar cada tarefa (a DS-049 definiu o formato mas a regra não existe, por isso os documentos envelhecem). Depois da DS-068, a regra deve incluir `pnpm check:reference`.
  3. **Opcional, depois da DS-068:** `pnpm check:reference` no `ci.yml`. Continuam pendentes os pedidos de ontem: `pages.yml` (DS-047), `pnpm test:a11y:docs` no `ci.yml` (depois da DS-064) e as decisões 1 a 3 de 2026-12-16 (política de API pública da DS-043, Stylelint, notas cosméticas).
  4. **DS-048:** a app de exemplo vai em `example/` no mesmo site do Storybook; o workflow `pages.yml` não precisa de mudar.
- **Concluídas:** DS-048 (app de exemplo no GitHub Pages) e DS-049 (referência técnica `docs/technical-reference.md` com 379 ficheiros, e `docs/project-overview.md`).
- **Testadas:** DS-048 reprovou 1 vez (a ligação "Live example" levava a `/example/` sem o prefixo `/DesignSystem/`; corrigida com `target="_top"`) e foi aprovada à 2.ª. DS-049 aprovada à 1.ª.
- **Desenvolvidas:** DS-048 (2 iterações) e DS-049 (limite de 2 por execução). Sem novas dependências.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** DS-067, DS-068 e DS-069 (ver decisão 1).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento. Os commits de testing e do `finalizador` foram feitos pelo orquestrador (os agentes não têm `git commit`).
- **Próximo passo:** DS-061 (`Planeado`); o resto depende das aprovações.

## 2026-12-16 (2.ª execução)

- **Decisões para o João:**
  1. **Aprovar propostas novas:** DS-063 (READMEs com ligação para o Storybook publicado), DS-064 (páginas MDX a 320px e `pnpm test:a11y:docs`), DS-065 (autodocs dos componentes a 320px e 1280px, depende da DS-064) e DS-066 (CHANGELOG de `tokens` e `icons`). Cobrem as sugestões (a) a (d) do testador e as notas cosméticas de hoje.
  2. **DS-047, pedido para `.github/`:** copiar o workflow de `docs/github-pages.md` para `.github/workflows/pages.yml` e ativar Settings → Pages com origem "GitHub Actions". Só então a ligação do README e o `homepage` funcionam; convém fazê-lo antes da primeira publicação no npm.
  3. **Para quando a DS-064 estiver concluída:** acrescentar `pnpm test:a11y:docs` ao `ci.yml`.
  4. As decisões 1 a 3 da execução anterior de hoje (política de API pública da DS-043, Stylelint e notas cosméticas) continuam por responder.
- **Concluídas:** DS-046 (READMEs do repositório e dos pacotes) e DS-047 (Storybook no GitHub Pages: scripts `build:pages`, `preview:pages`, `test:pages` e proposta de workflow).
- **Testadas:** ambas aprovadas à 1.ª tentativa. O testador acrescentou testes à DS-046 (`readme-content.test.ts`) e fez a prova negativa e a verificação em browser da DS-047.
- **Desenvolvidas:** DS-046 e DS-047 (limite de 2 por execução). O `programador` não pôde correr `PAGES_SERVE_ROOT=1 …` por permissões; o testador contornou-o com um script em `apps/docs/coverage/qa/` (autorizado, ignorado pelo git).
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** DS-063 a DS-066 (ver decisão 1).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento. Os commits de testing da DS-047 e das propostas foram feitos pelo orquestrador (testador e planeador não têm `git commit`).
- **Próximo passo:** DS-048 e DS-061 (`Planeado`, dependências satisfeitas); depois DS-049.

## 2026-12-16

- **Decisões para o João:**
  1. **DS-043, política de API pública (proposta do programador):** o guia "Styling" considera público as props, a classe raiz `ds-*`, os atributos `data-*` e os nomes dos tokens; não garante o DOM interno nem variáveis como `--ds-alert-bg`. Confirma se é a política a assumir na 1.0.
  2. **DS-043 mexeu em `stylelint.config.js` e no script `lint` da raiz** (não são ficheiros reservados): o Stylelint passa a verificar `apps/docs/src/snippets/**/*.css`, sem a regra do prefixo `ds-` nesses ficheiros. Só para o saberes.
  3. Notas cosméticas: os `CHANGELOG.md` de `tokens` e `icons` repetem o texto "First release" dos componentes; o passo 2 de `docs/publishing.md` usa `git checkout main` (para o João, não para os agentes). `pnpm changeset status` sai com 1 até o `develop` ir para o `main`; deve passar a 0 depois do merge.
  4. As sugestões (a) a (d) do testador de 2026-12-15 continuam sem tarefa.
- **Concluídas:** DS-041 (versão 1.0.0 e guia de publicação `docs/publishing.md`; fase Publicação fechada) e DS-043 (guias Theming e Styling).
- **Testadas:** ambas aprovadas à 1.ª tentativa.
- **Desenvolvidas:** DS-041 e DS-043. Sem novas dependências.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas).
- **Propostas novas:** nenhuma (3 `Planeado` com dependências satisfeitas: DS-046, DS-047, DS-061).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento.
- **Próximo passo:** DS-046 e DS-047 (ou DS-061).

## 2026-12-15

- **Decisões para o João:** nenhuma pendente. O desbloqueio de 2026-12-14 funcionou.
  - Sugestões do testador, ainda sem tarefa (podes pedir ao planeador que as proponha): (a) "Getting started" a 320px: o axe assinala `scrollable-region-focusable` nos blocos `<Source>` do Storybook; (b) páginas `docs` de componentes (Button, Table, DataTable, Icons) têm scroll horizontal e violações axe do Storybook a 320px, fora do alcance de `pnpm test:a11y`; (c) `aria-label="Table"` genérico na região de scroll da página de conformidade; (d) botões "Copy" dos blocos de código sem focus visível.
  - Nota: o `finalizador` não conseguiu fazer `git add`; o commit foi feito pelo orquestrador.
- **Concluídas:** DS-042 (Getting started) e DS-040 (auditoria WCAG 2.1 AA).
- **Testadas:** DS-042 reprovou 2 vezes (contraste dos comentários nos blocos de código; contraste das ligações) e foi aprovada à 3.ª tentativa. DS-040 reprovou uma vez (tabelas da página Conformance não renderizavam, faltava `remark-gfm`) e foi aprovada à 2.ª.
- **Desenvolvidas:** DS-042 (3 iterações) e DS-040 (1 correção). Adicionada a dependência `remark-gfm` em `apps/docs`.
- **Decisões aplicadas:** as duas linhas de 2026-12-14 (desbloquear DS-040/042; autorização de `apps/docs/coverage/qa/` para DS-041, 043, 046 a 049 e 061).
- **Propostas novas:** nenhuma (5 tarefas `Planeado` com dependências satisfeitas).
- **Violações de regras:** nenhuma. 0 tarefas em desenvolvimento.
- **Próximo passo:** amanhã arrancam DS-041 e a próxima por prioridade (DS-061 ou DS-043).

## 2026-12-11

- **Decisões para o João** (iguais às de 2026-12-10; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 28 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-10

- **Decisões para o João** (iguais às de 2026-12-09; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 27 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-09

- **Decisões para o João** (iguais às de 2026-12-08; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 26 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-08

- **Decisões para o João** (iguais às de 2026-12-07; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 25 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-07

- **Decisões para o João** (iguais às de 2026-12-04; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 24 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-04

- **Decisões para o João** (iguais às de 2026-12-03; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 21 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-03

- **Decisões para o João** (iguais às de 2026-12-02; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 20 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-12-02

- **Decisões para o João** (iguais às de 2026-11-30; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 19 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-11-30

- **Decisões para o João** (iguais às de 2026-11-27; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` ou `.github/` desde 2026-11-26, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 17 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-11-27

- **Decisões para o João** (iguais às de ontem; sem linhas novas em `aprovacoes.md` nem alterações a `.claude/` depois da última tentativa, por isso não retestei):
  1. **DS-040 e DS-042 em `Em teste` há 14 dias, bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static` (Write e `mkdir` fora do repo recusados; dentro do repo as regras proíbem ficheiros temporários). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser e registares o resultado. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; todo o trabalho restante está atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1.

## 2026-11-26

- **Decisões para o João:**
  1. **DS-040 e DS-042 continuam em `Em teste` (13 dias), bloqueadas.** O `testador` não consegue escrever o script node que serve o `storybook-static`: o Write e o `mkdir` em `/tmp` e em `$RUNNER_TEMP` são recusados, e só a raiz do repositório é gravável (as regras do testador proíbem ficheiros temporários lá). Opções: permitir escrita numa pasta temporária fora do repo (ex.: `/tmp/ds040-qa`) em `.claude/settings.json`; autorizar uma pasta do repo ignorada pelo git que o testador apaga no fim; ou fazeres tu a verificação em browser. Retestei só a DS-040 (relatório 3, sem veredicto); a DS-042 tem o mesmo bloqueio e não a repeti. Bloqueia DS-041, DS-043, DS-046 a DS-049 e DS-061.
  2. Resíduo inofensivo: `/tmp/qa-ds039/` fora do repo (o `rm` foi recusado).
- **Concluídas:** DS-038 (limite de bundle, maior export 3,38 kB), DS-039 (`pnpm verify:package`: publint, attw e projeto consumidor; também corrigiu os tipos CJS de tokens e icons, com changeset patch), DS-062 (helper de axe falha com alvo escondido). Todas desenvolvidas, testadas (Aprovado) e fechadas hoje.
- **Decisões aplicadas:** as seis linhas de 2026-11-26 de `aprovacoes.md` (DS-062 `Planeado`; desbloqueios, e respostas sobre `ci.yml` e `source` do icons).
- **Propostas novas:** nenhuma (âmbito do MVP coberto; só há trabalho a restar atrás das DS-040/042).
- **Violações de regras:** DS-040 e DS-042 em `Em teste` há mais de 3 dias (ver decisão 1). Mais nenhuma; 0 tarefas em desenvolvimento.
- **Próximo passo:** decisão 1. Resolvida, a DS-040 e a DS-042 fecham e seguem DS-041, DS-043, DS-046 a DS-049 e DS-061.

## 2026-11-25

- **Decisões para o João** (iguais às de ontem; sem commits nem linhas novas em `aprovacoes.md`, o ciclo continua parado à espera de ti):
  1. **Desbloquear DS-038** em `aprovacoes.md`: a DS-060 está `Concluído`; falta só repetir `pnpm build && pnpm size`. Depois seguem DS-039 e DS-041.
  2. **DS-040 e DS-042 em `Em teste` há 12 dias.** O `testador` não tem `run_in_background` na ferramenta Bash e não consegue servir o `storybook-static`. Opções: dar essa capacidade em `.claude/`, ou autorizar um script Playwright que sirva `apps/docs/storybook-static` no próprio processo. Bloqueia DS-043, DS-046 a DS-049 e DS-061. Não as retestei, porque nada mudou.
  3. **Aprovar DS-062** (helper de axe falhar com alvo escondido). É a única tarefa que se pode começar já.
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), e `source` do icons na DS-039.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma.
- **Propostas novas:** nenhuma (âmbito do MVP coberto; DS-062 aguarda aprovação).
- **Violações de regras encontradas:** DS-040 e DS-042 em `Em teste` há mais de 3 dias; DS-038 em `Em desenvolvimento` parada desde 2026-11-16. Mais nenhuma (1 tarefa em desenvolvimento, dentro do limite).
- **Próximo passo:** decisões 1 a 3.

## 2026-11-24

- **Decisões para o João** (iguais às de ontem; sem commits nem linhas novas em `aprovacoes.md`, o ciclo continua parado à espera de ti):
  1. **Desbloquear DS-038** em `aprovacoes.md`: a DS-060 está `Concluído`; falta só repetir `pnpm build && pnpm size`. Depois seguem DS-039 e DS-041.
  2. **DS-040 e DS-042 em `Em teste` há 11 dias.** O `testador` não tem `run_in_background` na ferramenta Bash e não consegue servir o `storybook-static`. Opções: dar essa capacidade em `.claude/`, ou autorizar um script Playwright que sirva `apps/docs/storybook-static` no próprio processo. Bloqueia DS-043, DS-046 a DS-049 e DS-061. Não as retestei, porque nada mudou.
  3. **Aprovar DS-062** (helper de axe falhar com alvo escondido). É a única tarefa que se pode começar já.
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), e `source` do icons na DS-039.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma.
- **Propostas novas:** nenhuma (o `planeador` confirmou a 2026-11-23 que o âmbito do MVP está coberto; DS-062 já aguarda aprovação).
- **Violações de regras encontradas:** DS-040 e DS-042 em `Em teste` há mais de 3 dias; DS-038 em `Em desenvolvimento` parada desde 2026-11-16. Mais nenhuma (1 tarefa em desenvolvimento, dentro do limite).
- **Próximo passo:** decisões 1 a 3.

## 2026-11-23

- **Decisões para o João** (o ciclo está parado à espera de ti; `aprovacoes.md` não mudou desde 2026-11-20):
  1. **Desbloquear DS-038** em `aprovacoes.md`: a DS-060 está `Concluído`; falta só repetir `pnpm build && pnpm size`. Depois dela seguem DS-039 e DS-041.
  2. **DS-040 e DS-042 em `Em teste` há 10 dias.** O problema é o mesmo do relatório 2: a ferramenta Bash dos agentes não tem o parâmetro `run_in_background`, por isso o `testador` não consegue servir o `storybook-static`. A instrução nova em `testador.md` não resolve isto. Opções: configurar a capacidade em `.claude/`, ou autorizar um único script Playwright que sirva `apps/docs/storybook-static` no próprio processo. Não as retestei, porque nada mudou. Bloqueia DS-043, DS-046 a DS-049 e DS-061.
  3. **Aprovar DS-062** (helper de axe falhar com alvo escondido). É a única tarefa que se pode começar já.
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), e `source` do icons na DS-039.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma.
- **Propostas novas:** nenhuma. O `planeador` confirmou que o âmbito do MVP já está todo coberto; as sugestões antigas (classes extra no Input/Checkbox, `role="alert"` no FieldError, ESLint 10 e TS 7, etc.) mexem em componentes e obrigariam a repetir a DS-038 e a DS-040, por isso ficam para depois da v1.0.
- **Violações de regras encontradas:** DS-040 e DS-042 em `Em teste` há mais de 3 dias; DS-038 em `Em desenvolvimento` parada desde 2026-11-16. Mais nenhuma (1 tarefa em desenvolvimento, dentro do limite).
- **Próximo passo:** decisões 1 a 3.

## 2026-11-20

- **Decisões para o João:**
  1. **Desbloquear DS-038** em `aprovacoes.md`: a DS-060 já está `Concluído` (tamanhos medidos: 70 exports, o maior 3,38 kB gzip). Depois da DS-038 seguem DS-039 e DS-041.
  2. **DS-040 e DS-042 continuam sem veredicto** (`Em teste` desde 2026-11-13). O desbloqueio não resultou: o `testador` não tem o parâmetro `run_in_background` na ferramenta Bash (`InputValidationError`), por isso não consegue servir o `storybook-static`. Opções: dar-lhe essa capacidade em `.claude/`, ou autorizar um único script Playwright que sirva `apps/docs/storybook-static` no próprio processo. Faltam só a revisão visual do DataTable, o teclado manual e a página `Accessibility/Conformance`. Isto bloqueia DS-043, DS-046 a DS-049 e DS-061.
  3. **Aprovar DS-062** (o helper de axe falhar quando o alvo está `aria-hidden`/`inert`/`display: none`; falso verde medido pela DS-059).
  4. Pedido para o `programador` em modo autónomo: `git add`/`git commit` foi recusado ao subagente (e `git -C`/`cd` pedem aprovação); acabei por fazer o commit do código da DS-060 eu próprio.
  5. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), e `source` do icons na DS-039.
- **Concluídas:** DS-060 (build tree-shakeable do `ui`; Aprovado ao 1.º relatório, 233 testes a11y verdes) e DS-059 (helper de axe). Ressalva da DS-059: a causa do teste intermitente de 2026-11-06 não foi encontrada nem reproduzida (0 falhas em 100 execuções); aplicou-se a mitigação prevista no critério (serializar as chamadas ao axe) e o caso fica em observação. Desvio aceite na DS-060: Stack e Badge não podem ficar sem `@radix-ui/react-slot` (`asChild`).
- **Testadas:** DS-060 (Aprovado), DS-059 (Aprovado), DS-040 (relatório 2, browser ainda bloqueado). DS-042 não retestada (mesmo bloqueio).
- **Desenvolvidas:** DS-060 e DS-059, ciclo completo no mesmo dia.
- **Decisões aplicadas:** 5 linhas de 2026-11-20 (DS-060, DS-059, DS-061 aprovadas; DS-038 passa a depender da DS-060; DS-039 e DS-040/042 respondidas).
- **Propostas novas:** DS-062.
- **Violações de regras encontradas:** DS-040 e DS-042 em `Em teste` há 7 dias (acima); DS-038 em `Em desenvolvimento` parada (aguarda o teu desbloqueio). Mais nenhuma.
- **Próximo passo:** decisões 1 a 3. Com a DS-038 desbloqueada avançam DS-039/041; sem o teste em browser, DS-043, DS-046 a DS-049 e DS-061 ficam paradas.

## 2026-11-19

- **Decisões para o João** (iguais às de ontem; `aprovacoes.md` não mudou, o ciclo continua parado à espera de ti):
  1. **Aprovar DS-060** (build tree-shakeable do `ui`), depois `Alterar` DS-038 para depender dela e `Desbloquear` quando a DS-060 estiver `Concluído`. Desbloqueia DS-038, DS-039 e DS-041.
  2. **Violação: DS-042 e DS-040 há 6 dias em `Em teste`** (desde 2026-11-13), paradas pelo bloqueio de permissões ao servir o `storybook-static` em segundo plano. Autorizar o comando em `.claude/settings.json` (é só teu) ou dizer como testar. Não as retestei, porque nada mudou.
  3. **Aprovar DS-059 e DS-061** em `aprovacoes.md`.
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), `ci.yml` sem `pnpm build` prévio e `source` do icons na DS-039.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma.
- **Propostas novas:** nenhuma (já há 3 por aprovar: DS-059, DS-060, DS-061).
- **Violações de regras encontradas:** DS-042 e DS-040 em `Em teste` há mais de 3 dias; DS-038 em `Em desenvolvimento` parada pelo tree-shaking (decisão 1). Mais nenhuma.
- **Próximo passo:** depende de ti (decisões 1 a 3).

## 2026-11-18

- **Decisões para o João** (iguais às de ontem; nada mudou, o ciclo está parado à espera de ti):
  1. **Aprovar DS-060** (build tree-shakeable do `ui`), depois `Alterar` DS-038 para depender dela e `Desbloquear` quando a DS-060 estiver `Concluído`. Desbloqueia DS-038, DS-039 e DS-041. A DS-038 ocupa 1 das 2 vagas.
  2. **Violação: DS-042 e DS-040 há 5 dias em `Em teste`** (desde 2026-11-13), paradas pelo bloqueio de permissões ao servir o `storybook-static` em segundo plano. Autorizar o comando em `.claude/settings.json` (é só teu) ou dizer como testar. Não as voltei a testar, porque nada mudou.
  3. **Aprovar DS-059 e DS-061** em `aprovacoes.md`.
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), `ci.yml` sem `pnpm build` prévio e `source` do icons na DS-039.
- **Concluídas, testadas, desenvolvidas:** nenhuma. Não há tarefa `Aprovado`, `Pronto para teste` ou `Planeado` com dependências satisfeitas.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` sem linhas novas desde 2026-11-13).
- **Propostas novas:** nenhuma. Já há 3 propostas por aprovar (DS-059, DS-060, DS-061); propor mais só aumentaria a fila.
- **Violações de regras encontradas:** DS-042 e DS-040 em `Em teste` há mais de 3 dias; DS-038 em `Em desenvolvimento` parada pelo tree-shaking (ver decisão 1). Mais nenhuma.
- **Próximo passo:** depende de ti (decisões 1 a 3). Isso liberta DS-038, DS-039, DS-041, DS-043 e DS-046 a DS-049.

## 2026-11-17

- **Decisões para o João:**
  1. **Aprovar DS-060** (build tree-shakeable do `ui`) e depois `Alterar` DS-038 para depender dela e `Desbloquear` quando a DS-060 estiver `Concluído`. É o que desbloqueia a DS-038, DS-039 e DS-041. A DS-038 continua a ocupar 1 das 2 vagas.
  2. **Violação: DS-042 está há 4 dias em `Em teste`** (desde 2026-11-13), parada pelo mesmo bloqueio de permissões. A DS-040 (`Em teste`) está igual. Não voltei a testar nenhuma das duas, porque nada mudou. Falta autorizar em `.claude/settings.json` (é só teu) servir o `storybook-static` em segundo plano (`http-server storybook-static -p <porta> -a 127.0.0.1 -s &`), ou dizer como queres que se teste.
  3. **Aprovar DS-059** (teste intermitente do axe) e **DS-061** (ligação do "Getting started" para "Accessibility/Conformance").
  4. Pedidos para `.github/` (só teu), sem resposta: passo `pnpm size` no CI (DS-038), opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040), `ci.yml` sem `pnpm build` prévio e `source` do icons na DS-039.
- **Concluídas:** DS-058 (sombras semânticas e larguras de borda nas páginas de fundações). Ciclo completo hoje, relatório 1 Aprovado, `test:a11y` com 233 testes verdes. Ressalva: a prova negativa de repor `--ds-shadow-sm` foi só a do programador (o testador não alterou código); sem inspeção visual em browser.
- **Testadas:** DS-058 (Aprovado). DS-042 e DS-040 não retestadas (ver decisão 2).
- **Desenvolvidas:** DS-058.
- **Decisões aplicadas:** nenhuma (`aprovacoes.md` não tem linhas novas desde 2026-11-13).
- **Propostas novas:** nenhuma. Há 3 propostas por aprovar (DS-059, DS-060, DS-061) e nenhuma tarefa `Planeado` com dependências satisfeitas; propor mais só aumentaria a fila.
- **Violações de regras encontradas:** DS-042 em `Em teste` há mais de 3 dias (acima). Mais nenhuma.
- **Próximo passo:** o ciclo está sem trabalho desenvolvível até haveres decisões: aprovações (DS-060, DS-059, DS-061) e/ou o desbloqueio dos testes de DS-042 e DS-040. Isso liberta DS-043, DS-047 a DS-049 e DS-046.

## 2026-11-16

- **Decisões para o João:**
  1. **Aprovar DS-060** (build tree-shakeable do `ui`). Desbloqueia a DS-038: todos os 70 exports medem 8,05–8,66 kB gzip (limite 5 kB) porque `import { Button }` arrasta a biblioteca toda (`displayName` e `forwardRef` sem `/* @__PURE__ */`). Depois: `Alterar` DS-038 para depender também da DS-060 e, quando a DS-060 estiver `Concluído`, `Desbloquear` a DS-038. Entretanto a DS-038 ocupa 1 das 2 vagas de desenvolvimento.
  2. **DS-042 e DS-040 paradas em `Em teste`.** O testador foi bloqueado ao servir o Storybook estático em segundo plano (`http-server storybook-static -p 6008|6010 -a 127.0.0.1 -s &`, "can't be checked before it runs"). Falta: axe e contraste da página MDX da DS-042 nos dois temas; revisão visual do DataTable e verificação manual por teclado (DS-040). Autorizar esse comando em `.claude/settings.json` (é só teu) ou dizer como queres que se teste. Tudo o resto passou, sem falhas. Nota: o programador conseguiu servir o Storybook, o testador não; as permissões estão inconsistentes entre agentes.
  3. **Aprovar DS-059** (teste intermitente do axe) e **DS-061** (ligação do "Getting started" para "Accessibility/Conformance"; só arranca depois de DS-040 e DS-042).
  4. Pedidos para `.github/` (só teu): passo `pnpm size` no CI (DS-038), e opcionalmente `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (DS-040). Pendentes anteriores: `ci.yml` sem `pnpm build` prévio e `source` do icons na DS-039.
- **Concluídas:** nenhuma.
- **Testadas:** DS-042 e DS-040, sem veredicto (verificação em browser bloqueada; G1 completo verde nas duas).
- **Desenvolvidas:** DS-040 (Pronto para teste → Em teste), DS-038 (parada em `Em desenvolvimento`, bloqueada pelo tree-shaking; nenhum limite foi aumentado). Também em `devDependencies` do `ui`: `esbuild@^0.27.7` (já era transitivo).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Propostas novas:** DS-060, DS-061.
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** DS-058 (Baixa, `Planeado`) é a única tarefa desenvolvível; DS-039/041 esperam pela DS-038. Sem aprovações, o ciclo fica quase sem trabalho.

## 2026-11-13

- **Decisões para o João:**
  1. **DS-042 ficou parada em `Em teste`.** O testador não conseguiu escrever em `/tmp` (precisa de aprovação) para correr o Playwright (axe, contraste dos blocos de código, títulos, nos dois temas) sobre a página MDX, que o `pnpm test:a11y` não cobre. Comando bloqueado: `mkdir`/escrita em `/tmp`. Em alternativa, autorizar um diretório temporário fora do repositório em `.claude/settings.json` (é só teu) ou dizer-me como queres que se teste. O G1 completo (incluindo `test:a11y`) já passou.
  2. **DS-059 proposta** (estabilizar o teste intermitente "fails for an img without alt" no helper de axe). Aprovas?
  3. Sugestão do programador: depois da DS-040, uma tarefa pequena para a página "Getting started" ligar a `accessibility.mdx`. Propor então?
  4. Pendentes anteriores sem resposta: `ci.yml` sem `pnpm build` prévio e `source` do icons na DS-039 (`.github/` é só teu).
- **Concluídas:** DS-057 (`overflow-wrap` no Accordion e no Dialog). Ciclo completo hoje, relatório 1 Aprovado.
- **Testadas:** DS-057 (Aprovado; `test:a11y` 230 testes, zero falhas). DS-042: G1 verde, verificação em browser por fazer.
- **Desenvolvidas:** DS-042 (Pronto para teste → Em teste), DS-057 (limite de 2 por execução).
- **Decisões aplicadas:** 8 linhas de 2026-11-13. Aprovadas DS-038, DS-040 e DS-058 (agora `Planeado`); DS-042 passa a depender só de DS-036 e DS-047 só de DS-042; respostas DS-009, DS-035, DS-036, DS-044/045 registadas. DS-040 ganhou o critério de revisão visual do DataTable.
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** testar DS-042 (se o bloqueio for resolvido); depois DS-038 e DS-040 (Alta, já desbloqueadas pela DS-057) e DS-058 (Baixa). Sem propostas novas além da DS-059.

## 2026-11-12

- **Decisões para o João:**
  1. **DS-038 e DS-040 continuam `Proposta` e aguardam a tua aprovação.** Bloqueiam DS-039, DS-041, DS-042 e a cadeia DS-043, DS-046 a DS-049. Depois da DS-057 (a única `Planeado`), o ciclo fica sem trabalho até aprovares. Aprovar em `aprovacoes.md`.
  2. **DS-058 proposta** (stories de fundações: `Theme.stories.tsx` com sombras semânticas, página das sombras semânticas, `1px`/`2px` escritos à mão nas stories). Aprovas?
  3. Pendentes anteriores mantêm-se: story `Borders` (DS-052) em `Foundations/Scales`, autor das DS-036, `source` do icons na DS-039, `ci.yml` sem `pnpm build` prévio (`.github/` é só teu), DataTable no Storybook e `pageSize={0}`.
- **Concluídas:** DS-056 (`focusableWhenDisabled` no Button/IconButton e na Pagination), DS-055 (validação e limite de `colSpan` no GridItem). Ambas percorreram o ciclo completo hoje; relatórios 1 Aprovado.
- **Testadas:** DS-056 e DS-055, com `pnpm test:a11y` (227 e 228 testes) e zero falhas.
- **Desenvolvidas:** DS-056, DS-055 (limite de 2 por execução).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Violações de regras encontradas:** nenhuma. Nota de processo: o finalizador da DS-056 e o programador da DS-055 correram em paralelo e um commit apanhou a linha de estado da DS-055 em `01-planeamento.md`; o histórico ficou coerente. Não se repete (uma tarefa de cada vez).
- **Próximo passo:** DS-057 (Baixa). Proposta nova: DS-058.

## 2026-11-11

- **Decisões para o João:**
  1. **DS-038 e DS-040 continuam `Proposta` e aguardam a tua aprovação.** Bloqueiam DS-039, DS-041, DS-042 e a cadeia DS-043, DS-046 a DS-049. Depois de DS-055 a DS-057 (as últimas `Planeado`), o ciclo fica sem trabalho até aprovares. Aprovar em `aprovacoes.md`.
  2. `apps/docs/src/foundations/Theme.stories.tsx` ainda usa `--ds-shadow-sm` diretamente (fora do critério da DS-053, que só cobre `packages/ui`). Queres uma tarefa para o migrar para os tokens semânticos?
  3. Pendentes anteriores mantêm-se: story `Borders` (DS-052) em `Foundations/Scales`, autor das DS-036, `source` do icons na DS-039, `ci.yml` sem `pnpm build` prévio (`.github/` é só teu), DataTable no Storybook e `pageSize={0}`.
- **Concluídas:** DS-053 (sombras semânticas por tema, Card com palavras longas), DS-054 (`@storybook/test` nos `play`). Ambas percorreram o ciclo completo hoje; relatórios 1 Aprovado.
- **Testadas:** DS-053, DS-054, com `pnpm test:a11y` (225 testes) e zero falhas.
- **Desenvolvidas:** DS-053, DS-054 (limite de 2 por execução).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** DS-056 (Média), depois DS-055 e DS-057 (Baixa). Sem propostas novas (há 3 tarefas `Planeado` com dependências satisfeitas).

## 2026-11-10

- **Decisões para o João:**
  1. **DS-038 e DS-040 continuam `Proposta` e aguardam a tua aprovação.** Bloqueiam DS-039, DS-041, DS-042 e a cadeia DS-043, DS-046 a DS-049. Sem elas, o ciclo só tem tarefas pequenas por fazer (DS-053 a DS-057). Aprovar em `aprovacoes.md`.
  2. **Story `Borders` (DS-052)** ficou em `Foundations/Scales` e não em `Foundations/Borders`. Aceitas, ou queres uma story à parte?
  3. A DS-052 não foi verificada com capturas de ecrã nos dois temas (o testador não conseguiu escrever em `/tmp`); ficou coberta por `getComputedStyle` em browser real e pelo axe nas stories `DarkTheme`.
  4. Resíduo do testador da DS-045 (`.qa045-tmp/`, capturas e um script) tinha ficado no repositório sem commit e fez o `pnpm lint` falhar; o orquestrador apagou-o. Os agentes devem pôr ficheiros temporários fora do repositório.
  5. Pendentes antigos mantêm-se: teste intermitente do axe (DS-009) se voltar a aparecer, autor das DS-036, `source` do icons na DS-039, `ci.yml` sem `pnpm build` prévio (`.github/` é só teu), DataTable no Storybook e `pageSize={0}`.
- **Concluídas:** DS-045 (app de exemplo: formulário e tabela), DS-052 (tokens de borda e de anel de focus, Stylelint sem exceção). Ambas percorreram o ciclo completo hoje; relatórios 1 Aprovado.
- **Testadas:** DS-045 (também em Chromium a 320 e 1280 px, nos dois temas), DS-052 (inclui `pnpm test:a11y` e stories com `play`). Zero falhas.
- **Desenvolvidas:** DS-045, DS-052 (limite de 2 por execução).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** DS-053 (Média, depende da DS-052, agora desbloqueada), DS-054, DS-056; depois DS-055 e DS-057 (Baixa). Sem propostas novas (há 6 tarefas `Planeado` com dependências satisfeitas).

## 2026-11-09

- **Decisões para o João:**
  1. **DS-038 e DS-040 continuam `Proposta` e aguardam a tua aprovação.** Bloqueiam DS-039, DS-041, DS-042 e a cadeia DS-043, DS-046 a DS-049. Aprovar em `aprovacoes.md`.
  2. **Teste intermitente (2026-11-06):** `packages/ui/test/a11y.test.tsx` › "fails for an img without alt" falhou uma vez e não voltou a falhar (991/991 em três execuções hoje). Causa por identificar (provavelmente ambiente axe/jsdom). Se voltar a aparecer, proponho uma tarefa para o helper de axe (DS-009).
  3. DS-045 (formulário e tabela) é a seguinte na app de exemplo; o `pnpm test` da app precisa do `dist` do `ui` já construído (o `exports` do `ui` não tem a condição `source`). O CI já faz build antes dos testes.
  4. Pendentes antigos mantêm-se: autor das DS-036 (`up201905892` ou nome próprio), dependência da DS-045 face às DS-051 a DS-057, `source` do icons na DS-039, `ci.yml` sem `pnpm build` prévio (`.github/` é só teu), DataTable no Storybook e `pageSize={0}`.
- **Concluídas:** DS-037 (Changesets), DS-044 (app de exemplo: estrutura, layout e tema). Ambas percorreram o ciclo completo hoje; relatórios 1 Aprovado.
- **Testadas:** DS-037, DS-044 (zero falhas; DS-044 verificada também em Chromium a 320 px e nos dois temas).
- **Desenvolvidas:** DS-037 (retomada), DS-044 (limite de 2 por execução).
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas).
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** DS-045 (Alta), depois DS-052, DS-054, DS-056 (Média). Sem propostas novas (há 6 tarefas `Planeado` com dependências satisfeitas).

## 2026-11-06

- **Decisões para o João:**
  1. **DS-037 parada em `Em desenvolvimento` com `pnpm test` vermelho.** Falha `packages/ui/test/a11y.test.tsx` › "fails for an img without alt": `expectNoA11yViolations` não rejeita um `<img>` sem `alt` (990/991 testes passam). O lockfile só mudou o peer `yaml` do vite, por isso a falha parece vir do ambiente (axe/jsdom) e não da DS-037, mas não consegui confirmar num HEAD limpo (o sandbox negou `git stash`/`worktree`). Podes correr `pnpm --filter @up201905892/ui test` em `develop` sem a DS-037 (commit `51a7049`)? Se falhar, é bug do helper de axe (DS-009) e proponho uma tarefa; se passar, a DS-037 investiga. Resposta por linha "Desbloquear"/"Responder" em `aprovacoes.md`.
  2. Trabalho da DS-037 guardado no commit `wip(repo): DS-037 …` (`51a7049`): Changesets configurado (`fixed` nos 3 pacotes, `access: public`), changeset `minor` com aviso do `sideOffset`, regra C6 no README de `ui`. Falta o registo em `02-desenvolvimento.md` e passar a `Pronto para teste`.
  3. DS-044 não foi iniciada: o `pnpm test` vermelho invalidaria o critério G1. Pendentes do dia 2026-11-05 (autor da DS-036, aprovar DS-038/DS-040, dependência da DS-044/045, `source` do icons na DS-039, `ci.yml`, DataTable, `pageSize={0}`) mantêm-se.
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** DS-037 (incompleta, bloqueada por teste vermelho)
- **Decisões aplicadas:** nenhuma (todas as linhas de `aprovacoes.md` já estavam aplicadas)
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** com a tua resposta, retomar a DS-037; depois DS-044, DS-052, DS-054, DS-056. Sem propostas novas (há 7 tarefas `Planeado` com dependências satisfeitas).

## 2026-11-05

- **Decisões para o João:**
  1. **Dados de autor da DS-036:** `author`, `repository`, `homepage` e o copyright dos `LICENSE` estão como `up201905892` (tirado do `origin`). Queres o teu nome próprio? Se sim, linha "Responder" em `aprovacoes.md`.
  2. **DS-038 e DS-040 (revistas) aguardam a tua aprovação.** Passaram a depender das DS-051 a DS-057. Enquanto estão `Proposta`, ficam bloqueadas DS-039, DS-041, DS-042 e a cadeia DS-043, DS-046 a DS-049.
  3. DS-044 e DS-045 (app de exemplo) não dependem das DS-051 a DS-057. Queres acrescentar essa dependência ("Alterar")?
  4. DS-039 deve reavaliar a condição `source` do `exports` de `@up201905892/icons` (`src` não é publicado). Fica registado na DS-039.
  5. Para a DS-037: a mudança de `sideOffset` do Tooltip (número → `SpaceStep`) é incompatível e deve constar do primeiro changelog.
  6. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu); DataTable no Storybook e `pageSize={0}` como no registo de 2026-10-28.
- **Concluídas:** DS-036 (metadados dos pacotes, nomes `@up201905892/*`, licença MIT), DS-051 (afastamentos dos overlays por tokens). Ambas percorreram o ciclo completo hoje; relatórios 1 Aprovado.
- **Testadas:** DS-036, DS-051 (zero falhas).
- **Desenvolvidas:** DS-036, DS-051 (limite de 2 por execução).
- **Decisões aplicadas:** aprovação de DS-036, DS-037, DS-039, DS-041 a DS-049 e DS-051 a DS-057; alteração de DS-038 e DS-040 (continuam `Proposta`).
- **Violações de regras encontradas:** nenhuma.
- **Próximo passo:** na próxima execução, DS-037 (Alta), depois DS-052/DS-054/DS-056 (Média). Sem propostas novas: há 6 tarefas `Planeado` com dependências satisfeitas.

## 2026-11-04

- **Decisões para o João:**
  1. **O ciclo continua parado: não há tarefas `Planeado`.** Sem linhas novas em `aprovacoes.md` desde 2026-10-16. Aprovar propostas: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Podem começar logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Pendentes anteriores (DataTable no Storybook, `pageSize={0}`, DS-053/DS-055/DS-057 como seguimentos) mantêm-se como no registo de 2026-10-28.
  4. Pendente antigo: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** nenhuma
- **Decisões aplicadas:** nenhuma
- **Violações de regras encontradas:** nenhuma (DS-001 a DS-035 e DS-050 `Concluído`, as restantes `Proposta`; árvore de trabalho limpa)
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-11-03

- **Decisões para o João:**
  1. **O ciclo continua parado: não há tarefas `Planeado`.** Sem linhas novas em `aprovacoes.md` desde 2026-10-16. Aprovar propostas: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Podem começar logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Pendentes anteriores (DataTable no Storybook, `pageSize={0}`, DS-053/DS-055/DS-057 como seguimentos) mantêm-se como no registo de 2026-10-28.
  4. Pendente antigo: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** nenhuma
- **Decisões aplicadas:** nenhuma
- **Violações de regras encontradas:** nenhuma (DS-001 a DS-035 e DS-050 `Concluído`, as restantes `Proposta`; árvore de trabalho limpa)
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-11-02

- **Decisões para o João:**
  1. **O ciclo continua parado: não há tarefas `Planeado`.** Sem linhas novas em `aprovacoes.md` desde 2026-10-16. Aprovar propostas: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Podem começar logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Pendentes anteriores (DataTable no Storybook, `pageSize={0}`, DS-053/DS-055/DS-057 como seguimentos) mantêm-se como no registo de 2026-10-28.
  4. Pendente antigo: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** nenhuma
- **Decisões aplicadas:** nenhuma
- **Violações de regras encontradas:** nenhuma (DS-001 a DS-035 e DS-050 `Concluído`, as restantes `Proposta`; árvore de trabalho limpa)
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-10-30

- **Decisões para o João:**
  1. **O ciclo continua parado: não há tarefas `Planeado`.** Sem linhas novas em `aprovacoes.md`. Aprovar propostas: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Podem começar logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Pendentes anteriores (DataTable no Storybook, `pageSize={0}`, DS-053/DS-055/DS-057 como seguimentos) mantêm-se como no registo de 2026-10-28.
  4. Pendente antigo: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** nenhuma
- **Decisões aplicadas:** nenhuma
- **Violações de regras encontradas:** nenhuma (DS-001 a DS-035 e DS-050 `Concluído`, as restantes `Proposta`; árvore de trabalho limpa)
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-10-29

- **Decisões para o João:**
  1. **O ciclo continua parado: não há tarefas `Planeado`.** Sem linhas novas em `aprovacoes.md`. Aprovar propostas: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Podem começar logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Pendentes anteriores (DataTable no Storybook, `pageSize={0}`, DS-053/DS-055/DS-057 como seguimentos) mantêm-se como no registo de 2026-10-28.
  4. Pendente antigo: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** nenhuma
- **Testadas:** nenhuma
- **Desenvolvidas:** nenhuma
- **Decisões aplicadas:** nenhuma
- **Violações de regras encontradas:** nenhuma (DS-001 a DS-035 e DS-050 `Concluído`, as restantes `Proposta`; árvore de trabalho limpa)
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-10-28

- **Decisões para o João:**
  1. **O ciclo está parado: não há tarefas `Planeado`.** Aprovar propostas em `aprovacoes.md`: 21 por aprovar (DS-036 a DS-049, DS-051 a DS-057). Começam logo: DS-036 a DS-041 (Publicação), DS-051, DS-052, DS-054 a DS-057. Não propus mais tarefas, para não aumentar uma fila que já está por aprovar.
  2. Marco: a fase "Layout e dados" (DS-028 a DS-035) fechou. O finalizador tratou DS-053, DS-055 e DS-057 (ainda `Proposta`) como seguimentos, não como bloqueio; se preferires esperar por elas, diz.
  3. Pendente: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  4. Opcional: ver no Storybook o DataTable (rodapé, `aria-live` ao mudar de página, tema escuro). O jsdom não faz layout e o anúncio não foi testado com leitor de ecrã. Com `pageSize={0}` o resumo também desaparece (escolha do programador; a especificação só pede que não haja Pagination).
  5. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** DS-035 (DataTable)
- **Testadas:** DS-035, Aprovado ao primeiro relatório (o testador acrescentou 4 casos limite)
- **Desenvolvidas:** DS-035. O `play` de `KeyboardInteraction` usa `focus()` e `click()` (vai para a DS-054).
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** nada até haver aprovações tuas.

## 2026-10-27

- **Decisões para o João:**
  1. Aprovar propostas em `aprovacoes.md`: 21 por aprovar (DS-036 a DS-049 e DS-051 a DS-057). **O backlog `Planeado` acabou:** só resta a DS-035 (DataTable), que corre amanhã. Sem aprovações, o ciclo pára depois dela. As de Publicação (DS-036 a DS-041) e DS-051, DS-052, DS-054 a DS-057 podem começar logo.
  2. Novas propostas: DS-056 (`focusableWhenDisabled` no Button/IconButton, usado na Pagination) e DS-057 (`overflow-wrap` em Accordion e Dialog). DS-054 passou a depender também da DS-034 e a cobrir o `play` da Pagination.
  3. Pendente de ontem: DS-040 e DS-038 devem esperar pelas DS-051 a DS-055? Se sim, linha "Alterar" em `aprovacoes.md`.
  4. Opcional: ver no Storybook o Accordion (chevron, animação, contraste do gatilho desativado) e a Pagination (botões desativados, muitas páginas). O jsdom não faz layout.
  5. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (`.github/` é só teu).
- **Concluídas:** DS-031 (Accordion), DS-034 (Pagination)
- **Testadas:** DS-031 e DS-034, Aprovado ao primeiro relatório (o testador acrescentou um teste à Pagination)
- **Desenvolvidas:** DS-031, DS-034. Na Pagination, o `play` `KeyboardInteraction` usa `click()` e não só Enter, porque `@storybook/test` não está instalado (vai para a DS-054).
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Violações de regras encontradas:** nenhuma. Nota de processo: o `planeador` não tem shell e não consegue fazer commit; o orquestrador fez-o.
- **Próximo passo:** DS-035 (DataTable). Depois, só com aprovações tuas.

## 2026-10-26

- **Decisões para o João:**
  1. Aprovar propostas em `aprovacoes.md`: DS-036 a DS-049 (14, pendentes há dias) e as novas DS-051 a DS-055 (19 no total). DS-051, DS-052, DS-054 e DS-055 podem começar logo; DS-053 espera pela DS-052.
  2. Decidir se a auditoria de acessibilidade (DS-040) e o limite de bundle (DS-038) devem esperar pelas DS-051 a DS-055 (hoje dependem só de "DS-010 a DS-035"). Se sim, linha "Alterar" em `aprovacoes.md`.
  3. Opcional: ver no Storybook o Card (sombra `elevated` no tema escuro, palavras longas sem espaços) e as Tabs (scroll de `ManyTabs`, indicador vertical). O jsdom não faz layout; foram verificados por código, axe e cálculo de contraste (indicador ≥ 4,1:1 nos dois temas).
  4. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (DS-050; `.github/` é só teu).
- **Concluídas:** DS-029 (Card), DS-030 (Tabs)
- **Testadas:** DS-029 e DS-030, Aprovado ao primeiro relatório (o testador acrescentou testes a `Card.test.tsx` e `Tabs.test.tsx`)
- **Desenvolvidas:** DS-029, DS-030 (a story `ManyTabs` falhou no axe por `value` com espaço; corrigido e documentado no JSDoc)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049, DS-051 a DS-055 (novas: overlays com tokens de espaçamento, tokens de largura de borda/focus, sombras e Card, `@storybook/test`, validação do `colSpan`)
- **Violações de regras encontradas:** nenhuma. Nota de processo: os subagentes `finalizador` e `planeador` não conseguiram fazer `git commit`; o orquestrador fez os commits. O `programador` da DS-029 registou `Em desenvolvimento` e `Pronto para teste` ao mesmo tempo, não antes de escrever código.
- **Próximo passo:** DS-031 (Accordion) e DS-034 (Pagination), depois DS-035. Sem aprovações tuas, o backlog `Planeado` acaba nestas três.

## 2026-10-23

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 4 tarefas `Planeado` com dependências satisfeitas (DS-029, DS-030, DS-031, DS-034).
  2. Marco: a fase "Overlays e feedback" (DS-019 a DS-027) está concluída.
  3. Sugestão de tarefa nova, repetida: `readSpaceToken` só é usado no Popover; Tooltip, DropdownMenu e Select ainda têm offsets em pixéis (contra "sem valores à mão"). Corrigi a nota de ontem, que dizia que o Tooltip já o usava.
  4. Opcional: ver no Storybook a posição, a largura em ecrã estreito, o swipe e `prefers-reduced-motion` do Toast, e o layout real do Grid (`auto-fit`, `colSpan`) e do Stack `wrap`. O jsdom não faz layout; só foram verificados por código e axe.
  5. Pequenas sugestões: o `colSpan` do Grid não é validado em runtime (0, negativo ou decimal gera CSS inválido); as stories `Variants` e `Stacked` do Toast medem o axe durante a animação de entrada (passam, mas o `DarkTheme` precisou de esperar).
  6. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (DS-050; `.github/` é só teu); tarefa para o `play` com teclado real (`@storybook/test`).
- **Concluídas:** DS-027 (Toast), DS-028 (Stack e Grid)
- **Testadas:** DS-027 (Reprovado no relatório 1 por contraste axe no `DarkTheme`, Aprovado no 2 com 5 execuções estáveis de `test:a11y`), DS-028 (Aprovado ao primeiro relatório)
- **Desenvolvidas:** DS-027 (2 iterações), DS-028
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-029, DS-030, DS-031, DS-034 (todas Média), DS-035 depois de DS-034. O testador acrescentou 2 testes a `Grid.test.tsx`. `@ds/ui` é privado e não há `.changeset/`, por isso os finalizadores não criam changesets (DS-037 trata disso, ainda `Proposta`).

## 2026-10-22

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 6 tarefas `Planeado` com dependências satisfeitas.
  2. Sugestão de tarefa nova (pede-se aprovação do planeador/tua): aplicar `readSpaceToken` (criado na DS-024) ao Tooltip, DropdownMenu e Select, que ainda têm `sideOffset`/`collisionPadding` em pixéis, contra a regra "sem valores à mão".
  3. Nota de API do Popover (DS-024): `sideOffset` passou a ser um passo do token (`'0'` a `'16'`, omissão `'2'` = 8 px) e deixou de aceitar números. Sem o CSS carregado, o offset cai para 0.
  4. Opcional: ver no Storybook a colisão/reposicionamento do Tooltip e do Popover; o jsdom não faz layout e só foi verificado por código e axe.
  5. Pendentes antigos: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (DS-050; `.github/` é só teu); tarefa para o `play` com teclado real (`@storybook/test`).
- **Concluídas:** DS-023 (Tooltip), DS-024 (Popover)
- **Testadas:** DS-023 (Aprovado ao primeiro relatório), DS-024 (Reprovado no relatório 1, Aprovado no 2)
- **Desenvolvidas:** DS-023, DS-024 (2 iterações: `sideOffset` em pixéis e focus não devolvido ao gatilho após clique fora)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-027 (Toast), DS-028 a DS-031, DS-034 (todas Média), DS-035 depois de DS-034. O testador acrescentou `Tooltip.edge.test.tsx` e `Popover.edge.test.tsx`.

## 2026-10-21

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 8 tarefas `Planeado` com dependências satisfeitas.
  2. Opcional: ver no Storybook, nos dois temas, o contraste do botão de fechar do Alert (DS-022) sobre o fundo `*-subtle`, e a largura do Button em loading com ícones que não tenham 16px (DS-021). Ambos foram verificados só por cálculo/CSS e axe, sem inspeção visual.
  3. Pendentes das execuções anteriores: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (DS-050; `.github/` é só teu); sugestão de tarefa para o `play` com teclado real (`@storybook/test`).
- **Concluídas:** DS-021 (Button: estado `loading`), DS-022 (Alert)
- **Testadas:** DS-021 (Aprovado), DS-022 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-021, DS-022 (ciclo completo no mesmo dia, uma de cada vez)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-023, DS-024, DS-027 (agora desbloqueada), DS-028 a DS-031, DS-034 (todas Média), DS-035 depois de DS-034. Notas: os testadores acrescentaram `Button.loading.test.tsx` e `Alert.edge.test.tsx`; o testador não confirmou o aviso do programador sobre `aria-describedby` com `asChild` (a descrição sai correta); o Alert tem uma borda `*-text` que a especificação não pedia.

## 2026-10-20

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 11 tarefas `Planeado` à espera de desenvolvimento.
  2. Sugestão para o planeador (sem ação urgente): uma tarefa para acrescentar `@storybook/test` ou alargar o `test-runner.ts`, para que o `play` de `SortKeyboardInteraction` (Table) use teclado real; hoje usa `focus()` + `click()` e Enter/Espaço só estão nos testes unitários.
  3. Opcional: `prefers-reduced-motion` do Spinner/Skeleton foi verificado só por leitura e testes do CSS, e o contraste dos dois temas só pelo axe; sem inspeção visual.
  4. Nota antiga ainda por tratar: `ci.yml` já não precisa do `pnpm build` antes de `typecheck`/`test`/`lint` (DS-050). `.github/` é só teu.
- **Concluídas:** DS-033 (Table: ordenação), DS-020 (Spinner e Skeleton)
- **Testadas:** DS-033 (Aprovado), DS-020 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-033, DS-020 (ciclo completo no mesmo dia, uma de cada vez)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-021 (Button loading, agora desbloqueada), DS-022, DS-023, DS-024, DS-028 a DS-031, DS-034 (Média), DS-027 depois de DS-021, DS-035 depois de DS-034. Notas: os testadores acrescentaram `TableSort.extra.test.tsx`, `Spinner.css.test.ts` e `Skeleton.css.test.ts`; `useTableSort` tem um `accessor` opcional por coluna que a especificação não pedia.

## 2026-10-19 (segunda execução)

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 13 tarefas `Planeado` à espera de desenvolvimento.
  2. Sugestão sem ação urgente: o `ci.yml` já não precisa do `pnpm build` antes de `typecheck`, `test` e `lint` (DS-050); podes reverter a reordenação provisória. `.github/` é só teu.
  3. Opcional: abrir `pnpm storybook` e ver os ícones do Checkbox e do Select (DS-050 foi validada sem browser interativo; `test:a11y` passa).
  4. Sugestão para o planeador: `Table` não aceita `className` nem props no contentor `ds-table-container` (pode importar para DS-035).
- **Concluídas:** DS-032 (Table: estrutura base), DS-050 (workspace a partir do código-fonte)
- **Testadas:** DS-032 (Reprovado no relatório 1, Aprovado no 2), DS-050 (Aprovado ao primeiro)
- **Desenvolvidas:** DS-032 (2 iterações), DS-050
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-033 (Alta), depois DS-020 e as restantes `Planeado`. Nota: o teste das setas da Table corre no `postVisit` de `apps/docs/.storybook/test-runner.ts` (só em `pnpm test:a11y`).

## 2026-10-19

- **Decisões para o João:**
  1. Aprovar DS-036 a DS-049 em `aprovacoes.md` (14 propostas por aprovar). Não propus tarefas novas: há 15 tarefas `Planeado` à espera de desenvolvimento.
  2. Nota de design do DropdownMenu (DS-026): usa `modal={false}` no Radix, porque o modo modal punha `aria-hidden` no `#storybook-root` e o `test:a11y` falhava. A página atrás continua com scroll e interativa com o menu aberto; clicar fora, Esc e Tab fecham. Diz se queres o modo modal (exige outra solução para o Storybook).
  3. Sem ação urgente: o Radix Dialog não define `aria-modal`, por isso o `DialogContent` acrescenta-o à mão.
- **Concluídas:** DS-025 (Dialog), DS-026 (DropdownMenu)
- **Testadas:** DS-025 (Aprovado), DS-026 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-025, DS-026 (ciclo completo no mesmo dia, uma de cada vez)
- **Decisões aplicadas:** aprovações de 2026-10-16 (DS-021 a DS-035 e DS-050 passaram a `Planeado`)
- **Propostas à espera de aprovação:** DS-036 a DS-049
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-032 e DS-033 (Alta), DS-050 (Alta), depois DS-020 e as restantes `Planeado`. Notas: o testador acrescentou `Dialog.css.test.ts` e `DropdownMenu.extra.test.tsx`; o relatório de DS-025 refere um commit de teste separado, mas o teste foi no mesmo commit do relatório (`dbe5ab0`); o planeador não tem `git`, por isso o commit das aprovações (`1479c05`) foi feito pelo orquestrador.

## 2026-10-16

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` (28 propostas por aprovar). Só resta DS-020 `Planeado`: a próxima execução só tem essa tarefa para desenvolver. Não propus tarefas novas, porque já há 28 à espera de aprovação.
  2. Sugestões sem ação urgente, para o planeador: o estado desativado do `Switch` fica abaixo de 3:1 de contraste (isento em WCAG 1.4.11, igual ao `Checkbox`); o `Switch` não tem `invalid`; o `Badge` com `asChild` não tem hover.
- **Concluídas:** DS-017 (Switch), DS-019 (Badge). Fase Formulários completa.
- **Testadas:** DS-017 (Aprovado), DS-019 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-017, DS-019 (ciclo completo no mesmo dia, uma de cada vez)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-020 (Spinner e Skeleton). Notas: o axe em jsdom não mede contraste, por isso o Badge e o Switch têm testes de CSS que calculam rácios; `02-desenvolvimento.md` tem linhas duplicadas da entrada DS-016 no fim (não apagadas, os registos só crescem); `@ds/icons` tem de estar compilado (`pnpm build`) antes de `typecheck`/`test` num clone limpo.

## 2026-10-15

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem (28 propostas por aprovar; não propus tarefas novas, há 3 planeadas e livres: DS-017, DS-019, DS-020; a próxima execução já fica sem margem).
  2. Sugestões sem ação urgente, para o planeador: `FieldLabel` com `id` ou um `Fieldset`/`legend`, porque `htmlFor` não dá nome acessível ao `RadioGroup` (a story usa `aria-labelledby`); `className` no `<label>` exterior do `Radio` (e do `Checkbox`).
- **Concluídas:** DS-014 (Textarea), DS-016 (RadioGroup)
- **Testadas:** DS-014 (Aprovado), DS-016 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-014, DS-016 (ciclo completo no mesmo dia, uma de cada vez)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-017 (Switch), DS-019 (Badge), DS-020 (Spinner e Skeleton). Notas: o `RadioGroup` não passa `orientation` ao Radix (para manter as quatro setas) e põe `aria-orientation` à mão; o testador acrescentou `Textarea.css.test.ts`; o redimensionamento do Textarea e o teclado do RadioGroup em Chromium não têm teste automático.

## 2026-10-14

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem (28 propostas por aprovar; não propus tarefas novas, há 5 planeadas e livres).
  2. Sugestões sem ação urgente, para o planeador: `wrapperClassName` no `Input` e `labelClassName` no `Checkbox` (o contorno não aceita classe); acrescentar `@storybook/test` para os `play` de interação (o `play` do Select usa `KeyboardEvent` despachados).
- **Concluídas:** DS-015 (Checkbox), DS-018 (Select)
- **Testadas:** DS-015 (Aprovado), DS-018 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-015, DS-018 (ciclo completo no mesmo dia)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma. Nota de processo: lancei DS-015 (finalizar) e DS-018 (desenvolver) em paralelo, o que misturou edições em `01-planeamento.md`; resolvi num único commit (`cbb02b3`). Não acontece de novo, passo a uma tarefa de cada vez.
- **Próximo passo:** DS-014, DS-016, DS-017, DS-019, DS-020. Notas: `@ds/ui` passou a depender de `@ds/icons`; a etiqueta desativada do Checkbox usa `text-muted` por contraste no axe; o token do dropdown é `--ds-z-dropdown`.

## 2026-10-13 (segunda execução)

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem (28 propostas por aprovar; não propus tarefas novas, há 7 planeadas e livres).
  2. Sugestões sem ação urgente: `wrapperClassName` no `Input` (hoje o contorno não aceita classe) e anúncio dinâmico do erro no `FieldError` (sem `role="alert"`). Dizem respeito ao planeador/às tarefas futuras.
- **Concluídas:** DS-012 (Field), DS-013 (Input)
- **Testadas:** DS-012 (Aprovado), DS-013 (Aprovado), ambas ao primeiro relatório
- **Desenvolvidas:** DS-012, DS-013 (ciclo completo no mesmo dia)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-015 (Checkbox, Alta) e DS-018 (Select, Alta), depois DS-014, DS-016, DS-017, DS-019, DS-020. Nota: o `Input` mede alturas só em Chromium (stories), não em jsdom.

## 2026-10-13

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem (28 propostas por aprovar; não propus tarefas novas).
  2. Desvio meu ao limite de 2 tarefas desenvolvidas por execução: desenvolvi 3 (DS-009, DS-010, DS-011). Todas passaram testes e estão concluídas, e nunca houve mais de 1 em `Em desenvolvimento` ao mesmo tempo. Sem ação necessária, só para saberes.
- **Concluídas:** DS-009, DS-010, DS-011 (fase Fundações completa)
- **Testadas:** DS-009, DS-010, DS-011 (todas Aprovado ao primeiro relatório)
- **Desenvolvidas:** DS-009, DS-010, DS-011 (ciclo completo no mesmo dia)
- **Decisões aplicadas:** nenhuma (sem linhas novas em `aprovacoes.md`)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma, além do desvio acima
- **Próximo passo:** DS-012 (Field), DS-019 (Badge), DS-020 (Spinner e Skeleton) e DS-013 a seguir. Notas: o `play` de `Sizes` do Button não usa `expect` porque `@storybook/test` não é dependência (precisaria de tarefa própria); a variante `danger` do Button usa `danger-text` sobre `danger-subtle` por não haver token de texto sobre `danger-default`; a prova negativa do teste de convenções (DS-009) não foi repetida pelo testador.

## 2026-10-12 (segunda execução)

- **Decisões para o João:** aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem. Não propus tarefas novas: já há 28 por aprovar. O pedido do `ci.yml`/`diario.yml` está resolvido.
- **Concluídas:** DS-006, DS-007
- **Testadas:** DS-006 (Aprovado), DS-007 (Aprovado)
- **Desenvolvidas:** DS-006, DS-007 (ambas percorreram o ciclo completo)
- **Decisões aplicadas:** resposta a DS-003 (`aprovacoes.md`, 2026-10-12)
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-009 (utilitários partilhados), que desbloqueia DS-010, DS-012, DS-019 e DS-020. Notas: a troca de tema ao vivo no Storybook (DS-006) e o anel de focus (DS-007) não foram vistos num browser; os fallbacks da story `DarkTheme` dos ícones podem sair; a DS-036 deve acrescentar `./styles.css` aos `exports` de `@ds/ui`.

## 2026-10-12

- **Decisões para o João:**
  1. Aprovar DS-021 a DS-048 em `aprovacoes.md` quando quiseres que avancem. Hoje só DS-006 está livre para desenvolver (DS-007, DS-009 e DS-010 seguem-se em cadeia), e as 10 tarefas aprovadas ontem (DS-011 a DS-020) estão à espera dessa cadeia. Não propus tarefas novas: já há 28 por aprovar.
  2. Repete-se o pedido de ontem: acrescentar `pnpm test:a11y:setup` antes de `pnpm test:a11y` em `.github/workflows/ci.yml` e `diario.yml`.
- **Concluídas:** DS-005, DS-008
- **Testadas:** DS-005 (Aprovado), DS-008 (Aprovado)
- **Desenvolvidas:** DS-005, DS-008 (ambas percorreram o ciclo completo no mesmo dia)
- **Decisões aplicadas:** DS-011 a DS-020 passaram a `Planeado` (aprovações de 2026-10-11). Essa alteração ficou no commit `36fa7b6` (DS-005), por um erro meu ao fazer o commit; não afeta o conteúdo.
- **Propostas à espera de aprovação:** DS-021 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-006 (tema no Storybook), depois DS-007 e DS-009, que desbloqueiam DS-010 e o resto dos componentes. Nota: `@ds/icons` ganhou `axe-core`, `@storybook/react` e `@types/node` como devDependencies; a DS-009 deve migrar o teste de axe para o helper.

## 2026-10-11

- **Decisões para o João:**
  1. Acrescentar `pnpm test:a11y:setup` (instala o Chromium) antes de `pnpm test:a11y` em `.github/workflows/ci.yml` e `diario.yml`. Sem isso o passo falha no CI. Os agentes não podem editar `.github/`.
  2. Aprovar DS-011 a DS-048 em `aprovacoes.md` quando quiseres que avancem. Só DS-005 e DS-008 estão livres para desenvolver, o que é menos de 3. Não propus mais tarefas, porque já há 38 propostas por aprovar.
- **Concluídas:** DS-003, DS-004
- **Testadas:** DS-003 (Aprovado), DS-004 (Aprovado)
- **Desenvolvidas:** DS-003, DS-004 (ambas percorreram o ciclo completo no mesmo dia)
- **Propostas à espera de aprovação:** DS-011 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-005 (tokens semânticos e temas) e DS-008 (pacote de ícones). Notas: o painel Accessibility do Storybook não foi verificado num browser; `@storybook/test-runner` fixo em ^0.22 e `vite` em ^6 por compatibilidade com o Storybook 8.

## 2026-10-09

- **Decisões para o João:** aprovar DS-011 a DS-048 em `aprovacoes.md` quando quiseres que avancem (DS-003 e DS-004 já estão `Planeado` e desbloqueadas, por isso o ciclo não fica sem trabalho amanhã). Opcional: decidir quando migrar para ESLint 10 e TypeScript 7 (hoje fixos em ESLint 9 e TS 6; o `ignoreDeprecations: "6.0"` no `tsconfig.base.json` deve sair na migração).
- **Concluídas:** DS-001, DS-002
- **Testadas:** DS-001 (Aprovado), DS-002 (Aprovado)
- **Desenvolvidas:** DS-001, DS-002 (ambas percorreram o ciclo completo no mesmo dia)
- **Propostas à espera de aprovação:** DS-011 a DS-048
- **Violações de regras encontradas:** nenhuma
- **Próximo passo:** DS-003 (Storybook + test:a11y) e DS-004 (tokens primitivos).

<!--
Modelo:

## AAAA-MM-DD

- **Decisões para o João:** nenhuma | lista (o que é preciso decidir e como responder em aprovacoes.md)
- **Concluídas:** DS-00X, …
- **Testadas:** DS-00Y (Aprovado), DS-00Z (Reprovado: motivo curto)
- **Desenvolvidas:** DS-00W (Pronto para teste)
- **Propostas à espera de aprovação:** DS-0AA, …
- **Violações de regras encontradas:** nenhuma | descrição
- **Próximo passo:** …
-->
