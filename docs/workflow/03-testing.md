# 03 · Testing

Relatórios de teste. Só o `testador` escreve aqui. Cada execução de testes de uma tarefa gera um relatório novo (nunca se reescreve um relatório antigo).

Regra de entrada: a tarefa tem de estar `Pronto para teste` e ter registo em `02-desenvolvimento.md` com ficheiros alterados e commit.

## Relatórios

<!--
Modelo de relatório:

### DS-000 · Título — Relatório N — AAAA-MM-DD

- **Commit testado:** hash curto
- **Resultado:** Aprovado | Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ / ✘ |
| Tipos | `pnpm typecheck` | ✔ / ✘ |
| Unitários | `pnpm test` (N testes) | ✔ / ✘ |
| Acessibilidade | `pnpm test:a11y` + teclado | ✔ / ✘ |
| Build | `pnpm build` | ✔ / ✘ |

**Critérios de aceitação:**
- [x] critério 1 — como foi verificado
- [ ] critério 2 — FALHA: descrição

**Testes adicionados pelo testador:** ficheiros (se algum)

**Falhas encontradas (se Reprovado):**
1. O que falha, passos para reproduzir, resultado esperado vs obtido, ficheiro provável
-->

### DS-001 · Monorepo pnpm, TypeScript strict, ESLint e Prettier — Relatório 1 — 2026-10-09

- **Commit testado:** d42f1ce (presente no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` (eslint + prettier --check) | ✔ |
| Tipos | `pnpm typecheck` (4 workspaces) | ✔ |
| Unitários | `pnpm test` | n/a (script inexistente, G1; chega na DS-002) |
| Acessibilidade | `pnpm test:a11y` | n/a (script inexistente, DS-003); jsx-a11y verificado abaixo |
| Build | `pnpm build` | n/a (script inexistente, DS-002) |

**Critérios de aceitação:**
- [x] `package.json` raiz: lido; `private: true`, `packageManager: pnpm@10.34.6` (exato), `engines.node >=22`.
- [x] `pnpm-workspace.yaml` com `packages/*` e `apps/*`; os quatro workspaces existem com `package.json` privado, nomes `@ds/tokens`, `@ds/ui`, `@ds/icons`, `docs` e `src/index.ts` (confirmado em `git ls-files`).
- [x] `tsconfig.base.json` com `strict`, `noUncheckedIndexedAccess`, `jsx: react-jsx`, `moduleResolution: bundler`; os quatro `tsconfig.json` estendem `../../tsconfig.base.json`.
- [x] `pnpm typecheck` sai com 0; com `packages/ui/src/tmp.ts` contendo `const x: number = 'a'` falhou com TS2322 e `Exit status 2` (ficheiro removido).
- [x] ESLint 9 flat config com typescript-eslint, react, react-hooks e jsx-a11y; `.prettierrc` com `endOfLine: lf`.
- [x] `pnpm lint` sai com 0; `format` existe (`prettier --write .`). Teste negativo: `<img>` sem `alt` em `Tmp.tsx` fez `pnpm lint` falhar com `jsx-a11y/alt-text` (ficheiro removido).
- [x] `.prettierignore` lista os 7 itens exigidos (pnpm-lock.yaml, dist/, storybook-static/, docs/workflow/, .claude/, .github/, CLAUDE.md).
- [x] `.gitignore` cobre node_modules/, dist/, storybook-static/, coverage/, *.tsbuildinfo, *.tgz, .DS_Store (lido).
- [x] `pnpm-lock.yaml` commitado; `pnpm install --frozen-lockfile` sai com 0 ("Lockfile is up to date"). Não foi feito clone limpo separado; verificado no checkout atual.
- [x] Scripts multiplataforma: scripts só usam `eslint`, `prettier`, `pnpm -r`, `tsc`; sem `rm -rf`, `cp` nem variáveis de shell.
- [x] G1 (lint e typecheck verdes; restantes n/a), G2 (dependências só as de tooling nomeadas na especificação; lockfile atualizado), G3 (commit `feat(ui): DS-001 ...` em inglês com ID; o commit não toca em `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** unitários, acessibilidade (exceto o teste negativo jsx-a11y, feito) e Storybook não aplicáveis nesta tarefa; verificação manual no terminal feita.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** TypeScript 6 e ESLint 9 foram fixados por incompatibilidades de peers documentadas pelo programador; avisos de peer não bloqueiam. O erro TS7026 (JSX sem tipos React) que apareceu no ficheiro `.tsx` temporário deve-se a `react` ainda não ser dependência; é esperado nesta fase e deixa de se aplicar quando os componentes chegarem.

### DS-002 · Vitest + Testing Library e build com tsup — Relatório 1 — 2026-10-09

- **Commit testado:** b305745 (presente no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` (sem avisos de scripts ignorados) | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (inclui o teste com matchers jest-dom) | ✔ |
| Unitários | `pnpm test` (3 testes em 1 ficheiro; icons sem testes, `passWithNoTests`) | ✔ |
| Acessibilidade | `pnpm test:a11y` | n/a (script inexistente, chega na DS-003; não aplicável nesta tarefa) |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Vitest com jsdom, Testing Library (react, user-event, jest-dom) e setup partilhado `test/setup.ts`; o `tsconfig` de ui inclui `../../test` e o typecheck verde com `toBeInTheDocument` prova os tipos.
- [x] `pnpm test` usa `vitest run` e sai com 0; `test:watch` existe na raiz e nos pacotes. Teste temporário a falhar (`expect(1).toBe(2)`) fez `pnpm test` sair com 1 (ficheiro removido).
- [x] `react`/`react-dom` em `peerDependencies` (`^18.0.0 || ^19.0.0`) e em `devDependencies` de ui e icons (lido nos `package.json`).
- [x] `tsup.config.ts` em ui e icons com esm+cjs, `dts`, `sourcemap`, `clean`, externos react/react-dom.
- [x] `pnpm build` sai com 0; existem `dist/index.js`, `index.cjs` e `index.d.ts` em ui e icons.
- [x] `VisuallyHidden` com `forwardRef` exportado em `packages/ui/src/index.ts`; o teste renderiza, usa `toBeInTheDocument`, verifica `ref` e props nativas.
- [x] `require` do `.cjs` e `import()` do `.js` terminam sem erro.
- [x] `onlyBuiltDependencies: esbuild` em `pnpm-workspace.yaml`; install frozen sem avisos.
- [x] G1 (lint, typecheck, test e build existem e passam), G2 (dependências apenas as da especificação, lockfile atualizado), G3 (commit `feat(ui): DS-002 ...` em inglês com ID; não toca em `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** teste de renderização com ref, não trivial; verificação do exit code ≠ 0 feita (temporária, não commitada). Acessibilidade e Storybook não aplicáveis.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** `ignoreDeprecations: "6.0"` em `tsconfig.base.json` e `globals: true` documentados pelo programador; rever na migração para TS 7.

### DS-003 · Storybook 8 com addon-a11y e `pnpm test:a11y` — Relatório 1 — 2026-10-11

- **Commit testado:** 3f25ff9 (presente no histórico de `develop`; `git status` sem alterações por guardar, exceto a atualização de estado do testador)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (4 pacotes) | ✔ |
| Unitários | `pnpm test` (3 testes em ui; icons sem testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Build docs | `pnpm build:docs` (exit 0) | ✔ |
| Setup a11y | `pnpm test:a11y:setup` | ✔ |
| Acessibilidade | `pnpm test:a11y` (1 story, "No accessibility violations detected", exit 0, termina sozinho) | ✔ |

**Critérios de aceitação:**
- [x] Storybook 8.6 com `@storybook/react-vite`, addon-essentials e addon-a11y; `main.ts` tem os globs `../../../packages/*/src/**/*.stories.tsx` e `../src/**/*.mdx`. Prova: o índice serve as entradas da story do `VisuallyHidden`.
- [x] `pnpm storybook` arrancado em background: `http://localhost:6006/` responde 200, `iframe.html` 200, `index.json` lista `utilities-visuallyhidden--default` e `--docs`; processo terminado depois. Sem erros no terminal (apenas WARN: addon-essentials 8.6.14 vs core 8.6.18 e "No story files found for src/**/*.mdx", esperado).
- [x] `pnpm build:docs` gera `apps/docs/storybook-static/` e sai com 0; `pnpm build` continua a construir só os pacotes.
- [x] `pnpm test:a11y` constrói, serve (porta 6007), corre o test-runner com `injectAxe` + `checkA11y` em `apps/docs/.storybook/test-runner.ts`, termina o servidor e sai com 0.
- [x] Prova negativa: story temporária `<button></button>` fez `pnpm test:a11y` sair com 1, a identificar `button-name` (critical) com o HTML do nó; ficheiro removido, não commitado.
- [x] Tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` configuradas em `runOnly` (lido em `test-runner.ts`).
- [x] `test:a11y:setup` existe (`playwright install chromium`) e o `apps/docs/README.md` documenta que se corre uma vez antes de `test:a11y`.
- [x] Story `Utilities/VisuallyHidden` com `tags: ['autodocs']`; aparece no índice (entrada `--docs` incluída) e passa o teste.
- [x] G1 (todos os scripts do `CLAUDE.md` existem e passam), G2 (dependências de tooling da especificação; versões fixadas justificadas pelo programador), G3 (commit `feat(ui): DS-003 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** acessibilidade positiva e negativa feitas. Unitários não aplicáveis. Painel "Accessibility" no browser não foi inspecionado visualmente (sem browser interativo); verificado indiretamente: o addon-a11y está em `main.ts` e o axe corre sem violações em Chromium.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** o `checkA11y` limita-se a `#storybook-root`; aceitável para esta fase. O CI/ciclo diário precisa de `pnpm test:a11y:setup` antes de `test:a11y` (já em "Decisões para o João" por indicação do programador). Avisos de build scripts ignorados (`@parcel/watcher`, `@swc/core`, `unrs-resolver`) não afetaram nada.

### DS-004 · Tokens primitivos com Style Dictionary — Relatório 1 — 2026-10-11

- **Commit testado:** 7598497 (presente no histórico de `develop`; `git status` limpo no início)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (4 pacotes) | ✔ |
| Unitários | `pnpm test` (14 em tokens, 3 em ui) | ✔ |
| Build | `pnpm build` (tokens construído antes de ui) | ✔ |
| Setup a11y | `pnpm test:a11y:setup` | ✔ |
| Acessibilidade (regressão) | `pnpm test:a11y` (1 story, sem violações, exit 0) | ✔ |

**Critérios de aceitação:**
- [x] JSON em `packages/tokens/src/primitives/` (7 ficheiros: color, space, typography, radius, shadow, motion, z-index), formato `value` + `type`. Lido ficheiro a ficheiro; Style Dictionary 5.6 aceita-o sem alterações.
- [x] Cor: `neutral`, `primary`, `success`, `warning`, `danger`, `info` com 10 passos cada, mais `white` e `black`. Verificado em `tokens.css` e no teste por paleta.
- [x] Espaçamento: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16 em rem (1 = 0.25rem, 2 = 0.5rem); todos múltiplos de 4px. Lido em `space.json` e `tokens.css`.
- [x] Tipografia: `sans`/`mono` com pilha do sistema, tamanhos xs, sm, md, lg, xl, 2xl, 3xl, pesos regular/medium/semibold/bold, alturas de linha tight/normal/relaxed.
- [x] Raios (none, sm, md, lg, full), sombras (sm, md, lg), durações (fast, normal), z-index (dropdown, overlay, modal, toast, tooltip) presentes.
- [x] Build gera `dist/tokens.css` (`:root`, 100% com `--ds-`, ex.: `--ds-color-primary-500`, `--ds-space-4`) e `dist/index.js`, `index.cjs`, `index.d.ts` (objeto `tokens` com tipos literais `readonly`). Ficheiros inspecionados; `dist` não está versionado.
- [x] `pnpm build` constrói `tokens` antes de `ui`: no log, `packages/tokens build` aparece antes do build do `ui`; `ui` declara `@ds/tokens: workspace:*`.
- [x] Sem valores repetidos à mão: CSS e TS são gerados (cabeçalho "Do not edit"); o teste confirma ESM = CJS e nº de variáveis CSS = nº de folhas TS.
- [x] G1 (lint, typecheck, test, build passam), G2 (`style-dictionary` e `@types/node` como devDependencies, lockfile atualizado e `--frozen-lockfile` passa), G3 (commit `feat(tokens): DS-004 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** unitários existem e não são triviais (10 passos por paleta, múltiplos de 4px, prefixo `--ds-`, contagem CSS = folhas TS, sem vazios nem `{...}`). Acessibilidade e Storybook não aplicáveis nesta tarefa.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** o teste de múltiplos de 4px usa 16px por rem (correto para a base atual). Os testes dependem de `dist/` e o script `test` do pacote corre o build antes. A DS-005 deve verificar o contraste dos pares semânticos.

### DS-005 · Tokens semânticos e temas claro/escuro — Relatório 1 — 2026-10-12

- **Commit testado:** 36fa7b6 (presente no histórico de `develop`; `git status` limpo no início; registo 1e3ac8e por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (4 pacotes) | ✔ |
| Unitários | `pnpm test` (89 em tokens, 3 em ui) | ✔ |
| Build | `pnpm build` | ✔ |
| Acessibilidade (regressão) | `pnpm test:a11y:setup` + `pnpm test:a11y` (1 story, exit 0) | ✔ |

**Critérios de aceitação:**
- [x] Fontes `light.json`/`dark.json` só com referências `{color.*}` — lidos; teste rejeita `#`, `rgb`, `hsl` e valores que não sejam referências; só existem esses dois ficheiros.
- [x] Tokens mínimos — `dist/themes.css` inspecionado: 29 variáveis por tema (14 base, 12 de estado, focus-ring, overlay, etc.); teste `required` cobre a lista toda.
- [x] `themes.css` com os três blocos (`:root, [data-theme="light"]`, `[data-theme="dark"]`, `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`) — lido no ficheiro gerado.
- [x] `color-scheme` em cada bloco (light, dark, dark no fallback) — lido e testado.
- [x] Mesmo conjunto de nomes nos dois temas e no fallback; exportado como `themes.light|dark` em `index.js`, `index.cjs`, `index.d.ts` — verificado nos `dist` e por teste.
- [x] Pares de contraste em `contrast-pairs.ts` e testados nos dois temas — recalculei de forma independente a partir dos valores de `themes.css` (script próprio, WCAG 2.1): nenhum par abaixo de 4,5:1 (texto) ou 3:1 (borda-strong, focus-ring) em ambos os temas. O teste lê o `dist` e não é trivial (falha abaixo do limite por par).
- [x] G1 (lint, typecheck, test, build passam), G2 (sem novas dependências), G3 (commit `feat(tokens): DS-005 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** unitários (mesmas chaves, sem referências por resolver — valores hex finais, três seletores) e acessibilidade (rácio WCAG por par, incluindo todos os pares mínimos exigidos) existem e são substantivos. Visual/Storybook não aplicável (DS-006).

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** `color-overlay` usa `alpha` com transformação própria (`#0f172a80`, `#00000099`) e não tem requisito de contraste. `text-disabled` e os `*-default` de estado não têm requisito de contraste na especificação. O bloco de fallback duplica o tema escuro (inevitável em CSS puro; coberto por teste de igualdade).

### DS-008 · Pacote de ícones (subconjunto do Lucide com SVGR) — Relatório 1 — 2026-10-12

- **Commit testado:** 7e74ced (presente no histórico de `develop`; sem alterações por guardar no início; registo fe8ba94 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (4 pacotes) | ✔ |
| Unitários | `pnpm test` (10 em icons, 89 em tokens, 3 em ui) | ✔ |
| Acessibilidade | `pnpm test:a11y:setup` + `pnpm test:a11y` (5 testes, 2 suites, sem violações) | ✔ |
| Build | `pnpm build` (`packages/icons/dist`: index.js, index.cjs, index.d.ts, index.d.cts) | ✔ |

**Critérios de aceitação:**
- [x] 30 SVG de `lucide-static` em `svg/` — `ls svg` conta 30 e os nomes coincidem com a lista; `lucide-static` 1.55.0 (versão exata) em devDependencies.
- [x] `pnpm --filter @ds/icons generate` — 30 ficheiros em `src/generated/` e `src/index.ts` regenerado; corri o comando e `git status` não mostrou diferenças em `packages/icons` (idempotente).
- [x] API — lido `IconBase.tsx`: `size` por omissão `"1em"` em `width` e `height`, `title`, `className` e restantes props via `...rest`, `forwardRef<SVGSVGElement>`, `stroke="currentColor"`.
- [x] ARIA — sem `title`: `aria-hidden` e `focusable=false`; com `title`: `role="img"` e `<title>`, sem `aria-hidden`. Coberto por teste em todos os 30 ícones.
- [x] Atribuição — `LICENSE-LUCIDE` (licença ISC) e secção "Credits" no README.
- [x] Build e importação — `dist` ESM + CJS + `.d.ts`; `index.d.ts` exporta os ícones por nome; `"sideEffects": false`.
- [x] G1 (lint, typecheck, test, build passam), G2 (`lucide-static`, `@svgr/core` e `@svgr/plugin-jsx` em versões exatas; lockfile passa com `--frozen-lockfile`), G3 (commit `feat(icons): DS-008 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** existem e são substantivos — lista de `svg/` vs exports, `size={24}`, ref, className, ausência em `getByRole('img')` sem título, `getByRole('img', { name: 'Close' })` com título, axe nos dois casos. Stories `Gallery`, `Sizes` (16, 20, 24), `WithTitle` e `DarkTheme` existem; o `test:a11y` passa. Teclado e focus não aplicáveis (ícones não interativos). Tema escuro: os ícones herdam `currentColor`.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** o teste de `svg/` depende do cwd do pacote (o que `pnpm test` garante). As props em `...rest` vêm depois do ARIA por omissão, por isso o chamador pode substituí-las de propósito. `title=""` é tratado como decorativo.

### DS-006 · Tema no Storybook: toggle e páginas de tokens — Relatório 1 — 2026-10-12

- **Commit testado:** 5ffc6f1 (presente no histórico de `develop`; sem alterações por guardar no início; registo d20db6a por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (4 pacotes) | ✔ |
| Unitários | `pnpm test` (10 em icons, 89 em tokens, 3 em ui) | ✔ |
| Acessibilidade | `pnpm test:a11y` (5 suites, 13 testes, sem violações) | ✔ |
| Build | `pnpm build` | ✔ |
| Prova negativa | story temporária (não commitada, removida) com `parameters.theme = 'dark'` e texto `--ds-color-neutral-700`: `pnpm test:a11y` falhou por `color-contrast` | ✔ (falha esperada) |

**Critérios de aceitação:**
- [x] `preview.tsx` importa `@ds/tokens/tokens.css` e `@ds/tokens/themes.css` — lido no ficheiro (o `preview.ts` passou a `.tsx`, sem impacto no critério).
- [x] Seletor "Theme" com `light` e `dark` (global `theme`); o decorator `withTheme` põe `data-theme` em `document.documentElement` (via `useLayoutEffect`, reage à mudança sem recarregar) e o body usa `--ds-color-bg-canvas` e `--ds-color-text-default` — lido no código.
- [x] `parameters.theme` tem prioridade sobre `globals.theme` (ordem no decorator); story `Foundations/Theme › DarkTheme` passa no `test:a11y`, e a prova negativa confirma que a story é de facto avaliada em tema escuro. `globals` por story não implementado, o critério admite "ou".
- [x] Convenção `DarkTheme` em `apps/docs/README.md` (secção Themes, com exemplo).
- [x] Páginas Foundations: Colors, Semantic (os dois temas), Spacing, Typography, Radii, Shadows, geradas por `flatten` sobre `tokens`/`themes` — sem listas à mão (lido em `src/foundations/`).
- [x] G1 (lint, typecheck, test, build passam), G2 (única dependência nova: `@ds/tokens` do workspace), G3 (commit `feat(ui): DS-006 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** unitários n/a. Acessibilidade: passa em todas as páginas e na `DarkTheme`; prova negativa reproduzida por mim. Stories `Colors`, `Spacing`, `Typography`, `Radii`, `Shadows` e `DarkTheme` existem.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** não consegui abrir o browser para observar a troca de tema ao vivo (a escrita do script de verificação foi bloqueada); a conclusão baseia-se na leitura do decorator, que usa `useLayoutEffect` dependente de `theme`, e nos resultados do axe. Contraste verificado pelo axe só nas stories existentes (claro por omissão e escuro na `DarkTheme`). Teclado/focus não aplicáveis (páginas não interativas).

### DS-007 · CSS base, focus visível, `styles.css` agregado e Stylelint — Relatório 1 — 2026-10-12

- **Commit testado:** fdb215a (presente no histórico de `develop`; sem alterações por guardar no início; registo e9551c5 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (10 em icons, 89 em tokens, 7 em ui) | ✔ |
| Acessibilidade | `pnpm test:a11y` (6 suites, 15 testes, sem violações) | ✔ |
| Build | `pnpm build` (tsup + `build-css.mjs`) | ✔ |
| Prova negativa | ficheiro temporário (não commitado, removido) com `.button`, hex, nome, `rgb()`, `hsl()`, `px`/`rem`/`em` em margin, padding, gap, border-radius, font-size, box-shadow e `calc(... + 4px)`: 13 erros do Stylelint. Linha com `0`, `1px solid currentColor`, `2px solid transparent`, `50%`, `inherit` e `var(--ds-*)`: sem erros | ✔ (falha esperada) |

**Critérios de aceitação:**
- [x] `base.css`: lido; `box-sizing` e `font-family` só em `[class^='ds-'], [class*=' ds-']`, sem reset global.
- [x] `focus.css`: `.ds-focus-ring:focus-visible` com `outline: 2px solid var(--ds-color-focus-ring)` e `outline-offset`; nenhum `outline: none` no CSS.
- [x] `motion.css`: dentro de `@media (prefers-reduced-motion: reduce)`, duração e atraso de transições e animações a 0 para `ds-*` e `::before`/`::after`.
- [x] `styles.css`: ordem tokens, themes, base, focus, motion (lido; confirmado também no teste de ordem sobre o `dist`).
- [x] `dist/styles.css`: gerado por `pnpm build`, ficheiro único, 0 ocorrências de `@import`, inclui `--ds-color-bg-canvas`, `[data-theme="dark"]` e `--ds-color-focus-ring` (claro `#2563eb`, escuro `#93c5fd`); nenhum `.tsx` importa `.css`.
- [x] Storybook: `apps/docs/.storybook/preview.tsx` importa `packages/ui/src/styles.css` e já não importa os CSS dos tokens diretamente.
- [x] Stylelint: `stylelint.config.js` e passo em `pnpm lint`; regras e exceções verificadas pela prova negativa acima.
- [x] Ficheiro temporário com `color: #ff0000` ou `.button {}` faz o lint falhar: reproduzido por mim.
- [x] G1 (lint, typecheck, test, build passam), G2 (única dependência nova: `stylelint` 17.16.0 exata; lockfile passa com `--frozen-lockfile`), G3 (commit `feat(ui): DS-007 ...` em inglês com ID; sem alterações a `CLAUDE.md`, `.claude/`, `.github/` nem `aprovacoes.md`).

**Testes exigidos:** `styles.test.ts` existe (4 testes sobre `dist/styles.css`: variáveis e `[data-theme="dark"]`, `:focus-visible` e reduced-motion, sem `@import`, ordem) e não é trivial. Stories `FocusRing` e `FocusRing/DarkTheme` existem com botão e ligação nativos com `ds-focus-ring`; `test:a11y` passa. Contraste do anel: `#2563eb` sobre fundo claro e `#93c5fd` sobre fundo escuro, ambos acima de 3:1 pela inspeção dos valores.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** não há teste automático que prove que o anel aparece ao premir Tab (jsdom não avalia `:focus-visible` e a story não tem `play`); a verificação assenta na leitura do CSS e nas stories. O `styles.test.ts` regenera o `dist/styles.css` antes de o ler, por isso não prova que o `pnpm build` o gera (verificado à parte). A regra de unidades é uma regex sobre o valor, pelo que `calc()` com `px` também é apanhado. A story usa `style` inline com tokens só para layout.

### DS-009 · Utilitários partilhados, helper de axe e teste de convenções — Relatório 1 — 2026-10-13

- **Commit testado:** d729d7e (presente no histórico de `develop`; sem alterações por guardar no início; registo 525463d por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Instalação | `pnpm install --frozen-lockfile` | ✔ |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (10 em icons, 89 em tokens, 25 em ui) | ✔ |
| Acessibilidade | `pnpm test:a11y` (6 suites, 16 testes, incluindo `VisuallyHidden` Default e DarkTheme) | ✔ |
| Build | `pnpm build`; `dist/styles.css` contém `ds-visually-hidden` | ✔ |

**Critérios de aceitação:**
- [x] `cx`: lido `utils/cx.ts` (sem dependências); `cx.test.ts` cobre `('a', false, undefined, 'b')` → `'a b'`, `null`, vazio e sem argumentos.
- [x] `@radix-ui/react-slot` em `dependencies` de `packages/ui`; reexportado em `utils/Slot.ts`.
- [x] `VisuallyHidden`: pasta própria com os cinco ficheiros, classe `ds-visually-hidden`, `clip` + `clip-path`, sem `display: none`, `asChild` via `Slot`, `forwardRef`, `displayName`, `className` somada à base.
- [x] `packages/ui/test/a11y.ts` exporta `expectNoA11yViolations` (vitest-axe); usado em `VisuallyHidden.test.tsx`.
- [x] Polyfills em `test/setup.ts` (setup partilhado): `ResizeObserver`, `hasPointerCapture`/`setPointerCapture`/`releasePointerCapture`, `scrollIntoView`, `matchMedia`.
- [x] `conventions.test.ts`: percorre pastas com maiúscula; verifica os cinco ficheiros, export em `index.ts`, `@import` em `styles.css` e `export const DarkTheme`; passa para `VisuallyHidden`.
- [x] README: secção "How to create a component" com C1 a C5, aponta para `VisuallyHidden`.
- [x] G1 (todos os comandos passam), G2 (novas: `@radix-ui/react-slot`, `vitest-axe`; lockfile com `--frozen-lockfile`), G3 (commit em inglês com ID; sem alterações a ficheiros do João). C1 a C5 para `VisuallyHidden` verificados.

**Testes exigidos:** unitários de `cx`, `VisuallyHidden` (texto, `className`, `ref`, `asChild` sem `<span>` extra, nome acessível de botão só com ícone) e do helper (falha com `<img>` sem `alt`, regex `image-alt`) existem e não são triviais. Stories `Default` e `DarkTheme` existem e passam no axe.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):** a prova negativa do teste de convenções (remover um ficheiro) não foi repetida por mim, porque o ambiente bloqueou mover ficheiros; baseia-se na leitura (`existsSync` por ficheiro) e no registo do programador. Os polyfills não têm teste próprio. O aviso `getContext` do axe em jsdom é inofensivo. Tema escuro/contraste não aplicáveis ao texto oculto; a story `DarkTheme` passa no axe.

### DS-010 · Button — Relatório 1 — 2026-10-13

- **Commit testado:** dcf7d57 (presente no histórico de `develop`; sem alterações por guardar no início; registo b4b8532 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (10 icons, 89 tokens, 58 ui) | ✔ |
| Acessibilidade | `pnpm test:a11y` (7 suites, 27 testes, incluindo as stories do Button e o `play` de `Sizes`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `<button type="button">` por omissão, `type="submit"` submete: lido `Button.tsx`; testes "renders its text and defaults", "submits a form", "does not submit by default".
- [x] Props `variant`, `size`, `fullWidth`, `leadingIcon`, `trailingIcon`, `asChild`, `disabled` e omissões `primary`/`md`: lido `Button.tsx`; testes por variante e tamanho.
- [x] `data-variant`, `data-size`, classe `ds-button`: lido e testado.
- [x] `asChild` aplica classes, `data-*` e `ref` ao filho, sem `type` e sem `<button>`: teste "renders a link with the class and no type".
- [x] `disabled` sem `asChild`: atributo nativo, `data-disabled`, `onClick` não dispara, Tab salta o botão: testes dedicados.
- [x] `disabled` com `asChild`: `aria-disabled`, `tabindex=-1`, sem `disabled`, clique bloqueado em captura (`defaultPrevented`, nem `onClick` do Button nem do `<a>`), Tab salta a ligação: testes dedicados.
- [x] `data-disabled` nos dois casos e usado no CSS (`.ds-button[data-disabled]`, com `:hover` e `:active` declarados depois das variantes, mesma especificidade, por isso ganham).
- [x] `:hover`, `:active`, `:focus-visible`, desativado nas quatro variantes: lido `Button.css`.
- [x] Alturas: `Button.css` usa `--ds-space-8|10|12` para `sm|md|lg`; `play` de `Sizes` mede ≥ 32/40/48px e passou no `test:a11y` (Chromium).
- [x] Ícones em `<span aria-hidden="true">`, nome acessível só com o texto: testes.
- [x] Ícones com `asChild` via `Slottable` (reexportado em `utils/Slot.ts`), dentro do filho, antes e depois do texto, sem elemento à volta: testes (3 nós filhos, `container.firstElementChild` é a ligação).
- [x] Stories e testes usam `<svg>` próprio; sem dependência do pacote de ícones: lido.
- [x] G1 (todos os comandos passam), G2 (sem dependências novas), G3 (commit em inglês com ID; sem alterações a ficheiros do João). C1 a C5: pasta com os cinco ficheiros, `styles.css` importa `Button.css`, `DarkTheme` existe; `conventions.test.ts` passa.

**Testes exigidos:** unitários, de `disabled`, de ícones com `asChild` e de acessibilidade (axe, Tab, Enter, Espaço, Tab a saltar) existem e não são triviais. Stories pedidas todas presentes: `Primary`, `Secondary`, `Ghost`, `Danger`, `Sizes`, `WithIcons`, `FullWidth`, `Disabled`, `AsLink`, `AsLinkDisabled`, `DarkTheme`.

**Acessibilidade e contraste:** cores usam apenas pares já cobertos por `contrast-pairs.ts` nos dois temas (`text-on-accent` sobre `accent-*`, `danger-text` sobre `danger-subtle` e superfícies, `text-default` sobre superfícies, `border-strong` sobre superfícies); anel de focus via `--ds-color-focus-ring`; estado desativado isento de contraste. `DarkTheme` aplica o tema através do `preview.tsx` e passa no axe.

**Testes adicionados pelo testador:** um teste em `Button.test.tsx` (ligação `asChild` desativada com focus programático: Enter e clique no ícone não chamam `onClick`). Passa. Commit a seguir a este relatório (`test(ui): DS-010 ...`).

**Notas (não são falhas):** `white-space: nowrap` faz texto muito longo transbordar o contentor (não é critério da tarefa). Não há `play` que prove o aspeto de `:hover`/`:active`; verificado por leitura do CSS. O `play` de `Sizes` só falha se a altura for inferior ao mínimo.

### DS-011 · IconButton — Relatório 1 — 2026-10-13

- **Commit testado:** 53148f3 (presente no histórico de `develop`; sem alterações por guardar no início; registo d6936da por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 78 antes do meu teste, 79 depois) | ✔ |
| Acessibilidade | `pnpm test:a11y` (8 suites, 35 testes, incluindo as stories do IconButton e os `play` de `Sizes` e `NextToButton`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Sobre o `Button`, `icon` como `leadingIcon`, `data-icon-only`, sem duplicar cores nem `disabled`: lido `IconButton.tsx` (só delega no `Button`) e `IconButton.css` (só tamanho).
- [x] `aria-label` obrigatório (ou `aria-labelledby`): união de tipos lida; teste com `@ts-expect-error` e `tsc` (inclui `src`) passa; teste de `aria-labelledby`.
- [x] `icon` obrigatório e dentro de `<span aria-hidden="true">`: teste "renders a button with the icon hidden".
- [x] Dimensões: `IconButton.css` usa `--ds-space-8|10|12` em largura e altura para `sm|md|lg`; `font-size: var(--ds-font-size-md)` (16px) e `IconButton.css` é importado depois de `Button.css` com igual especificidade, por isso ganha a `sm`/`lg`; `padding: 0`. `play` de `Sizes` (quadrado, ≥ 32/40/48) e `NextToButton` (mesma altura) passaram em Chromium.
- [x] `disabled` sem `asChild` nativo, Tab salta: teste dedicado.
- [x] `disabled` com `asChild`: `aria-disabled`, `data-disabled`, `tabindex=-1`, sem `disabled`, `defaultPrevented`, nem `onClick` do IconButton nem do filho, Tab salta: teste dedicado.
- [x] `asChild`: `<a>` raiz com `ds-button`, `data-icon-only`, `<span aria-hidden>` dentro, `getByRole('link', { name: 'Settings' })`: teste; sem elemento à volta: teste acrescentado por mim.
- [x] G1 (todos os comandos passam), G2 (sem dependências novas), G3 (commit em inglês com ID; sem alterações a ficheiros do João). C1 a C5: cinco ficheiros, `export` em `index.ts` e `packages/ui/src/index.ts`, `@import` em `styles.css`, `DarkTheme`; `conventions.test.ts` passa.

**Testes exigidos:** unitários, `asChild`, acessibilidade (axe nos três casos, Tab, Enter, Espaço, disabled fora do Tab) e as stories pedidas (`Default`, `Variants`, `Sizes`, `Disabled`, `AsLink`, `AsLinkDisabled`, `NextToButton`, `DarkTheme`) existem e não são triviais.

**Acessibilidade e contraste:** cores herdadas do `Button` (pares já cobertos pela DS-005 nos dois temas); focus visível herdado de `.ds-button:focus-visible`; `DarkTheme` passa no axe.

**Testes adicionados pelo testador:** um teste em `IconButton.test.tsx` (`asChild` sem wrapper, `aria-label` no filho, sem `type`). Passa. Commit a seguir a este relatório (`test(ui): DS-011 ...`).

**Notas (não são falhas):** `IconButton` com `variant="danger"` e `ghost` em hover não tem `play` visual; verificado por leitura do CSS. `ReactNode` como `icon` não impede texto, só a convenção e a documentação.

### DS-012 · Field — Relatório 1 — 2026-10-13

- **Commit testado:** 4363736 (presente no histórico de `develop`; sem alterações por guardar no início; registo a5f729e por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 105 antes do meu teste, 106 depois) | ✔ |
| Acessibilidade | `pnpm test:a11y` (9 suites, 41 testes, incluindo as seis stories do Field) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exports `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `useFieldControl` em `Field/index.ts` e `packages/ui/src/index.ts`; o hook devolve `id`, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled` (lido `Field.tsx`, testes com `<input>`).
- [x] `Field` com `id?` (`useId`), `invalid`, `required`, `disabled`, contexto e `data-invalid`/`data-disabled` na raiz: testes "uses the given id", "passes disabled ... data attributes".
- [x] `FieldLabel` com `htmlFor` = id; `*` com `aria-hidden="true"`: testes `getByLabelText` e "passes required ...".
- [x] `aria-describedby` com descrição quando existe e erro só se `invalid`: testes com e sem `invalid`, sem descrição, sem ambos; teste acrescentado por mim para a alternância dinâmica.
- [x] `FieldError` só no DOM quando `invalid`, token `--ds-color-danger-text`, texto (não só cor): teste `queryByText` e `Field.css`.
- [x] Fora de um `Field` o hook devolve vazio e as partes não falham: dois testes.
- [x] G1 (todos os comandos passam), G2 (sem dependências novas), G3 (commit em inglês com ID; sem alterações a ficheiros do João). C1 a C5: cinco ficheiros, `export` nos dois `index.ts`, `@import` em `styles.css`, `DarkTheme`; `conventions.test.ts` passa.

**Testes exigidos:** unitários (getByLabelText, describedby com e sem `invalid`, erro ausente do DOM, `disabled`, ids distintos), acessibilidade (axe em normal, inválido, desativado e obrigatório; clique na etiqueta foca; `toHaveAccessibleDescription` com descrição + erro) e stories (`Default`, `WithDescription`, `Required`, `Invalid`, `Disabled`, `DarkTheme`) existem e não são triviais.

**Acessibilidade e contraste:** `text-default`, `text-muted`, `danger-text` e `text-disabled` (só na etiqueta, de controlo desativado) sem violações no axe em Chromium; `DarkTheme` passa. O Field não tem elementos interativos próprios, por isso não há navegação por teclado a verificar além do foco via etiqueta.

**Testes adicionados pelo testador:** um teste em `Field.test.tsx` (aria-describedby ao alternar `invalid` e ao remover a descrição com `rerender`). Passa. Commit a seguir a este relatório (`test(ui): DS-012 ...`).

**Notas (não são falhas):** `FieldError` sem `role="alert"` (decisão documentada; anúncio dinâmico fica como sugestão ao planeador). A descrição mantém `text-muted` quando desativado. Texto muito longo quebra normalmente (sem `nowrap`).

### DS-013 · Input — Relatório 1 — 2026-10-13

- **Commit testado:** 97b7644 (presente no histórico de `develop`; sem alterações por guardar no início; registo 9e9ded0 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 140 antes dos meus testes, 142 depois) | ✔ |
| Acessibilidade | `pnpm test:a11y` (10 suites, 51 testes, incluindo as 10 stories do Input com os `play` de altura) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `<input>` nativo, `type` por omissão `text`, seis tipos aceites, `ref` aponta para o `<input>`: testes `it.each` de tipos e "forwards the ref".
- [x] Props `size` (HTML `size` omitido por `Omit`), `invalid`, `leadingAddon`, `trailingAddon`: lido `Input.tsx`; testes de `data-size` e de `invalid`.
- [x] Dentro de `Field`: `id`, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled` automáticos; props diretas ganham: testes de etiqueta, erro, disabled e prioridade; acrescentei dois testes (`invalid={false}` dentro de `Field invalid`; `aria-invalid="false"` e `aria-required={false}` explícitos).
- [x] Controlado (três chamadas a `onChange`) e não controlado (`defaultValue`), sem avisos na consola: teste com espiões em `console.error` e `console.warn`.
- [x] Estados em `Input.css`: `:hover`, `:focus-visible` (via `:has`, outline no contorno), disabled, readOnly, `data-invalid` com `danger-default`, placeholder `text-muted`. Contraste estimado a partir dos tokens: claro, borda `#64748b` e `#dc2626` sobre `#ffffff` ≈ 4,8:1 (≥ 3:1), placeholder `#475569` sobre branco e sobre `#f1f5f9` ≥ 6:1; escuro, borda `#94a3b8` e `#f87171` sobre `#1e293b` ≥ 5:1, placeholder `#cbd5e1` sobre `#334155` ≥ 7:1 (≥ 4,5:1).
- [x] Addons `aria-hidden="true"`, dentro do contorno, clique foca o input: teste com `user.click` nos dois addons.
- [x] Alturas: `Input.css` declara `--ds-space-8`, `--ds-space-10`, `--ds-space-12` no contorno (`.ds-input`); `Sizes` mede ≥ 32/40/48px e `WithButton` confirma altura igual à do `Button` (tolerância 0,5px); ambas passam no test runner (Chromium).
- [x] G1 (todos os comandos passam), G2 (sem dependências novas), G3 (commit em inglês com ID; sem alterações a ficheiros do João). C1 a C5: cinco ficheiros, `export` nos dois `index.ts`, `@import` em `styles.css`, `DarkTheme`.

**Testes exigidos:** unitários (digitar "abc" nos dois modos, `defaultValue`, disabled, readOnly, `data-size`, ref, `className`, Field com `aria-invalid` e `aria-describedby` do erro), acessibilidade (axe com `aria-label` e com `Field` em três estados; `getByLabelText`; Tab; disabled saltado) e stories (`Default`, `Sizes`, `WithButton`, `WithField`, `WithAddons`, `Invalid`, `Disabled`, `ReadOnly`, `Password`, `DarkTheme`) existem e não são triviais.

**Acessibilidade e contraste:** Tab foca o `<input>` e o outline de 2px é desenhado no contorno (verificado no CSS, não visualmente); os addons são `aria-hidden` e não focáveis; `DarkTheme` passa no axe.

**Testes adicionados pelo testador:** dois testes em `Input.test.tsx` (prioridade de `invalid={false}` e de `aria-invalid`/`aria-required` explícitos sobre o `Field`). Passam. Commit a seguir a este relatório (`test(ui): DS-013 ...`).

**Notas (não são falhas):** `className` vai para o `<input>` e o contorno não aceita classe própria (sugestão do programador para o planeador: `wrapperClassName`). O `Button sm` renderiza ~35,5px (por conteúdo) e o `Input sm` acompanha-o por usar o mesmo `padding-block`. A altura em px não é verificável em jsdom; a verificação é feita pelos `play` das stories.

### DS-015 · Checkbox — Relatório 1 — 2026-10-14

- **Commit testado:** 4467da0 (presente no histórico de `develop`; sem alterações por guardar no início; registo 8a8d08d por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 167 antes dos meus testes, 170 depois; Checkbox: 20) | ✔ |
| Acessibilidade | `pnpm test:a11y` (11 suites, 59 testes, incluindo as oito stories do Checkbox) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Usa `@radix-ui/react-checkbox`; `role="checkbox"` e `aria-checked` `true`/`false`/`mixed`: lido `Checkbox.tsx`; testes de role, `defaultChecked` e `checked="indeterminate"` → `mixed`.
- [x] Props `checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `required`, `name`, `value`, `size` (`sm`/`md`, omissão `md`) e `children` como etiqueta: tipo derivado do Root Radix + `size`/`invalid`/`children`; testes de `data-size` e de etiqueta.
- [x] Controlado e não controlado; `FormData` com `name`: testes de alternância, "only changes in controlled mode when the prop changes" e `FormData`; acrescentei remoção do valor ao desmarcar e ausência quando `disabled`.
- [x] Indicador com `CheckIcon`/`MinusIcon` de `@ds/icons`, alternados por CSS via `data-state`; `data-state` exposto na raiz e no indicador: lido `Checkbox.tsx` e `Checkbox.css`; teste do indicador.
- [x] Integração com `Field` (id, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled`, prioridade das props diretas): três testes. Área clicável: `<label>` com `min-width/min-height: --ds-space-6` (24px); a story `Sizes` mede >= 24x24 no Chromium e passa.
- [x] G1 (todos os comandos passam), G2 (`@radix-ui/react-checkbox` nomeada; `@ds/icons` é workspace, exigido pelo critério dos ícones; `pnpm install --frozen-lockfile` passa e lockfile commitado), G3 (commit em inglês com ID; nenhum ficheiro do João alterado). C1 a C5: cinco ficheiros, `export` nos dois `index.ts`, `@import` em `styles.css`, `DarkTheme`, `autodocs`; só `var(--ds-*)` e todos os tokens usados existem em `tokens/dist` (claro e escuro).

**Testes exigidos:** unitários (alternar, controlado, `mixed`, etiqueta, `disabled`, `FormData`), acessibilidade (axe; Tab; Espaço alterna; Enter não; `getByRole('checkbox', { name: 'I accept the terms' })`; Tab salta `disabled`) e stories (`Default`, `Checked`, `Indeterminate`, `Disabled`, `Sizes`, `WithField` com descrição e erro, `Group` com "Select all" indeterminado, `DarkTheme`) existem e não são triviais.

**Acessibilidade e contraste:** focus via `:focus-visible` com `--ds-color-focus-ring` (outline 2px; 5,2:1 no claro, mais no escuro). Contraste estimado a partir dos tokens: borda `#64748b` sobre `#ffffff` ≈ 4,8:1 (claro) e `#94a3b8` sobre `#1e293b` ≥ 5:1 (escuro); marca branca sobre `#2563eb` ≈ 5,2:1 e `#0f172a` sobre `#60a5fa` ≥ 7:1; etiqueta desativada em `text-muted`. Axe passa nas stories em Chromium, incluindo `DarkTheme`. Enter não alterna (APG).

**Testes adicionados pelo testador:** três testes em `Checkbox.test.tsx` (clique em indeterminada pede `true` e mantém `mixed` em controlado; `FormData` ao desmarcar e com `disabled`; Espaço e clique na etiqueta em controlado dentro de `Field`). Passam. Commit 4085eca (`test(ui): DS-015 ...`).

**Notas (não são falhas):** `className` vai para o botão e o `<label>` exterior não aceita classe própria (sugestão do programador: `labelClassName`). A etiqueta desativada usa `text-muted` em vez de `text-disabled` por causa do axe. As stories usam estilos inline para o layout, como as de Button e Input (precedente; C3 refere o `.css` do componente).

### DS-018 · Select — Relatório 1 — 2026-10-14

- **Commit testado:** 74464f5 (presente no histórico de `develop`; sem alterações por guardar no início, além do meu registo de estado; registo cbb02b3 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 207 antes dos meus testes, 212 depois; Select: 34) | ✔ |
| Acessibilidade | `pnpm test:a11y` (12 suites, 69 testes, incluindo as 10 stories do Select e os `play`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exporta `Select`, `SelectItem`, `SelectGroup`, `SelectSeparator`: lido `Select/index.ts` e `src/index.ts`; `@import` em `styles.css`.
- [x] Props de `Select` (`value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `placeholder`, `disabled`, `required`, `name`, `size`, `invalid`); `ref` e `className` no gatilho: lido `Select.tsx`; testes de ref/className/data-size, `open` controlado, invalid.
- [x] `SelectItem` (`value`, `disabled`, `children`) e `SelectGroup` (`label` obrigatório): tipos lidos; teste de grupos e separadores.
- [x] Gatilho `role="combobox"`, `aria-expanded`, `ChevronDownIcon`; lista `role="listbox"` em portal (teste "portal"), `z-index: var(--ds-z-dropdown)` (token existe, 1000), `min-width: var(--radix-select-trigger-width)`; item selecionado com `CheckIcon` e `aria-selected="true"`: testes e CSS. O nome `z-index-dropdown` do critério corresponde ao token real `--ds-z-dropdown`.
- [x] Controlado e não controlado; `FormData`: testes existentes; acrescentei controlado que ignora `onValueChange` e `FormData` com `disabled`.
- [x] Integração com `Field`: etiqueta, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled`, prioridade das props diretas: três testes.
- [x] Mesma borda, raio e estados do `Input`: comparado `Select.css` com `Input.css` (borda `border-strong`, `radius-md`, hover, invalid, disabled, focus-visible idênticos).
- [x] Alturas: `Select.css` declara `--ds-space-8/10/12` por `data-size`; `Sizes` mede ≥ 32/40/48px e igualdade com `Input` (tolerância 0,5px); passa no Chromium.
- [x] G1 a G3 (dependência `@radix-ui/react-select` nomeada na tarefa; commit em inglês com ID; nenhum ficheiro do João alterado); C1 a C5 (cinco ficheiros, exports, `@import`, `DarkTheme`, `autodocs`, só tokens `var(--ds-*)`).

**Testes exigidos:** unitários (placeholder, `defaultValue`, selecionar chama `onValueChange` e fecha, controlado, item desativado, `disabled`, `FormData`), acessibilidade (axe fechada e aberta; Enter, Espaço, setas abrem; setas, Home, End, letra; Enter/Espaço selecionam e devolvem o focus; Esc; desativados saltados) e as dez stories pedidas existem e não são triviais (`Sizes` e `KeyboardInteraction` com `play` que lançam erro se falharem).

**Acessibilidade e contraste:** focus via `:focus-visible` com `--ds-color-focus-ring` (outline 2px, igual ao Input). `DarkTheme` com lista aberta passa no axe. Contraste só estimado a partir dos tokens (iguais aos do Input; rótulo de grupo em `text-muted`).

**Testes adicionados pelo testador:** cinco testes em `Select.test.tsx` (controlado ignora a mudança do pai; `FormData` ausente com `disabled` e presente depois; `onOpenChange` e retirada do `tabindex="-1"` ao fechar; axe com etiqueta muito longa; select desativado saltado no Tab). Passam. Commit f7552ff (`test(ui): DS-018 ...`).

**Notas (não são falhas):** o `play` de `KeyboardInteraction` usa `KeyboardEvent` despachados (sem `@storybook/test`), mas o teste unitário com `user-event` cobre todos os atalhos. O `tabIndex={-1}` com a lista aberta é uma solução deliberada para o axe (`aria-hidden-focus`); testado que é retirado ao fechar. O gatilho tem `width: 100%`.

### DS-014 · Textarea — Relatório 1 — 2026-10-15

- **Commit testado:** 3ece050 (presente no histórico de `develop`; sem alterações por guardar no início, além do meu registo de estado; registo 69bfe4a por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 240 antes dos meus testes, 248 depois; Textarea: 20 + 8 de CSS) | ✔ |
| Acessibilidade | `pnpm test:a11y` (13 suites, 76 testes, incluindo as 7 stories do Textarea e o `play` de `Sizes`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `<textarea>` nativo; `size`, `invalid`, `rows` (omissão 3), `resize` (omissão `vertical`, `data-resize`): lido `Textarea.tsx`; testes de elemento nativo, rows, data-resize, data-size, invalid.
- [x] Mesmos tokens e estados do `Input`, sem valores literais: comparado `Textarea.css` com `Input.css` (borda, raio, hover, focus-visible, inválido, só de leitura, desativado, placeholder); font-size e padding-inline por `size` idênticos. Só há literais `1px`/`2px` (borda e outline), iguais aos do `Input`. Teste novo compara estas propriedades com o CSS do `Input`.
- [x] Alturas: `Textarea.css` declara `min-height` `--ds-space-8/10/12` por `data-size` e não declara `height`; `Sizes` mede no Chromium `rows={1}` >= 32/40/48px e igual ao `Input` (tolerância 0,5px), e `rows` por omissão maior que o mínimo; passa. Redimensionar não desce abaixo do mínimo (`min-height` no CSS).
- [x] Integração com `Field` (id, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled`, prioridade das props diretas, clique na etiqueta): cinco testes.
- [x] Controlado e não controlado sem avisos: teste que espia `console.error`/`warn` nos dois modos.
- [x] G1 a G3 (sem dependências novas; commit em inglês com ID; nenhum ficheiro do João alterado); C1 a C5 (cinco ficheiros, exports nos dois `index.ts`, `@import` em `styles.css`, `DarkTheme`, `autodocs`, só `var(--ds-*)`).

**Testes exigidos:** unitários (quebras de linha, controlado, `defaultValue`, rows, `data-resize`, `disabled`, `readOnly`, ref `HTMLTextAreaElement`, `Field invalid`), acessibilidade (axe em todos os estados; Tab foca e salta `disabled`; `getByLabelText`; Enter insere `\n` e não submete) e as sete stories pedidas existem e não são triviais.

**Acessibilidade e contraste:** focus via `:focus-visible` com `--ds-color-focus-ring` (outline 2px, igual ao Input). Axe passa em Chromium nas stories, incluindo `DarkTheme` (padrão, só de leitura, desativado, inválido). Contraste só estimado: usa os mesmos tokens do `Input`.

**Testes adicionados pelo testador:** `Textarea.css.test.ts` (8 casos: `min-height` por tamanho sem `height`, paridade de font-size/padding/borda/raio/line-height com o `Input`, sem cores literais). Passam. Commit 6f8a97f (`test(ui): DS-014 ...`).

**Notas (não são falhas):** a igualdade de altura com o `Input` só é medida no Chromium (jsdom não calcula layout); o `play` de `Sizes` cobre-a. O redimensionamento pelo utilizador não é testado de forma automática.

### DS-016 · RadioGroup — Relatório 1 — 2026-10-15

- **Commit testado:** 4aa0448 (presente no histórico de `develop`; sem alterações por guardar no início, além do meu registo de estado; registo 7cf5927 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 284 antes dos meus testes, 291 depois; RadioGroup: 35) | ✔ |
| Acessibilidade | `pnpm test:a11y` (14 suites, 84 testes, incluindo as 8 stories do RadioGroup) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exporta `RadioGroup` (`role="radiogroup"`) e `Radio` (`role="radio"`, etiqueta via `children`): lido `RadioGroup/index.ts`, `src/index.ts`, `@import` em `styles.css`; teste de roles e nomes.
- [x] Props de `RadioGroup` (`value`, `defaultValue`, `onValueChange`, `name`, `disabled`, `required`, `orientation` com omissão `vertical` e `aria-orientation`; nome por `aria-label` ou `aria-labelledby` obrigatório no tipo `RadioGroupName`): lido `RadioGroup.tsx`; testes de orientação, `aria-labelledby`; acrescentei `required` (`aria-required="true"`).
- [x] `Radio`: `value` obrigatório no tipo, `disabled`, `size` `sm`/`md`: lido; teste de `data-size`, desativado.
- [x] Controlado e não controlado; `FormData` com `name`: testes existentes; acrescentei controlado que ignora a mudança do pai, `FormData` ausente com grupo `disabled` e sem seleção.
- [x] Tabindex itinerante: um só ponto de tabulação, no selecionado ou no primeiro ativo; Tab e Shift+Tab testados. Inspecionado o DOM: o `div radiogroup` tem `tabindex="0"` e os botões `-1`; o Radix reencaminha o focus para o rádio selecionado (ver notas). Acrescentei: grupo desativado é saltado no Tab.
- [x] Integração com `Field` (`aria-describedby` com descrição e erro, `aria-invalid`, `disabled`, prioridade das props diretas): três testes.
- [x] G1 a G3 (dependência `@radix-ui/react-radio-group` nomeada na tarefa e em `package.json`; commit em inglês com ID; nenhum ficheiro do João alterado); C1 a C5 (cinco ficheiros, exports, `@import`, `DarkTheme`, `autodocs`). `RadioGroup.css` só usa `var(--ds-*)` (verificado que todos os tokens existem em `tokens.css`/`themes.css`), exceto `1px`/`2px` de borda e outline, como nos outros componentes.

**Testes exigidos:** unitários (clique seleciona e desmarca, `onValueChange`, `defaultValue`, controlado, rádio e grupo `disabled`, `FormData`), acessibilidade (axe; Tab entra no selecionado e o seguinte sai; setas baixo/direita e cima/esquerda movem e selecionam; volta nos dois sentidos; desativados saltados; Espaço) e as stories pedidas (`Default`, `Horizontal`, `WithDefaultValue`, `DisabledItem`, `DisabledGroup`, `WithField` com erro, `DarkTheme`, mais `Sizes`) existem. Os testes de setas verificam focus e `aria-checked`, não são triviais.

**Acessibilidade e contraste:** focus via `:focus-visible` com `--ds-color-focus-ring` (outline 2px, offset 2px) no botão; área clicável mínima 24px (`min-height`/`min-width` `--ds-space-6`). `DarkTheme` (com rádio desativado e grupo inválido) passa no axe no Chromium. Texto desativado em `text-muted` para manter AA. Contraste só estimado a partir dos tokens; não medi rácios.

**Testes adicionados pelo testador:** sete testes em `RadioGroup.test.tsx` (controlado ignora o pai; `FormData` ausente com grupo `disabled`; `FormData` ausente sem seleção; `required`; grupo desativado saltado no Tab; Espaço no rádio já selecionado não dispara `onValueChange`; axe com etiquetas muito longas e os dois tamanhos). Passam. Commit 66977bf (`test(ui): DS-016 ...`).

**Notas (não são falhas):**
- O ponto de tabulação no DOM é o contentor `radiogroup` (`tabindex="0"`), que reencaminha o focus para o rádio certo; nenhum botão tem `tabindex="0"` antes de receber focus. O comportamento observável cumpre o critério (comportamento padrão do Radix), mas só foi verificado em jsdom, não num teste de teclado no Chromium.
- As setas só selecionam em jsdom com a tecla mantida premida (helper `press`); o comportamento em browser real não foi exercitado por um `play`.
- `FieldLabel` não nomeia o grupo (`htmlFor` num `div`); a story `WithField` usa `aria-labelledby` com um `<span>`. Sugestão já feita pelo programador para o planeador.
- `Radio` fora de um `RadioGroup` falha (contexto do Radix).

### DS-017 · Switch — Relatório 1 — 2026-10-16

- **Commit testado:** 3fbd332 (presente no histórico de `develop`; sem alterações por guardar no início; registo 094a2fc por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 313 antes dos meus testes, 320 depois; Switch: 13 + 7 de CSS) | ✔ |
| Acessibilidade | `pnpm test:a11y` (15 suites, 90 testes, incluindo as 6 stories do Switch) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `@radix-ui/react-switch`; raiz `<button role="switch">` com `aria-checked` e `data-state`: lido `Switch.tsx` e `package.json`; teste de role, tagName, `aria-checked` e `data-state`.
- [x] Props `checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `required`, `name`, `value`, `size` (`sm`/`md`, omissão `md`), `children` como etiqueta: lido o tipo (herda as props do Radix; `size` e `children` próprios); testes de `data-size`, etiqueta, ref/className.
- [x] Controlado e não controlado; `FormData`: testes de controlado (ignora o clique sem mudança do pai), com pai com estado, `defaultChecked`, e `FormData` com valor quando ligado, ausente quando desligado ou `disabled`.
- [x] Estado pela posição do manípulo: `Switch.css` aplica `translateX` (inset à esquerda; largura menos manípulo menos inset à direita) quando `data-state='checked'`; teste novo. Contraste (calculado com os valores de `themes.css`, fórmula WCAG; o teste novo repete o cálculo):

| Par | Claro | Escuro |
| --- | --- | --- |
| Pista desligada (`border-strong`) vs `bg-canvas` / `bg-surface` | 4,55 / 4,76 | 7,1 / 5,7 |
| Pista ligada (`accent-default`) vs `bg-canvas` / `bg-surface` | ~4,7 / ~5,2 | ~7,3 / ~5,9 |
| Manípulo desligado (`bg-surface`) vs pista | 4,76 | 5,7 |
| Manípulo ligado (`text-on-accent`) vs pista (também em hover) | >= 5 | ~7,3 |

  Todos >= 3:1 (valores aproximados na tabela; o teste afirma >= 3 para todos, incluindo hover da pista ligada).
- [x] `prefers-reduced-motion`: as transições da pista e do manípulo usam `--ds-duration-fast` em classes `ds-*`, e `styles/motion.css` (importado em `styles.css`) põe `transition-duration: 0s !important` com `reduce`; teste novo confirma as duas pontas. Não executado num browser com a preferência ativa.
- [x] Integração com `Field`: `id`, `aria-describedby`, `aria-required`, `disabled`, prioridade das props diretas: dois testes.
- [x] G1 a G3 (dependência `@radix-ui/react-switch` nomeada na tarefa e em `package.json`/`pnpm-lock.yaml`; commit em inglês com ID; nenhum ficheiro do João alterado); C1 a C5 (cinco ficheiros, exports nos dois `index.ts`, `@import` em `styles.css`, stories `Default`, `Checked`, `Disabled`, `Sizes`, `WithField`, `DarkTheme`, `autodocs`; `Switch.css` só usa `var(--ds-*)` exceto o outline de 2px).

**Testes exigidos:** unitários (clique, `onCheckedChange`, controlado, `defaultChecked`, etiqueta, `disabled`, `FormData`), acessibilidade (axe com os quatro estados e `Field`; Tab foca; Espaço e Enter alternam; `getByRole('switch', { name })`; Tab salta o desativado) e as seis stories existem; `Sizes` tem `play` que mede a área clicável (>= 24px) no Chromium. Não são triviais.

**Acessibilidade e contraste:** focus via `:focus-visible` com `--ds-color-focus-ring` (outline 2px, offset 2px; teste novo). Axe passa em jsdom e em Chromium nas stories, incluindo `DarkTheme` (com os dois estados desativados). Etiqueta desativada em `text-muted` (igual ao Checkbox).

**Estado desativado:** pista `border-default` e manípulo `text-disabled`, o que dá aproximadamente 1,5:1 (claro) e 1,1:1 (escuro) da pista face ao fundo, e ~1,7:1 (claro) e ~2,7:1 (escuro) do manípulo face à pista. Está abaixo de 3:1, mas os componentes inativos estão isentos de WCAG 1.4.11, o critério da tarefa refere o contraste de forma geral sem tratar o desativado à parte, e o padrão é o mesmo do `Checkbox`. Considerado nota, não falha. Os estados ligado/desligado desativados distinguem-se só pela posição do manípulo (as cores são iguais), o que cumpre 1.4.1.

**Testes adicionados pelo testador:** `Switch.css.test.ts` (7 casos: contraste >= 3:1 de pista e manípulo nos dois temas, sobre canvas e surface, incluindo hover; tokens assumidos; manípulo desloca-se quando ligado; transições cobertas pela regra de movimento reduzido; focus ring). Passam. Commit 443b3ec (`test(ui): DS-017 ...`).

**Notas (não são falhas):**
- O contraste do estado desativado (acima) fica abaixo de 3:1 por isenção; se o João quiser a pista desativada visível no tema escuro (cerca de 1,1:1 face a `bg-surface`), é decisão de design a propor ao planeador.
- O `Switch` não tem `invalid`/`aria-invalid` (a tarefa não o pede).
- O movimento reduzido e a posição real do manípulo não foram medidos num browser; a verificação é sobre o CSS.
- O `<label>` envolvente e um `FieldLabel` com `htmlFor` podem nomear o mesmo controlo duas vezes; o axe não se queixa.

### DS-019 · Badge — Relatório 1 — 2026-10-16

- **Commit testado:** 15b540c (presente no histórico de `develop`; sem alterações por guardar no início; registo 9b63d26 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 357, 18 ficheiros; Badge: 20 em `Badge.test.tsx` + `Badge.css.test.ts`) | ✔ |
| Acessibilidade | `pnpm test:a11y` (16 suites, 96 testes, incluindo as 6 stories do Badge no Chromium com axe) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `<span class="ds-badge">`, props `variant` (omissão `neutral`), `appearance` (omissão `subtle`), `size`, `asChild`: lido `Badge.tsx`; testes de tag, classe, omissões, cada valor e `asChild` com `<a>`.
- [x] `data-variant`, `data-appearance`, `data-size`: lido o código e testados em todos os valores.
- [x] Contraste de texto >= 4,5:1 nas 12 combinações por tema: `Badge.css.test.ts` lê os tokens atribuídos em `Badge.css` e os valores de `themes.css` (claro e escuro), calcula a razão WCAG e falha se algum token não existir; mais axe com `color-contrast` em Chromium nas stories `Variants`, `Solid` e `DarkTheme` (sem violações).
- [x] Sem `role`: lido o código e teste `not.toHaveAttribute('role')`.
- [x] `white-space: nowrap`, `max-width: 100%`, `overflow: hidden`, `text-overflow: ellipsis`: lido o CSS e testado por regex; a story `LongText` tem `play` que mede no Chromium que o badge não excede o contentor e que o texto é cortado (passou no test runner).
- [x] G1 (cinco comandos verdes por mim); G2 (sem dependências novas, lockfile inalterado); G3 (commit em inglês com ID; ficheiros alterados nos 9 do `git show`, nenhum do João); C1 (cinco ficheiros mais `index.ts`, exports nos dois `index.ts`, `@import` em `styles.css`, teste de convenções passa); C2 (`forwardRef`, `displayName`, `className` acrescentada, props nativas); C3 (só `ds-*` e `var(--ds-*)`, `data-*`, Stylelint passa; sem estilos inline no componente); C4 (axe unitário, stories com `DarkTheme` em `pnpm test:a11y`, focus com `:focus-visible` e `--ds-color-focus-ring`); C5 (`Default`, `Variants`, `Solid`, `Sizes`, `LongText`, `DarkTheme`, `autodocs`, JSDoc nas props).

**Testes exigidos:** unitários (texto, omissões, variantes, aparências, tamanhos, `className`, `ref`, `asChild` com `<a>`), acessibilidade (axe nas 12 combinações com `getByText`) e as stories pedidas existem. Não são triviais: o contraste e a regra de linha única têm verificação própria e a `LongText` mede o resultado real no browser.

**Acessibilidade e casos limite:** `DarkTheme` usa `parameters.theme`, que o `preview.tsx` aplica em `data-theme`. Texto muito longo é cortado com reticências; badge vazio e `disabled` não se aplicam. Sem modo controlado (componente estático). Props nativas depois de `data-*` no JSX deixam o consumidor sobrepor `data-*` (comportamento comum aos outros componentes).

**Testes adicionados pelo testador:** nenhum; a cobertura existente chega para os critérios.

**Notas (não são falhas):**
- No jsdom o axe não mede `color-contrast`; a medição real vem do `test:a11y` (Chromium) e do cálculo em `Badge.css.test.ts`.
- Com `asChild` sobre `<a>` não há estilo de hover, só `:focus-visible` (referido pelo programador). O focus ring de 2px não foi medido numericamente (3:1) por ser o mesmo token dos restantes componentes.
- A `LongText` só tem o `play` no Chromium; não há teste unitário de layout (jsdom não calcula layout).

### DS-025 · Dialog (Modal) — Relatório 1 — 2026-10-19

- **Commit testado:** e1c2909 (presente no histórico de `develop`; sem alterações por guardar no início; registo 5ac7b7d por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 393 antes dos meus testes, 19 ficheiros; Dialog: `Dialog.test.tsx` + `Dialog.css.test.ts` = 35 depois) | ✔ |
| Acessibilidade | `pnpm test:a11y` (17 suites, 105 testes, incluindo as stories do Dialog no Chromium com axe) + teclado | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exports dos nove componentes: lido `Dialog.tsx` e `index.ts` (componente e raiz, incluindo tipos); `DialogTrigger` e `DialogClose` aceitam `asChild` (testes usam-no).
- [x] Props de `Dialog` e `DialogContent`: lido o código (omissões `size=md`, `closeLabel="Close"`, `closeOnOverlayClick=true`; `ref`/`className`); testes de `defaultOpen`, controlado (com e sem atualização do pai), `closeLabel`, `hideClose`, `size` em `data-size`, `ref`/`className`.
- [x] ARIA: testes `getByRole('dialog', {name})`, `aria-modal="true"`, descrição ligada, ausência de `aria-describedby` e de aviso na consola sem descrição (o aviso do Radix para falta de título mantém-se).
- [x] Portal, overlay e z-index: teste de portal fora do `container`; `Dialog.css.test.ts` (novo) confirma `z-index: var(--ds-z-modal)` no overlay e no conteúdo, `--ds-color-overlay` no overlay e que todos os tokens usados existem em `tokens.css`/`themes.css`. Scroll bloqueado (`data-scroll-locked`) e conteúdo de fundo `aria-hidden` testados.
- [x] Focus ao abrir (primeiro focável) e regresso ao gatilho: testes unitários e story `KeyboardInteraction` (play em Chromium, passou no test runner).
- [x] Ecrãs estreitos e scroll interno: CSS lido e coberto por regex em `Dialog.css.test.ts` (`min(largura, 100vw - space-8)`, `max-height` com `dvh`, `overflow-y: auto` no corpo, `flex: 0 0 auto` em cabeçalho e rodapé); story `LongContent` com axe no Chromium. Layout real não medido (jsdom).
- [x] `prefers-reduced-motion`: as animações estão em `Dialog.css`; `styles/motion.css` anula `animation-duration` para todos os `[class^='ds-']`, que cobre as classes do Dialog; verificado por leitura e teste CSS (não medido em browser).
- [x] Gatilho desativado: testes com `Button disabled` e `IconButton disabled` (clique, Enter, Espaço; `onOpenChange` não chamado; sem `role="dialog"`) e Tab que salta o gatilho (Before para After); story `DisabledTrigger`.
- [x] G1 (cinco comandos verdes por mim); G2/G3 (dependência `@radix-ui/react-dialog` nomeada na tarefa, lockfile atualizado, commit em inglês com ID, nenhum ficheiro do João alterado); C1 (cinco ficheiros, exports, `@import` em `styles.css`); C2 (`forwardRef`, `displayName`, `className`); C3 (só tokens: confirmado pelo novo teste CSS, sem cores ou rem soltos; Stylelint passa); C4 (axe unitário aberto, stories incl. `DarkTheme` no `test:a11y`, `:focus-visible` com `--ds-color-focus-ring`); C5 (stories `Default`, `Sizes`, `WithForm`, `LongContent`, `Confirmation`, `NoOverlayClose`, `DisabledTrigger`, `KeyboardInteraction`, `DarkTheme`).

**Testes exigidos:** existem e testam o comportamento (abrir, `defaultOpen`, controlado, fecho por botão/`DialogClose`/overlay, `closeOnOverlayClick={false}`, `hideClose`, `size`, disabled, focus preso com Tab e Shift+Tab, Esc, regresso do focus, axe). Não são triviais.

**Acessibilidade e casos limite:** contraste nos dois temas coberto pelo axe do Chromium nas stories (incluindo `DarkTheme` aberto); sem título, o Radix avisa (comportamento exigido); sem descrição, sem `aria-describedby`; modo controlado e não controlado cobertos.

**Testes adicionados pelo testador:** `packages/ui/src/Dialog/Dialog.css.test.ts` (6 casos: tokens existentes, z-index/overlay, largura em ecrã estreito, scroll interno, sem valores soltos, cobertura de movimento reduzido, focus ring). Passam. Commit `test(ui): DS-025 add Dialog CSS tests`.

**Notas (não são falhas):**
- A story `KeyboardInteraction` usa eventos `KeyboardEvent` sintéticos (como a do Select), não teclas reais do browser; o focus preso é também testado com `userEvent` em jsdom.
- Movimento reduzido e layout estreito verificados por CSS, não por medição em browser.

### DS-026 · DropdownMenu — Relatório 1 — 2026-10-19

- **Commit testado:** d1f8738 (presente no histórico de `develop`; sem alterações por guardar no início; registo f8853c8 por cima)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 22 ficheiros, 438 testes; DropdownMenu: 33 com os 3 meus em `DropdownMenu.extra.test.tsx`) | ✔ |
| Acessibilidade | `pnpm test:a11y` (18 suites, 114 testes, stories no Chromium com axe, incluindo `DarkTheme` aberto) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exports dos sete componentes: lido `DropdownMenu.tsx`; `DropdownMenuTrigger` aceita `asChild` (usado nos testes).
- [x] Props: `open`/`defaultOpen`/`onOpenChange`; `side='bottom'` e `align='start'` por omissão; `ref`, `className`; item com `onSelect`, `disabled`, `variant` (`data-variant`), `leadingIcon`. Verificado por leitura e testes.
- [x] ARIA: `aria-haspopup="menu"`, `aria-expanded` (sincronização testada por mim com Esc), `role="menu"`, `role="menuitem"`; portal fora do container; `z-index: var(--ds-z-dropdown)` no CSS e no teste CSS.
- [x] `data-highlighted` com focus real: os testes de teclado verificam `toHaveFocus` e `data-highlighted`; o CSS usa `[data-highlighted]`, não `:hover`.
- [x] Seleção: `onSelect` + fecho + focus no gatilho (clique, Enter e Espaço); item desativado com `aria-disabled="true"` sem `onSelect` (clique e Enter, teste meu).
- [x] Danger: `danger-text`; contraste AA coberto pelo axe do Chromium (`DangerItem`, `OnIconButton`, `DarkTheme`); com ícone (`Trash2Icon` na story `DangerItem`) a distinção não depende só da cor.
- [x] Gatilho desativado (`Button` e `IconButton`): não abre com clique, Enter, Espaço nem Seta para baixo; `onOpenChange` não chamado; Tab salta o gatilho (Before para After) sem `role="menu"`; story `DisabledTrigger`.
- [x] G1 (cinco comandos verdes por mim); G2/G3 (dependência `@radix-ui/react-dropdown-menu` nomeada na tarefa, lockfile alterado, commit em inglês com ID, nenhum ficheiro do João alterado); C1 (ficheiros, exports, `@import` em `styles.css`); C2 (`forwardRef`, `displayName`, `className`); C3 (só tokens; teste CSS e Stylelint passam; `sideOffset=4` é número passado ao Radix); C4 (axe unitário aberto, stories no `test:a11y`, realce por `data-highlighted`); C5 (as nove stories exigidas existem, `KeyboardInteraction` com `play`).

**Sobre `modal={false}`:** a especificação não exige comportamento modal (nada sobre inércia da página, bloqueio de scroll ou `aria-hidden` no fundo). Exige abrir/fechar, clicar fora fecha (testado), Esc, Tab fecha, focus no gatilho ao fechar e axe sem violações com o menu aberto. Tudo isto cumpre-se. O modo não modal evita `aria-hidden` sobre o gatilho focável (regra `aria-hidden-focus`) e está documentado no código. Não é falha. Nota de design: a página atrás continua com scroll e interativa enquanto o menu está aberto.

**Testes exigidos:** existem todos (fechado por omissão, abrir, `onSelect`, desativado, controlado, clicar fora, label/separator, gatilho desativado; Enter/Espaço/Seta para baixo com primeiro item focado, setas com salto de desativados, Home/End, letra, Enter/Espaço, Esc, Tab, Tab a saltar gatilho desativado, axe). Usam `userEvent` e `toHaveFocus`; não são triviais.

**Acessibilidade e casos limite:** teclado completo; contraste nos dois temas via axe no Chromium (`DarkTheme` aberto); gatilho e item desativados; modo controlado e não controlado (incluindo Tab em modo controlado); `open={false}` controlado.

**Testes adicionados pelo testador:** `packages/ui/src/DropdownMenu/DropdownMenu.extra.test.tsx` (3 casos: Tab fecha menu controlado com `onOpenChange(false)`; item desativado não chama `onSelect` com clique nem Enter; `aria-expanded` sincronizado). Passam; Prettier e ESLint limpos. Commit 988926b `test(ui): DS-026 add DropdownMenu controlled Tab, disabled item and aria-expanded tests`.

**Notas (não são falhas):**
- A story `KeyboardInteraction` usa `KeyboardEvent` sintéticos, como as de Select e Dialog; o teclado real está nos testes unitários.
- Layout real do popper (colisões) não medido em browser.

### DS-032 · Table: estrutura base — Relatório 1 — 2026-10-19

- **Commit testado:** 6d8452a (presente no histórico de `develop`; a761a32 por cima; sem alterações por guardar no início)
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 25 ficheiros, 466 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (19 suites, 123 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exports e elementos nativos (`table`, `caption`, `thead`, `tbody`, `tr`, `th`, `td`) — lido `Table.tsx`, `index.ts` e `packages/ui/src/index.ts`; teste de estrutura com `:scope >`.
- [x] `Table`: `size` (omissão `md`), `striped`, `stickyHeader` em `data-*`; contentor `ds-table-container` com `overflow: auto`, `role="region"`, `tabIndex=0`, nome obrigatório no tipo (união `aria-label` | `aria-labelledby`) — lido o CSS e o código; testes de região e `aria-labelledby`.
- [x] `TableHeaderCell` (`scope` col/row, `align`) e `TableCell` (`align`, `numeric` com `tabular-nums` e alinhamento ao fim) — código, CSS e testes.
- [x] `TableCaption visuallyHidden` — `data-visually-hidden` e CSS de ocultação.
- [x] `TableRow selected` — `aria-selected` e `data-selected` testados.
- [x] Contraste de striped/hover/selecionado — `text-default` sobre `bg-subtle`/`accent-subtle` (tokens: claro #0f172a sobre #f1f5f9/#eff6ff; escuro #f8fafc sobre #334155/#1e3a8a, bem acima de 4.5:1); axe passa nas stories.
- [x] G1 a G3 e C1 a C5 — cinco comandos verdes; commit em inglês com ID; só tokens no CSS (teste CSS e Stylelint); `forwardRef`, `displayName`, `className`; as nove stories existem.
- [ ] Teste exigido de acessibilidade: "as setas esquerda/direita fazem scroll horizontal quando a tabela é mais larga do que o contentor" — FALHA: não existe nenhum teste (nem unitário, nem `play` na story `HorizontalScroll`, que não tem `play`). Só se testa que Tab foca o contentor. O programador reconhece a lacuna nas notas.

**Falhas:**
1. Falta o teste exigido do scroll horizontal com as setas (esperado: teste em browser real, por exemplo `play` na story `HorizontalScroll` ou teste Playwright, que foca o contentor, prime ArrowRight e verifica `scrollLeft > 0`, e ArrowLeft que o reduz; obtido: nenhum). Ficheiro provável: `packages/ui/src/Table/Table.stories.tsx` (story `HorizontalScroll`). Passos: abrir `HorizontalScroll`, ver que não há `play` nem teste a cobrir o scroll por teclado.

**Testes adicionados pelo testador:** nenhum. Tentei validar o scroll com Playwright num script temporário, mas o ambiente não permitiu criá-lo; o comportamento não ficou verificado por mim.

**Notas (não são falhas):**
- `TableCaption` com `visuallyHidden` usa `position: absolute` sem ancestral posicionado; sugere-se `position: relative` no contentor para evitar escapar ao scroll. Não bloqueia.
- Sem `className` nem props para o contentor `ds-table-container` (sugestão do programador para o planeador).
- `stickyHeader` só tem efeito com `--ds-table-max-height` definida; sem medição em browser.

### DS-032 · Table: estrutura base — Relatório 2 — 2026-10-19

- **Commit testado:** f83f5cf (presente no histórico de `develop`; 4245322 por cima; sem alterações por guardar no início)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 25 ficheiros, 466 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (19 suites, 123 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Todos os critérios do relatório 1 mantêm-se verificados (diff 6d8452a..HEAD só toca em `test-runner.ts` e numa linha de `Table.css`; unitários e axe continuam verdes).
- [x] Teste exigido das setas com scroll horizontal: `postVisit` em `apps/docs/.storybook/test-runner.ts` para `components-table--horizontal-scroll` confirma `scrollWidth > clientWidth`, foca a região, `scrollLeft` inicial 0, `ArrowRight` real do Playwright leva `scrollLeft > 0`, `ArrowLeft` devolve a 0. Verificado por mutação: com `scrollLeft > 99999` o `test:a11y` falha (1 falhado, 122 passados); com `> 0` passa. Mutação revertida, árvore limpa.
- [x] Nota do relatório 1 tratada: `position: relative` em `.ds-table-container` (stylelint e teste CSS verdes).

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):**
- O teste das setas vive no `test-runner.ts`, não na story; só corre em `pnpm test:a11y`.
- Continua sem `className`/props para o contentor `ds-table-container` (sugestão ao planeador) e `stickyHeader` depende de `--ds-table-max-height`.

### DS-050 · Pacotes do workspace resolvidos a partir do código-fonte — Relatório 1 — 2026-10-19

- **Commit testado:** fd42d21 (código) e 82b593f (registo), ambos no histórico de `develop`; sem alterações por guardar no início
- **Resultado:** Aprovado

Nota de método: o ambiente não permitiu criar um clone novo fora do repositório. Equivalente usado: `rm -rf packages/tokens/dist packages/icons/dist packages/ui/dist apps/docs/storybook-static` antes de cada comando (node_modules já instalado).

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Tipos (sem dist/) | `pnpm typecheck` | ✔ |
| Unitários (sem dist/) | `pnpm test` (ui: 25 ficheiros, 466 testes) | ✔ |
| Lint (sem dist/) | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Build | `pnpm build` | ✔ |
| Build docs (sem dist/ nem storybook-static) | `pnpm build:docs` | ✔ |
| Acessibilidade (sem dist/ de icons/ui) | `pnpm test:a11y` (19 suites, 123 testes) | ✔ |

**Critérios de aceitação:**
- [x] Inventário: tabela em `02-desenvolvimento.md` cobre ui→icons, ui→tokens (TS/CSS), docs→tokens, docs→ui (explicado: sem importação por nome) e icons indireto nas stories, com tipo e resolução.
- [x] Sem `dist/`: typecheck, test e lint com código 0, cada um isolado, após remover `dist/` e `storybook-static/`.
- [x] `pnpm build:docs` com código 0 sem `dist/`; o bundle contém o `CheckIcon` (path do ícone) e as stories Checkbox/Select passam no axe sem `dist/` de icons. Storybook interativo não aberto (sem browser): verificação visual manual não feita por mim, coberta indiretamente por build e test:a11y.
- [x] `pnpm build` com código 0; ficheiros em `dist/` iguais aos listados pelo programador (tokens 5, icons 6, ui 7).
- [x] `grep -nE "icons/src|packages/icons|src/index|IconBase|@ds/icons" packages/ui/dist/*.d.ts *.d.cts` sem resultados. `dist/index.js` e `index.cjs` importam `@ds/icons` pelo nome.
- [x] `main`, `module`, `types`, `import`, `require`, `types` de `exports` mantêm-se em `dist/`; única entrada nova: `"source"` em `packages/icons/package.json`. `require.resolve('@ds/icons')` e `import.meta.resolve` (a partir de `packages/ui`, após build) dão `packages/icons/dist/index.{cjs,js}`. Variante a partir de `apps/docs` não aplicável (o docs não declara estes pacotes), como o programador justificou.
- [x] `pnpm test:a11y` passa (123).
- [x] Verificação de regressão registada em `02-desenvolvimento.md` com comandos e códigos.
- [x] `.github/` intocado (`git diff --stat fd42d21~1 HEAD` só toca em configs, `packages/ui/test/global-setup.ts` e docs de workflow).
- [x] G1 a G3: sem dependências novas (nenhum `package.json` de dependências nem lockfile alterado).

**Testes exigidos:**
- Sem testes novos exigidos; o `pnpm test` sem `dist/` prova a resolução (globalSetup gera os tokens).
- Prova negativa (temporária, revertida, não commitada): `size?: number | string` para `size?: boolean` em `packages/icons/src/IconBase.tsx`; `pnpm --filter @ds/ui typecheck` falhou com TS2322 a apontar para `../icons/src/IconBase.tsx`. Revertido, `git status` só mostra os registos de workflow.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** nenhum.

**Notas (não são falhas):**
- O `globalSetup` do Vitest corre o build dos tokens em cada `pnpm test` do ui (custo pequeno); `@ds/tokens` segue a solução (a) aceite.
- O typecheck do `ui` passa a verificar também o código-fonte de `icons` (erros de icons aparecem em `ui`).
- O João pode reverter a reordenação provisória do `ci.yml`, como o programador sugere.

### DS-033 · Table: ordenação — Relatório 1 — 2026-10-20

- **Commit testado:** 754b37b (código) e 1db3668 (registo), no histórico de `develop`; sem alterações por guardar no início. Teste acrescentado em 36069f2.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 27 ficheiros, 488 testes; 493 com os do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (19 suites, 128 testes, axe no Chromium, inclui `DarkTheme`) + testes de teclado | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Props `sortable`/`sortDirection`/`onSort`, `<button>` dentro do `<th>`, `aria-sort` — lido o diff de `Table.tsx`; `TableSort.test.tsx` verifica ascending/descending/none.
- [x] Ícones ArrowUp/ArrowDown/ArrowUpDown, decorativos — `aria-hidden="true"` testado; teste do testador confirma que os três ícones são distintos; estado comunicado por `aria-sort`.
- [x] Hook `useTableSort` exportado de `packages/ui` (`src/index.ts`, tipos incluídos), devolve `{ sortedData, sort, getSortProps }`, controlado e não controlado — lido o código e `useTableSort.test.tsx`; build gera `.d.ts` com o hook.
- [x] Ciclo asc → desc → nenhum e uma coluna de cada vez — testes do hook e teste de DOM com o hook.
- [x] Ordenação por omissão (números, strings com `Intl.Collator` numeric/base, datas, nulos no fim nas duas direções) e `compare` próprio — testes do hook; código lido.
- [x] Estável (também em desc) e sem mutar `data` — testes do hook; código ordena uma cópia.
- [x] G1 a G3, C1 a C5 — sem dependências novas, sem cores/espaços à mão no CSS (só tokens), testes e stories na pasta `Table`.

**Testes exigidos:** todos existem e não são triviais. Hook: ciclo, mudar de coluna, números, acentos, datas, nulos, `compare`, estabilidade, não mutação, controlado. Componente: `onSort` por clique/Enter/Espaço, `aria-sort`, sem botão nos não ordenáveis. Acessibilidade: axe, Tab pela ordem das colunas, focus mantido, ordem das linhas no DOM. Stories `Sortable`, `SortableControlled`, `DefaultSort`, `CustomCompare`, `SortKeyboardInteraction` (com `play`) e `DarkTheme` com tabela ordenável presentes e verdes no `test:a11y`.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** `packages/ui/src/Table/TableSort.extra.test.tsx` (ícone distinto por direção, `aria-sort="none"` por omissão, sem botão com `sortDirection` sem `sortable`, clique sem `onSort`, ref e `className`).

**Notas (não são falhas):**
- O `play` de `SortKeyboardInteraction` usa `focus()` + `click()`; Enter e Espaço reais só estão nos testes unitários (limitação já indicada pelo programador).
- Props do utilizador são espalhadas depois de `aria-sort`, por isso um `aria-sort` passado manualmente sobrepõe-se ao calculado.
- Contraste do ícone e do focus nos dois temas coberto por axe nas stories; não foi feita inspeção visual (sem browser interativo).

### DS-020 · Spinner e Skeleton — Relatório 1 — 2026-10-20

- **Commit testado:** 5374d91 (código) e 9ae85cd (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados em e34014a.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 30 ficheiros, 533 testes; 545 com os do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (21 suites, 137 testes, axe no Chromium, inclui `DarkTheme` dos dois) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `Spinner`: `size`, `label` (omissão "Loading"), `role="status"` com nome = `label`, SVG `aria-hidden`, `currentColor` — código lido; testes de nome por omissão, `label`, `data-size`, `aria-hidden`; teste do testador confirma só `currentcolor` no CSS.
- [x] `Skeleton`: `variant` (omissão `text`), `width`/`height` por `--ds-skeleton-width`/`--ds-skeleton-height`, `lines` na variante `text`, `aria-hidden="true"` — código e testes lidos (números em px, strings tal como vêm, `lines` ignorado fora de `text`).
- [x] `prefers-reduced-motion: reduce` — lido o CSS: o Spinner fica com `animation: none` e visível; o Skeleton esconde o brilho (`display: none`). A regra global de `motion.css` não interfere. jsdom não avalia media queries: testes de CSS do testador verificam as regras; sem emulação em browser.
- [x] Cada componente na sua pasta com C1 — `Spinner/` e `Skeleton/` com `.tsx`, `.test.tsx`, `.stories.tsx`, `index.ts`; exportados em `index.ts` e `styles.css`.
- [x] G1 a G3, C1 a C5 — sem dependências novas, só tokens no CSS (testado), `forwardRef`, `className`, `displayName`, JSDoc.

**Testes exigidos:** todos existem e não são triviais: `role="status"` e nome por omissão, `label` personalizado, `data-size`, `lines={3}` com três linhas, custom properties, ref e `className` nos dois; `getByRole('status', { name })`; Skeleton fora da árvore de acessibilidade (`isInaccessible`); Tab sem focus; axe. Stories `Spinner/Sizes`, `CustomLabel`, `DarkTheme` e `Skeleton/Text`, `Rect`, `Circle`, `CardPlaceholder`, `DarkTheme` presentes e verdes no `test:a11y`.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** `Spinner/Spinner.css.test.ts` (rotação por omissão, `animation: none` em reduced motion sem esconder, `currentColor`, tokens por tamanho) e `Skeleton/Skeleton.css.test.ts` (brilho removido em reduced motion, custom properties, sem cores à mão).

**Notas (não são falhas):**
- Reduced motion verificado por leitura e testes do CSS, não por emulação num browser; contraste e aspeto nos dois temas só por axe nas stories (sem inspeção visual).
- `Spinner` com `aria-label` do consumidor: o `aria-labelledby` fica a ganhar na computação do nome, a menos que o consumidor também o sobreponha.
- O `Skeleton` com `lines` limita o mínimo a 1 e arredonda para baixo (0 ou negativos dão uma linha).

### DS-021 · Button: estado `loading` — Relatório 1 — 2026-10-21

- **Commit testado:** f9ada3d (código) e 333c98a (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados em 83967fe.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 32 ficheiros, 555 testes; 561 com os do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (21 suites, 141 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Props `loading` e `loadingLabel` (omissão "Loading"), herdadas pelo `IconButton` — `Button.tsx` lido; `IconButton` passa por `...props`; teste do `IconButton` com `loading`.
- [x] `aria-busy`, `aria-disabled`, `data-loading`, sem `disabled` nem `tabindex="-1"`, na ordem de Tab — testes do bloco `loading` e teste de Tab.
- [x] Diferença face a `disabled` no JSDoc de `loading` e `disabled` e na descrição de `Button/Loading` — lido no código e nas stories.
- [x] Clique bloqueado na captura: `fireEvent.click` devolve `false`, `onClick` não dispara, submit bloqueado com rato, Enter e Espaço; teste do testador confirma que o `onClickCapture` do consumidor só corre sem `loading`.
- [x] Spinner no span `aria-hidden` do `leadingIcon`, criado se não existir, `trailingIcon` intacto, `IconButton` continua quadrado — testes; CSS de `data-icon-only` usa largura e altura fixas por tokens.
- [x] `asChild` + `loading`: atributos, foco, clique cancelado (`onClick` do `Button` e do `<a>`), Spinner antes do texto sem elemento extra — testes; o testador acrescentou `trailingIcon` mantido e `disabled` + `loading` com `asChild` (`tabindex="-1"`, Spinner visível, fora do Tab).
- [x] Nome e descrição: nome continua "Save", descrição "Loading", `loadingLabel` próprio, `aria-describedby` acrescentado ("Hint Loading"). O testador verificou também com `asChild`, com `aria-describedby` passado ao `Button` e posto no próprio filho: ambos dão "Hint Loading" (a nota do programador sobre o filho se sobrepor não se confirma).
- [x] Resultado da ação não anunciado pelo botão: dito no JSDoc de `loading` e na descrição de `Button/Loading`.
- [x] Largura: Spinner `sm` = `--ds-space-4` (16px), igual aos ícones das stories; o `play` de `LoadingToggle` mede a largura antes e depois; sem `leadingIcon` só cresce o Spinner mais o espaçamento (por construção). Verificação por leitura de CSS e `play`, sem inspeção visual.
- [x] `disabled` + `loading`: atributo `disabled` presente, Spinner visível, `cursor: progress` só em `:not([data-disabled])`.
- [x] G1 a G3, C1 a C5 — testes, stories e JSDoc nos ficheiros existentes; só tokens no CSS novo; sem dependências novas.

**Testes exigidos:** todos existem e testam o comportamento pedido (atributos, `defaultPrevented`, submit, Tab loading vs disabled no mesmo teste, descrição acessível, `asChild`, `IconButton`, axe incluindo `asChild`). Stories `Button/Loading`, `LoadingToggle` (com `play`), `AsLinkLoading`, `IconButton/Loading` e loading em `Button/DarkTheme` presentes e verdes no `test:a11y`.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** `packages/ui/src/Button/Button.loading.test.tsx` (6: `asChild` com `trailingIcon`, `asChild` + `disabled` + `loading`, `aria-describedby` no `Button` e no filho com `asChild`, remoção dos atributos ao terminar o loading, `onClickCapture` do consumidor).

**Notas (não são falhas):**
- Contraste e aspeto nos dois temas só por axe nas stories (sem inspeção visual); o `play` de `LoadingToggle` usa `focus()` + `click()`, Enter e Espaço reais só nos testes unitários.
- Com um `leadingIcon` de largura diferente de 16px o botão muda de largura ao entrar em loading; limitação já indicada pelo programador.

### DS-022 · Alert — Relatório 1 — 2026-10-21

- **Commit testado:** 1d99eb1 (código) e 28158cd (registo), no histórico de `develop`; sem alterações por guardar no início (só as minhas de registo depois). Testes acrescentados no commit `test(ui): DS-022 …`.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 35 ficheiros, 594 testes; 600 com os do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (22 suites, 149 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Props `variant` (omissão `info`), `title`, `icon`, `onClose`, `closeLabel` (omissão "Close") — `Alert.tsx` lido; ícones `InfoIcon`, `CircleCheckIcon`, `TriangleAlertIcon`, `CircleXIcon` importados de `@ds/icons`; teste confirma 4 ícones diferentes.
- [x] `role`: `alert` em `danger`/`warning`, `status` em `info`/`success`; `role` personalizado prevalece — testes por variante e com `role` personalizado.
- [x] Botão de fechar só com `onClose`, é `IconButton` com `XIcon`; o Alert não se esconde — testes (sem botão, um clique = uma chamada, continua no DOM); teste do testador: `type="button"`, não submete formulário.
- [x] Ícone num `span aria-hidden`; variante comunicada por forma do ícone e texto — testes e leitura do código.
- [x] Contraste AA sobre `*-subtle` nos dois temas — `Alert.css.test.ts` (≥ 4,5:1 com os valores reais de `themes.css`); estado hover do botão (`bg-subtle`) lido: `*-text` sobre `bg-subtle` continua acima de 4,5:1 por inspeção dos valores; axe nas stories verde, incluindo `DarkTheme`.
- [x] G1 a G3, C1 a C5 — pasta `Alert/` completa (tsx, test, stories, index), exportado em `index.ts` e `styles.css`, CSS só com tokens, `forwardRef`, `className`, JSDoc.

**Testes exigidos:** todos existem e testam o comportamento (role, ícone, `icon={false}`, botão, `onClose`, `closeLabel`, Tab, Enter e Espaço com `userEvent`, axe nas 4 variantes). Stories `Info`, `Success`, `Warning`, `Danger`, `WithoutTitle`, `Dismissible`, `LongContent`, `DarkTheme` presentes e verdes no `test:a11y`.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** `packages/ui/src/Alert/Alert.edge.test.tsx` (6: `ReactNode` em título e descrição, `icon={false}` sem conteúdo, botão `type="button"`, fechar dentro de `<form>` não submete, ordem de Tab antes/dentro/depois, `role` personalizado + palavra longa + axe).

**Notas (não são falhas):**
- Aspeto visual e contraste real nos dois temas só por cálculo sobre os tokens e axe nas stories (sem inspeção visual); quebra de palavras longas (`overflow-wrap: anywhere`) verificada por leitura do CSS.
- Como `{...props}` vem depois de `data-variant`, um `data-variant` passado pelo consumidor sobrepõe-se ao interno; caso extremo fora da especificação.

### DS-023 · Tooltip — Relatório 1 — 2026-10-22

- **Commit testado:** 76a9b0a (código) e 00ce214 (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados no commit `test(ui): DS-023 …`.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 38 ficheiros, 633 testes; 636 com os do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (23 suites, 155 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `TooltipProvider` e `Tooltip` com `content`, `children`, `side` (omissão `top`), `align`, `delayDuration` (omissão 400), `open`, `defaultOpen`, `onOpenChange` — `Tooltip.tsx` lido; exportados em `index.ts`; testes de omissões, controlado e atraso.
- [x] `role="tooltip"`, portal, `z-index` por token, `aria-describedby` só enquanto aberto — teste de portal; `Tooltip.css` usa `var(--ds-z-tooltip)` e o token existe em `tokens/src/primitives/z-index.json`; teste do testador confirma que o atributo desaparece ao fechar.
- [x] WCAG 1.4.13: hover com atraso (399/401 ms), focus por Tab, Esc fecha com focus mantido, Tab para fora fecha, sem fecho por tempo (60 s) — testes do programador; o testador acrescentou o ponteiro sobre o conteúdo (continua aberto 5 s depois de sair do gatilho). Comportamento hoverable depende do Radix e jsdom não faz layout: só verificado por simulação de eventos.
- [x] `ref` e `className` no conteúdo; largura máxima por token e `overflow-wrap: anywhere` — teste de ref/className; CSS lido; testador: palavra de 300 caracteres sem quebra de renderização e sem violações axe no tema escuro.
- [x] Animação só em `delayed-open`/`instant-open`; regra global de `prefers-reduced-motion` presente em `styles.css` (coberta por `styles.test.ts`) — por leitura de CSS, sem teste visual.
- [x] G1 a G3 (dependência `@radix-ui/react-tooltip` em `package.json` e lockfile), C1 a C5 — pasta `Tooltip/` completa, exportada em `index.ts` e `styles.css`, CSS só com tokens (teste de tokens existentes e contraste nos dois temas).

**Testes exigidos:** todos existem e testam o comportamento (fechado por omissão, `defaultOpen`, controlado, `data-side`, Tab abre e descrição igual ao `content`, Esc, Tab para fora, hover com timers falsos, axe aberto e fechado). Stories `Default`, `Sides`, `OnIconButton`, `LongContent`, `KeyboardInteraction` (com `play`) e `DarkTheme` (com `defaultOpen`) presentes e verdes no `test:a11y`.

**Falhas:** nenhuma.

**Testes adicionados pelo testador:** `packages/ui/src/Tooltip/Tooltip.edge.test.tsx` (3: ponteiro sobre o conteúdo mantém-no aberto, `aria-describedby` removido ao fechar com Esc e focus mantido, palavra longa + axe no tema escuro).

**Notas (não são falhas):**
- Reposicionamento por colisão, aspeto e contraste reais só por cálculo sobre os tokens, axe nas stories e leitura de CSS (sem inspeção visual).
- `sideOffset` (6) e `collisionPadding` (8) estão em pixéis no código por exigência do Radix (já indicado pelo programador).
- Tooltip em elementos desativados está fora de âmbito e não foi testado.

### DS-024 · Popover — Relatório 1 — 2026-10-22

- **Commit testado:** a09a0ff (código) e ff73d52 (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados no commit `test(ui): DS-024 …`.
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 41 ficheiros, 674 testes; 675 com o do testador) | ✔ |
| Acessibilidade | `pnpm test:a11y` (24 suites, 163 testes, axe no Chromium; o programador não o tinha corrido) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exports `Popover`, `PopoverTrigger` (`asChild`), `PopoverContent`, `PopoverClose` — `Popover.tsx` lido.
- [ ] API: `open`, `defaultOpen`, `onOpenChange`, `side`, `align`, `showClose`, `closeLabel`, `ref`, `className` presentes e testados; **`sideOffset` por token não cumprido** (falha 1).
- [x] `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`, `role="dialog"`, portal, `z-index` por `var(--ds-z-dropdown)`, nome acessível exigido por tipo — testes do programador e CSS lido.
- [ ] Focus: ao abrir vai para o conteúdo e volta ao gatilho com Esc e `PopoverClose` (testado); **com clique fora não volta ao gatilho** (falha 2).
- [x] Colisão do Radix ativa (`collisionPadding` 8), `max-width: min(..., 100vw - space-4)` e `max-height` pela altura disponível — só por leitura de CSS/código (jsdom não faz layout).
- [x] Gatilho desativado (Button e IconButton): clique, Enter, Espaço não abrem, `onOpenChange` não chamado, Tab salta — testes do programador lidos e verdes.
- [x] G1 a G3 (dependência `@radix-ui/react-popover` em `package.json` e lockfile), C1 a C5 — pasta completa, exportada, CSS só com tokens, stories `Default`, `Placement`, `WithForm`, `WithCloseButton`, `Controlled`, `DisabledTrigger`, `KeyboardInteraction`, `DarkTheme` verdes no `test:a11y`.

**Testes exigidos:** existem e são substantivos, exceto: nenhum teste cobre `sideOffset` nem o regresso do focus após clique fora (os testes só usam Esc e `PopoverClose`).

**Falhas:**
1. **`sideOffset` não vem de token.** Esperado: "`sideOffset` por token" (critério 2). Obtido: `sideOffset = 6` escrito em pixéis em `PopoverContent` (e `collisionPadding={8}`), sem ligação a `--ds-space-*`; não há teste. O programador sinalizou-o como nota, mas a especificação aprovada pede-o e a regra do CLAUDE.md ("sem espaçamentos escritos à mão") aplica-se. Ficheiro: `packages/ui/src/Popover/Popover.tsx` (linhas 86 e 98). Possíveis vias: ler o token em runtime (`getComputedStyle`) ou deslocar por CSS com o token; ou o planeador reformular o critério (decisão do João).
2. **Clique fora não devolve o focus ao gatilho.** Passos: renderizar `<p>Texto</p>` e um `Popover` com `PopoverTrigger asChild` > `Button`; clicar no gatilho (abre); clicar no `<p>`. Esperado (critério 4): o popover fecha e `document.activeElement` é o gatilho. Obtido: fecha, mas o focus fica em `body`. Causa provável: o Radix Popover não restaura o focus quando o fecho vem de interação exterior; falta tratar `onCloseAutoFocus` em `PopoverContent`. Ficheiro: `packages/ui/src/Popover/Popover.tsx`. Reproduzido em jsdom; o teste falhado não foi guardado no repositório para não partir o CI.

**Testes adicionados pelo testador:** `packages/ui/src/Popover/Popover.edge.test.tsx` (1: conteúdo com 300 caracteres seguidos e `showClose` sem violações axe no tema escuro).

**Notas (não são falhas):**
- Reposicionamento por colisão e limite ao viewport não foram verificados visualmente.
- O nome acessível obrigatório é garantido só pelo tipo, não em runtime (já indicado pelo programador).

### DS-024 · Popover — Relatório 2 — 2026-10-22

- **Commit testado:** d2ca4f9 (código) e 3abc3e4 (registo), no histórico de `develop`; sem alterações por guardar no início. Nenhum teste acrescentado nesta ronda.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 43 ficheiros, 683 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (24 suites, 163 testes, axe no Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Verificação das falhas do relatório 1:**
- Falha 1 (`sideOffset` por token): corrigida. `PopoverContent.sideOffset` é agora um passo do token (`SpaceStep`, omissão `'2'`) lido por `readSpaceToken` (`--ds-space-<passo>`, `rem` convertido pelo tamanho de letra da raiz); `collisionPadding` lê `--ds-space-2`. Os tokens `--ds-space-2` e `--ds-space-4` existem em `packages/tokens/dist/tokens.css`. Testes: `Popover.test.tsx` (lê `--ds-space-4` e `--ds-space-2`) e `spaceToken.test.ts` (rem, px, fallback).
- Falha 2 (clique fora): corrigida. `onCloseAutoFocus` devolve o focus ao gatilho se estiver no `body`, respeita o `preventDefault` do utilizador e não rouba o focus de outro elemento focável clicado. Três testes de regressão em `Popover.test.tsx` (linhas 292, 307, 320) verdes.

**Critérios de aceitação:**
- [x] Exports `Popover`, `PopoverTrigger` (`asChild`), `PopoverContent`, `PopoverClose` — código lido e testes.
- [x] API completa, incluindo `sideOffset` por token — código e testes acima. A mudança de API (número para passo de token; omissão 6 px para 8 px) cumpre o critério "por token".
- [x] ARIA (`aria-haspopup`, `aria-expanded`, `aria-controls`, `role="dialog"`), portal, `z-index` `var(--ds-z-dropdown)`, nome acessível exigido por tipo — testes e CSS.
- [x] Focus: abre para dentro do conteúdo; volta ao gatilho com Esc, `PopoverClose` e clique fora.
- [x] Colisão ativa e largura limitada ao viewport — por leitura de código/CSS (jsdom não faz layout).
- [x] Gatilho desativado (Button e IconButton): sem abrir, `onOpenChange` não chamado, Tab salta — testes lidos e verdes.
- [x] G1 a G3, C1 a C5; as 8 stories passam no `test:a11y`.

**Testes exigidos:** existem e são substantivos. Limitação: o teste do `sideOffset` verifica que os tokens são lidos, não o deslocamento em pixéis (jsdom não faz layout); a conversão está coberta por `spaceToken.test.ts`.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Reposicionamento por colisão e aspeto real não verificados visualmente.
- Tooltip, DropdownMenu e Select mantêm offsets em pixéis (fora do âmbito desta tarefa); sugestão do programador para o planeador mantém-se.

### DS-027 · Toast — Relatório 1 — 2026-10-23

- **Commit testado:** 93c3cbb (código) e 21e1561 (registo), no histórico de `develop`; sem alterações por guardar no início. Nenhum teste acrescentado.
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 45 ficheiros, 719 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (25 suites, 171 testes; 1 falha: `Components/Toast › DarkTheme`) | ✘ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `ToastProvider` e `useToast()` (`toast`, `dismiss`) — testes lidos e verdes.
- [x] Opções de `toast()`, `variant` por omissão `info`, `duration` 5000 e `Infinity`, `action`, devolve `id` — testes lidos e verdes.
- [x] Props do `ToastProvider` (`position`, `max`, `label`, `closeLabel`) — testes lidos e verdes.
- [x] Anúncio assertive/polite sem mover o focus — testes de `aria-live` e `document.activeElement`.
- [x] Pausa com ponteiro e com focus na região — testes com timers falsos.
- [x] Botão de fechar `IconButton`, `z-index-toast`, largura com `100vw` — testes de CSS e leitura; largura em ecrã estreito não verificada visualmente (jsdom).
- [x] Erro fora do provider — teste.
- [x] `prefers-reduced-motion` — pela regra global (leitura de CSS); não verificado no navegador.
- [x] Story `AfterLoading` com `play` (loading, toast de sucesso, `aria-busy` removido, focus no botão) — lida; passa no `test:a11y`.
- [ ] G1 a G3, C1 a C5: **C (acessibilidade das stories) não cumprido** — a story `DarkTheme` falha o axe (falha 1). Restantes stories (`Default`, `Variants`, `WithAction`, `Persistent`, `Stacked`, `Positions`, `AfterLoading`) passam.

**Testes exigidos:** existem e são substantivos (fecho por tempo, `Infinity`, `dismiss`, `max`, ação, fechar, erro fora do provider, F8, Tab, Esc, pausa). Lacuna: o axe unitário corre só no tema claro, por isso a falha de contraste do tema escuro não foi apanhada.

**Falhas:**
1. **Contraste insuficiente na story `DarkTheme`.** Passos: `pnpm test:a11y` (ou abrir `Components/Toast/DarkTheme` com o addon-a11y). Esperado: zero violações axe (wcag2a/aa, wcag21a/aa). Obtido: `color-contrast` (serious) em 2 nós do toast `info`: `li[data-variant="info"] > .ds-toast__content > .ds-toast__title` ("Information") e `... > .ds-toast__description` ("Something to know."). Reproduzido em 3 execuções seguidas; os toasts `success`, `warning` e `danger` não são assinalados. Causa provável (não confirmada): o axe corre durante a animação de entrada (`ds-toast-in`, opacidade 0 a 1), em que o primeiro toast ainda está semitransparente; ou as cores do texto sobre `--ds-color-bg-surface` no tema escuro não cumprem 4.5:1. Em qualquer caso a story tem de passar o axe de forma estável (por exemplo, `play` que espere pelo fim da animação, ou corrigir as cores se for o contraste real). Ficheiros prováveis: `packages/ui/src/Toast/Toast.stories.tsx` (`DarkTheme`) e `packages/ui/src/Toast/Toast.css`.

**Notas (não são falhas):**
- Posição, largura em ecrãs estreitos, animação de saída e swipe não foram verificados visualmente (jsdom); `prefers-reduced-motion` só por leitura de CSS.
- Sugestão do programador (offsets em pixéis no Tooltip, DropdownMenu e Select) mantém-se para o planeador.
- `readSpaceToken` devolve 0 sem `styles.css` carregado; o componente já depende dele.

### DS-027 · Toast — Relatório 2 — 2026-10-23

- **Commit testado:** 0679d4b (correção) e 442dc0b (registo), no histórico de `develop`; sem alterações por guardar no início. Nenhum teste acrescentado.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 45 ficheiros, 719 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` executado 5 vezes seguidas: 25 suites, 171 testes, 0 falhas em todas; `Toast.stories.tsx` PASS nas 5 | ✔ |
| Build | `pnpm build` | ✔ |

**Verificação da falha 1 do relatório 1:** o diff de 0679d4b só toca em `Toast.stories.tsx`. A story `DarkTheme` ganhou um `play` que espera pelos 4 toasts e pelo fim das animações (`getAnimations()`) antes do axe. A violação `color-contrast` no toast `info` já não aparece em nenhuma das 5 execuções (no relatório 1 reproduzia-se em 3 de 3). Isto confirma a causa provável: o axe media durante a animação de entrada. Cores e tokens não foram alterados.

**Critérios de aceitação:** os verificados no relatório 1 mantêm-se (o código de produção do componente não mudou desde 93c3cbb; testes unitários verdes). O critério que falhava, G1 a G3 e C1 a C5 (acessibilidade das stories, incluindo `DarkTheme`), cumpre-se agora de forma estável.

**Testes exigidos:** existem e são substantivos (ver relatório 1). A lacuna do axe unitário só no tema claro fica coberta pela story `DarkTheme` no `test:a11y`.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- O `play` devolve assim que existem 4 toasts e nenhuma animação está em `running`; se o axe correr antes de a animação começar (antes do primeiro frame), a espera não bloquearia. Não se observou em 5 execuções; o programador pode considerar esperar também por uma frame.
- `Variants` e `Stacked` também medem durante a animação de entrada; passam por folga de contraste no tema claro (sugestão já feita pelo programador).
- Posição, largura em ecrãs estreitos, saída animada, swipe e `prefers-reduced-motion` continuam sem verificação visual (jsdom/leitura de CSS).

### DS-028 · Stack e Grid — Relatório 1 — 2026-10-23

- **Commit testado:** 03a4aa4 (implementação) e 3fc0094 (registo), no histórico de `develop`; sem alterações por guardar no início. Teste acrescentado em `packages/ui/src/Grid/Grid.test.tsx` (merge de `style` com `asChild` e `GridItem asChild`, `gap={0}`), commit `test(ui): DS-028 ...`.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 49 ficheiros, 791 testes); Grid com os 2 testes novos: 27 verdes | ✔ |
| Acessibilidade | `pnpm test:a11y` executado 2 vezes: 27 suites, 183 testes, 0 falhas | ✔ |
| Build | `pnpm build` (ESM, CJS, d.ts) | ✔ |

**Critérios de aceitação:**
- [x] `Stack` com `direction` (omissão vertical), `gap` (omissão 4), `align`, `justify`, `wrap`, `asChild`: leitura de `Stack.tsx` e `Stack.css`, testes unitários.
- [x] `Grid` com `columns` (1|2|3|4|6|12) ou `minColumnWidth` (`auto-fit` + `minmax`, sem `@media`), `gap`, `asChild`; `GridItem colSpan`: leitura de `Grid.tsx`/`Grid.css`, testes.
- [x] `gap` resolvido para `var(--ds-space-*)` nas 11 chaves (teste de CSS); `gap={7}` não compila (`@ts-expect-error` com `pnpm typecheck` verde, o que confirma que a diretiva é necessária).
- [x] Props em `data-*` e custom properties (`--ds-grid-min-column`, `--ds-grid-col-span`); exceção de `minColumnWidth` documentada no JSDoc e no CSS.
- [x] `<div>` por omissão, sem `role`; `asChild` com `<ul>`/`<li>` filhos diretos: testes, incluindo o meu com `GridItem asChild` em `<li>`.
- [x] Pastas `Stack/` e `Grid/` (`GridItem` na pasta `Grid`) com componente, teste, stories e `index.ts`; exportados em `index.ts` e `styles.css`.
- [x] G1 a G3 (sem dependências novas), C1 a C5 (stories com axe a passar, incluindo `DarkTheme`).

**Testes exigidos:** existem e são substantivos (omissões, cada prop, todas as chaves de `gap`, tipos, `asChild`, `colSpan`, className/ref, Tab, axe, CSS sem `order`/`row-reverse`/`@media`). Stories exigidas todas presentes (`Vertical`, `Horizontal`, `Gaps`, `AlignAndJustify`, `Wrap`, `DarkTheme`, `Columns`, `Responsive`, `Spans`, mais `AsList`). Lacuna que cobri: merge de `style` do filho com `asChild` e `gap={0}`.

**Acessibilidade e casos limite:** nenhum é focável nem tem role; a ordem do DOM é a visual; as stories usam tokens e passam o axe nos dois temas. Props em falta usam as omissões; `colSpan` maior do que `columns` cria colunas implícitas (documentado).

**Falhas:** nenhuma.

**Notas (não são falhas):**
- O layout real (colunas com `auto-fit`, `colSpan`, `wrap`) não é verificável em jsdom e não foi inspecionado visualmente; coberto por leitura de CSS e testes de atributos.
- `colSpan` não é validado em runtime (0, negativo ou decimal gera CSS inválido, ignorado pelo navegador).

### DS-029 · Card — Relatório 1 — 2026-10-26

- **Commit testado:** 829c873 (implementação) e 89366b6 (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados em `packages/ui/src/Card/Card.test.tsx` (todos os níveis de `as` com título longo; `asChild` com `<li>` dentro de `<ul>`), commit `test(ui): DS-029 ...`.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 51 ficheiros, 813 testes); Card com os 2 testes novos: 14 verdes | ✔ |
| Acessibilidade | `pnpm test:a11y`: 28 suites, 190 testes, 0 falhas; `Card.stories.tsx` PASS | ✔ |
| Build | `pnpm build` (ESM, CJS, d.ts, Storybook) | ✔ |

**Critérios de aceitação:**
- [x] Exporta as seis partes: leitura de `Card.tsx`, `Card/index.ts` e `index.ts` (componentes e tipos); CSS importado em `styles.css`.
- [x] `variant` (omissão `outlined`), `padding` (omissão `md`), `asChild` (`Slot`): `Card.tsx`, testes de omissões, `<article>` e o meu com `<li>`.
- [x] `CardTitle as` h2 a h6, omissão h3: testes (`getByRole('heading', { level })`), todos os níveis no meu teste.
- [x] Tokens `color-bg-surface`, `color-border-default`, `radius-lg`, `shadow-md`: existem em `tokens.css`/`themes.css`; `Card.css.test.ts` garante sem cores nem comprimentos fixos; borda `outlined` de 1px com o token nos dois temas (`DarkTheme` passa o axe no navegador).
- [x] Sem `role` nem `tabIndex`; cartão clicável com `asChild` sobre `<a>`: teste de Tab e Enter, `:focus-visible` com `color-focus-ring` no CSS.
- [x] G1 a G3 (sem dependências novas), C1 a C5 (stories com axe a passar nos dois temas).

**Testes exigidos:** existem e são substantivos (partes, omissões em `data-*`, ausência de role/tabindex, `as`, `asChild`, className/ref/props em cada subparte, Tab+Enter, axe, CSS). Stories exigidas todas presentes: `Outlined`, `Elevated`, `Paddings`, `WithHeaderAndFooter`, `AsLink`, `InGrid` (com `Grid`), `DarkTheme`.

**Acessibilidade e casos limite:** o cartão não é focável nem tem role; o título mantém a hierarquia escolhida; texto longo permanece no título (sem truncagem). Props em falta usam as omissões.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Contraste de `text-muted` sobre `bg-surface` e borda visível medidos só pelo axe das stories; o aspeto real (sombra `elevated` no tema escuro, que o programador considera pouco visível) não foi avaliado visualmente.
- O CSS não define `overflow-wrap`; uma palavra muito longa sem espaços pode transbordar o cartão (não testável em jsdom).
- Em `AsLink`, `CardHeader`/`CardBody` (`div`) ficam dentro de `<a>`: válido em HTML5.

### DS-030 · Tabs — Relatório 1 — 2026-10-26

- **Commit testado:** 06f72e4 (implementação) e a0b210f (registo), no histórico de `develop`; sem alterações por guardar no início. Testes acrescentados em `packages/ui/src/Tabs/Tabs.test.tsx` (omissões de `orientation`/`activationMode`, volta/saltar desativados/Home/End em vertical, `aria-labelledby` na lista, `aria-label` obrigatório ao nível do tipo com `@ts-expect-error`), commit 6040f80 `test(ui): DS-030 ...`.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` (inclui o `@ts-expect-error` novo) | ✔ |
| Unitários | `pnpm test` (ui: 53 ficheiros, 840 testes antes dos meus 4); Tabs com os testes novos: 21 verdes | ✔ |
| Acessibilidade | `pnpm test:a11y`: 29 suites, 197 testes, 0 falhas (axe, Chromium) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exporta as quatro partes e tipos: `Tabs/index.ts`, `index.ts`; CSS importado em `styles.css`.
- [x] Props: `Tabs` com `orientation` (omissão `horizontal`) e `activationMode` (omissão `automatic`) explícitos em `Tabs.tsx`, verificado também por teste meu; `value`/`defaultValue`/`onValueChange` do Radix; `value` obrigatório em `TabsTrigger`/`TabsContent` pelo tipo do Radix; `disabled` testado.
- [x] Papéis e ARIA: teste de `tablist` (nome, `aria-orientation`), `tab` (`aria-selected`, `aria-controls`), `tabpanel` (`aria-labelledby`); `aria-label`/`aria-labelledby` exigidos no tipo (teste meu com `@ts-expect-error`; `aria-labelledby` aceite).
- [x] Ordem de tabulação: teste Tab, separador ativo, Tab, painel (`tabindex=0`).
- [x] Indicador: barra de 2px com `color-accent-default` no separador ativo (`border-bottom`; vertical `border-inline-end`), além da cor do texto; `forced-colors` usa `Highlight`. Contraste calculado por mim a partir dos tokens de `themes.css`: claro #2563eb vs canvas #f8fafc ≈ 4,96:1 e vs subtle (hover) #f1f5f9 ≈ 4,75:1; escuro #60a5fa vs canvas #0f172a ≈ 7,0:1, vs surface #1e293b ≈ 5,8:1, vs subtle #334155 ≈ 4,1:1. Todos ≥ 3:1 nos dois temas.
- [x] Scroll: `.ds-tabs__list` com `overflow-x: auto`, `max-width: 100%`, gatilhos `flex-shrink: 0` e `nowrap`; story `ManyTabs` passa o axe (sem `scrollable-region-focusable`).
- [x] Controlado e não controlado: testes (incluindo controlado sem atualização do valor).
- [x] G1 a G3 (`@radix-ui/react-tabs` em `packages/ui/package.json` e lockfile), C1 a C5 (stories com axe nos dois temas, `DarkTheme`).

**Testes exigidos:** existem e são substantivos: `defaultValue`, clique + `onValueChange`, controlado, desativado, Tab/painel, setas com volta e salto de desativados, Home/End, vertical, manual com Enter e Espaço, axe, CSS. Stories exigidas todas presentes: `Default`, `Vertical`, `ManualActivation`, `DisabledTab`, `ManyTabs`, `Controlled`, `DarkTheme`.

**Acessibilidade e casos limite:** focus visível (`:focus-visible` com `color-focus-ring`, em separadores e painel); separador desativado com `text-disabled`; teclas de outra orientação são ignoradas (testado); `value` com espaços gera ids inválidos (documentado no JSDoc).

**Falhas:** nenhuma.

**Notas (não são falhas):**
- O axe não mede contraste de elementos não textuais; o do indicador foi calculado a partir dos valores dos tokens. O aspeto real (scroll de `ManyTabs`, indicador vertical) não foi inspecionado num navegador.
- A espessura de 2px é fixa (não há token de largura de borda); sugestão do programador ao planeador.

### DS-031 · Accordion — Relatório 1 — 2026-10-27

- **Commit testado:** 9e7c233 (implementação) e 7eebbdc (registo), no histórico de `develop`; `git status` limpo no início. Nenhum teste acrescentado.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 55 ficheiros, 883 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (30 suites, 204 testes, axe em Chromium) + testes de teclado em jsdom | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Exporta as quatro partes e tipos: `Accordion/index.ts` e `src/index.ts`; CSS em `styles.css`.
- [x] Props: `type` obrigatório (união discriminada, `collapsible` só em `single`), `value`/`defaultValue`/`onValueChange` (string em single, array em multiple, testado), `disabled`, `headingLevel` (2 a 6, omissão 3, testado h3 e h2); `AccordionItem` com `value` e `disabled`.
- [x] Botão dentro de título, `aria-expanded`, `aria-controls`, painel `region` com `aria-labelledby`: teste de semântica.
- [x] Chevron `aria-hidden`, rotação 180 graus em `data-state="open"`, animação de altura; `prefers-reduced-motion` desliga ambas (`Accordion.css` e `Accordion.css.test.ts`).
- [x] Conteúdo fechado não focável nem lido: o Radix desmonta-o (nem existe no DOM); teste de região/texto ausente e Tab não lá chega. Equivale ao pretendido.
- [x] Controlado e não controlado: testes, incluindo controlado sem atualização do pai.
- [x] G1 a G3 (`@radix-ui/react-accordion` em `package.json` e lockfile), C1 a C5 (stories com axe, `DarkTheme`).

**Testes exigidos:** todos presentes e substantivos: single/collapsible/sem collapsible, multiple com array, `defaultValue`, controlado, item e acordeão desativados, `headingLevel`; teclado (Tab, Enter, Espaço, setas com volta, Home/End, salto de desativados, Tab para dentro do painel); axe aberto, fechado e desativado. Stories exigidas todas presentes: `Single`, `SingleCollapsible`, `Multiple`, `DisabledItem`, `LongContent`, `Controlled`, `DarkTheme`.

**Acessibilidade e casos limite:** focus visível (`:focus-visible` com `color-focus-ring`, offset negativo); gatilho desativado com `text-disabled`; só tokens no CSS (Stylelint verde).

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Com o item fechado, `aria-controls` aponta para um painel que não está no DOM (comportamento do Radix); o axe não reporta.
- Rotação, animação e contraste do gatilho desativado não foram inspecionados num navegador.
- Sem `overflow-wrap`, uma palavra muito longa sem espaços pode transbordar (não testável em jsdom).

### DS-034 · Pagination — Relatório 1 — 2026-10-27

- **Commit testado:** a00a754 (implementação) e 76df863 (registo), no histórico de `develop`; `git status` limpo no início. Teste acrescentado em 05e5ae1 (`test(ui): DS-034 ...`).
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 57 ficheiros, 925 testes; 926 com o teste acrescentado) | ✔ |
| Acessibilidade | `pnpm test:a11y` (31 suites, 213 testes, axe em Chromium) + testes de teclado em jsdom | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Props e valores por omissão (`page`, `defaultPage`=1, `onPageChange`, `pageCount`, `siblingCount`=1, `size`, `label`, `previousLabel`, `nextLabel`, `getPageLabel`): leitura de `Pagination.tsx` e testes de etiquetas personalizadas.
- [x] `<nav aria-label>` com `<ul>/<li>`, `aria-current="page"`, ícones Chevron com nome acessível: teste de semântica.
- [x] Limites com `aria-disabled="true"` e `data-disabled`, sem `disabled` nem `tabindex`; clique bloqueado: testes da primeira e da última página.
- [x] Exceção face ao `disabled` do `Button` escrita no JSDoc e nas descrições de `FirstPage` e `LastPage`; a `Pagination` não usa `disabled`.
- [x] Reticências: `1 … 4 5 6 … 20`, `siblingCount={2}`, `aria-hidden`, fora de botões. Teste acrescentado: com `siblingCount` 0, 1 e 2 e todas as páginas de 1 a 20, o número de entradas é constante (`2*sibling+5`), a primeira e a última aparecem e a página atual está sempre visível.
- [x] Hook `usePagination`: devolve o conjunto pedido; 95 itens/10 por página (páginas 1 e 10: `endIndex` exclusivo, 90 a 95), página fora do intervalo corrigida, 0 itens dá `pageCount=1` e intervalo vazio, correção quando `totalItems` diminui (controlado e não controlado).
- [x] `pageCount <= 1` (testado com 1 e 0): uma página e os dois botões desativados.
- [x] G1 a G3 (sem dependências novas), C1 a C5 (stories com axe nos dois temas, `DarkTheme`, só tokens: Stylelint verde).

**Testes exigidos:** existem e são substantivos (cliques, limites, reticências em 1/5/20, `siblingCount`, controlado e não controlado, hook, axe, Tab por ordem, Enter e Espaço com focus mantido, "anterior" focável e inerte na página 1, focus em "seguinte" ao chegar à última página). Stories exigidas todas presentes: `Default`, `ManyPages`, `FirstPage`, `LastPage`, `SinglePage`, `Sizes`, `Controlled`, `KeyboardInteraction` (com `play`), `DarkTheme`.

**Acessibilidade e casos limite:** focus visível herdado de `Button`/`IconButton`; aspeto desativado via `[data-disabled]` do `Button`; `pageCount` 0, fracionário ou não finito e `siblingCount` inválido são normalizados.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- A especificação pede que o `play` de `KeyboardInteraction` avance "só com Enter"; o `play` usa `click()` no botão focado (o que Enter faz num `<button>`), porque o `@storybook/test` não está instalado e G2 proíbe dependências não nomeadas. Enter e Espaço reais estão cobertos nos testes com `userEvent`. A migração dos `play` para `userEvent` está prevista noutra tarefa do plano, que deve incluir esta story.
- `endIndex` do hook é exclusivo (a especificação não o fixa); documentado no JSDoc.
- Aspeto visual (botão desativado, contraste, quebra de linha com muitas páginas) não foi inspecionado num navegador.

### DS-035 · DataTable — Relatório 1 — 2026-10-28

- **Commit testado:** 21f4e4f (implementação) e 3b5eccf (registo), no histórico de `develop`; `git status` limpo no início. Teste acrescentado em 38f9755 (`test(ui): DS-035 ...`).
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 59 ficheiros, 963 testes; 967 com os testes acrescentados) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 220 testes, axe em Chromium) + testes de teclado e axe em jsdom | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] API: `data`, `columns` (`id`, `header`, `accessor`, `cell`, `sortable`, `compare`, `align`, `numeric`), `getRowId`, `caption`, `captionHidden`, `pageSize` (omissão 10, 0 desliga), `defaultSort`, `sort`/`onSortChange`, `page`/`onPageChange`, `emptyMessage` (omissão "No results"), `size`, `striped`: leitura de `DataTable.tsx` e testes.
- [x] Só composição de `Table`, `useTableSort`, `usePagination` e `Pagination`: leitura do código, sem lógica própria de ordenação nem de paginação.
- [x] Ordenação antes da paginação (o 99 está na última linha da página 3 e sobe à primeira com `desc`); mudar a ordenação volta à página 1 (não controlado e controlado, que pede `onPageChange(1)`).
- [x] Resumo "início–fim of total" em `<p aria-live="polite">`, `getRangeLabel` e `Pagination` por baixo.
- [x] `data` vazio: uma linha com `colSpan` igual ao número de colunas, sem paginação (testado também com `pageSize={0}` e na transição dados para vazio).
- [x] Genéricos: `@ts-expect-error` para accessor inexistente (o `typecheck` confirma que a diretiva é necessária); `cell` recebe a linha tipada.
- [x] G1 a G3 (sem dependências novas), C1 a C5 (`DataTable.css` só com tokens, Stylelint verde; CSS em `styles.css`; exports em `index.ts`; stories com axe e `DarkTheme`).

**Testes exigidos:** todos presentes e substantivos: 25 linhas com 10 por página (3 páginas), página 3 com 5 linhas, ordenar `desc`, ordenar na página 2, `pageSize={0}`, `data=[]`, `cell` personalizado, `sort` e `page` controlados (e ambos), tipos; axe com dados e vazia; nome da `caption`; resumo atualizado com focus mantido no botão da paginação; ordem de tabulação cabeçalhos, células, paginação; ordenar e paginar só com teclado. Stories exigidas todas presentes: `Default`, `WithCustomCells`, `Empty`, `NoPagination`, `Controlled`, `KeyboardInteraction` (com `play`), `DarkTheme`.

**Testes acrescentados (casos limite):** dados que diminuem estando na página 3 (corrige para a última página válida); `pageSize={0}` com dados vazios e transições dados, vazio e dados; ordenar 26 linhas sem paginação com valor `undefined` (não aparece o texto "undefined"); texto de 500 caracteres.

**Acessibilidade e casos limite:** tabela e região com o nome da `caption`; focus visível herdado de `Table`, `Button` e `IconButton`; modos controlado e não controlado cobertos; texto escuro/claro só via tokens.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Com `pageSize={0}` o resumo também desaparece (a especificação só exige a ausência da `Pagination`); decisão do programador, registada.
- O `play` de `KeyboardInteraction` usa `focus()` e `click()` em vez de `userEvent` (sem `@storybook/test`); a migração está prevista na tarefa DS-054, e as teclas reais estão cobertas nos testes unitários.
- O anúncio real da região `aria-live` num leitor de ecrã, o aspeto visual e o contraste no tema escuro não foram inspecionados num navegador (o axe das stories passa nos dois temas).
- Texto muito longo sem espaços pode transbordar a célula (não testável em jsdom).

### DS-036 · Metadados dos pacotes — Relatório 1 — 2026-11-05

- **Commit testado:** 3abe004 (implementação) e 66a8da1 (registo), no histórico de `develop`; `git status` limpo no início. Nenhum teste acrescentado.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 60 ficheiros, 984 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 220 testes, axe em Chromium; Storybook arranca com os novos nomes) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] Nomes `@up201905892/*`: `name` dos três `package.json`; `grep -r "@ds/"` fora de `docs/workflow/` só encontra o teste que verifica essa ausência; `pnpm-lock.yaml` sem `@ds/`.
- [x] Metadados: `private` removido nos três; `version`, `description`, `license` MIT, `author`, `repository.directory`, `homepage`, `keywords`, `publishConfig.access=public` presentes; `apps/docs` mantém `"private": true`.
- [x] `ui`: `type: module`, `exports` (`.` com `types`/`import` e `types`/`require` separados `index.d.ts`/`index.d.cts`, `./styles.css`, `./package.json`), `main`/`module`/`types`, `sideEffects: ["**/*.css"]`, `files: ["dist"]`; ficheiros existem após o build.
- [x] `ui` dependências: `react`/`react-dom` em `peerDependencies`; Radix e `icons` (`workspace:^`) em `dependencies`; ferramentas e `tokens` em `devDependencies`; `dist/index.js` só importa `@radix-ui/*`, `@up201905892/icons`, `react` e `react/jsx-runtime` (externos).
- [x] `icons`: `exports` com `.` e `./package.json`, `sideEffects: false`, `files: ["dist", "LICENSE-LUCIDE"]`.
- [x] `tokens`: `exports` com `.`, `./tokens.css`, `./themes.css`, `./package.json`; `sideEffects` CSS; `files: ["dist"]`.
- [x] `LICENSE` MIT na raiz e nos três pacotes (idênticos, `cmp`); `README.md` mínimo em cada pacote com nome, instalação e exemplo.
- [x] A partir de `apps/docs`: `require('@up201905892/ui')` e `import('@up201905892/ui')` devolvem `Button`; `import.meta.resolve('@up201905892/ui/styles.css')` resolve para `packages/ui/dist/styles.css`; `apps/docs` importa `@up201905892/tokens` pelos `exports`.
- [x] G1 a G3 (lint, tipos, testes e build verdes; sem componentes novos).

**Testes exigidos:** `packages/ui/src/package-metadata.test.ts` existe e é substantivo (caminhos de `exports`/`main`/`module`/`types` existem, `files` sem `src`, chaves por pacote, ESM/CJS separados, peers, externos no `dist`, ausência de `@ds/`). Verificação manual no terminal repetida por mim com sucesso. Acessibilidade: não aplicável, `test:a11y` verde.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- `repository.url`, `homepage`, `author` e copyright assumem `up201905892` (derivado do `origin`); o João deve confirmar o nome próprio.
- O `exports["."]` do `icons` mantém a condição `source` apontando para `src`, que não é publicado; só afeta quem configure essa condição personalizada. Convém reavaliar na DS-039 (tarball).
- `tokens` e `icons` têm um só `types` (`index.d.ts`) para ESM e CJS, como a especificação pede.
- Tarball (`pnpm pack`) não verificado: é a DS-039.

### DS-051 · Afastamentos dos overlays pelos tokens de espaçamento — Relatório 1 — 2026-11-05

- **Commit testado:** 1983c2a (implementação) e 2ab813e (registo), no histórico de `develop`; `git status` limpo no início. Nenhum teste acrescentado.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 63 ficheiros, 991 testes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 223 testes, inclui as três `Offset` e as `DarkTheme`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `Tooltip`: `sideOffset?: SpaceStep`, omissão `'2'`, `readSpaceToken(sideOffset)`; `collisionPadding={readSpaceToken('2')}` (diff do commit).
- [x] `DropdownMenuContent`: `sideOffset?: SpaceStep`, omissão `'1'`, `readSpaceToken`; `collisionPadding` `readSpaceToken('2')`.
- [x] `Select`: `sideOffset={readSpaceToken('1')}` e `collisionPadding={readSpaceToken('2')}`, sem props novas.
- [x] Número em `sideOffset` é erro de compilação: `sideOffset` e `collisionPadding` omitidos do tipo do Radix; os `@ts-expect-error` estão em ficheiros incluídos no `tsc` e o typecheck passa (se o erro não existisse, falharia).
- [x] `grep -nE "(sideOffset|collisionPadding)(=\{| \?\? | = )[0-9]"` em `.tsx` de `packages/ui/src` fora de testes e stories: sem resultados (corrido por mim).
- [x] JSDoc de `sideOffset` no `Tooltip` e no `DropdownMenuContent` refere a escala `--ds-space-*`.
- [x] Testes e stories existentes de DS-018, DS-023 e DS-026 continuam verdes sem alteração de conteúdo; nenhum outro uso de `sideOffset` numérico em `packages/ui` ou `apps`.
- [x] G1 a G3 (sem dependências novas); C1 a C5 (ficheiros acrescentados às pastas existentes).

**Testes exigidos:** três `*.offset.test.tsx` com `vi.spyOn(CSSStyleDeclaration.prototype, 'getPropertyValue')`: leitura de `--ds-space-<passo>` e `--ds-space-2`, `sideOffset="4"` lê `--ds-space-4` no `Tooltip` e no `DropdownMenuContent`, `@ts-expect-error` para `sideOffset={6}` nos dois. Stories `Offset` (Tooltip, DropdownMenu, Select) com `play` que mede o intervalo em browser real com tolerância de 1px e passam no `test:a11y`. Axe com overlays abertos coberto pelos testes existentes e pelo `test:a11y`. Os testes são substantivos.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Nos testes unitários, `--ds-space-2` serve tanto de omissão do `Tooltip`/`Select` como de `collisionPadding`, por isso não distinguem os dois usos; a cobertura da medição real está nas stories `Offset`.
- Casos limite (tema escuro, `disabled`, modo controlado) não são afetados: só mudam os valores numéricos dos afastamentos.

### DS-037 · Changesets: versionamento e changelog — Relatório 1 — 2026-11-09

- **Commit testado:** 51a7049 (implementação) e 1af600f (registo e passagem de estado), no histórico de `develop`; `git status` limpo no início. Nenhum teste acrescentado.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui: 63 ficheiros, 991 testes; incluindo `a11y.test.tsx`) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 223 testes) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `@changesets/cli` nas devDependencies da raiz (`^3.0.3`, instalado); `.changeset/config.json` com `access: public`, `baseBranch: main`, grupo `fixed` com `tokens`, `icons` e `ui`, e `ignore: ["docs"]` (nome do pacote de `apps/docs`, confirmado em `apps/docs/package.json`; o Changesets ignora por nome e não por glob, equivale a `apps/*` porque só existe esse pacote).
- [x] Scripts `changeset` e `version-packages` (`changeset version`) no `package.json` da raiz (lidos). `pnpm version-packages` não foi corrido.
- [x] `grep -rnE "(changeset|pnpm|npm) publish" package.json packages/*/package.json` sem resultados (corrido por mim). Só existe `publishConfig` nos pacotes, que não é um script.
- [x] `.changeset/README.md` explica quando criar um changeset e patch/minor/major.
- [x] `.changeset/first-release-components.md` é `minor` para os três pacotes; os 27 componentes listados coincidem com as pastas de `packages/ui/src`. `pnpm changeset status` sai com 0 e lista `icons`, `tokens` e `ui` em `minor`.
- [x] Regra C6 na secção "How to create a component" de `packages/ui/README.md`.
- [x] G1 a G3: dependência nova só `@changesets/cli`; sem alterações de código nos pacotes.

**Testes exigidos:** unitários, acessibilidade e visual não aplicáveis; verificação manual no terminal repetida por mim com sucesso.

**Incidente intermitente (2026-11-06, `a11y.test.tsx` "fails for an img without alt"):** não reproduzido; `pnpm test` correu 991/991 e `test:a11y` 223/223 neste teste. Causa por identificar; fica em observação.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- A nota de quebra do `sideOffset` (DS-051) no changeset é adequada, pois a DS-051 não criou changeset.
- O commit 51a7049 foi feito com a suite reportada vermelha (`wip`); o estado final está verde.

### DS-044 · App de exemplo: estrutura, layout e tema — Relatório 1 — 2026-11-09

- **Commit testado:** bc714d0 (presente no histórico de `develop`; `git status` sem alterações de código antes de começar; só a alteração de estado em `01-planeamento.md`)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint + Stylelint com `apps/example/src/**/*.css` + Prettier) | ✔ |
| Tipos | `pnpm typecheck` (5 projetos, inclui `apps/example`) | ✔ |
| Unitários | `pnpm test` (ui: 991, example: 12), após `pnpm build` | ✔ |
| Acessibilidade | `pnpm test:a11y` (223 testes) + axe e teclado nos testes da app + percurso de Tab em Chromium real | ✔ |
| Build | `pnpm build` (inclui `apps/example`, sai com 0) | ✔ |

**Critérios de aceitação:**
- [x] Workspace `apps/example` — `private: true`, dependências `workspace:*` para `@up201905892/ui` e `@up201905892/icons`, `tsconfig` estende a base com `strict: true`, `main.tsx` importa `@up201905892/ui/styles.css` (pelo `exports`, sem aliases).
- [x] Scripts — `pnpm example` existe na raiz; `build`, `typecheck` e `test` da app correm via `pnpm -r`; `pnpm build` sai com 0 e constrói a app.
- [x] "Só com a biblioteca" — verificação manual: ficheiro temporário com `<button>`, `<input>`, `<table>` e `style={{...}}` faz o ESLint falhar com `no-restricted-syntax` (4 erros); ficheiro removido, não commitado. `grep` por `style=`, `fetch(`, `axios`, etc. sem resultados. Único CSS: `src/layout.css`, só `var(--ds-*)`, passa o Stylelint.
- [x] Estrutura — verificado em Chromium (Playwright, `vite preview` da build): cabeçalho, `Tabs` Overview/Tasks, `IconButton` de tema, menu de utilizador. A alternância muda `data-theme` e grava `example-theme` em `localStorage`; após recarregar mantém o tema. Sem preferência guardada, `prefers-color-scheme` light/dark determina o tema inicial (verificado nos dois esquemas). Testes unitários também cobrem.
- [x] Vista Overview — capturas visuais a 320px (claro e escuro): `Alert` informativo, `Card` com indicadores e `Badge` em coluna única, FAQ com `Accordion`; carregamento simulado coberto por teste unitário (`Skeleton`/`Spinner`).
- [x] Dados locais — `src/data.ts`; sem chamadas de rede nem eventos `requestfailed`; dependências só React, Vite e pacotes da biblioteca (mais ferramentas de teste em devDependencies).
- [x] 320px sem scroll horizontal — medido no Chromium em ambas as vistas e ambos os temas: `scrollWidth` = `clientWidth` = 320 (e 1280 a 1280). "Skip to content" é o primeiro focável: Tab percorre "Skip to content", "Overview", "Switch to … theme", "User menu", por esta ordem, nos dois temas.
- [x] G1 a G3 — sem pacotes novos fora do âmbito, `pnpm lint`, `typecheck` e `test` verdes, sem alterações a ficheiros protegidos.

**Verificação manual nos dois temas (feita neste relatório):** capturas a 320px de Overview em claro e escuro inspecionadas: texto legível, bordas e `Badge` visíveis, fundo `rgb(248,250,252)` (claro) e `rgb(15,23,42)` (escuro) a partir de tokens, sem corte de conteúdo. Vista Tasks (marcador) medida sem overflow nos dois temas. Contraste: axe sem violações nos testes (jsdom não calcula contraste de cor de forma fiável; a avaliação visual não mostrou problemas).

**Testes exigidos:** existem e não são triviais (12 em `apps/example/src/App.test.tsx`): vista inicial, mudança de separador, tema com `data-theme`/`localStorage`, tema guardado, `prefers-color-scheme`, axe nas duas vistas, marcos e um `h1` por vista, ordem de Tab.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Ficheiros temporários de verificação (script Playwright, capturas, ficheiro com elementos proibidos) foram removidos; nada ficou no repositório.
- Após o skip link, "Overview" e os restantes passos de Tab seguem a ordem exigida; o quinto Tab entra no painel (`tabpanel`), o que é o comportamento esperado do `Tabs`.
- O `pnpm test` da app depende do `dist` do `ui` (`pnpm build` antes), como o CI.

### DS-045 · App de exemplo: formulário e tabela de dados — Relatório 1 — 2026-11-10

- **Commit testado:** 6fab12e (inclui c7ad0b7; `git log` confirma ambos no branch `develop`)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Build | `pnpm build` (antes dos testes da app; inclui `apps/example`) | ✔ |
| Lint | `pnpm lint` (ESLint + Stylelint + Prettier) | ✔ |
| Tipos | `pnpm typecheck` (inclui `apps/example`) | ✔ |
| Unitários | `pnpm test` (ui: 991, example: 28 em 3 ficheiros) | ✔ |
| Acessibilidade | `pnpm test:a11y` (223 testes, 32 suites) + axe e teclado nos testes da app + Chromium real | ✔ |

**Critérios de aceitação:**
- [x] Vista "Tasks" — 34 tarefas, páginas de 10, colunas ordenáveis (título, responsável, prioridade com `compare` próprio, data limite) com `aria-sort`, estado em `Badge`, `DropdownMenu` por linha ("Edit", "Delete") aberto por `IconButton`. Verificado no código (`Tasks.tsx`), nos testes e em Chromium (menu da linha aberto a 320px).
- [x] "New task" abre `Dialog` com `Field`, `Input`, `Textarea`, `Select`, `RadioGroup`, `Checkbox`, `Switch` (mais `Input type="date"`); "Edit" abre o mesmo formulário preenchido. Verificado em `TaskForm.tsx`, nos testes e em capturas.
- [x] Validação — título vazio: `FieldError` visível, `aria-invalid="true"`, focus no input e diálogo aberto (testes e Chromium, nos dois temas e larguras).
- [x] Submissão válida — botão com `loading` (400 ms), diálogo fecha, linha na tabela, `Toast` de sucesso, focus de volta ao botão que abriu (teste de criação e de edição). Em Chromium, Esc devolve o focus a "New task".
- [x] "Delete" — `Dialog` de confirmação com `Button variant="danger"`; confirmar remove a linha e mostra `Toast` com "Undo", que repõe a tarefa na posição original (teste).
- [x] `Popover` de filtros por estado (teste: filtro reduz as linhas e volta à página 1); `Tooltip` no `IconButton` de ações e nos botões só com ícone do cabeçalho.
- [x] Cobertura da biblioteca — `coverage.test.ts` falha se uma exportação de `@up201905892/ui` não for importada; 15 exceções justificadas, e o teste também falha se uma exceção passar a ser usada. Lógica de extração das importações lida e não é trivial.
- [x] Regra "só com a biblioteca" — `pnpm lint` passa (inclui `no-restricted-syntax` de `apps/example/src`); CSS novo só com tokens (Stylelint passa).
- [x] G1 a G3 — sem pacotes novos, lint/typecheck/test verdes, sem alterações a ficheiros protegidos.

**Testes exigidos:** existem e não são triviais. `Tasks.test.tsx` (13): criar válida, título vazio (erro, `aria-invalid`, focus, diálogo aberto), editar, apagar e Undo, ordenar por data limite, mudar de página, filtro, Esc sem guardar, fluxo completo só com teclado (Tab, Enter, título, `Select` com setas e Enter, prioridade com setas, Espaço na checkbox, Enter, focus de volta a "New task"), axe na vista, com diálogo aberto e com o formulário em erro. `coverage.test.ts` (3).

**Verificação visual (Chromium/Playwright, build de produção servida localmente; feita neste relatório):**
- 320 e 1280 px, tema claro e escuro (via `prefers-color-scheme`): `scrollWidth` = `clientWidth` em todas as combinações (320/320 e 1280/1280) nas vistas Tasks, diálogo, diálogo com erro, popover de filtros e menu da linha. Fundo `rgb(248,250,252)` (claro) e `rgb(15,23,42)` (escuro), a partir de tokens.
- A 320 px o diálogo ocupa 16 a 304 px, sem corte; a tabela rola dentro do seu contentor (`role="region"`, `tabIndex=0`, focável por teclado), sem scroll da página; o menu da linha e o popover ficam dentro do ecrã.
- Capturas inspecionadas (tabela em claro e escuro, diálogo com erro em escuro, menu da linha em claro): texto legível, borda vermelha e mensagem de erro visíveis, focus visível, sem sobreposições. Sem erros na consola nem `pageerror`.
- Limitação: o contraste foi avaliado visualmente e pelo axe nos testes (jsdom não calcula contraste de forma fiável); o `pnpm test:a11y` (axe em Chromium) cobre as stories da biblioteca, não esta app.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Ficheiros temporários (script e capturas) foram removidos; nada ficou no repositório além dos registos.
- O diálogo do formulário não fecha ao clicar fora (decisão documentada pelo programador); Esc e "Cancel" fecham.

### DS-052 · Tokens de largura de borda e de anel de focus, e Stylelint sem exceção de `1px`/`2px` — Relatório 1 — 2026-11-10

- **Commit testado:** d00a7dc (registo 843a764; presente no histórico de `develop`, árvore limpa antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 90, icons 10, ui 1023, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 224 testes, Chromium + axe, incluindo `play`) | ✔ |
| Build | `pnpm build` (corrido antes dos testes) | ✔ |

**Critérios de aceitação:**
- [x] `border.json` com `border.width.1/2`, `focus.ring.width` (referência a `border.width.2`) e `focus.ring.offset` — lido o ficheiro; `dist/tokens.css` contém `--ds-border-width-1: 1px`, `--ds-border-width-2: 2px`, `--ds-focus-ring-width: 2px`, `--ds-focus-ring-offset: 2px`; chaves no objeto `tokens` cobertas por `tokens.test.ts`.
- [x] Testes de tokens da DS-004 continuam a passar — `pnpm test` em `packages/tokens` (90 testes).
- [x] CSS de `packages/ui/src` usa os tokens em border/outline — `grep` de `1px`/`2px` em `*.css` só devolve o `clip` de `VisuallyHidden` e da legenda da `Table`; Tabs: indicador `--ds-border-width-2`, offset `calc(-1 * var(--ds-focus-ring-offset))`, `forced-colors` com `--ds-border-width-2`.
- [x] Separadores de `DropdownMenu` e `Select` com `height: var(--ds-border-width-1)`; `clip` intacto.
- [x] Stylelint rejeita literais em `border*` (exceto o que já era `border-radius`, também coberto), `outline`, `outline-width`, `outline-offset`; comentário de `stylelint.config.js` e README (C3) sem a exceção `1px`/`2px`.
- [x] Verificação negativa — CSS passado por stdin ao Stylelint (sem ficheiros no repositório): `border: 1px ...`, `outline-offset: 2px`, `outline-width: 0.125rem` e `border-radius: 4px` falham com "Use a var(--ds-*) token"; `border-bottom: var(--ds-border-width-1) ...` não falha.
- [x] Nada muda visualmente — valores resolvidos iguais aos anteriores (tokens com 1px/2px/2px); `play` em browser real confirma 2px no anel e no indicador; Card/Switch tests ajustados e a passar.
- [x] Story `Borders` gerada a partir do objeto `tokens` (`tokensOf(t.border)`, `tokensOf(t.focus)`) em `Foundations/Scales`; passa no axe. A especificação diz "secção ou story `Borders`", cumprido.
- [x] Sobreposição com outras tarefas — DS-053 `Planeado`, sem trabalho em simultâneo.
- [x] G1 a G3 — sem dependências novas (`package.json` e `pnpm-lock.yaml` não alterados no commit).

**Testes exigidos:**
- [x] Tokens: `tokens.test.ts` confirma os quatro tokens em `dist/tokens.css`.
- [x] `css-tokens.test.ts` percorre todos os `.css` e falha em `border*` (exceto `border-radius`) e `outline*` com `px/rem/em`; não é trivial (a regra do Stylelint foi confirmada em separado).
- [x] A11y/play: `FocusRing` passou em Chromium com `button.focus()` (`outlineWidth === '2px'`), incluindo `FocusRing/DarkTheme` sem violações; `Tabs/Default` passou com `border-bottom-width` de `2px`. O `button.focus()` não falhou.

**Verificação visual (dois temas):** não foram feitas capturas (não foi possível escrever ficheiros temporários fora do repositório). A cobertura é indireta: `play` com `getComputedStyle` em browser real, axe nas stories `DarkTheme` e tokens independentes do tema.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- O programador referiu que o `pnpm lint` global falhava por `.qa045-tmp/`; neste ambiente não existe e o lint passa.
- Ficheiros temporários: nenhum criado no repositório nem em `/tmp`.

### DS-053 · Sombras semânticas por tema e Card: elevação no tema escuro e palavras longas — Relatório 1 — 2026-11-11

- **Commit testado:** 9de2315 (registo 2b34889; presentes no histórico de `develop`, árvore limpa antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1025, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 225 testes, Chromium + axe, incluindo `play` de `Card/LongWord`, `Card/InGrid`, `Card/DarkTheme` e `DarkTheme` dos overlays) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `shadow.strong.md|lg` — lido `shadow.json` e `dist/tokens.css` (`--ds-shadow-strong-md|lg`): mesma geometria de `md`/`lg`, preto a 0,5.
- [x] Tokens semânticos `shadow-raised|floating|modal` nos dois temas — lidos `light.json`/`dark.json` e `dist/themes.css`: claro `md, md, lg` (valores iguais aos atuais); escuro `strong.md, strong.md, strong.lg`; também no bloco `prefers-color-scheme`.
- [x] `color-border-raised` — claro `{color.white}` (igual a `color-bg-surface`), escuro `{color.neutral.700}` (igual a `color-border-default`); só referências a primitivos.
- [x] Card elevated e overlays — `Card.css` usa `--ds-shadow-raised` e `--ds-color-border-raised`; Tooltip, Popover, DropdownMenu e Select usam `floating`; Dialog e Toast usam `modal`; `grep -rnE "shadow-(sm|md|lg)" packages/ui/src --include=*.css` sem resultados.
- [x] `overflow-wrap: anywhere` e `min-width: 0` no `.ds-card` e nas cinco subpartes — lido `Card.css`; `Card/LongWord` e `Card/InGrid` (palavra de 200 caracteres dentro de `Grid`) passam em Chromium.
- [x] Testes de temas da DS-005 e pares de contraste — `pnpm test` em `packages/tokens` (92 testes) sem regressões.
- [x] G1 a G3 — sem alterações a `package.json` nem ao lockfile no commit.

**Testes exigidos:**
- [x] Tokens: `themes.test.ts` cobre existência nos dois temas, opacidade >= 0,5 no escuro, igualdade do claro a `md`/`lg` e `border-raised`; `tokens.test.ts` cobre `strong.md|lg`.
- [x] `shadow-tokens.css.test.ts` percorre todos os `.css` e falha com `--ds-shadow-sm|md|lg`; não trivial (afirma que há ficheiros e verifica cada um).
- [x] Stories `Card/LongWord`, `Card/InGrid` e `Card/DarkTheme` com `play` conforme a especificação; passam no `pnpm test:a11y` (225 testes, mais um que antes). Axe sem violações.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- `Theme.stories.tsx` (apps/docs) ainda usa `--ds-shadow-sm` diretamente; fora de `packages/ui`, portanto fora do critério (já assinalado pelo programador).
- Não foram feitas capturas visuais dos dois temas; a cobertura é `getComputedStyle` em browser real (`Card/DarkTheme`), valores gerados em `themes.css` e axe nas stories `DarkTheme`. Não foi feita prova negativa dos `play` (exigiria alterar código de produção).
- Ficheiros temporários: nenhum criado.

### DS-054 · `@storybook/test` nos `play` de interação das stories — Relatório 1 — 2026-11-11

- **Commits testados:** 05286f5 (implementação) e 89a0c98 (registo); presentes no histórico de `develop`, árvore limpa antes de começar
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1025, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 225 testes, Chromium + axe, `play` migrados incluídos) | ✔ |
| Build | `pnpm build` | ✔ |
| Grep | `grep -rnE "new KeyboardEvent\|dispatchEvent\(\|\.click\(\)" packages/ui/src --include=*.stories.tsx` | sem resultados |

**Critérios de aceitação:**
- [x] `@storybook/test` ^8.6.18 (mesma menor do Storybook) em devDependencies de `packages/ui` e `apps/docs` — lido o diff dos `package.json` e do lockfile.
- [x] Grep sem resultados; pesquisa mais larga (`dispatchEvent`, `.click(`, `setTimeout`) só encontra `wait`/`setTimeout` nos `play` de medição `Offset` (Tooltip, DropdownMenu, Select) e em `waitForToastsSettled`, e `userEvent.click` em `Button`.
- [x] `Table/SortKeyboardInteraction` — lido o `play`: `userEvent.tab()` até ao botão, `{Enter}` (asc), espaço (desc), `expect` de `aria-sort`, primeira célula ("Ada Lovelace") e focus no botão.
- [x] Stories de `Select`, `Tooltip`, `Popover`, `DropdownMenu`, `Dialog`, `Button/LoadingToggle`, `Toast/AfterLoading` — lido o diff do `Dialog` (Tab, Shift+Tab, Escape, regresso do focus ao trigger, mesmas verificações de antes, com `findByRole`/`waitFor`); as restantes passam no `test:a11y`; sem `setTimeout` de duração fixa nos `play` de interação.
- [x] `Pagination/KeyboardInteraction` — lido: `tab()` em ciclo (sem `focus()`), `{Enter}` até à página 5 com `aria-current` e `document.activeElement` verificados a cada passo; na última página `aria-disabled="true"`, sem `disabled`, mais um Enter não muda a página; passo extra Shift+Tab/Tab confirma que o botão continua na ordem de tabulação.
- [x] `DataTable/KeyboardInteraction` migrada (DS-035 `Concluído`).
- [x] `play` de medição mantidos; `Table/HorizontalScroll` continua no `postVisit` (não tocado).
- [x] `apps/docs/README.md` — secção "Interaction stories (`play`)" com a convenção e a divisão com o `postVisit`.
- [x] `pnpm test:a11y` passa (225 testes, código 0). O painel "Interactions" é alimentado pelo `userEvent`/`expect` instrumentados do `@storybook/test`, que as stories migradas importam; não foi aberto o Storybook interativamente.
- [x] G1 a G3 — única dependência nova é `@storybook/test`; nenhum componente alterado (só `*.stories.tsx`, `package.json`, lockfile e docs).

**Testes exigidos:**
- [x] Unitários Vitest inalterados e verdes (1025 em `ui`).
- [x] Prova negativa 1 executada pelo testador: com o `aria-sort` esperado trocado para `descending` em `Table/SortKeyboardInteraction`, `pnpm test:a11y` falhou (1 falhado, 224 passados) identificando `Components/Table › SortKeyboardInteraction`; revertido, árvore limpa. As provas 2 e 3 (alteram código de produção) não foram repetidas por regra do testador; ficam com o registo do programador.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- `Dialog/KeyboardInteraction` ainda usa `last.focus()` para posicionar o focus no último elemento antes de testar o wrap do Tab; já existia antes, não entra no grep e as teclas testadas são reais.
- `Table/SortKeyboardInteraction` tem uma asserção redundante de linhas, já assinalada pelo programador.
- Ficheiros temporários: nenhum criado.

### DS-056 · Button e IconButton: prop `focusableWhenDisabled` e Pagination a usá-la — Relatório 1 — 2026-11-12

- **Commit testado:** dd8c6ce (implementação; ef5e546 e 14bf3a8 são registo); presente no histórico de `develop`, sem alterações por guardar antes de começar
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Build | `pnpm build` (antes do typecheck) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1036, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 227 testes, axe e `play`, chromium) | ✔ |

**Critérios de aceitação:**
- [x] `focusableWhenDisabled?: boolean` (omissão `false`), sem efeito sem `disabled` — leitura de `Button.tsx` (`keepFocusable = disabled && focusableWhenDisabled`) e teste "has no effect without disabled" (sem `aria-disabled` nem `data-disabled`)
- [x] `<button>` nativo: sem `disabled`, com `aria-disabled="true"` e `data-disabled`, sem `tabindex`; `onClick` não chamado; sem envio por clique nem por Enter num `Input` do mesmo formulário — testes em `Button.focusable.test.tsx` (`blockClick` em captura)
- [x] `asChild` com `<a href>`: `aria-disabled`, `data-disabled`, sem `tabindex`, `fireEvent.click` devolve `false` (`defaultPrevented`) — teste e código
- [x] `loading` + `disabled` + prop continua focável (`disabled: nativeDisabled` é `false`); JSDoc de `loading` atualizado — teste e diff
- [x] Aspeto desativado inalterado: `Button.css` fora do diff do commit (`git show --stat`)
- [x] `IconButton` aceita e passa a prop (`ButtonProps` herdado; só JSDoc mudou); nome acessível obrigatório mantém-se (typecheck verde) — `IconButton.focusable.test.tsx`
- [x] JSDoc de `focusableWhenDisabled` explica quando usar (controlo que se desativa ao ser ativado, ex.: "seguinte" na última página) e que por omissão `disabled` tira o botão do Tab — leitura do diff
- [x] `Pagination.tsx` usa `disabled={!canPrevious}`/`disabled={!canNext}` + `focusableWhenDisabled`, sem `aria-disabled`, `data-disabled` nem bloqueio manuais; JSDoc refere a prop; HTML nos limites igual — diff e testes da DS-034 inalterados e verdes (stories da Pagination não alteradas)
- [x] Testes da DS-010, DS-011, DS-021 e DS-034 passam sem alteração (1036 testes verdes; o commit só acrescenta ficheiros de teste novos)
- [x] G1 a G3 e C1 a C5: sem dependências novas (nenhum `package.json` no diff); testes e stories nas pastas `Button` e `IconButton`

**Testes exigidos:**
- [x] Unitários e teclado (Tab chega ao botão, Enter e Espaço não chamam `onClick`, focus mantido ao passar a `disabled` com a prop, sem a prop o botão sai da ordem de Tab) — existem e verificam o comportamento pedido; não são triviais. O comportamento sem a prop é verificado pela ordem de Tab porque o jsdom não larga o `activeElement` (documentado no teste)
- [x] axe nos testes unitários e `pnpm test:a11y` sem violações
- [x] Stories `Button/FocusableWhenDisabled` (com descrição de quando usar) e `IconButton/FocusableWhenDisabled`; `DarkTheme` de ambos com exemplo da prop; `Pagination/FirstPage`, `LastPage` e `KeyboardInteraction` passam em `pnpm test:a11y`

**Casos limite verificados:** `disabled` sem a prop (comportamento antigo intacto), `loading` combinado, `asChild`, `type="submit"` em formulário, tema escuro (story `DarkTheme` com axe). O aspeto desativado reutiliza `[data-disabled]` sem CSS novo, logo o contraste é o já aprovado.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Ficheiros temporários: nenhum criado; `git status` só mostra os ficheiros de registo.

### DS-055 · GridItem: validação de `colSpan` e limite ao número de colunas — Relatório 1 — 2026-11-12

- **Commit testado:** b0e40b7 (implementação; 22272fb é registo); presente no histórico de `develop`; sem alterações por guardar antes de começar
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Build | `pnpm build` (antes do typecheck) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1046, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 228 testes, axe e `play`, chromium) | ✔ |

**Critérios de aceitação:**
- [x] Só inteiros ≥ 1: `Number.isInteger(colSpan) && colSpan >= 1`; `it.each` com `0`, `-1`, `1.5`, `NaN`, `Infinity` confirma ausência de `data-col-span` e de `--ds-grid-col-span` — código e testes
- [x] `console.warn` único por elemento com o valor (mensagem exata do plano), sem repetição em re-render; nada em produção (`vi.stubEnv`) nem com valores válidos. Mecanismo (`try { process.env.NODE_ENV === 'production' } catch`, só em `useEffect`) registado em `02-desenvolvimento.md`; `dist/index.js` e `dist/index.cjs` mantêm o literal `process.env.NODE_ENV` (substituível por bundlers), build ESM/CJS verde, sem acesso no render (SSR seguro) — leitura do diff e do `dist`
- [x] Contexto com `columns` numérico (`undefined` com `minColumnWidth`); `colSpan={5}` em `columns={3}` → `data-col-span="3"`; com `minColumnWidth` e fora do `Grid` mantém `5` — testes e código
- [x] JSDoc de `colSpan` descreve valores aceites e limite; nota sobre colunas implícitas removida — diff
- [x] G1 a G3 e C1 a C5: nenhum `package.json` no diff (sem dependências novas); testes e stories só na pasta `Grid`

**Testes exigidos:**
- [x] Unitários: todos os casos pedidos existem e verificam o comportamento (não triviais: atributo, custom property, contagem e texto do aviso, re-render); testes anteriores da DS-028 passam sem alteração
- [x] Acessibilidade: axe nos testes unitários e em `pnpm test:a11y` sem violações; a árvore de acessibilidade não muda (só atributos `data-*` e custom property)
- [x] Story `Grid/SpanClamped` (`columns={3}`, item `colSpan={5}`) com `play` que compara a largura do item com a largura de conteúdo do `Grid` e exige 3 valores em `gridTemplateColumns`; passa em `pnpm test:a11y` em Chromium

**Casos limite verificados:** `colSpan` ausente, `Infinity`, StrictMode/re-render sem aviso repetido, `asChild` (testes existentes), `Grid` aninhado (contexto do `Grid` mais próximo; `minColumnWidth` repõe `undefined`). Sem CSS novo, logo contraste e tema escuro inalterados.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Consistência do histórico da DS-055: o commit 139d6f1 (finalizador, DS-056) apanhou a linha `Em desenvolvimento` da DS-055; o histórico da tarefa em `01-planeamento.md` está coerente (Planeado → Em desenvolvimento → Pronto para teste → Em teste) e a tabela-índice mostrava `Pronto para teste` antes do teste.
- Ficheiros temporários: nenhum criado; `git status` só mostra os ficheiros de registo.

### DS-057 · Palavras longas no Accordion e no Dialog (`overflow-wrap`) — Relatório 1 — 2026-11-13

- **Commit testado:** 07b77fd (implementação; beb1f36 é registo); presente no histórico de `develop`; sem alterações por guardar antes de começar
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1048, docs 9, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (32 suites, 230 testes, axe e `play`, chromium) | ✔ |

**Critérios de aceitação:**
- [x] `Accordion.css`: `.ds-accordion__trigger-label` com `flex: 1 1 auto`, `min-width: 0`, `overflow-wrap: anywhere`; `.ds-accordion__content-inner` com `overflow-wrap: anywhere`; `.ds-accordion__icon` mantém `flex-shrink: 0` — diff e teste CSS
- [x] `Dialog.css`: título, descrição e corpo com `overflow-wrap: anywhere`; título com `min-width: 0` (o cabeçalho é `flex` em coluna) — diff e teste CSS
- [x] Texto normal inalterado: `overflow-wrap: anywhere` só quebra palavras que não cabem sozinhas; o diff só acrescenta linhas (12 no CSS), sem alterar outras propriedades
- [x] Stylelint verde (`pnpm lint`); o commit não toca em `.tsx` de componente nem em `package.json` (só `.css`, testes e stories)
- [x] Sobreposição com a DS-052: registada em `02-desenvolvimento.md` como inexistente
- [x] G1 a G3 e C1 a C5: sem dependências novas, commit Conventional com ID, nenhum ficheiro do João alterado; testes e stories só nas pastas `Accordion` e `Dialog`

**Testes exigidos:**
- [x] Unitários: um teste novo em `Accordion.css.test.ts` e outro em `Dialog.css.test.ts`, com regex ligada ao seletor correto (não triviais); os existentes passam
- [x] Acessibilidade: axe sem violações em `pnpm test:a11y`; teclado e árvore de acessibilidade inalterados (testes da DS-025 e da DS-031 verdes)
- [x] Stories `Accordion/LongWord` (240px, palavra de 200 caracteres) e `Dialog/LongWord` (`size="sm"`) com `play` que falha com overflow horizontal e com chevron/botão de fechar fora do retângulo; passam em Chromium; `DarkTheme` de ambos continua a passar

**Casos limite verificados:** `defaultOpen` do Dialog e painel aberto por omissão no Accordion; tema escuro (stories `DarkTheme`); sem props novas, logo modo controlado e `disabled` não mudam; sem cores novas, logo contraste inalterado.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas (não são falhas):**
- Prova negativa dos `play` (remover o CSS e ver a story falhar) não executada: exigiria alterar código de produção, o que o testador não faz.
- A `maxWidth: '240px'` da story `Accordion/LongWord` é um estilo inline de demonstração pedido pela especificação, fora do CSS do componente.
- Ficheiros temporários: nenhum criado; `git status` só mostra os ficheiros de registo.

### DS-042 · Página "Getting started" no Storybook — Relatório 1 — 2026-11-16

- **Commit testado:** b920cc7 (presente no histórico de `develop`); sem alterações por guardar antes de começar
- **Resultado:** Incompleto (sem veredicto). A verificação em browser da página MDX não foi executada por falta de permissão; a tarefa fica em `Em teste`.

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1048, docs 9, example 28) | ✔ |
| Acessibilidade (stories) | `pnpm test:a11y` (32 suites, 230 testes) | ✔ |
| Storybook estático | `pnpm build:docs` | ✔ |
| Página MDX no browser (axe, contraste dos blocos de código, títulos, tema claro e escuro) | servir `storybook-static` e abrir `getting-started--docs` com Playwright | NÃO EXECUTADO |

**Verificado sem browser:**
- [x] Página em inglês, secções pela ordem pedida, sem "TODO" nem "lorem" — leitura de `getting-started.mdx` e `grep`
- [x] `getting-started` primeiro em `storySort`; o ID `getting-started--docs` existe no `index.json` do build
- [x] Títulos: um `h1` e sete `h2` no MDX, sem saltos (a hierarquia renderizada não foi vista)
- [x] Ligações internas (Colors, Scales, Theme) apontam para IDs que existem no `index.json`; sem ligação para a página de acessibilidade, que não existe
- [x] Snippets em `snippets/*.tsx` importados com `?raw` e verificados por `pnpm typecheck`; `getting-started.test.ts` verde
- [x] Nomes de pacotes reais (`@up201905892/ui`, `@up201905892/icons`)

**Por verificar (bloqueado):**
- axe na página renderizada, nos dois temas
- contraste dos blocos de código (os `<Source dark>` forçam fundo escuro; falta ver o contraste com `data-theme="light"` e `"dark"`)
- renderização do exemplo `FirstButton` e hierarquia de títulos tal como o Storybook Docs a renderiza

**Comando bloqueado pelas permissões (não contornado):**
- Servir `apps/docs/storybook-static` em segundo plano (`http-server storybook-static -p 6008 -a 127.0.0.1 -s &`), necessário para abrir o Storybook estático num browser. O ambiente recusou-o ("This command can't be checked before it runs" e pedido de aprovação). `test-storybook` ignora páginas só de docs, por isso `pnpm test:a11y` não cobre esta página.
- Para desbloquear: o João autoriza servir a pasta em segundo plano (ou a serve ele), e o testador repete a verificação com Playwright e axe.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma encontrada até ao momento.

**Notas:** `apps/docs/storybook-static` foi gerado por `pnpm build:docs` e está no `.gitignore`; nenhum ficheiro temporário foi criado e nenhum processo ficou a correr.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — Relatório 1 — 2026-11-16

- **Commit testado:** 674e068 (presente no histórico de `develop`; `git status` limpo antes de começar; registo do programador em ddb2b20)
- **Resultado:** Incompleto (sem veredicto). A revisão visual do DataTable e a verificação manual só com teclado exigem servir o `storybook-static` em segundo plano, o que as permissões bloquearam; a tarefa fica em `Em teste`.

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1151 + 1 falha esperada (`expected fail`), docs 91, example 28) | ✔ |
| Acessibilidade (axe) | `pnpm test:a11y` (33 suites, 233 testes) | ✔ |
| Reflow a 320px | `pnpm test:a11y:reflow` (33 suites, 233 testes) | ✔ |
| Alturas e alvos | `pnpm test:a11y:sizes` (33 suites, 233 testes) | ✔ |
| Prova negativa das alturas | reduzir `min-height` do `Button` | NÃO EXECUTADO (exigiria alterar código de produção, o que o testador não faz; o programador regista a prova) |
| Revisão visual do DataTable (320px e 1280px, dois temas, pontos a a d) | Chromium com Playwright sobre `storybook-static` servido | NÃO EXECUTADO |
| Verificação manual só com teclado (Select, Dialog, DropdownMenu, Popover, Tooltip, DataTable, dois temas) | idem | NÃO EXECUTADO |
| Página "Accessibility/Conformance" aberta sem erros no browser | idem | NÃO EXECUTADO (só confirmada pelo build e por `accessibility.test.ts`) |

**Critérios de aceitação verificados (sem browser manual):**
- [x] Página de conformidade: `accessibility.mdx` lida; uma linha por export (teste `accessibility.test.ts` compara com `index.ts`, verde); colunas ARIA, APG, teclas, WCAG, verificação
- [x] Teclado: `keyboard-coverage.test.ts` verde e testes de teclado existentes lidos por amostragem (F8 no Toast, Escape no Tooltip); ver nota 1
- [x] `pnpm test:a11y` verde e `DarkTheme` em todos (teste de convenções verde)
- [x] Reflow: `pnpm test:a11y:reflow` verde, `reflowExceptions` vazio, `LongWord` de Card, Accordion e Dialog sem exceção
- [x] Movimento: `motion.test.ts` verde; `grep` de `animation`/`transition` em `packages/ui/src/**/*.css` lido, todas as regras em seletores `ds-`
- [x] Alturas: `pnpm test:a11y:sizes` verde; código de `checkSizes` lido (Button, IconButton com largura, Input, Select, Textarea, em sm/md/lg; falha se algum não for encontrado)
- [x] Alvos 24x24px: `checkTargets` lido, corre em todas as stories; exceções listadas e justificadas na página
- [x] Linhas de `Button`, `IconButton` e `Pagination` descrevem `focusableWhenDisabled`; as referências aos `play` com `userEvent` (DS-054) estão na página
- [x] Changeset `patch` presente (`.changeset/ds-040-sort-button-target.md`); sem dependências novas
- [ ] Revisão visual do DataTable (a) a (d) em browser: NÃO VERIFICADO, bloqueado. Só há a parte automatizada (`checkDataTable`, axe nos dois temas, `play` de `LiveSummary`, que passou)
- [ ] Prova negativa e verificação manual só com teclado: NÃO VERIFICADO, bloqueado ou fora do que o testador pode fazer

**Comando bloqueado pelas permissões (não contornado):**
- `pnpm exec http-server storybook-static -p 6010 -a 127.0.0.1 -s &` (em `apps/docs`), para servir o Storybook estático em segundo plano. O ambiente recusou-o ("This command can't be checked before it runs"). Os scripts `pnpm test:a11y*` servem o Storybook por si e funcionaram, mas não permitem inspeção manual nem capturas.
- Para desbloquear: o João autoriza servir a pasta em segundo plano (ou a serve ele), e o testador repete a revisão visual e a verificação por teclado.

**Notas (não são falhas):**
1. `keyboard-coverage.test.ts` só confirma por expressão regular que as teclas aparecem em algum teste do componente (por exemplo, o espaço é qualquer `' '`); é uma rede de segurança fraca. Não encontrei lacunas por leitura de amostras.
2. A página diz "checked with the keyboard" para o focus do DataTable; é a verificação automatizada por Tab no test runner, não manual (a página tem a ressalva final).
3. O botão de ordenação passou a 24px, pelo que a linha de cabeçalho das tabelas ordenáveis pode ficar mais alta (a ver na revisão visual).
4. Ficheiros temporários: nenhum criado; nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma encontrada até ao momento.

### DS-058 · Páginas de fundações no Storybook: sombras semânticas e larguras de borda por token — Relatório 1 — 2026-11-17

- **Commit testado:** 8bb9445 (registo do programador em e9819ad; ambos no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1151 + 1 falha esperada, docs 91, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (33 suites, 233 testes, inclui os `play` novos de `Theme/DarkTheme` e `Scales/Shadows`) | ✔ |
| Build | `pnpm build` | ✔ |

**Critérios de aceitação:**
- [x] `Theme.stories.tsx`: leitura do diff; superfície com `var(--ds-shadow-raised)` e `var(--ds-border-width-1) solid var(--ds-color-border-default)`
- [x] `Colors.stories.tsx` e `Scales.stories.tsx`: diff mostra `1px`/`2px` trocados por `var(--ds-border-width-1|2)`; `packages/tokens/dist/tokens.css` define 1px e 2px, por isso sem mudança visual
- [x] `grep -rnE "\-\-ds-shadow-(sm|md|lg)\b|'[0-9]+px solid|\"[0-9]+px solid" apps/docs/src` sem resultados (executado)
- [x] Secção "Semantic shadows": um painel por tema com `data-theme`, lista gerada de `themes[theme].shadow` via `flatten`; nomes `--ds-shadow-raised|floating|modal` conferem com `dist/themes.css` (valores diferentes entre light e dark); linha com variável, valor e amostra sobre `--ds-color-bg-surface`
- [x] Parágrafo em inglês nas primitivas a dizer que os componentes usam as semânticas e que as primitivas não se usam diretamente
- [x] Nenhuma alteração em `packages/` (`git diff --stat 8bb9445~1 e9819ad`: só 3 stories e 2 ficheiros de workflow)
- [x] G1 a G3: sem alterações de `package.json` nem do lockfile no diff

**Testes exigidos:**
- [x] Axe em todas as stories de `Foundations/*`, incluindo `DarkTheme` e `Shadows` com os dois painéis (233/233 verde)
- [x] `play` de `DarkTheme`: box-shadow calculado diferente de `none`, igual a `--ds-shadow-raised` (normalizado) e diferente da primeira primitiva; não trivial. Verde em browser real no test runner
- [x] `play` de `Shadows`: 3 amostras por painel; `raised` do painel dark diferente do light. Verde
- [ ] Prova negativa (repor `--ds-shadow-sm`): NÃO REPETIDA por mim, exigiria alterar código; aceito o registo do programador (falha em `DarkTheme › play-test` com o valor esperado), coerente com a lógica do `play` lida no diff

**Notas (não são falhas):**
1. Não fiz inspeção visual manual num browser (servir o Storybook em segundo plano não é permitido neste modo); a cobertura é o axe (contraste em ambos os painéis) e os `play` em browser real.
2. Nos tokens atuais `raised` e `floating` têm o mesmo valor em cada tema; a story mostra-os corretamente, sem impacto na tarefa.
3. Ficheiros temporários: nenhum; nenhum processo ficou a correr. `git status` só com as edições de workflow.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — Relatório 2 — 2026-11-20

- **Commit testado:** 674e068 (confirmado no histórico de `develop` com `git merge-base --is-ancestor`; `git status` só com edições de workflow do planeador em `01-planeamento.md`, nenhum ficheiro de código por guardar)
- **Resultado:** Incompleto (sem veredicto). Retoma desbloqueada pelo João (aprovacoes.md, 2026-11-20): só se repetia a verificação em browser. Continua impossível servir o `storybook-static` em segundo plano, agora por outra razão; a tarefa fica em `Em teste`.

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Build dos pacotes (necessário ao Storybook) | `pnpm build` | ✔ |
| Build do Storybook | `pnpm -C <raiz> --filter docs build-storybook` | ✔ (1.ª tentativa falhou por falta do `dist` do `ui`; depois do `pnpm build` passou) |
| Servir `storybook-static` em segundo plano | Bash com `run_in_background: true` | NÃO EXECUTADO (ver bloqueio) |
| Revisão visual do DataTable (320px e 1280px, dois temas, pontos a a d) | Chromium com Playwright sobre o servidor | NÃO EXECUTADO |
| Verificação manual só com teclado (Select, Dialog, DropdownMenu, Popover, Tooltip, DataTable, dois temas) | idem | NÃO EXECUTADO |
| Página "Accessibility/Conformance" aberta sem erros no browser | idem | NÃO EXECUTADO |
| Verificações automáticas (lint, typecheck, test, test:a11y, reflow, sizes) | Não repetidas, por indicação do João (verdes no relatório 1) | n/a |

**Comando bloqueado (não contornado):**
- Ferramenta Bash com o comando `pnpm -C /home/runner/work/DesignSystem/DesignSystem --filter docs exec http-server storybook-static -p 6010 -a 127.0.0.1 -s` e `run_in_background: true`.
- Mensagem de erro: `InputValidationError: Bash failed due to the following issue: An unexpected parameter run_in_background was provided`.
- Causa: a ferramenta Bash disponível ao testador nesta sessão não tem o parâmetro `run_in_background`, apesar de `.claude/agents/testador.md` o prescrever. Não usei `&`, `nohup`, `;`, `&&` nem `|`, nem um script de Playwright que sirva a pasta por si, porque seria contornar a restrição.
- Nota: `--filter ./apps/docs` não funciona quando o diretório de trabalho é `docs/workflow` (o caminho resolve-se a partir do cwd); usei `--filter docs` com `-C` na raiz.
- Para desbloquear: ou a ferramenta Bash do testador passa a aceitar `run_in_background` (configuração em `.claude/`, só do João), ou o João autoriza expressamente que o testador use um único script Playwright que sirva `apps/docs/storybook-static` no próprio processo e termine no fim.

**Critérios de aceitação:** sem alterações face ao relatório 1. Continuam por verificar, só por falta de browser: revisão visual do DataTable (a) a (d), verificação manual só com teclado e abertura da página de conformidade.

**Notas:** `apps/docs/storybook-static` foi gerado (está no `.gitignore`); nenhum ficheiro temporário foi criado no repositório e nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma encontrada.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

### DS-060 · Build tree-shakeable de `@up201905892/ui` — Relatório 1 — 2026-11-20

- **Commit testado:** 616f722 (no histórico de `develop`, seguido de dae9490 só com registo de workflow; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Testes | `pnpm test` | ✔ (ui 1158 em 71 ficheiros, docs 91, example 28; tokens e icons sem falhas) |
| Acessibilidade | `pnpm test:a11y` | ✔ (233 testes, 33 suites, sem violações) |
| Build | `pnpm build` | ✔ (`dist/index.js`, `.cjs`, `.d.ts`, `.d.cts`; sem chunks novos) |
| Medição | `pnpm size` | ✔ saída 0; nenhum limite excedido |

**Critérios de aceitação:**
- [x] Abordagem e alternativas descartadas descritas em `02-desenvolvimento.md` (plugin esbuild `pure-component-calls`; 4 alternativas com resultado). Lido o `tsup.config.ts`: coerente com a descrição.
- [x] API pública inalterada: `package.json` não consta do commit (`git show --stat`); `exports.test.ts` fixa a lista de 74 exports; `require` e `import()` de `@up201905892/ui` a partir de `apps/docs` devolvem 74 chaves cada; os quatro ficheiros `dist/index.*` existem.
- [x] `displayName`: `exports.test.ts` (sobre `src`) e teste sobre `dist/index.js` verificam `displayName` igual ao nome exportado. Os componentes que são funções simples (Dialog, Popover, etc.) usam o nome da função, como antes da tarefa (nunca tiveram `displayName`); aceite.
- [x] Caso de `Button` passou de `it.fails` a `it`, passa, comentário "KNOWN FAILURE" removido (lido o ficheiro).
- [x] Casos de `Stack` e `Badge` com `it` e a passar (ver desvio abaixo).
- [x] ESM e CJS carregam a partir de `apps/docs` (comandos do critério, saída 0); `package-metadata.test.ts` verde dentro de `pnpm test`.
- [x] Medição informativa colada em `02-desenvolvimento.md`; reproduzi `pnpm size`: valores idênticos (ex.: Button 979 B, DataTable 3,38 kB, biblioteca inteira 9,3 kB, `styles.css` 8,66 kB). Nenhum export acima de 5 kB. `.size-limit.mjs` não consta do commit.
- [x] Sem alterações fora de `packages/ui` (e `.changeset`); testes de `apps/docs` e `apps/example` passam.
- [x] Changeset `patch` para `@up201905892/ui` (`.changeset/ds-060-tree-shakeable-build.md`).
- [x] G1 a G3: sem dependências novas (`esbuild` já era devDependency, usado como tipo).

**Desvio assinalado pelo programador (Stack/Badge e `@radix-ui/`) — conclusão: aceitável.**
- `Stack.tsx` e `Badge.tsx` têm a prop `asChild` e `const Comp = asChild ? Slot : …`, logo importam `Slot` de `@radix-ui/react-slot`. Remover isso violaria a convenção do projeto (API com `asChild`) e o comportamento já testado. O critério, tal como escrito, é inatingível para estes dois componentes; a sua intenção (não arrastar código não relacionado, como Dialog e Button) mantém-se.
- O teste adaptado `/@radix-ui\/(?!react-slot")/` continua a falhar se aparecer qualquer outro pacote Radix, e as asserções `ds-button` e `ds-dialog` mantêm-se. O custo real é nulo: o Slot é externo e pesa 381 B (Stack) e 358 B (Badge) no `size-limit`.
- Nota sobre o plugin do teste `side-effect-free-externals` (marca `@radix-ui/*` e `@up201905892/icons` como `sideEffects: false`): é válido porque `@radix-ui/react-dialog` e `@radix-ui/react-slot` declaram `"sideEffects": false` (confirmado nos `package.json`), tal como um bundler de consumidor trata esses pacotes.

**Verificações adicionais minhas:**
- `grep` no `dist/index.cjs`: 0 atribuições `Nome.displayName =` de topo e 230 anotações `PURE`; o teste da DS-060 só cobria o `dist/index.js`, mas o CJS está igualmente limpo.
- Teste de tree-shaking com guarda contra regressão silenciosa do plugin (a regex do plugin falharia em silêncio se uma fonte mudasse de forma): o caso "no top-level displayName left in dist/index.js" cobre-o.

**Limitações (não são falhas):**
1. Prova negativa (repor um `displayName` de topo num componente) NÃO repetida por mim, exigiria alterar código de produção; aceito o registo do programador, coerente com o teste que a deteta.
2. Não abri o Storybook no browser: a tarefa não altera comportamento nem stories; `pnpm test:a11y` (que corre sobre o Storybook construído) passou integralmente.
3. A regex do plugin é frágil face a novos padrões de declaração (ex.: `forwardRef` partido por comentário), mas a falha seria detetada pelo teste acima. Sugestão para o planeador: nenhuma.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

### DS-059 · Helper de axe: causa e estabilização do teste intermitente "fails for an img without alt" — Relatório 1 — 2026-11-20

- **Commit testado:** 895d6ac (presente no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui 1161, tokens 92, icons 10, docs 91, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (33 suites, 233 testes); o helper não é usado aí | ✔ |
| Build | `pnpm build` | ✔ |
| Repetição isolada | 30 × `pnpm --filter @up201905892/ui exec vitest run test/a11y.test.tsx` | 0 falhas em 30 |
| Repetição da suite | 5 × `pnpm --filter @up201905892/ui test` | 0 falhas em 5 |

**Critérios de aceitação:**
- [x] Reprodução medida: comandos documentados em `02-desenvolvimento.md`, sem ficheiros de script no repositório; contagens antes (0/100 isolado, 0/20 suite) e depois (0/100, 0/20) registadas. Observação: como o incidente nunca foi reproduzido, as contagens "antes" e "depois" são iguais e não provam eficácia; o critério pede apenas o registo e está cumprido.
- [x] Causa registada com prova para as hipóteses (a) a (e), cada uma marcada como confirmada ou descartada com motivo: (a) confirmada como defeito (rejeição "Axe is already running", não falso verde) mas sem explicar o incidente; (b) descartada neste ficheiro (jsdom isolado por ficheiro, 71 ambientes para 71 ficheiros) e risco real medido noutros (`aria-hidden`/`inert`/`display: none` dá `inapplicable`); (c) descartada (300 execuções, 300 em `violations`); (d) versões do lockfile registadas; (e) descartada (~1 s contra limite de 5 s; um tempo limite não daria passe). Não repeti as sondas de (b) e (c); confiei na descrição, coerente com o código e com 120+30 execuções verdes.
- [x] Correção aplicada à causa: 0 falhas nas 100 + 20 execuções do programador e nas 30 + 5 deste relatório. Ver o critério seguinte: a causa não foi encontrada, logo aplica-se a mitigação.
- [x] Causa não encontrada, mitigação permitida: o critério prevê expressamente este caso ("se a causa não for encontrada depois das cinco hipóteses") e cita a serialização das chamadas ao axe como exemplo aceite. A serialização (fila de promessas em `packages/ui/test/a11y.ts`) está descrita como mitigação no JSDoc, com remissão para o registo. Não há `retry`, `skip`/`todo`, teste apagado nem aumento de tempos limite (confirmado no diff). O caso está em "Decisões para o João" na entrada de `02-desenvolvimento.md`. Avaliação: a tarefa não exige a causa quando as cinco hipóteses foram esgotadas e documentadas; exige honestidade sobre ela, o que o registo e o JSDoc cumprem. A mitigação não é uma correção provada: o incidente de 2026-11-06 continua sem explicação e deve ficar em observação (ver nota abaixo).
- [x] Casos negativos: `a11y.test.tsx` tem 5 casos (positivo mantido, `image-alt`, `button-name`, `label`, chamadas sobrepostas); cada negativo verifica o id da regra com `rejects.toThrow(/id/)`. Lido o código e as 30 execuções passam. Nota menor: `/label/` é uma regex larga (também casaria com texto de ajuda de outra regra), mas o markup do caso só pode produzir a regra `label`; não reprovo por isto.
- [x] Assinatura `expectNoA11yViolations(container: Element): Promise<void>` inalterada (lida); o diff do commit toca só em `a11y.ts` e `a11y.test.tsx` (mais registos), logo nenhum teste de componente foi alterado.
- [x] Nenhum ficheiro em `.github/` alterado (`git show --stat 895d6ac`).
- [x] G1 a G3: sem dependências novas nem alteração de lockfile no commit, sem changeset, commit em inglês com o ID.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma.

**Notas para o João / planeador:**
1. A causa do incidente de 2026-11-06 continua desconhecida; a aprovação assenta na cláusula de mitigação da especificação, não numa causa provada. Convém manter o caso em observação: se o falso verde voltar, o primeiro passo é registar o resultado completo do axe (`violations`, `incomplete`, `inapplicable`) no momento da falha.
2. A sugestão do programador (helper a avisar quando o `container` ou um ascendente é `aria-hidden`/`inert`/`display: none`, falso verde medido) é válida e merece tarefa própria, a propor pelo planeador.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — Relatório 3 — 2026-11-26

- **Commit testado:** 674e068 (presente no histórico de `develop`, confirmado com `git log --grep=DS-040`; `git status --short` só com ` M docs/workflow/01-planeamento.md`, edição de workflow do planeador, nenhum ficheiro de código por guardar)
- **Resultado:** Incompleto (sem veredicto). Retoma desbloqueada pelo João (aprovacoes.md, 2026-11-26, Desbloquear): só se repetia a verificação em browser, com um script node que serve o `storybook-static` no próprio processo. O script não pôde ser criado fora do repositório (ver bloqueio); a tarefa fica em `Em teste`.

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Build dos pacotes | `pnpm -C <raiz> build` | ✔ |
| Build do Storybook | `pnpm -C <raiz> --filter docs build-storybook` | ✔ (`--filter ./apps/docs` não corresponde a nenhum projeto quando o cwd é `docs/workflow`; usado `--filter docs`) |
| Script Node (servidor in-process + Playwright) | escrito para `/tmp/ds040-qa/run.mjs` | NÃO EXECUTADO (ver bloqueio) |
| Revisão visual do DataTable (320px e 1280px, dois temas, pontos a a d) | Chromium com Playwright | NÃO EXECUTADO |
| Verificação manual só com teclado (Select, Dialog, DropdownMenu, Popover, Tooltip, DataTable, dois temas) | idem | NÃO EXECUTADO |
| Página "Accessibility/Conformance" aberta sem erros no browser | idem | NÃO EXECUTADO |
| Verificações automáticas (lint, typecheck, test, test:a11y, reflow, sizes) | Não repetidas, por indicação do João (verdes no relatório 1) | n/a |

**Comandos bloqueados (não contornados):**
- Ferramenta Write em `/tmp/ds040-qa/run.mjs`. Mensagem: `Claude requested permissions to write to /tmp/ds040-qa/run.mjs, but you haven't granted it yet.`
- Ferramenta Bash `mkdir -p /tmp/ds040-qa/shots`. Mensagem: `mkdir in '/tmp/ds040-qa/shots' needs approval. The path is outside the working directories for this session ('/home/runner/work/DesignSystem/DesignSystem'). Allowing runs the command as written.`
- Ferramenta Bash `ls -d /home/runner/work/_temp`. Mensagem: `ls in '/home/runner/work/_temp' was blocked. For security, Claude Code may only list files in the allowed working directories for this session: '/home/runner/work/DesignSystem/DesignSystem'.`
- Nota: `$RUNNER_TEMP` não pôde ser lido (`A variable in this command can't be checked before it runs`); alguns comandos git simples (`git -C <raiz> status`, `merge-base`) também pediram aprovação, mas as formas sem `-C` passaram.
- Causa: nesta sessão o único diretório de trabalho permitido é a raiz do repositório; não há pasta temporária fora dela onde escrever o script ou as capturas. As regras do testador proíbem deixar ficheiros temporários no repositório, por isso não escrevi o script lá dentro (seria contornar a restrição). Não tentei outros caminhos fora do repositório.
- Para desbloquear (decisão do João): ou a sessão passa a permitir escrita numa pasta temporária fora do repositório (por exemplo `/tmp/ds040-qa`, ou o `$RUNNER_TEMP` do CI) em `.claude/settings.json`, ou o João autoriza expressamente que o script e as capturas fiquem numa pasta do repositório ignorada pelo git (por exemplo `apps/docs/.qa-tmp/`, que o testador apaga no fim), ou corre ele a verificação.
- O script estava desenhado e pronto: servidor `node:http` com guarda contra path traversal, Chromium com Playwright (carregado por `createRequire` de `apps/docs/package.json`), 6 stories do DataTable (`default`, `empty`, `no-pagination`, `keyboard-interaction`, `live-summary`, `dark-theme`) × dois temas (`globals=theme:dark`) × 320px e 1280px, com sobreposição/limites do rodapé (a), `aria-live` antes e depois de Next page por Tab+Enter e Space (b), `:focus-visible` e outline nos cabeçalhos e botões da paginação (c), contraste calculado com fundo efetivo (d), teclado manual de Select, Dialog, DropdownMenu, Popover, Tooltip e DataTable, axe com `axe-playwright` e leitura da página de conformidade nos dois temas; servidor fechado num `finally`.

**Critérios de aceitação:** sem alterações face aos relatórios 1 e 2. Continuam por verificar, só por falta de local para o script: revisão visual do DataTable (a) a (d), verificação manual só com teclado e abertura da página de conformidade.

**Notas:** `apps/docs/storybook-static` foi regenerado (está no `.gitignore`); nenhum ficheiro temporário foi criado no repositório e nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

**Falhas:** nenhuma encontrada.

### DS-038 · Limite de tamanho de bundle (< 5 kB gzip por componente) — Relatório 1 — 2026-11-26

- **Commit testado:** 70719b2 (HEAD de `develop`, confirmado com `git log`; código de produção medido e testado = 7fb6f17, o commit de 70719b2 só toca em documentação). `git status --short` no início só mostrava um relatório por guardar em `docs/workflow/03-testing.md` (DS-040, relatório 3, do testador); nenhum ficheiro de código por guardar. Não mudei de branch.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (eslint + stylelint + prettier) | ✔ |
| Tipos | `pnpm typecheck` (5 projetos) | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1161 em 71 ficheiros, docs 91, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (233 testes, 33 suites, sem violações) | ✔ |
| Build | `pnpm build` | ✔ |
| Tamanhos | `pnpm size` depois do build | ✔ (código 0) |
| Prova negativa | `COMPONENT_LIMIT` temporariamente `'100 B'` em `packages/ui/scripts/size-entries.mjs` | ✔ (`pnpm size` saiu com código 1, "Package size limit has exceeded by …" em todos os 70 exports; `styles.css` continuou a passar). Reposto a `'5 kB'`; `git status` sem diferenças em ficheiros de código |

**Critérios de aceitação:**
- [x] `size-limit` com `@size-limit/preset-small-lib` em `packages/ui` e `pnpm size` na raiz, com código ≠ 0 se um limite for ultrapassado: `packages/ui/package.json` (`size-limit` e preset ^14.3.0, script `size`), `package.json` raiz (`pnpm --filter @up201905892/ui size`); código 0 com os limites reais e código 1 com `100 B` (prova negativa acima).
- [x] Uma entrada por export com 5 kB gzip e externos (`react`, `react-dom`, `react/jsx-runtime`, `@radix-ui/*`, `@up201905892/icons`): `pnpm size` lista 70 entradas, todas "Size limit: 5 kB"; o maior é `DataTable` 3,38 kB, seguem-se `ToastProvider` 1,89, `Pagination` 1,86, `PopoverContent` 1,49, `Alert` 1,31, `DialogContent` 1,29; método explicado na secção "Bundle size" de `packages/ui/README.md`.
- [x] Lista gerada de `src/index.ts` e validada por teste: `scripts/size-entries.mjs` + `.size-limit.mjs`; `size-limit.test.ts` compara as entradas com `Object.keys` do módulo real e testa o parser com `export type` e listas multilinha (não trivial: falha se faltar um export).
- [x] `dist/styles.css` com 15 kB gzip (mede 8,66 kB, passa) e entrada informativa sem limite para a biblioteca inteira (9,3 kB): saída do `pnpm size` e teste "measures styles.css (15 kB) and the whole library (no limit)".
- [x] Tree-shaking: `import { Button }` sem `@radix-ui/react-dialog` nem `ds-dialog`: teste `size-limit.test.ts` com esbuild em memória (verde); `Stack` e `Badge` também verdes. Sobre o desvio assinalado na DS-060 (Slot de `@radix-ui/react-slot` permanece em `Stack`/`Badge`, porque usam `asChild`): aceite, pois o critério desta tarefa só exige `Button`, sem `react-dialog` nem `ds-dialog`, e o teste exige que nenhum outro pacote Radix apareça.
- [x] Medição depois de DS-051 a DS-057: `git log --oneline -E --grep=DS-05[1-7]` devolve commits de código das sete tarefas (1983c2a, d00a7dc, 9de2315, 05286f5, b0e40b7, dd8c6ce, 07b77fd); a tabela com o commit medido (7fb6f17) está em `02-desenvolvimento.md`, iteração 2, e coincide com a minha execução (mesmos valores, p. ex. Button 979 B, DataTable 3,38 kB).
- [x] Medição final depois da DS-060: `git log --grep=DS-060` devolve 616f722 `feat(ui): DS-060 make the ui build tree-shakeable` (DS-060 `Concluído`, aca606e); `grep -c "it.fails" size-limit.test.ts` = 0 e os três casos de tree-shaking correm com `it` e passam.
- [x] Limite não aumentado / "Decisões para o João": nenhum export passa 5 kB, o limite é `'5 kB'` (constante verificada por teste e reposta após a prova negativa); sem necessidade de decisão por tamanho.
- [x] G1 a G3: dependências novas só `size-limit`, `@size-limit/preset-small-lib` e `esbuild` (devDependencies, registadas na iteração 1); lockfile consistente (`pnpm lint`, build e testes executam); commit `feat(ui): DS-038 …` em inglês com o ID. Não verifiquei por diff os ficheiros do João, mas o registo (`02-desenvolvimento.md`) lista só ficheiros de `packages/ui`, raiz e `docs/workflow`.

**Testes exigidos:**
- [x] Unitário que compara os exports com as entradas do `size-limit`: existe, compara com `Object.keys(library)` e não é trivial.
- [x] Teste de tree-shaking (esbuild em memória, verificação por texto): existe para Button, Stack e Badge, mais o teste de ausência de `displayName` de topo em `dist/index.js` e o de nomes/`displayName` exportados.
- [x] Verificação manual `pnpm build && pnpm size` com código 0 e prova de `100 B` falhar sem commitar: feitas acima.
- Acessibilidade e Visual/Storybook: não aplicável (sem componente nem story nova); `pnpm test:a11y` corrido mesmo assim, verde.

**Casos limite e notas:**
- Os testes de tree-shaking marcam como `sideEffects: false` os externos `@radix-ui/*` e `@up201905892/icons` para simular um bundler de consumidor; é coerente com o que esses pacotes declaram, mas depende de o consumidor usar um bundler com tree-shaking (a DS-039 valida com um projeto consumidor).
- O passo `pnpm size` já está em `.github/workflows/ci.yml` (linha 61, `pnpm run --if-present size`).
- Não foi necessária verificação em browser (sem componente nem página nova). Nenhum ficheiro temporário foi deixado e nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

**Falhas encontradas:** nenhuma.

### DS-039 · Verificação do pacote: `pnpm pack`, publint e projeto consumidor — Relatório 1 — 2026-11-26

- **Commit testado:** 2dbde8c (HEAD de `develop`, confirmado com `git log`; código de produção = f223b83, o commit 2dbde8c só toca em documentação). `git status --short` no início sem alterações; não mudei de branch.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` (5 projetos) | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1161, docs 91, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (233 testes, 33 suites, sem violações) | ✔ |
| Build | `pnpm build` | ✔ |
| Verificação do pacote | `pnpm verify:package` (build, pack, publint, attw, consumidor): terminou com "verify:package passed", código 0 | ✔ |
| Prova negativa | remover `"./styles.css"` de `exports` em `packages/ui/package.json` e correr `node scripts/verify-package.mjs --skip-build` | ✔ (código 1: testes 4 (CJS) e 8 (ESM) falham com `ERR_PACKAGE_PATH_NOT_EXPORTED`; "verify:package failed (1): tests/consumer checks"). Ficheiro reposto à mão; `git status` sem diferenças em código |

**Critérios de aceitação:**
- [x] Script `pnpm verify:package` na raiz: `scripts/verify-package.mjs` faz o build, `pnpm pack` dos três pacotes para `os.tmpdir()` (fora do repositório, apagada no `finally`; o `git status` depois da execução só mostrava o meu ficheiro de workflow), publint e attw sobre cada `.tgz`, instala os tarballs no consumidor e corre-o; só sai com 0 se `failures` estiver vazio. Verificado com a execução completa (0) e a prova negativa (1).
- [x] `publint` sem erros e `attw` sem problemas: "All good!" e "No problems found" nos três pacotes; tabelas com verde em node16 (CJS), node16 (ESM) e bundler (node10 ignorado pelo perfil, como a especificação não o exige). O publint corre com `--level warning --strict` (mais exigente do que o pedido). As entradas `*.css` são excluídas do `attw` (sem JS nem tipos); a sua resolução é verificada pelos testes (d).
- [x] Conteúdo dos tarballs: a listagem do `pnpm pack` mostra só `dist/`, `package.json`, `README.md`, `LICENSE` (+ `LICENSE-LUCIDE` no icons) em tokens (9 ficheiros), icons (10) e ui (10); o script verifica com `tar -tzf` que nada fora disso nem `.test.`/`.stories.`/`src/` está no tarball e que nenhuma `package.json` tem `workspace:` ("ok ... no workspace:" nos três). Limitação: não consegui eu próprio correr `tar -tzf` sobre um tarball porque a sessão recusou comandos sobre `/tmp`; baseei-me na listagem do `pnpm pack` e na verificação do script (código lido, lógica correta). Condição `source` do icons (pedida pelo João): o script falha se um alvo de `main`/`module`/`types`/`exports` não estiver no tarball; passou, logo o `source` foi retirado do `package.json` publicado (`publishConfig.exports`).
- [x] Consumidor em `tests/consumer/` fora do workspace (`pnpm-workspace.yaml` só inclui `packages/*` e `apps/*`; tem `package.json` próprio): (a) `import` e `require` de ui, icons e tokens (testes 1, 2, 5, 6); (b) `tsc --noEmit` strict (`strict: true`, `skipLibCheck: false`) sobre `usage.tsx` com `Button`, `DataTable<User>`, `CheckIcon` e `tokens`, com dois `@ts-expect-error` que provam que a tipagem rejeita linhas erradas e `getRowId` em falta (passou); (c) `renderToString(<Button>OK</Button>)` com `window` e `document` indefinidos e `class` com `ds-button` (testes 3 e 7, não triviais); (d) `styles.css` resolve e contém `--ds-color-bg-canvas` (testes 4 e 8, e a prova negativa mostra que falham quando a entrada falta). 9 de 9 testes verdes em Node 22.
- [x] Nenhum `pnpm publish`: `grep publish` em `scripts/verify-package.mjs` e `package.json` só encontra um comentário a dizer que nunca publica; eu também não corri nenhum.
- [x] G1 a G3: dependências novas só `publint` e `@arethetypeswrong/cli` (devDependencies da raiz, `package.json` e lockfile no commit); lint, build e testes executam com o lockfile; commit `feat(ui): DS-039 …` em inglês, com o ID. Changeset `patch` para tokens e icons (alteram `exports`).

**Testes exigidos:**
- [x] Verificações (a) a (d) como testes automatizados em `tests/consumer/`, corridos pelo `verify:package`: existem (`esm.test.mjs` 5, `cjs.test.cjs` 4, `usage.tsx`) e não são triviais.
- [x] Verificação manual: `pnpm verify:package` com código 0; prova negativa do `styles.css` com falha e código 1 (não commitada, reposta). Listagem de conteúdo: ver nota acima sobre `tar -tf`.
- Acessibilidade e Visual/Storybook: não aplicável (`pnpm test:a11y` corrido mesmo assim, verde).

**Casos limite e notas:**
- A prova negativa foi feita com `--skip-build`, como indicado pelo programador; sem essa opção o build do `apps/example` falharia primeiro (importa `styles.css`), o que também é falha.
- O `npm install` do consumidor precisa de rede; correu bem. A dependência de `@up201905892/icons` do ui é resolvida por `overrides` para o tarball local, porque o pacote ainda não está no registo.
- Resíduo fora do repositório: criei `/tmp/qa-ds039/` (um `pnpm pack` do ui) e a sessão recusou apagá-lo (`rm` fora dos diretórios de trabalho precisa de aprovação). É lixo inofensivo em `/tmp`; nenhum ficheiro temporário ficou no repositório e nenhum processo ficou a correr.
- Não foi necessária verificação em browser.

**Testes adicionados pelo testador:** nenhum.

**Falhas encontradas:** nenhuma.

### DS-062 · Helper de axe: falhar quando o alvo ou um ascendente está escondido — Relatório 1 — 2026-11-26

- **Commit testado:** 2a70142 (código = d015bf2), confirmado no histórico de `develop` com `git log`; `git status --short` limpo no início; não mudei de branch. Acrescentei o commit de testes fd97595.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (eslint, stylelint, prettier) | ✔ |
| Tipos | `pnpm typecheck` (5 projetos) | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1171, docs 91, example 28; antes dos meus testes novos) | ✔ |
| Acessibilidade | `pnpm test:a11y` (233 testes, 33 suites, sem violações) | ✔ |
| Build | `pnpm build` | ✔ |
| Prova negativa | comentar `assertExposed(container)` em `packages/ui/test/a11y.ts` e correr `a11y.test.tsx`: 12 falhas em 19 (ascendentes, alvo, regressão, Dialog, serialização e os meus 4 novos). Reposto à mão; `git status` sem diferenças em código | ✔ |

**Critérios de aceitação:**
- [x] Verificação antes do axe, do alvo até `document.documentElement`, com os quatro motivos e mensagem com o prefixo exigido, motivo, tag/id/class e "the target"/"an ancestor": lido `assertExposed`/`describeElement`/`hiddenReason` em `a11y.ts`; testes por `it.each` (ascendente, os quatro motivos), alvo com `aria-hidden` e, adicionados por mim, `inert`/`hidden`/`display: none` no próprio alvo e `display: none` vindo de folha de estilo a vários níveis.
- [x] `aria-hidden="false"` e conteúdo escondido dentro do alvo não falham: testes existentes passam (ascendente `aria-hidden="false"`; botão com `<span aria-hidden>` com SVG).
- [x] `document.body` com `Dialog` aberto resolve; o `container` rejeita com `aria-hidden="true"`: teste existente, verde e falha na prova negativa.
- [x] Verificação dentro da fila e assinatura inalterada: `assertExposed` está dentro de `queue.then(...)`; assinatura `(container: Element): Promise<void>`; teste de serialização (alvo escondido rejeita, válido resolve, sem "Axe is already running"). JSDoc reescrito com verificação, quatro motivos e o que fazer (`document.body`, `getByRole('dialog')`).
- [x] Revisão dos testes existentes: `pnpm test` verde em todos os pacotes; `02-desenvolvimento.md` regista lista vazia, o que é coerente com o resultado (nenhum teste falhou). Sem `skip`/`todo`, sem `try/catch` à volta do helper, sem opção para desligar (lido o código).
- [x] Violação real nova: nenhuma encontrada, nada a registar.
- [x] Só `packages/ui/test/a11y.ts` e `a11y.test.tsx` mudam em código (`git diff --stat 0908693 2a70142`): nenhum componente, story, `.css` ou API pública.
- [x] Nada em `.github/` alterado (mesmo diff).
- [x] G1 a G3: sem dependências novas, sem changeset; lint, typecheck, test e build verdes.

**Testes exigidos:**
- [x] Unitários em `a11y.test.tsx`: os 5 casos da DS-059 mantidos e os pedidos (falha por motivo com alvo/ascendente, não-falhas, regressão do falso verde, overlay real, serialização) existem e não são triviais (verificam a mensagem; a prova negativa mostra que falham sem a verificação).
- [x] `pnpm test` verde nos três pacotes com o helper novo; `pnpm test:a11y` verde.
- [x] Prova negativa repetida por mim (ver tabela).
- Visual/Storybook: não aplicável.

**Casos limite e notas:**
- O teste do Dialog aceita "the target" ou "an ancestor", o que é deliberado (depende do elemento que o Radix esconde).
- Não foi necessária verificação em browser nem teclado/contraste (código de teste, sem UI).

**Testes adicionados pelo testador:** `packages/ui/test/a11y.test.tsx` (4 casos: `inert`, `hidden` e `display: none` no próprio alvo; `display: none` vindo de folha de estilo num ascendente a vários níveis), commit fd97595 `test(ui): DS-062 …`. Ficheiro a 19 testes verdes, eslint e prettier limpos.

**Falhas encontradas:** nenhuma.

### DS-042 · Página "Getting started" no Storybook — Relatório 2 — 2026-12-15

- **Commit testado:** b920cc7 (confirmado com `git merge-base --is-ancestor b920cc7 HEAD`; `git status` limpo antes de começar). Retoma do relatório 1 (desbloqueio do João em `aprovacoes.md`, 2026-12-14); só a verificação em browser que faltava foi feita de novo, mais as verificações automáticas para este relatório.
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1175, docs 91, example 28) | ✔ |
| Acessibilidade (stories) | `pnpm test:a11y` (33 suites, 233 testes; constrói o Storybook) | ✔ |
| Página MDX no browser: axe (wcag2a, wcag2aa, wcag21a, wcag21aa, best-practice), tema claro e escuro | script node em `apps/docs/coverage/qa/` (servia `storybook-static` com `http-server` no próprio processo, Chromium com Playwright e axe-core), `iframe.html?id=getting-started--docs&viewMode=docs`, `data-theme` claro e escuro | ✘ (`color-contrast`, serious, nos dois temas) |
| Contraste dos blocos de código (cor de cada token contra o fundo do bloco), dois temas | mesmo script | ✘ (comentários a 4,09:1) |
| Hierarquia de títulos renderizada | mesmo script | ✔ |
| Exemplo `FirstButton` renderizado, teclado e focus | mesmo script | ✔ |
| Página inicial, ordem na barra lateral, ligações internas | mesmo script, Storybook completo | ✔ |

**Critérios de aceitação:**
- [x] Página em inglês, sem "TODO" nem "lorem": leitura de `getting-started.mdx`; teste `getting-started.test.ts` verde (verificado no relatório 1 e repetido no `pnpm test`).
- [x] Página de entrada: o URL raiz redireciona para `?path=/docs/getting-started--docs` e o primeiro item da barra lateral é `getting-started--docs` (texto "Getting started"), a seguir `foundations`.
- [x] Secções pela ordem pedida: títulos renderizados `h1` "Getting started" e `h2` "What is this library", "Requirements", "Installation", "Import the styles", "Your first component", "Dark theme", "Icons", "TypeScript", "Next steps"; sem saltos de nível, um só `h1`, iguais nos dois temas.
- [x] Ligação para "Accessibility/Conformance": só entra se a página existisse ao desenvolver; não existia, e a página não tem ligação nem texto provisório (a ligação é da DS-061). Condicional não aplicável.
- [x] Nomes reais de pacotes (`@up201905892/ui`, `@up201905892/icons`): leitura do MDX e do teste.
- [x] Exemplos não se desatualizam: cinco ficheiros em `snippets/*.tsx` importados com `?raw`, `pnpm typecheck` verde; 7 blocos de código renderizados e o primeiro exemplo renderizado (botão "Save changes", `ds-button`, fundo azul com texto branco).
- [x] Texto sem erros ortográficos: leitura do MDX.
- [x] G1 a G3: sem dependências novas além das registadas; lint, typecheck, test e build verdes.

**Testes exigidos:**
- [x] Unitários: snippets compilam e `getting-started.test.ts` verifica que todos são referenciados.
- [ ] Acessibilidade: `pnpm test:a11y` passa, mas não cobre esta página (o test runner ignora páginas só de docs). A verificação no browser **falha** no contraste dos blocos de código nos dois temas (ver falha 1).
- [ ] Visual/Storybook: a página abre como página inicial e o exemplo renderizado funciona (botão alcançável por Tab com contorno de 2px e sem erros na consola), mas os blocos de código não são legíveis com contraste suficiente (falha 1).

**Casos limite e notas:**
- Teclado: Tab percorre os 7 botões "Copy" dos blocos, o botão "Save changes" e as quatro ligações finais (Colors, Scales, Theme, Source code on GitHub). Os botões "Copy" não mostram contorno de focus (`outline: none 0px`, componente do Storybook, não do repositório; o axe não o assinala). Anotado, não é falha desta tarefa.
- As ligações Colors, Scales e Theme navegam para `foundations-colors`, `foundations-scales` e `foundations-theme` e o regresso funciona.
- O axe com a etiqueta `best-practice` também assinalou `landmark-one-main` e `region` (moderate) no `iframe` de docs: vêm do enquadramento de docs do Storybook e não dependem do conteúdo da página; não as conto como falha.
- O tema escuro só muda o `data-theme` no `<html>`: os blocos usam `<Source dark>`, que força o mesmo fundo escuro (`rgb(27, 28, 29)`) nos dois temas, daí o resultado idêntico.
- Pasta `apps/docs/coverage/qa/` (script e capturas) apagada no fim; está coberta por `coverage/` no `.gitignore` (confirmado por leitura do ficheiro; `git check-ignore` não foi permitido); nada dela entrou em commit.

**Testes adicionados pelo testador:** nenhum.

**Falhas encontradas:**
1. Contraste insuficiente dos comentários nos blocos de código (WCAG 1.4.3, mínimo 4,5:1), nos dois temas.
   - Passos: `pnpm --filter ./apps/docs build-storybook`; servir `apps/docs/storybook-static`; abrir `iframe.html?id=getting-started--docs&viewMode=docs`; correr axe (regra `color-contrast`) com `data-theme="light"` e com `"dark"`.
   - Esperado: contraste >= 4,5:1 em todo o texto dos blocos (critério da tarefa: "contraste dos blocos de código nos dois temas").
   - Obtido: 6 dos 7 blocos têm tokens `.comment.token` com cor `rgb(124, 124, 124)` sobre `rgb(27, 28, 29)` = 4,09:1 (por exemplo `# or`, `// Import the styles`, `// <Button variant="…`). Violação `color-contrast` (serious) em ambos os temas.
   - Ficheiro provável: `apps/docs/src/getting-started.mdx` (blocos `<Source dark>`) e `apps/docs/.storybook/preview.tsx` (ou um CSS de docs carregado por ele) para definir uma cor de `.token.comment` com contraste suficiente; alternativa, retirar os comentários dos snippets em `apps/docs/src/snippets/`, mas isso piora os exemplos.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — Relatório 4 — 2026-12-15

- **Commit testado:** 674e068 (código da tarefa, no histórico de `develop`, confirmado com `git log --grep=DS-040`); HEAD de `develop` = e7e842c. `git status --short` vazio antes de começar (nenhum ficheiro por guardar). Não mudei de branch. Depois de 674e068 só mudaram `packages/ui` (DS-060, DS-062, build e helper de testes) e workflow; não mexem na página de conformidade nem no DataTable.
- **Resultado:** Reprovado
- **Retoma:** tarefa já em `Em teste`, desbloqueada pelo João (aprovacoes.md, 2026-12-14, Desbloquear: script e capturas em `apps/docs/coverage/qa/`). Repeti só a verificação em browser que ficou por fazer nos relatórios 1 a 3; as verificações automáticas (lint, typecheck, test, test:a11y, reflow, sizes) não foram repetidas, por indicação do João (verdes no relatório 1). Corri `pnpm build` e `pnpm --filter ./apps/docs build-storybook` (ambos ✔).

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Build dos pacotes e do Storybook | `pnpm build`; `pnpm --filter ./apps/docs build-storybook` | ✔ |
| Script de browser | um só `node apps/docs/coverage/qa/run.mjs`: servidor `node:http` no próprio processo sobre `storybook-static`, Chromium (Playwright carregado por `createRequire` de `apps/docs/package.json`), `axe-playwright`, fechado num `finally`; 366 verificações no total, 362 ✔ e 4 ✘ (todas a mesma falha, página de conformidade) | ✘ (falha 1) |
| DataTable, pontos (a) a (d), `Default`, `Empty`, `NoPagination`, `KeyboardInteraction`, `DarkTheme` × tema claro e escuro × 320px e 1280px | ver abaixo | ✔ |
| Teclado manual: Select, Dialog, DropdownMenu, Popover, Tooltip, DataTable × dois temas | só `page.keyboard` (Tab, Shift+Tab, Enter, Space, setas, Home, End, Escape, escrita) | ✔ |
| Página "Accessibility/Conformance" aberta no browser | `iframe.html?id=accessibility-conformance--docs&viewMode=docs`, 1280px e 320px | ✘ (falha 1); sem erros na consola, axe `wcag2a/2aa/21a/21aa` sem violações, sem scroll horizontal da página a 320px |
| Pasta temporária | `rm -r apps/docs/coverage/qa` | apagada; `git status --short` vazio |

**Revisão visual do DataTable (resultado de cada ponto).** Cada story foi aberta com `globals=theme:light|dark` (e verificado o `data-theme`), a 320px e a 1280px; o `play` de cada story passou. A `DarkTheme` força o tema escuro por `parameters.theme`; para o tema claro mudei o `data-theme` no `<html>` depois de carregada (mesmo método do `checkDataTable`). Nenhuma story tem `striped` exceto a `DarkTheme`; nas outras liguei `data-striped="true"` no DOM só para medir.
- (a) Rodapé: ✔ nas stories com rodapé (`Default`, `KeyboardInteraction`, `DarkTheme`), nos dois temas e nas duas larguras. Rodapé dentro do componente e do viewport; resumo e `Pagination` dentro do rodapé e sem sobreposição (resumo, botões entre si, tabela/rodapé). A 320px a `Pagination` quebra em duas linhas (o botão "Next page" fica sozinho na segunda, alinhado à esquerda, ou "… 10 ›" na `DarkTheme`), tudo dentro do contentor e sem scroll horizontal da página. `Empty` e `NoPagination` não têm rodapé (aceite: `pageSize={0}` sem resumo não é defeito; `Empty` não tem dados). Capturas lidas (`Default` claro 320px, `DarkTheme` escuro 320px).
- (b) `aria-live`: ✔ lido por script com teclado (Tab até "Next page", Enter, Space) sobre a `Default` recém-aberta, nos dois temas e nas duas larguras: "1–10 of 50" → "11–20 of 50" (Enter) → "21–30 of 50" (Space), `aria-live="polite"`, focus mantém-se em "Next page" com anel. O `play` de `LiveSummary`/`KeyboardInteraction` também passou no browser.
- (c) Focus visível: ✔ em todos os cabeçalhos ordenáveis e em todos os botões da paginação (incluindo o "Previous page" com `aria-disabled`, que continua focável) em cada story, tema e largura: `:focus-visible` verdadeiro, `outline: solid 2px` (offset 2px nos botões da paginação, -4px nos cabeçalhos); contraste do anel contra o fundo 4,72 a 4,94 (claro) e 5,74 a 9,9 (escuro), todos >= 3:1. O contentor da tabela (`.ds-table-container`, região com scroll) é a primeira paragem de Tab e também tem anel (2px, 4,94 claro, 9,9 escuro).
- (d) Contraste: ✔ >= 4,5:1 em legenda (7,58 claro, 9,85 escuro), texto do cabeçalho (16,3; 9,9), botão de ordenação, células das linhas 1 e 2 (17,85 / 13,98), resumo (7,24; 12,02) e botões da paginação (17,06; atual 5,17 claro, 7,02 escuro). `striped`: fundos das linhas distintos (claro 255,255,255 / 241,245,249; escuro 30,41,59 / 51,65,85) e texto >= 4,5:1 em ambas. O botão "Previous page" desativado mede 2,34:1 no tema claro: isento (componente inativo, WCAG 1.4.3), não conta.

**Teclado manual (só teclado, dois temas; todos ✔).**
- Select: Tab foca o `combobox` com anel; ArrowDown abre com "Apple" focado; ArrowDown salta "Banana" (desativado) para "Cherry"; End → Date; Home → Apple; ArrowUp no primeiro fica; "c" (typeahead) → Cherry; Enter seleciona, fecha e devolve o focus; Space reabre com o valor atual focado; Escape fecha, mantém o valor e o focus; Tab sai.
- Dialog: Tab foca o gatilho; Enter abre e o focus entra (primeiro "Close"); 7 Tab e um Shift+Tab ficam sempre dentro (ciclo Close → First field → Done); `aria-modal="true"` e nome "Keyboard"; Escape fecha e devolve o focus ao gatilho; Space também abre; Enter em "Done" fecha e devolve o focus.
- DropdownMenu: ArrowDown abre com "Edit"; salta "Duplicate" (desativado); End → Archive; Home → Edit; "a" → Archive; Escape devolve o focus ao gatilho; Enter abre; Enter num item ativa e fecha; Space abre; Tab fecha.
- Popover: Enter abre e o focus entra (INPUT), `aria-expanded="true"`; Escape fecha e devolve o focus; Space abre.
- Tooltip: Tab foca o gatilho e o tooltip aparece; `aria-describedby` aponta para o conteúdo; contraste do texto 17,06; Escape fecha e o focus fica; Shift+Tab e Tab reabrem; Tab para fora fecha.
- DataTable (após o `play`: "11–20 of 50", Age ascendente): Tab/Enter em "Previous page" → "1–10 of 50"; Tab/Enter na página 3 → "21–30 of 50", `aria-current` na página 3; Enter e Space nos cabeçalhos ordenam (`aria-sort` ascending, depois descending).

**Critérios de aceitação:**
- [ ] Página "Accessibility/Conformance": NÃO CUMPRIDO no browser (falha 1). O MDX tem uma tabela por componente, mas no Storybook as tabelas aparecem como texto com barras verticais, não como `<table>`.
- [x] Teclado: testes de teclado por componente (relatório 1) e verificação manual agora feita (acima).
- [x] `pnpm test:a11y` e `DarkTheme` em todos; reflow; movimento; alturas; alvos 24px; linhas de `Button`/`IconButton`/`Pagination` e referência aos `play` (relatório 1, código inalterado nestes pontos). Nota: a página mostra estes factos em tabelas que não renderizam (falha 1).
- [x] Revisão visual do DataTable (a) a (d), 320px e 1280px, dois temas: feita e registada acima, sem defeitos. Ressalva ligada à falha 1: a secção "Visual review of the DataTable" da página (texto normal, fora das tabelas) renderiza bem e descreve esta revisão.
- [x] Changeset `patch` e G1 a G3 (relatório 1).
- [ ] Prova negativa das alturas: não repetida por mim (exige alterar código de produção); aceito o registo do programador (`Button size md: height 38px < 40px`), como nos relatórios anteriores.

**Testes exigidos:** unitários, `test:a11y*` e `LiveSummary`: ver relatório 1. Visual/Storybook (DataTable): ✔. Visual/Storybook (página de conformidade "abre sem erros e tem uma linha por cada componente exportado"): o teste `accessibility.test.ts` passa, mas só lê o texto do `.mdx`; no browser não há nenhuma linha de tabela (falha 1).

**Falhas encontradas:**
1. As tabelas da página "Accessibility/Conformance" não são renderizadas como tabelas no Storybook (critério 1 e teste "Visual/Storybook").
   - Passos: `pnpm --filter ./apps/docs build-storybook`; servir `apps/docs/storybook-static`; abrir `iframe.html?id=accessibility-conformance--docs&viewMode=docs`; contar `.sbdocs-content table` e ler o texto da secção "Components".
   - Esperado: uma tabela com uma linha por componente exportado e as colunas Component, ARIA roles and attributes, APG pattern, Keys, WCAG 2.1 AA, Verified by (a página diz "component by component").
   - Obtido: 0 elementos `<table>` na página; a secção "Components" é um parágrafo de texto corrido com as barras `|` e as linhas `| ---- |` visíveis (6 separadores), com o texto dos `code` inline misturado. A declaração de conformidade é ilegível. Reproduzido a 1280px e a 320px, nos dois temas (a página de docs não muda com `globals=theme`; `data-theme` fica indefinido). O axe não assinala nada porque não há tabela para validar.
   - Causa provável: o MDX do Storybook 8 não tem o plugin GFM, por isso as tabelas em markdown (`| a | b |`) não são interpretadas. `apps/docs/.storybook/main.ts` não configura `remark-gfm` (por exemplo em `addons: [{ name: '@storybook/addon-docs', options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } }]`, com `remark-gfm` como dependência, o que passa por G1) ou então escrever as tabelas em HTML/JSX dentro do MDX. O teste `apps/docs/src/accessibility.test.ts` devia passar a verificar a página renderizada (ou compilar o MDX com as mesmas opções), para detetar isto.

**Notas (não são falhas):**
1. Problema da DS-042 (contraste dos comentários nos blocos de código): não afeta a DS-040. A página de conformidade não tem blocos de código (só `code` inline); contraste mínimo medido em todo o texto de `code`/`pre`: 8,94:1; axe sem violações.
2. A 320px o DataTable faz scroll horizontal dentro do seu contentor (a coluna "Age" fica cortada), como previsto no critério de reflow; o contentor é focável por teclado e tem anel. Os botões da paginação do tema claro/escuro são legíveis.
3. Destaque do item focado nos menus e no Select: é só uma cor de fundo (`outline: none`). No tema escuro vê-se bem; no tema claro o tom (cinza muito claro sobre branco) é discreto nas capturas. Não medi o contraste numericamente; sugestão ao planeador: confirmar contra a WCAG 1.4.11 (indicador de estado de componente) numa tarefa própria, se o João o entender.
4. Dois detalhes do meu script foram ajustados durante a execução (primeira paragem de Tab é o contentor da tabela; o anel dos campos de texto está no wrapper `.ds-input`); eram erros do script, não do código.
5. Ficheiros temporários: `apps/docs/coverage/qa/` (script, capturas, registo) apagada; nada foi commitado; nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

### DS-042 · Página "Getting started" no Storybook — Relatório 3 — 2026-12-15

- **Commit testado:** 4aab936 (confirmado com `git merge-base --is-ancestor 4aab936 HEAD`; HEAD = 15a08ba; `git status --short` vazio antes de começar). Não mudei de branch.
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1175, docs 94, example 28) | ✔ |
| Acessibilidade (stories) | `pnpm test:a11y` (33 suites, 233 testes; constrói o Storybook) | ✔ (não cobre páginas só de docs) |
| Falha 1 do relatório 2 (comentários dos blocos de código) | script node em `apps/docs/coverage/qa/` (`http-server` com `spawn`, `wait-on`, Playwright por `createRequire`, fechado num `finally`), `iframe.html?id=getting-started--docs&viewMode=docs`, `data-theme` claro e escuro | ✔ corrigida: os 11 tokens `.comment` em 6 blocos calculam `rgb(148, 163, 184)` nos dois temas (cerca de 6,9:1 sobre `rgb(27, 28, 29)`); a regra `.docblock-source .token.comment` vem de `docs.css` |
| Axe `color-contrast` (e wcag2a, wcag2aa, wcag21a, wcag21aa) na página, tema claro e escuro | mesmo script | ✘ (falha 1: 4 ligações, nos dois temas) |
| Erros de página na consola | mesmo script | ✔ (0) |
| Teste novo `docs-code-contrast.test.ts` | leitura e `pnpm test` | ✔ (não é trivial: falha se a cor for literal ou o contraste descer de 4,5:1) |

**Critérios de aceitação:** inalterados face ao relatório 2 (página em inglês, página de entrada, secções e ordem, ligação de acessibilidade condicional não aplicável, nomes reais de pacotes, snippets `?raw` verificados, texto sem erros, G1 a G3): código da página não mudou desde o relatório 2 (a iteração 2 só acrescentou `docs.css`, a importação em `preview.tsx`, o teste e o `css.include`); `pnpm test` e `pnpm typecheck` confirmam-nos.

**Testes exigidos:**
- [x] Unitários: snippets compilam; `getting-started.test.ts` e `docs-code-contrast.test.ts` verdes.
- [ ] Acessibilidade: o critério "contraste dos blocos de código nos dois temas" está cumprido, mas o axe `color-contrast` continua a falhar na página (ligações; falha 1). A tarefa pede que a página passe na verificação de acessibilidade.
- [ ] Visual/Storybook: ver falha 1.

**Casos limite e notas:**
- Esta falha já existia antes da iteração 2 (as ligações são o componente `sbdocs-a` do Storybook, sem alteração nesta iteração); não foi referida no relatório 2, onde só os comentários foram anotados. Agora que os comentários passam, é a única violação que resta.
- A página de docs mantém fundo branco nos dois temas (o `data-theme` não altera o tema do Storybook docs), por isso o resultado é igual nos dois.
- Os botões "Copy" sem contorno de focus (relatório 2) continuam anotados, não são falha desta tarefa.
- Pasta `apps/docs/coverage/qa/` apagada; `git status` só mostra os registos de workflow; nada dela commitado.

**Testes adicionados pelo testador:** nenhum.

**Falhas encontradas:**
1. Ligações do corpo da página com contraste insuficiente (WCAG 1.4.3), nos dois temas.
   - Passos: `pnpm --filter ./apps/docs build-storybook`; servir `apps/docs/storybook-static`; abrir `iframe.html?id=getting-started--docs&viewMode=docs`; correr axe (regra `color-contrast`) com `data-theme="light"` e com `"dark"`.
   - Esperado: 0 violações `color-contrast` (>= 4,5:1).
   - Obtido: 4 nós, todos `a.sbdocs-a`: "Colors", "Scales", "Theme" e "Source code on GitHub", com cor `#029cfd` sobre `#ffffff` = 2,92:1 (14px, peso normal).
   - Ficheiro provável: `apps/docs/.storybook/docs.css` (acrescentar uma regra para `.sbdocs-a` com um token de cor com contraste >= 4,5:1 sobre branco, por exemplo um azul escuro da escala de `brand`/`primary`, com `!important` como na regra dos comentários) ou o `theme` de docs em `apps/docs/.storybook/preview.tsx` (`linkColor`/`colorSecondary`).

### DS-042 · Página "Getting started" no Storybook — Relatório 4 — 2026-12-15

- **Commit testado:** 424e254 (presente no histórico de `develop`; HEAD = e216215; `git status --short` vazio antes de começar). Não mudei de branch.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1175, docs 96, example 28) | ✔ |
| Acessibilidade (stories) | `pnpm test:a11y` (33 suites, 233 testes) | ✔ (não cobre páginas só de docs) |
| Axe (wcag2a, wcag2aa, wcag21a, wcag21aa) sobre a página inteira, `getting-started--docs`, tema claro e escuro | script node em `apps/docs/coverage/qa/` (`http-server` com `spawn`, `wait-on`, Playwright por `createRequire`, servidor fechado num `finally`), `data-theme` light e dark | ✔ 0 violações, 0 incompletos; `color-contrast` com 156 nós aprovados |
| Mesmo axe em `accessibility-conformance--docs` (regressão do CSS global) | mesmo script | ✔ 0 violações, 303 nós de contraste aprovados |
| Ligações `a.sbdocs-a` | `getComputedStyle` | ✔ as 4 ligações (Colors, Scales, Theme, Source code on GitHub) calculam `rgb(29, 78, 216)` (cerca de 6,7:1 sobre branco) e `text-decoration-line: underline`, nos dois temas |
| Teclado | Tab pela página; Enter numa ligação | ✔ as 4 ligações recebem focus por ordem, com contorno visível (`outline auto`, confirmado em captura); Enter em "Theme" navega para `foundations-theme--default` |
| Navegação no Storybook | UI completa: abrir `/`, clicar "Colors", voltar atrás | ✔ abre em `?path=/docs/getting-started--docs` (página inicial); "Colors" vai para `foundations-colors--colors`; voltar regressa à página |
| Captura de página inteira (tema escuro) | revisão visual | ✔ ordem das secções correta, 6 blocos de código legíveis (comentários visíveis), botão renderizado, sem sobreposições |
| Erros de página na consola | mesmo script | ✔ (0) |

**Critérios de aceitação:** todos verificados.
- Inglês, página de entrada, secções e ordem, nomes reais dos pacotes, exemplos `?raw` verificados e botão renderizado: confirmados na captura e nos testes `getting-started.test.ts` (verdes).
- Ligação de acessibilidade: condicional, não aplicável (a página não existia ao desenvolver); a tarefa DS-061 trata dela.
- Texto sem erros nem conteúdo provisório: leitura da captura e teste automático.
- Contraste dos blocos de código (comentários, falha do relatório 2) e das ligações (falha do relatório 3): ambos corrigidos, axe limpo.
- G1 a G3: sem alterações de dependências nesta iteração.

**Testes exigidos:**
- [x] Unitários: snippets compilam; `getting-started.test.ts` e `docs-code-contrast.test.ts` (inclui os 2 casos novos da cor e do sublinhado das ligações, não triviais: falham com cor literal, contraste < 4,5:1 ou sem sublinhado).
- [x] Acessibilidade: axe sobre a página inteira nos dois temas sem violações; hierarquia de títulos sem saltos.
- [x] Visual/Storybook: a página abre como inicial; exemplo renderizado e blocos de código legíveis.

**Casos limite e notas:**
- Com a tag `best-practice` o axe assinala `landmark-one-main` e `region` (moderate) em todas as páginas de docs, incluindo a de conformidade já aprovada. Vêm da estrutura do iframe do Storybook (sem `main`), não são regras WCAG e não são específicas desta tarefa; não conto como falha.
- A página de docs mantém fundo branco nos dois temas, por isso o resultado é igual nos dois.
- Os botões "Copy" sem contorno de focus (relatório 2) continuam anotados, fora do âmbito.
- Pasta `apps/docs/coverage/qa/` apagada; nada dela commitado.

**Testes adicionados pelo testador:** nenhum.

**Falhas encontradas:** nenhuma.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — Relatório 5 — 2026-12-15

- **Commit testado:** da36756 (confirmado com `git log`, no histórico de `develop`; HEAD = 2ee6275). `git status --short` vazio antes de começar. Não mudei de branch.
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, stylelint, Prettier) | ✔ |
| Build | `pnpm build` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1175, docs 99, example 28; zero falhas) | ✔ |
| Acessibilidade (stories) | `pnpm test:a11y` (33 suites, 233 testes) | ✔ |
| Reflow | `pnpm test:a11y:reflow` (33 suites, 233 testes) | ✔ |
| Alturas e alvos | `pnpm test:a11y:sizes` (33 suites, 233 testes) | ✔ |
| Tamanho | `pnpm size` (código 0; todos os exports < 5 kB, `DataTable` 3,38 kB; CSS 8,66 kB de 15 kB) | ✔ |
| Storybook | `pnpm --filter ./apps/docs build-storybook` | ✔ |
| Browser | um só `node apps/docs/coverage/qa/run.mjs` (`http-server` com `spawn`, `wait-on`, Playwright por `createRequire` de `apps/docs/package.json`, `axe-playwright`, servidor morto num `finally`) e um segundo script para o teclado; 11 páginas x 2 temas x 320px e 1280px | ✔ (ver abaixo) |
| Pasta temporária | `rm -r apps/docs/coverage/qa` | apagada; `git status --short` só com o workflow |

**Falha 1 do relatório 4 (tabelas da página de conformidade): corrigida.** `iframe.html?id=accessibility-conformance--docs&viewMode=docs`, dois temas (`globals=theme` e `data-theme` no `<html>`), 320px e 1280px (4 casos, todos ✔):
- Há uma `<table>` real (a outra tabela é a `ArgTypes` oculta do Storybook), com as 6 colunas (Component, ARIA roles and attributes, APG pattern, Keys, WCAG 2.1 AA, Verified by) e 26 linhas no `tbody`; a primeira coluna lista todos os exports de `index.ts` (agrupados por componente: Button, IconButton, Field…, Input, Textarea, Checkbox, RadioGroup/Radio, Switch, Select…, Dialog…, DropdownMenu…, Popover…, Tooltip…, Toast…, Alert, Badge, Spinner, Skeleton, Stack/Grid/GridItem, Card…, Tabs…, Accordion…, Table…/useTableSort, Pagination/usePagination, DataTable, VisuallyHidden). Zero ocorrências de `| ---` no texto. Capturas lidas (320px com focus e 1280px): legíveis, sem sobreposição.
- Axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`): sem violações nos 4 casos. Consola sem erros.
- Reflow: `scrollWidth` da página = 320px a 320px (antes 943px). A região da tabela tem 923px de conteúdo para 280px visíveis e `overflow-x: auto`; a 1280px cabe (1000px).
- Região com scroll (`ScrollableTable`): `role="region"`, `aria-label="Table"`, `tabindex="0"`. Teclado: Tab chega à região (`:focus-visible` verdadeiro, `outline: solid 2px rgb(29, 78, 216)`, offset 2px; contraste 6,70:1 sobre branco); 30 x ArrowRight leva `scrollLeft` ao máximo (643px) e 40 x ArrowLeft volta a 0, com o focus a manter-se na região; Tab seguinte sai da região e Shift+Tab volta (sem armadilha). Home/End dão scroll vertical da página (comportamento do Chromium para contentores, não é defeito).
- Contraste do texto de todas as células: mínimo 12,04:1.
- Os testes novos (`accessibility.test.ts`, "Storybook MDX configuration", 3 casos) estão no `pnpm test` verde e verificam `remark-gfm` nas opções do `addon-docs`, `addon-essentials` com `docs: false` e a região com scroll no CSS (não são triviais: falham se o plugin for retirado, segundo o registo do programador; li o código e as asserções verificam as opções reais de `main.ts`).

**Sem regressões nas outras páginas (320px e 1280px, dois temas):**
- Fundações (`Colors`, `Semantic`, `Spacing`, `Shadows`, `Theme`): sem scroll horizontal, axe sem violações, consola limpa, nos 4 casos de cada página.
- `Getting started`: a 1280px sem violações e sem scroll horizontal (dois temas). A 320px a página não tem scroll horizontal, mas o axe assinala `scrollable-region-focusable` (6 nós) nas áreas de scroll dos blocos de código do `<Source>` do Storybook (`.docblock-source … [data-radix-scroll-area-viewport]`), nos dois temas. Ver nota 1: não é causada por esta iteração.
- Páginas `docs` de componentes (`Button`, `Table`, `DataTable`, `Icons`, amostra): as tabelas `ArgTypes` não usam o `ScrollableTable` (0 regiões criadas), por isso a alteração não as afeta. Têm scroll horizontal a 320px e violações axe do Storybook/stories (`aria-allowed-attr` nos controlos do `ArgTypes`, `button-name`, `nested-interactive`, contraste no tema escuro simulado), mas iguais a 1280px e com origem em elementos que a alteração não toca (ver nota 2).

**Critérios de aceitação:**
- [x] Página "Accessibility/Conformance" com tabelas legíveis, uma linha por componente, com todas as colunas pedidas: verificado no browser (acima); o conteúdo das linhas (`focusableWhenDisabled` em `Button`/`IconButton`, `play` com `userEvent` da DS-054) está visível na captura de 1280px.
- [x] Teclado, `pnpm test:a11y` e `DarkTheme`, reflow, movimento, alturas, alvos 24px, linhas de `Button`/`IconButton`/`Pagination`, `LongWord`: `pnpm test` (inclui `keyboard-coverage.test.ts`, `motion.test.ts`, `accessibility.test.ts`), `pnpm test:a11y`, `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` repetidos nesta iteração, todos verdes.
- [x] Revisão visual do DataTable (a) a (d) e teclado manual de Select, Dialog, DropdownMenu, Popover, Tooltip e DataTable: feitos no relatório 4 sem defeitos. O código do DataTable e dos componentes não mudou desde então (a iteração 2 só toca em `apps/docs/.storybook`, `accessibility.test.ts`, `package.json` e lockfile); `pnpm test:a11y` e `pnpm test:a11y:reflow` (que correm `checkDataTable` nos dois temas) continuam verdes. Não repeti os pontos manuais.
- [x] Changeset `patch` e G1 a G3: o commit só toca em `apps/docs` (sem alteração a componentes, logo sem changeset novo). G1: dependências novas `remark-gfm` (plugin oficial do Storybook para GFM) e `@storybook/addon-docs` (já na árvore, mesma versão 8.6.x), ambas devDependencies de `apps/docs` e justificadas no registo; sem impacto em `pnpm size` (o `ui` não mudou).
- [ ] Prova negativa das alturas: não repetida por mim (exige alterar código de produção); aceito o registo do programador, como nos relatórios anteriores. Não é falha.

**Testes exigidos:** unitários, `test:a11y*`: ✔ (acima). Visual/Storybook (página de conformidade "abre sem erros e tem uma linha por cada componente exportado"): ✔ no browser (26 linhas cobrindo todos os exports) e `accessibility.test.ts` verde.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `Getting started` a 320px, axe `scrollable-region-focusable` nos blocos `<Source>`: a página só foi aprovada (DS-042) com axe a 1280px; o elemento afetado é o `ScrollArea` do próprio Storybook (código que overflow a 320px) e nada no commit da36756 lhe toca (só mapeia `table` no MDX, configura `addon-docs` com `remark-gfm` e acrescenta CSS de `.docs-table-scroll`). Não consegui provar com um build da versão anterior (não mudo de branch nem faço worktree). Sugestão ao planeador: tarefa para tornar focáveis (ou evitar o scroll dos) blocos de código das páginas de docs a 320px, se o João quiser reflow nas páginas de docs (o critério de reflow da DS-040 é sobre as stories e a página de conformidade).
2. As páginas `docs` de componentes (scroll horizontal e violações axe a 320px/Storybook) são do chrome do Storybook (`ArgTypes`, canvas) e das stories embebidas no modo docs; a 1280px o `Button` e `Table` mantêm as violações dos controlos `ArgTypes` (`aria-allowed-attr`, `button-name`, `nested-interactive`). `pnpm test:a11y` não as cobre (corre stories isoladas). Fora do âmbito desta correção; sugestão ao planeador, se o João quiser auditar as páginas `docs` de componentes.
3. A página de conformidade (docs) não muda com o tema (fundo branco nos dois temas), tal como no relatório 4; as medidas "dois temas" dão por isso o mesmo resultado.
4. `aria-label="Table"` genérico na região (só há uma tabela real na página), como o programador notou. Não é falha; melhoria possível ao planeador.
5. Falso alarme do meu script (corrigido): Home/End num contentor com scroll não fazem scroll horizontal; as setas sim.
6. Ficheiros temporários: `apps/docs/coverage/qa/` (scripts e capturas) apagada; nada foi commitado; nenhum processo ficou a correr.

**Testes adicionados pelo testador:** nenhum.

### DS-041 · Preparação da versão 1.0.0 e guia de publicação manual — Relatório 1 — 2026-12-16

- **Commit testado:** ec53184 (presente no histórico de `develop`; `git status` limpo antes de começar; o commit 188fe43 só toca nos registos)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Build | `pnpm build` (feito antes do typecheck, como o programador avisou) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (ui 1179, docs 99, example 28; tokens e icons verdes) | ✔ |
| Acessibilidade | `pnpm test:a11y` (33 suites, 233 testes) | ✔ |
| Tamanho | `pnpm size` (código 0; styles.css 8,66 kB de 15 kB) | ✔ |
| Pacotes | `pnpm verify:package` (9 testes, 0 falhas, "passed") | ✔ |
| Changesets | `pnpm changeset status` | código 1, esperado (ver nota 1) |

**Critérios de aceitação:**
- [x] Changeset `major` e `pnpm version-packages` corrido: `packages/{tokens,icons,ui}/package.json` com `"version": "1.0.0"`; cada pacote tem `CHANGELOG.md` com `## 1.0.0` e uma secção "Major Changes" ("Version 1.0.0 ..."). `.changeset/` só tem `README.md` e `config.json` (4 changesets consumidos no commit). `changeset status` sai com 1 só porque compara com `main` (ver nota 1); não há changesets pendentes.
- [x] `pnpm build`, `pnpm size` e `pnpm verify:package` passam com as versões 1.0.0 (corridos).
- [x] `docs/publishing.md` em inglês, com os nove passos por ordem: (1) pré-requisitos (conta, scope, 2FA, `npm login`); (2) `main` com merge do `develop` e CI verde; (3) `pnpm install --frozen-lockfile && pnpm build && pnpm verify:package`; (4) `pnpm -r publish --dry-run --access public` e o que conferir; (5) `pnpm changeset publish`; (6) `git push --follow-tags`; (7) `npm view` dos três pacotes e instalação em projeto vazio; (8) release no GitHub com o `CHANGELOG.md`; (9) o que fazer se correr mal (versão já publicada, `npm deprecate`, `patch`). Os nomes `@up201905892/tokens|icons|ui` coincidem com os `package.json`; o grupo `fixed` descrito coincide com `.changeset/config.json`.
- [x] O guia recomenda publicar só depois da fase Documentação (DS-042 a DS-048), explicando o motivo (README e `homepage`), e tem a secção "Releasing later versions" (changeset, `version-packages`, passos 3 a 9).
- [x] O guia afirma, no segundo parágrafo, que nenhum agente publica nem faz push e que os passos 4 a 6 estão bloqueados nas permissões.
- [x] Nenhum comando de publicação executado: o commit só altera ficheiros de versão, changelogs, guia e teste; `grep -E "(changeset|pnpm|npm) publish"` nos `package.json` da raiz e dos três pacotes não devolve nada. Não consegui correr `npm view @up201905892/ui` (comando pedia aprovação em modo autónomo); sem evidência de publicação, e o critério é sobre não ter publicado nesta tarefa.
- [x] G1: lint, typecheck, test, test:a11y e build com código 0. G2: sem dependências novas (o commit não toca em `pnpm-lock.yaml` nem em `package.json` além de `version`). G3: commit `feat(ui): DS-041 ...` em inglês com o ID; não altera ficheiros do João.

**Testes exigidos:**
- Unitário `packages/ui/src/release-version.test.ts` (4 casos, verdes): lê os três `package.json` e `CHANGELOG.md` reais; verifica versão única e igual a 1.0.0, existência do changelog e que a primeira entrada `## x.y.z` é a versão do pacote. Não é trivial: falha se um pacote ficar com outra versão ou o changelog estiver desatualizado.
- Acessibilidade e Storybook: não aplicável (nenhum componente, story ou CSS alterado); `pnpm test:a11y` continua a passar.
- Verificação manual: `changeset status`, `verify:package` e leitura do guia, feitos acima.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm changeset status` sai com código 1 ("Some packages have been changed but no changesets were found") porque o `baseBranch` é `main` e o `develop` ainda não foi fundido; o `version-packages` já consumiu os changesets. Avaliado com isto em conta, como indicado; deve passar a 0 depois do merge.
2. Os `CHANGELOG.md` de `tokens` e `icons` repetem o texto "First release" que descreve também os componentes (vem do changeset único com os três pacotes). Cosmético; sem impacto.
3. O guia (passo 2) usa `git checkout main`: é para o João, não para os agentes.

**Testes adicionados pelo testador:** nenhum.

### DS-043 · Guias de temas e de personalização de estilos — Relatório 1 — 2026-12-16

- **Commit testado:** 16b3d0f (presente no histórico de `develop`; `git status` limpo antes de começar; 0b46ba3 só toca nos registos)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint incl. `snippets/**/*.css`, Prettier) | ✔ |
| Build | `pnpm build` (antes do typecheck) | ✔ |
| Tipos | `pnpm typecheck` (inclui os snippets) | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1179, docs 142, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Browser | Chromium via Playwright, Storybook estático, claro e escuro | ✔ |

**Critérios de aceitação:**
- [x] Theming: leitura de `theming.mdx` e captura da página. Tem resolução `[data-theme]` e fallback `prefers-color-scheme` (conferido com `packages/tokens/dist/themes.css`), botão de alternância com `localStorage`, script em linha no `<head>` (`theme-init.ts`, mesma chave `ds-theme`), tema "forest" redefinindo tokens semânticos e tema numa secção.
- [x] Styling: leitura de `styling.mdx`. Classes `ds-*` e `data-*` (conferi `data-variant`, `data-size`, `data-disabled`, `data-loading` em `Button.tsx`; as classes e variáveis internas citadas existem em CSS do `ui`), `className` e CSS variables, tokens em CSS e TS, secção de API pública vs interna.
- [x] Snippets em `apps/docs/src/snippets/guides/`, importados com `?raw` e verificados pelo `typecheck`; os `.css` passam o Stylelint; cada página mostra exemplos renderizados (ForestThemeDemo e DarkSection no Theming; TeamCard no Styling).
- [x] Tema próprio com contraste AA: story `CustomTheme` com 0 violações axe nos dois esquemas do sistema, mais 10 pares calculados em `guides.test.ts`.
- [x] Ligações: Getting started liga a Theming e Styling; Theming liga a Styling e a Getting started; Styling liga a Theming e a Getting started (hrefs lidos no DOM).
- [x] G1 (todos os comandos com código 0), G2 (sem dependências novas), G3 (nenhum ficheiro do João alterado; commit com ID, em inglês).

**Testes exigidos:**
- Snippets compilam: `pnpm typecheck` verde. Teste de alternância: lógica em `guides.test.ts` (alterar `data-theme` na raiz e gravar a chave, valores inválidos, storage bloqueado) e clique real na story com `play`. Não são triviais.
- Acessibilidade: `pnpm test:a11y` verde; axe (wcag2a/aa, 21a/aa) sobre a página inteira de `guides-theming--docs`, `guides-styling--docs` e `getting-started--docs` com sistema claro e escuro: 0 violações nas seis combinações. Botão com nome acessível "Dark theme" e `aria-pressed`. Em teclado (foco no botão): Enter claro para escuro (`data-theme` e `localStorage` = dark, `aria-pressed` true), Espaço de volta a claro, clique novamente dark. Foco visível: outline sólido de 2px.
- Visual: páginas dos dois guias com capturas sem problemas; stories `CustomTheme`, `ThemeOnlyOnASection`, `CustomisedCard` e `CustomisedCardDarkTheme` com 0 violações axe nos dois esquemas.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. Ao recarregar a story `Theme toggle` o `play` volta a alternar, por isso a persistência entre recarregamentos não se vê nessa story; fica coberta pelos testes unitários e pelo script em linha (lê a mesma chave).
2. As duas "Decisões para o João" do programador (política de API pública; alteração a `stylelint.config.js` e ao script `lint`) ficam para o João; não bloqueiam.
3. Ficheiros temporários em `apps/docs/coverage/qa/` (ignorada pelo git, não commitada).

**Testes adicionados pelo testador:** nenhum.

### DS-046 · README do repositório e dos pacotes — Relatório 1 — 2026-12-16

- **Commit testado:** 0c7cead (presente no histórico de `develop`; 8dc80cd só toca nos registos; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Build | `pnpm build` (antes do typecheck) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1201, docs 142, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Pacotes | `pnpm verify:package` (tarballs com README, publint, attw, consumidor) | ✔ |
| Testes novos | `readme.test.ts` + `readme-content.test.ts` (30 testes) | ✔ |

**Critérios de aceitação:**
- [x] README da raiz em inglês: leitura integral. Tem descrição numa frase, "What is included" (componentes, tokens, temas, ícones), "Installation" e "Quick start" iguais aos de Getting started (comando e `Button` de `snippets/first-button.tsx`), tabela de pacotes (3 nomes reais com descrição), tabela de componentes por fase (as quatro fases do plano; os 27 componentes coincidem com as pastas de `packages/ui/src`, verificado por teste novo), comandos de desenvolvimento (todos são scripts reais da raiz, verificado por teste novo), "Accessibility" com ligação para `accessibility.mdx`, "How this project is built" com as quatro fases e ligações para `docs/workflow/`, "License" (MIT) e "Credits" (Lucide, Radix UI).
- [x] Conteúdo antigo preservado: `docs/workflow-kit.md` lido; é o kit anterior (instalação, segurança, ajustes) e a secção "How this project is built" liga-lhe. A única ligação do ficheiro é externa, por isso a mudança de pasta não parte nada.
- [x] READMEs de `ui`, `tokens` e `icons`, em inglês: Installation, Usage, API ou Documentation, License (MIT). `icons` mantém "Credits" (com `LICENSE-LUCIDE`, que existe e vai no tarball) e `ui` mantém "How to create a component".
- [x] Nomes e comandos reais; sem placeholders nem "TODO"; sem ligações para npm nem `github.io` (teste novo); decisão registada pelo programador em "Decisões para o João".
- [x] Ligações relativas existem: teste `readme.test.ts` e verificação manual das ligações do README da raiz.
- [x] G1 a G3: todos os comandos com código 0; sem dependências novas; nenhum ficheiro do João alterado; commit com ID e em inglês.

**Testes exigidos:**
- Unitários: `readme.test.ts` extrai as ligações relativas dos quatro README e verifica a existência dos ficheiros, o nome do pacote, secções, títulos sem saltos e um só `h1`, ligações descritivas. Não é trivial. Era fraco em dois pontos (o README da raiz só procurava `@up201905892/ui`; nada ligava tabela de componentes e comandos à realidade), cobertos pelos testes novos.
- Acessibilidade: não há imagens; títulos sem saltos e texto de ligações descritivo (testados); `pnpm test:a11y` verde.
- Visual/Storybook: não aplicável; `pnpm verify:package` passa e os três tarballs incluem `README.md` e `LICENSE`.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. O comando de lint no README da raiz diz "ESLint, Stylelint and Prettier", mais completo do que o `CLAUDE.md`; corresponde ao script real.
2. Os READMEs dos pacotes remetem para `pnpm storybook` até a DS-047 trazer o URL publicado (já anotado pelo programador).

**Testes adicionados pelo testador:** `packages/ui/src/readme-content.test.ts` (commit 85115a9, `test(ui): DS-046 cover README content against the repository`): nome e título de cada README coincidem com o `package.json`; comandos de desenvolvimento são scripts reais; tabela de componentes igual às pastas de `ui`; ligações de "Accessibility" e do fluxo existem; `LICENSE` MIT; sem ligações para npm ou github.io.

### DS-047 · Storybook no GitHub Pages: build estático e proposta de workflow — Relatório 1 — 2026-12-16

- **Commit testado:** 22e0720 (presente no histórico de `develop`; 87acb38 só toca nos registos; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1209, docs 169, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pages | `pnpm build:pages` e `pnpm test:pages` (código 0) | ✔ |
| Testes novos | `apps/docs/src/pages.test.ts` com o site construído (27 testes) | ✔ |

**Critérios de aceitação:**
- [x] `pnpm build:pages`: constrói pacotes e Storybook; `apps/docs/storybook-static/.nojekyll` existe (confirmado com `ls -a`). Nota: `pnpm test:a11y` volta a gerar a pasta e apaga o `.nojekyll`; voltei a correr `build:pages` depois.
- [x] Caminhos relativos: `grep -c 'src="/\|href="/'` dá 0 em `index.html` e `iframe.html`; nenhum `url(/…)` nos CSS; o site abre debaixo de `/DesignSystem/` (servido pelo script) sem 4xx.
- [x] `pnpm preview:pages`: `preview-pages.mjs` corrido diretamente imprime `Serving … at http://localhost:6008/DesignSystem/`; o nome vem de `readRepository()` (campo `repository` da raiz).
- [x] `pnpm test:pages`: código 0 (Getting started, `Button/Primary` no gestor e no iframe, sem pedidos ≥ 400 nem falhados). Prova negativa feita (ver abaixo).
- [x] `docs/github-pages.md` lido: workflow completo (push em `main`, `workflow_dispatch`, pnpm 10, Node 22, `--frozen-lockfile`, `build:pages`, configure-pages, upload-pages-artifact com `apps/docs/storybook-static`, deploy-pages, permissões, `concurrency`), passos do João, teste local e URL `https://up201905892.github.io/DesignSystem/`.
- [x] Nada em `.github/`, `.claude/`, `CLAUDE.md` nem `aprovacoes.md` mudou (`git diff --stat 53510ab HEAD` vazio para esses caminhos).
- [x] README: secção "Documentation" com o URL esperado; `homepage` dos três pacotes igual; testes comparam ambos com o valor calculado de `repository`.
- [x] G1 a G3: sem dependências novas; commit com ID e em inglês.

**Verificações manuais pedidas (feitas, em `apps/docs/coverage/qa/`, ignorado pelo git):**
- Prova negativa: script que define `PAGES_SERVE_ROOT=1` e importa `test-pages.mjs` (a forma `VAR=1 node …` é recusada pelas permissões). Resultado: código 1, `404 http://127.0.0.1:6008/DesignSystem/?path=/docs/getting-started--docs` e timeout à espera do título. A verificação falha quando o caminho base está errado.
- Browser em `/DesignSystem/` (Playwright/Chromium): seletor de tema (botão "Theme" da barra) muda `data-theme` de `light` para `dark` (fundo `rgb(15, 23, 42)`) e volta a `light`; navegação por URL entre `Button/Primary`, `Checkbox`, `Colors/Semantic`, "Getting started" e `Dialog`, e clique na barra lateral em `Button/Secondary`; zero erros ou avisos de consola, zero `pageerror`, zero respostas ≥ 400. (Uma primeira corrida deu `NoStoryMatchError`, causada por um ID inventado no meu script, não pelo site.)

**Testes exigidos:**
- Unitários: `pages.test.ts` não é trivial: calcula o URL a partir de `repository` e compara com README, três `homepage` e `docs/github-pages.md`; verifica o conteúdo exigido do workflow; verifica `index.html`, `iframe.html`, `.nojekyll` e ausência de caminhos absolutos. O ajuste a `readme-content.test.ts` (permitir `github.io` só no README da raiz) é restrito e razoável.
- Acessibilidade: não aplicável; `pnpm test:a11y` verde.
- Visual/Storybook e terminal: cobertos acima.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. O pedido ao João (copiar o workflow, ativar o Pages) está em "Decisões para o João" da entrada de `02-desenvolvimento.md`; falta passá-lo para o registo diário, passo do `/diario`.
2. `PAGES_SERVE_ROOT` fica no script de produção só para a prova negativa; está documentado no cabeçalho do ficheiro.

**Testes adicionados pelo testador:** nenhum.

### DS-048 · App de exemplo no GitHub Pages (subpasta `example/`) — Relatório 1 — 2026-12-17

- **Commit testado:** 29fa904 (fbe056d só toca nos registos; ambos presentes no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1209, docs 176, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pages | `pnpm build:pages` e `pnpm test:pages` (código 0); `pnpm --filter docs test` repetido com o site construído (176 testes) | ✔ |
| Ligação "Live example" em "Getting started" | Playwright em `preview:pages`, clique na ligação | ✘ |

**Critérios de aceitação:**
- [x] `base: './'` em `apps/example/vite.config.ts`; `apps/docs/storybook-static/example/index.html` usa `./assets/...`; `grep -c 'src="/\|href="/'` dá 0 em `example/index.html`, `index.html` e `iframe.html`; nenhum `url(/` nos CSS da app.
- [x] `pnpm build:pages` constrói a app e copia para `storybook-static/example/` com `copy-example.mjs` (Node puro: `rmSync`, `mkdirSync`, `cpSync`); a cópia vem depois de `build:docs`, que limpa a pasta; o Storybook continua na raiz (`index.html`, `iframe.html`).
- [x] `preview-pages.mjs` serve `/DesignSystem/example/` (Overview) e `/DesignSystem/` (Storybook, título "Getting started - Docs ⋅ Storybook"), sem respostas >= 400.
- [x] `pnpm test:pages` abre `<base>example/`, confirma o h1 "Overview", muda para "Tasks" (tabela), alterna o tema e falha com respostas >= 400. Código 0 com a app construída com `base: './'`. Prova negativa feita (ver abaixo).
- [ ] Ligações: README com "Live example" para `https://up201905892.github.io/DesignSystem/example/` (confere com `repository`) e `docs/github-pages.md` com URL e nota "does not change": ✔. A ligação em "Getting started" existe (`[Live example](./example/)`) mas **não funciona** no Storybook publicado: ver falha 1. ✘
- [x] Nada em `.github/`, `.claude/`, `CLAUDE.md` nem `aprovacoes.md` mudou (`git diff 29fa904~1 HEAD --stat` nesses caminhos vazio).
- [x] Testes da app (28) e `pnpm test:a11y` continuam verdes. `pnpm example` (servidor de desenvolvimento) não foi arrancado (não posso pôr processos em segundo plano); o `base: './'` não afeta os testes nem o `tsc`.
- [x] G1 a G3: sem dependências novas; commits com ID e em inglês.

**Verificações manuais pedidas (em `apps/docs/coverage/qa/`, ignorada pelo git, nada commitado):**
- Prova negativa: `pnpm --filter example exec vite build --base /` (sem editar o código; gera `/assets/...`), cópia com `copyExample()` e `pnpm test:pages`: código 1, `404 /assets/index-*.css`, `404 /assets/index-*.js` e timeout à espera de "Overview". Depois repus tudo com `pnpm build:pages` e `pnpm test:pages` voltou a dar código 0.
- Browser (Chromium) em `/DesignSystem/example/`: `data-theme` `light` (fundo `rgb(248, 250, 252)`) -> `dark` (fundo `rgb(15, 23, 42)`) -> `light`; vistas Overview e Tasks capturadas nos dois temas, legíveis; Tab chega ao primeiro controlo com foco; zero erros ou avisos de consola, zero `pageerror`, zero respostas >= 400.
- Clique em "Live example" na página "Getting started" (dentro do Storybook): ver falha 1.

**Falhas encontradas:**
1. **A ligação "Live example" de "Getting started" não abre a app.** Passos: `pnpm build:pages`; servir com `preview-pages.mjs`; abrir `http://127.0.0.1:6008/DesignSystem/?path=/docs/getting-started--docs`; clicar em "Live example" (secção "Next steps"). Esperado: abrir `/DesignSystem/example/` com a vista "Overview" (critério visual da tarefa: "a ligação a partir de Getting started funciona"). Obtido: o `href` resolve bem dentro do iframe (`/DesignSystem/example/`), mas o gestor do Storybook intercepta o clique e faz `pushState` do janela de topo para `http://127.0.0.1:6008/example/` (sem o prefixo `/DesignSystem/`); a página continua a ser o Storybook, sem navegação real, e recarregar daria 404 (e no GitHub Pages `https://<dono>.github.io/example/`). Ficheiro provável: `apps/docs/src/getting-started.mdx` (linha da ligação `[Live example](./example/)`). Sugestão: usar uma âncora `<a href="./example/" target="_top">` (resolve no iframe para `/DesignSystem/example/` e sai do gestor) e confirmar de novo no browser. O teste `pages.test.ts` só confirma o texto da ligação, por isso não apanhou o problema; `test-pages.mjs` (script, fora do que posso editar) poderia clicar na ligação.

**Notas (não são falhas):**
1. `preview-pages.mjs` serve `/DesignSystem/example` (sem barra final) com 200 e o `index.html` da app, pelo que os `./assets/` resolveriam para `/DesignSystem/assets/` (404); o GitHub Pages redireciona para a barra final, por isso só afeta a pré-visualização local.
2. `pnpm test:a11y` volta a gerar `storybook-static` e apaga `example/` e `.nojekyll`; voltei a correr `build:pages` depois.

**Testes adicionados pelo testador:** nenhum.

### DS-048 · App de exemplo no GitHub Pages (subpasta `example/`) — Relatório 2 — 2026-12-17

- **Commit testado:** febf881 (9f12488 só toca nos registos; ambos presentes no histórico de `develop`; antes de começar só havia a minha alteração ao índice por guardar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1209, docs 177, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pages | `pnpm build:pages` depois do `test:a11y`, `pnpm test:pages` (código 0) e `pnpm --filter docs test` com o site construído (177 testes) | ✔ |
| Ligação "Live example" em "Getting started" | Playwright em `preview:pages` (rato e teclado) | ✔ |

**Critérios de aceitação:**
- [x] `base: './'`, `example/index.html` sem caminhos absolutos (verificado no relatório 1; `febf881` só toca em `getting-started.mdx` e `pages.test.ts`; o teste de `example/index.html` passa com o site construído).
- [x] `pnpm build:pages` constrói a app e copia para `storybook-static/example/` (`assets/` e `index.html` presentes); Storybook intacto na raiz.
- [x] `preview:pages` serve a app em `/DesignSystem/example/` e o Storybook em `/DesignSystem/` (provado por `test:pages` e pelo script de browser).
- [x] `pnpm test:pages` com código 0 (Overview, Tasks, tema, sem respostas >= 400). A prova negativa foi feita no relatório 1 e não foi repetida, por indicação.
- [x] Ligações: README e `docs/github-pages.md` como no relatório 1. A ligação em "Getting started" é agora `<a href="./example/" target="_top">Live example</a>` (corrige a falha 1): em `/DesignSystem/?path=/docs/getting-started--docs`, tanto o clique como o foco + Enter levam a janela de topo a `http://127.0.0.1:6008/DesignSystem/example/` com h1 "Overview"; recarregar essa página continua a mostrar "Overview" (URL real, sem `pushState` falso); zero respostas >= 400 e zero `pageerror`; o foco na ligação mostra contorno visível (`auto 1px`).
- [x] Nada em `.github/`, `.claude/`, `CLAUDE.md` nem `aprovacoes.md` mudou (`git diff 29fa904~1 HEAD --stat` nesses caminhos vazio).
- [x] Testes da app (28) e `pnpm test:a11y` verdes; `pnpm example` não foi arrancado (sem processos em segundo plano), `base: './'` não afeta testes nem `tsc`.
- [x] G1 a G3: sem dependências novas; commit com ID e em inglês.

**Testes exigidos:** `pages.test.ts` tem agora o teste que exige `target="_top"` na âncora `href="./example/"` (apanharia a regressão para link Markdown) e os restantes da iteração 1; não são triviais. O clique real está coberto só pela verificação manual abaixo (o `test-pages.mjs` não clica; ver nota 2).

**Verificações manuais (script em `apps/docs/coverage/qa/link2.mjs`, ignorada pelo git, nada commitado):** clique e Enter na ligação, URL final, h1, recarregamento, respostas de rede e erros de página, como descrito acima.

**Falhas encontradas:** nenhuma. A falha 1 do relatório 1 está corrigida.

**Notas (não são falhas):**
1. `preview-pages.mjs` serve `/DesignSystem/example` sem barra final com o `index.html` da app (nota 1 do relatório 1, inalterada); o GitHub Pages redireciona para a barra final.
2. Sugestão ao planeador (já feita pelo programador): o `test-pages.mjs` poderia clicar em "Live example" a partir de "Getting started".

**Testes adicionados pelo testador:** nenhum.

### DS-049 · Referência técnica e apresentação do projeto (versão inicial) — Relatório 1 — 2026-12-17

- **Commit testado:** 34e39e4 (5c63af4 só toca nos registos; ambos presentes no histórico de `develop`; antes de começar não havia alterações por guardar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (inclui Prettier nos dois documentos) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1209, docs 177, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Cobertura e referências | script próprio e independente do do programador (`apps/docs/coverage/qa/qa49.mjs`, ignorada pelo git) | ✔ |
| Amostra de referências | `apps/docs/coverage/qa/sample49.mjs` | ✔ |

**Critérios de aceitação:**
- [x] Os dois documentos existem e estão em inglês (leitura integral do `project-overview.md` e do cabeçalho e de amostras do `technical-reference.md`).
- [x] Cobertura: `git ls-files` menos as exclusões dá 379 ficheiros; `technical-reference.md` tem 379 títulos `###`, todos únicos; zero em falta e zero a mais (o comando `comm` do programador usa substituição de processos, que as permissões recusaram, por isso a comparação foi repetida em Node com o mesmo filtro). Grupos `##` pela ordem pedida: tokens, ui, icons, docs, example e raiz (`Repository root`).
- [x] Cinco entradas (Purpose, Exports and functions, Patterns, Tools, Tasks) em todas as secções que não são teste nem story; os únicos dois casos assinalados pelo meu script (`tests/consumer/test/cjs.test.cjs` e `esm.test.mjs`) são testes com uma só linha, o que é correto. Todas as secções de testes e stories têm uma só linha.
- [x] Símbolos dos `index.ts` não gerados: 29 ficheiros (27 de componentes, `packages/ui/src/index.ts` e `packages/tokens/src/index.ts`); extraídos os nomes exportados com a API do TypeScript e procurada a referência `` `nome` — `ficheiro:linha` `` na secção do próprio ficheiro: zero em falta.
- [x] Referências `path:line`: das 801, verifiquei por script que cada uma aponta para uma linha que contém o nome (ou, nas reexportações em várias linhas, para a linha `export {` / `export type {` que as inicia; nos JSON, para a chave de topo) e que as referências em `.ts`/`.tsx` começam numa linha de declaração: zero erradas. Amostra manual de 27 referências em 6 grupos (tokens, ui/Button, ui/Table, ui/Dialog, ui/utils, icons, apps/docs, apps/example, scripts, tests), por exemplo `packages/ui/src/Table/useTableSort.ts:70` (`export function useTableSort`), `packages/ui/src/Dialog/Dialog.tsx:192` (`export const DialogBody`), `packages/ui/src/utils/cx.ts:4`, `packages/tokens/scripts/build.mjs:7`, `apps/example/src/data.ts:98`, `apps/docs/.storybook/ScrollableTable.tsx:8`, `packages/icons/src/IconBase.tsx:3`, `packages/ui/src/Dialog/index.ts:12`: todas na linha certa.
- [x] Tasks: para 255 secções com `git log --follow` (as dos dois documentos novos excluídas por ainda não terem histórico), o conjunto de IDs do documento é igual ao dos assuntos dos commits: zero incoerências.
- [x] `project-overview.md`: zero backticks, zero barras, zero extensões de ficheiro (`.ts`, `.tsx`, `.css`, `.json`, `.md`, `.mjs`, `.js`, `.mdx`, `.yml`), nenhuma linha com três backticks. Termos técnicos explicados na primeira ocorrência (componentes, design tokens, React, npm, WCAG 2.1 AA, leitor de ecrã); sem nomes de ficheiros nem caminhos.
- [x] `project-overview.md` lista os 25 componentes do âmbito (verificado por script) mais DataTable e VisuallyHidden, todos `Ready`; comparado com a tabela-índice: DS-010 a DS-035 e DS-051 a DS-057 estão `Concluído`, logo `Ready`. A tabela de fases coincide com a tabela-índice (Fundações, Formulários, Overlays e feedback, Layout e dados todas `Concluído`; Publicação e Documentação com tarefas em aberto, `In progress`). Secções de qualidade, próximos passos e data `2026-12-17`. Contagens verificadas: 30 ícones (30 ficheiros em `generated/`), cerca de 1500 testes (1516 unitários).
- [x] `pnpm lint` com código 0.
- [x] Nenhum outro ficheiro alterado: `git show --stat 34e39e4 5c63af4` mostra só os dois documentos e os registos do fluxo; `.claude/`, `.github/`, `CLAUDE.md` e `aprovacoes.md` não tocados.
- [x] G1 a G3: sem dependências novas; changeset não aplicável (documentação); commit com ID e em inglês.

**Testes exigidos:** não aplicável (tarefa só de documentação). Verificações do testador (cobertura, amostra de referências, apresentação) feitas como acima.

**Acessibilidade dos documentos:** `technical-reference.md` tem um `#`, os grupos `##` e os ficheiros `###`, sem saltos; `project-overview.md` tem `#` e `##`, sem saltos; as duas tabelas têm linha de cabeçalho.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. O comando `comm` registado pelo programador usa substituição de processos, recusada pelas permissões do testador; a comparação foi repetida em Node.
2. As descrições dos seletores CSS são genéricas e os Patterns/Tools são deduzidos por regras (como o programador avisou); fora do critério de cobertura.
3. A referência a "git log --follow" dos dois documentos novos só existirá depois do commit; as secções deles têm `DS-049`.

**Testes adicionados pelo testador:** nenhum (scripts só em `apps/docs/coverage/qa/`, ignorada pelo git).

### DS-061 · "Getting started": ligação para "Accessibility/Conformance" — Relatório 1 — 2026-12-18

- **Commit testado:** c9fd742 (presente no histórico de `develop`, seguido de 819ff97 só com registos; `git status` limpo antes de começar; o registo em `02-desenvolvimento.md` não tem o hash, foi fornecido pelo orquestrador)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` (ESLint, Stylelint, Prettier) | ✔ |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1209, docs 171 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) + teclado em browser | ✔ |
| Build | `pnpm build` | ✔ |
| Browser | `apps/docs/coverage/qa/qa61.mjs` (ignorada pelo git) sobre o `storybook-static` | ✔ |

**Critérios de aceitação:**
- [x] Entrada na secção de ligações, em inglês, no formato das restantes, com destino `?path=/docs/accessibility-conformance--docs` — `git show c9fd742`: uma linha acrescentada, `[Accessibility conformance](...): how each component meets WCAG 2.1 AA.`; no browser o `href` é o esperado e o texto da entrada é o descrito.
- [x] A frase de apresentação não foi reescrita — o diff só toca numa linha da secção "Next steps" (capturas: texto inicial intacto).
- [x] `getting-started.test.ts`: o caso passou a "links to the accessibility conformance page", verifica a existência de `accessibility.mdx`, o `Meta title`, o id derivado e a ligação; o ramo condicional foi removido (leitura do ficheiro e do diff; teste verde). O 6 skipped são do `pages.test.ts` (site não construído), sem relação.
- [x] Ao seguir a ligação abre "Accessibility/Conformance": o id `accessibility-conformance--docs` existe no `index.json` do `storybook-static`; em Chromium, clique e Enter (a ligação focada por teclado) levam a `?path=/docs/accessibility-conformance--docs`, título "Accessibility / Conformance - Docs", h1 "Accessibility conformance", nos temas claro e escuro (o tema escuro mantém-se no URL), sem erros de consola nem de página.
- [x] Sem erros ortográficos nem conteúdo provisório; o teste de "placeholders" continua verde (leitura da linha).
- [x] Nenhuma alteração em `packages/` nem em `accessibility.mdx` — `git show --stat c9fd742` só lista `getting-started.mdx` e `getting-started.test.ts`.
- [x] G1 a G3: sem dependências novas, sem changeset (`apps/docs` privado), commit em inglês com o ID.

**Testes exigidos:**
- Unitário novo: existe e não é trivial (verifica ficheiro, título, id derivado e destino da ligação). Hierarquia de títulos: teste existente verde; no browser h1 > h2 sem saltos (a ligação nova não acrescenta títulos).
- Prova negativa: o programador regista-a; o teste verifica o destino exato `](?path=/docs/<id>)` pelo que um destino `--story` falharia (verificado por leitura da asserção; não alterei ficheiros de produção).
- Acessibilidade: texto da ligação descritivo; focus visível (outline `auto 1px`); `pnpm test:a11y` verde. O programador não o correu, o testador sim.
- Visual: "Getting started" é a página inicial (a raiz redireciona para `?path=/docs/getting-started--docs`) e a ligação funciona nos dois temas.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. As páginas de docs são brancas nos dois temas (nota da DS-040/relatório 5), logo o contraste da ligação é igual nos dois.
2. O contorno de foco medido é o `auto` do browser (`rgb(16,16,16)`), visível sobre o fundo branco.

**Testes adicionados pelo testador:** nenhum (script só em `apps/docs/coverage/qa/`, ignorada pelo git).

### DS-063 · READMEs dos pacotes: ligações para o Storybook publicado — Relatório 1 — 2026-12-25

- **Commit testado:** f2b0711 (no histórico de `develop`; `git status` limpo antes de começar; o registo em `02-desenvolvimento.md` diz "nenhum commit" porque o commit foi feito depois pelo orquestrador, e o hash foi confirmado com `git show --stat`)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; pré-existente, commit externo "Update tokens.test.ts", fora do âmbito). ESLint, Stylelint e Prettier não apontam nenhum ficheiro da DS-063 |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 174 + 6 skipped, example 28); repetido `pnpm --filter docs test` com o site construído: 180 passed, 0 skipped | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build`, `pnpm build:docs`, `pnpm build:pages` | ✔ |
| Pages | `pnpm test:pages` | ✔ (código 0) |
| Pacotes | `pnpm verify:package` (publint, attw, 9 testes do consumidor; os tarballs incluem os três README) | ✔ |

**Critérios de aceitação:**
- [x] `packages/ui/README.md`: sem `pnpm storybook`; liga para o "published Storybook" (`?path=/docs/getting-started--docs`) e para "Accessibility conformance" (`?path=/docs/accessibility-conformance--docs`) — `git show f2b0711` e leitura.
- [x] `packages/tokens/README.md`: secção "Documentation" liga para Colour tokens, Spacing/type/other scales e Light and dark theme; sem `pnpm storybook`. Usa `?path=/story/` porque `Foundations/*` não tem página docs (confirmado no `index.json`).
- [x] `packages/icons/README.md`: secção "Documentation" nova com a galeria `icons-icons--docs`; "Credits" e "License" mantêm-se.
- [x] Nenhum dos três contém `pnpm storybook`, `localhost`, `apps/` nem `.mdx` (teste de conteúdo verde; confirmado pela prova negativa).
- [x] `README.md` da raiz e `apps/docs/README.md` não mudam (`git diff f2b0711~1 f2b0711` sem saída para estes ficheiros).
- [x] Todas as ligações usam o URL base de `pagesUrl(readRepository())`; o teste exige o prefixo e que qualquer URL `github.io` comece por ele.
- [x] Ids existentes no `index.json` do `storybook-static` construído: `getting-started--docs`, `accessibility-conformance--docs`, `foundations-colors--colors`, `foundations-scales--spacing`, `foundations-theme--default`, `icons-icons--docs` (verificados com `grep` e pelo teste novo).
- [x] Texto das ligações descritivo, em inglês, sem "here" nem "click".
- [x] Changeset `patch` para `ui`, `tokens` e `icons` (`.changeset/ds-063-readme-links.md`).
- [x] `pnpm verify:package` passa; tarballs com os READMEs.
- [x] G1 a G3: sem dependências novas; Prettier limpo nos ficheiros da tarefa; commit em inglês com o ID.

**Testes exigidos:**
- `readme-content.test.ts`: exige a ligação com o URL base, proíbe os quatro textos e mantém a proibição de npm; não é trivial.
- `pages.test.ts` (ids contra `index.json`): extrai os ids `?path=/docs|story/` dos três READMEs; exige pelo menos um por README; só corre com o site construído (0 skipped depois de `build:pages`).
- Prova negativa (feita pelo testador, a programadora não a registou; a especificação diz "não commitada", por isso não é entrega): (1) `accessibility-conformance--story` no README do ui faz o teste dos ids falhar (`accessibility-conformance--story: expected false to be true`); (2) `pnpm storybook` no README do icons faz o teste de conteúdo falhar. Ambas as alterações foram repostas; `git status` confirma que só mudou o registo do fluxo.
- Acessibilidade: títulos sem saltos (a secção nova é `##`); testes da DS-046 verdes.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha por `packages/tokens/src/tokens.test.ts` (Prettier), alterado pelo commit externo "Update tokens.test.ts". Fora do âmbito da DS-063; a especificação não pede lint global verde. Convém corrigir antes de o CI correr.
2. As ligações só abrem depois de o GitHub Pages estar ativo (nota da tarefa; passo do João).
3. O `02-desenvolvimento.md` não regista a prova negativa; o testador fê-la.

**Testes adicionados pelo testador:** nenhum.

### DS-064 · Páginas MDX do Storybook a 320px: blocos de código focáveis, focus visível nos botões "Copy", nomes próprios das regiões de tabela e `pnpm test:a11y:docs` — Relatório 1 — 2026-12-25

- **Commit testado:** ad5fef8 (no histórico de `develop`; `git status` limpo antes de começar; o registo em `02-desenvolvimento.md` diz "nenhum commit" porque o commit foi feito depois pelo orquestrador; hash confirmado com `git show --stat`)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; commit externo, fora do âmbito; nota 1). ESLint, Stylelint e Prettier não apontam nenhum ficheiro da DS-064 |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 186 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes); `pnpm test:a11y:reflow` (34 suites, 238 testes); `pnpm test:a11y:docs` (4 páginas x 2 larguras, código 0) | ✔ |
| Build | `pnpm build`, `pnpm build:docs` | ✔ |
| Browser | script em `apps/docs/coverage/qa/` (não commitado): axe `wcag2a/2aa/21a/21aa`, scrollWidth, nomes das regiões, Tab, setas, capturas, nos dois valores de `globals=theme` | ✔ |

**Critérios de aceitação:**
- [x] Script `pnpm test:a11y:docs` (raiz e `apps/docs`) — lido `apps/docs/scripts/test-a11y-docs.mjs`: reutiliza `startServer` de `preview-pages.mjs`, páginas do `index.json` (`type: "docs"` + tag `unattached-mdx`, 4 páginas, nada escrito à mão), axe com as quatro tags, `scrollWidth` <= largura, Tab com indicador de focus, `process.exit(1)` com página, largura, regra e seletor. Sem dependências novas (`git diff --stat`: só uma linha em cada `package.json`). Corrido: código 0; com falha provocada, código 1 e lista completa (provas negativas abaixo).
- [x] (a) A 320px sem `scrollable-region-focusable` — opção "deixa de fazer scroll" (quebra de linha em `.docblock-source pre div`), justificada em `02-desenvolvimento.md`. No browser: 0 elementos com scroll horizontal dentro de `.docblock-source` nas 4 páginas, 320px e 1280px, nos dois valores de tema; axe sem violações. Como não há blocos focáveis, a parte "setas e Tab sem armadilha" aplica-se só às regiões de tabela: com focus na região da conformidade a 320px, ArrowRight levou `scrollLeft` de 0 para 120 (scroll suave) e Tab/Shift+Tab saem e voltam sem armadilha.
- [x] (d) Botões "Copy" com `:focus-visible` — computado: `outline: 2px solid rgb(37,99,235)`, offset 2px (`--ds-focus-ring-width`, `--ds-focus-ring-offset`, `--ds-color-primary-600`, a mesma cor das tabelas). Contraste calculado: 5,17:1 contra a página branca e 3,30:1 contra o fundo do bloco (#1b1c1d), ambos >= 3:1. Capturas: `ds064-gs-copy-0.png`, `ds064-copy-zoom.png`.
- [x] (c) Nomes das regiões — árvore de acessibilidade/`aria-label` no browser: Theming "How themes are resolved table", Styling "Classes and data attributes table", Conformance "Components table"; Getting started sem tabelas. Nenhuma região se chama "Table" e não há nomes repetidos (uma região por página; a lógica de repetidos " (1)", " (2)" só é coberta pelo teste unitário). `ariaSnapshot` da página de conformidade: `region "Components table"`.
- [x] `docs.css` sem comprimentos de `outline` à mão — lido; `.docs-table-scroll:focus-visible` usa `var(--ds-focus-ring-width)` e `var(--ds-focus-ring-offset)`; o teste de configuração exige-o.
- [x] Conteúdo das quatro páginas MDX não muda — `git diff --stat c549e37 HEAD`: nenhum `.mdx` alterado (só `.storybook/`, scripts, teste, README, `package.json`).
- [x] `pnpm test:a11y:docs` sai com 0 depois de `pnpm build:docs` — corrido. Pedido do passo para `ci.yml` registado em "Decisões para o João" no `02-desenvolvimento.md`; `.github/` intocado.
- [x] `apps/docs/README.md` documenta o comando (linha 15 e seguintes).
- [x] G1 a G3 — sem dependências novas, sem changeset (`apps/docs` privado), Prettier/ESLint/Stylelint limpos nos ficheiros da tarefa, commit em inglês com o ID.

**Testes exigidos:**
- `apps/docs/src/scrollable-table.test.ts` (12 testes): nome do título anterior (`headingName`), `h3` mais próximo, sem título, nomes únicos, nome explícito, nunca "Table", região focável; configuração de `docs.css` (focus dos botões com `var(--ds-focus-ring-*)`, sem `px` em `outline`, quebra de linha). Não triviais.
- Desvio 1 (sem teste axe com o helper da DS-009 em `apps/docs`): confirmado que `apps/docs` não tem `jsdom` nem `vitest-axe` (`package.json`) e que acrescentá-los violaria G1. A cobertura axe das regiões de tabela e das páginas é feita no browser real por `test:a11y:docs`. Aceite: o requisito é de testes, não de critério de aceitação, e o comportamento está coberto.
- Desvio 2 (focus nos elementos de `.docblock-source` só conta `outline`): mais estrito do que o critério, e é o que torna possível a prova negativa (o Storybook dá aos "Copy" uma sombra interna). Aceite.
- Desvio 3 (sufixo " table" nos nomes): o critério pede que o nome derive do título e que "diga o que lista", com "Component conformance" só como exemplo ("ex."). "Components table" deriva do `h2` "Components" e a tabela lista componentes. Aceite (ver sugestão 2).
- Prova negativa, repetida pelo testador (temporária, reposta; `git status` confirma): (i) `aria-label="Table"` fixo em `ScrollableTable.tsx`: 2 testes falham ("uses the explicit name when there is one" e "is never named Table"). (ii) seletor da quebra de linha estragado (`divX`, no CSS construído em `storybook-static`): `pnpm test:a11y:docs` sai com 1 e lista 16 `scrollable-region-focusable` nas 3 páginas com blocos a 320px. (iii) seletor da regra de focus dos "Copy" estragado: sai com 1, `focus: no indicator on button.css-otxova "Copy"` nas 3 páginas, a 320px e 1280px. Depois de repor, `pnpm test:a11y:docs` volta a 0.
- Teclado em "Getting started" a 320px: Tab percorre 7 botões "Copy" e 1 botão da página, todos com anel `outline` de 2px, depois as ligações (indicador nativo do Chromium), e sai do documento; Shift+Tab volta atrás.
- Capturas (não commitadas): `apps/docs/coverage/qa/ds064-gs-copy-0.png`, `ds064-copy-zoom.png`, `ds064-conformance-table-focus.png`.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha por `packages/tokens/src/tokens.test.ts` (Prettier), commit externo, fora do âmbito (indicado pelo João).
2. O anel do botão "Copy" fica cortado nos lados direito e inferior, porque o botão está encostado ao canto do bloco, que tem `overflow` escondido (`ds064-copy-zoom.png`). Os lados superior e esquerdo mostram o anel completo, por isso o indicador é visível e cumpre o critério; os testes só leem o `outline` computado e não o detetariam.
3. Os testes não cobrem a derivação do nome no DOM (o `useLayoutEffect` de `ScrollableTable`): se fosse removido, os testes unitários e `test:a11y:docs` continuariam verdes e todas as regiões ficariam "Data table". Verifiquei o comportamento real no browser; convém que `test:a11y:docs` passe a falhar com regiões sem nome próprio, repetidas ou chamadas "Table".
4. O nome "Components table" é descritivo mas genérico; um `h2` mais específico ou um nome explícito (alteração ao MDX) diria melhor o que a tabela lista.
5. O 02-desenvolvimento.md refere "nenhum commit" (modo autónomo); o commit é ad5fef8.

**Testes adicionados pelo testador:** nenhum.

### DS-065 · Páginas `docs` dos componentes (autodocs) a 320px e 1280px: auditoria axe e reflow — Relatório 1 — 2026-12-28

- **Commit testado:** 5926f17 (mais 5730854, só registo de fluxo)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; ficheiro externo à tarefa, já assinalado nos relatórios da DS-064 e na iteração do programador; nota 1). ESLint, Stylelint e Prettier não apontam nenhum ficheiro da DS-065 |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 197 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y`, `:reflow`, `:sizes` (34 suites, 238 testes cada); `pnpm test:a11y:docs` (32 páginas x 2 larguras, código 0, corrido 2 vezes com resultado verde, antes e depois da prova negativa) | ✔ |
| Build | `pnpm build`, `pnpm build:docs` | ✔ |
| Browser | script em `apps/docs/coverage/qa/` (não commitado, ignorado pelo git; a pasta temporária fora do repositório foi recusada pelas permissões): axe `wcag2a/2aa/21a/21aa`, `scrollWidth`, regiões, Tab, setas, capturas; Button, Table, DataTable, Icons a 320px e 1280px | ✔ no tema claro (ver nota 2 para o escuro) |

**Critérios de aceitação:**
- [x] `pnpm test:a11y:docs` cobre todas as páginas `docs` lidas do `index.json` — lido o script: filtra `entry.type === 'docs'` (sem lista à mão), axe com as quatro tags, `scrollWidth` a 320px e 1280px, focus visível por Tab. `index.json` tem 32 entradas `docs` (4 MDX, 27 de componentes, `icons-icons`); não existem entradas `docs` de fundações (as páginas de Foundations são só stories), logo nada ficou por cobrir. Corrido: 32 páginas x 2 larguras, código 0.
- [x] Auditoria registada antes de corrigir — tabela em `02-desenvolvimento.md` (página/regra/largura/origem, resumo por regra com nós). Aceite o resumo por regra; a tabela por página está em `coverage/qa/` (não commitada).
- [x] Violações do repositório corrigidas sem mudar `packages/ui` além de stories — `git show --stat 5926f17`: em `packages/ui` só `Select/Select.stories.tsx`; nenhum componente, `.css`, API ou `package.json`. Nada em `.github/`, `.claude/`.
- [x] Tabela de props por configuração do Storybook — `parameters.docs.page: DocsPage` em `preview.tsx`, `ArgTypes` no lugar de `Controls`; no browser, 0 widgets de controlo (`input/select/textarea/button`) na tabela e linhas de props com descrição (Button 11, DataTable 15, Table 4, Icons 2). Descrições JSDoc mantidas.
- [x] Reflow — `scrollWidth` = 320 (e 1280) nas quatro páginas da amostra, nos dois valores de `globals=theme`; tabela de props em `div[role=region][aria-label=Props][tabindex=0]` (`scrollWidth` 436 > `clientWidth` 280 em Button). As tabelas de `Table`/`DataTable` das stories estão em regiões focáveis com nome (`Team members`, `Sortable team members`; as de `DataTable` pelo `aria-labelledby` da legenda "People").
- [x] Exceções — não há nenhuma: `pnpm test:a11y:docs` passa sem lista; teste confirma que o script não contém lista de exceções. Os testes de exceções e da secção "Known limitations" não se aplicam (a lista é vazia). Aceite.
- [x] `pnpm test:a11y:docs` com 0; `test:a11y`, `:reflow`, `:sizes` verdes — corridos.
- [x] Sem alterações a `packages/ui` (exceto story), `.css` ou `.github/` — `git show --stat`.
- [x] G1 a G3 — `git show --stat 5926f17`: nenhum `package.json`, nenhum changeset (`apps/docs` privado), commit em inglês com o ID.

**Testes exigidos:**
- `apps/docs/src/docs-pages.test.ts` (11 testes): `parameters.docs.page` definido em `preview.tsx`; `DocsPage` usa `ArgTypes` e nunca `Controls`; mantém Title/Subtitle/Primary/Stories/Description; `ScrollRegion` renderiza `role="region"`, `aria-label` e `tabindex="0"`; moldura de tema em docs; `fenceJsxExamples` (3 casos); o script lê `type === 'docs'` e não tem lista de exceções; Select fechado em docs. São testes sobre o texto-fonte (`?raw`), por isso só detetam a configuração e não o resultado no browser; o resultado é coberto por `test:a11y:docs`. Aceite.
- Prova negativa (temporária, reposta; `git status` limpo): `Controls` no lugar de `ArgTypes` em `DocsPage.tsx`: `docs-pages.test.ts` falha 2 testes; depois de `pnpm build:docs`, `pnpm test:a11y:docs` sai com 1 e lista `aria-allowed-attr`, `select-name`, `color-contrast` (`.rejt-*`) e `list` em muitas páginas, a 320px e 1280px. Reposto e reconstruído: volta a 0. A prova da lista de exceções não se aplica (não há lista).
- Teclado em `Table` a 320px: Tab percorre os botões da página, a região "Team members" e "Show code" de cada story, a região "Props" (outline sólido de 2px), depois as regiões ordenáveis e os botões "Name/Role/Balance/Joined"; nenhuma armadilha. Com focus em "Props", ArrowRight x2 move `scrollLeft` de 0 para 80 (máximo 86); Shift+Tab sai da região e Tab volta a entrar.
- Capturas (não commitadas): `apps/docs/coverage/qa/ds065-components-button-320.png`, `ds065-components-datatable-320.png`, `ds065-table-props-focus-320.png`, `ds065-showcode-focus.png`.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), ficheiro fora do âmbito, igual ao relatório 1 da DS-064.
2. Tema escuro: com `globals=theme:dark` a página `docs` continua branca (fora de âmbito: "tema escuro nas páginas de docs") e as stories embebidas usam os tokens escuros, o que dá `color-contrast` em Button (1 nó, `Ghost`, 1,04:1) e DataTable (7 nós, resumo da paginação a 1,48:1) a 320px e 1280px. Não afeta `test:a11y:docs`, que corre no tema por defeito. Sugestão ao planeador: tarefa para pintar a página `docs` com o tema do toolbar ou desligar o toggle de tema nas páginas `docs`.
3. A verificação de focus ignora o conteúdo de overlays abertos por stories (desvio 2 do programador). Aceite: esse conteúdo é auditado com focus por `pnpm test:a11y`.
4. O indicador de focus de "Show code" é uma barra interior de 3px `#029cfd` (sombra do Storybook, sem `outline`), cerca de 2,9:1 contra o branco. Visível e sem exigência de contraste no WCAG 2.1 AA para o indicador, mas abaixo dos 3:1 que o projeto usa nos seus próprios anéis; vem do código do Storybook.
5. O passo `pnpm test:a11y:docs` no `ci.yml` é pedido ao João (`.github/` não é dos agentes); consta de "Decisões para o João" em `02-desenvolvimento.md`.

**Testes adicionados pelo testador:** nenhum.

### DS-067 · `pnpm test:pages`: seguir a ligação "Live example" a partir de "Getting started" — Relatório 1 — 2026-12-28

- **Commit testado:** 0c2676c (mais 9e01db4, só registo de fluxo); `git status` limpo no início, branch `develop`
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; ficheiro fora da tarefa, igual aos relatórios das DS-064 e DS-065; nota 1). ESLint, Stylelint e Prettier não apontam nenhum ficheiro da DS-067 |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 204, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pages | `pnpm build:pages` e `pnpm test:pages` | ✔ código 0 ("test:pages passed") |

**Critérios de aceitação:**
- [x] Passo novo (5) em `test-pages.mjs` — lido o código: abre `?path=/docs/getting-started--docs`, `frameLocator('#storybook-preview-iframe').getByRole('link', { name: 'Live example' })`, clica, `page.waitForURL` com `url.href === ${origin}${base}example/` (comparação exata) e h1 "Overview" visível. Corrido: passa.
- [x] Volta com teclado — `link.focus()` + `keyboard.press('Enter')`, mesmo URL e h1 (o ciclo `['click','keyboard']` cobre os dois).
- [x] `page.reload()` e "Overview" visível — feito após a volta do clique (desvio documentado pelo programador: a volta de teclado termina no mesmo URL; aceite, a prova de navegação real fica feita uma vez).
- [x] Mensagens por condição e código ≠ 0 — três ramos distintos em `failures` (ligação não encontrada, URL de topo errado com o URL obtido, h1 ausente), mais o de reload; o `response >= 400` mantém-se. Prova negativa feita por mim (ver abaixo): código 1 com a mensagem do passo novo.
- [x] `preview-pages.mjs` — pasta sem `/` final dentro de `base` dá 301 com `Location` com `/` e query preservada; raiz sem barra mantém o 301 para `base`; ficheiros sem redirecionamento (lido o código e coberto pelo teste unitário).
- [x] Comentário de cabeçalho de `test-pages.mjs` lista o passo 5.
- [x] `pnpm build:pages && pnpm test:pages` sai com 0 — corrido (duas vezes, antes e depois da prova negativa).
- [x] Nenhum ficheiro de `.github/`, `packages/`, `apps/example/` nem `getting-started.mdx` mudou — `git diff --stat 5926f17 HEAD` sobre esses caminhos vazio; `git show --stat 0c2676c` só toca `apps/docs/scripts/*` e `pages.test.ts`.
- [x] G1 a G3 — sem `package.json` alterado, sem dependências novas, sem changeset (`apps/docs` privado), commit em inglês com o ID.

**Testes exigidos:**
- `apps/docs/src/pages.test.ts`, bloco "preview server folder redirects": `startServer` sobre pasta temporária com `sub/index.html`; cobre `sub` (301 e `Location` `<base>sub/`), `sub?x=1` (301, `<base>sub/?x=1`), `sub/` (200), `sub/index.html` (200) e `/repo` sem barra (301 para `<base>`). Verificam estado e cabeçalho, não são triviais. Passam (docs 204 testes).
- Prova negativa (temporária, reposta; confirmado por `git status` e novo `build:pages`): troquei a âncora por `[Live example](./example/)`, `pnpm build:pages` e `pnpm test:pages` deu código 1 com "live example (click): top window is at http://127.0.0.1:6008/example/, expected http://127.0.0.1:6008/DesignSystem/example/" (e a mesma para teclado). Âncora reposta, `pnpm build:pages && pnpm test:pages` volta a código 0.
- Acessibilidade: a ligação é encontrada por papel e nome acessível, não por seletor CSS; focus + Enter fazem parte do passo.
- Visual/Storybook: não aplicável; `pnpm test:a11y` verde.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente e fora do âmbito; continua por corrigir (sugestão ao planeador já registada).
2. Não consegui correr a variante `PAGES_SERVE_ROOT=1 pnpm test:pages`: o comando com prefixo de variável de ambiente foi recusado pelas permissões ("This command requires approval"). Não é necessária para os critérios; a prova negativa da âncora cobre o caminho de falha.
3. O teste unitário usa uma porta aleatória entre 6100 e 6899; risco mínimo de colisão, sem impacto observado.

**Testes adicionados pelo testador:** nenhum.

### DS-068 · `pnpm check:reference`: verificação automática da referência técnica (cobertura, `path:line` e estrutura) — Relatório 1 — 2026-12-29

- **Commit testado:** 7ff8edc (mais c027ebd, só registo de fluxo); `git status` limpo no início, branch `develop`
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; ficheiro fora da tarefa, igual aos relatórios das DS-064, DS-065 e DS-067; nota 1). ESLint, Stylelint e Prettier não apontam nenhum ficheiro da DS-068 |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 219 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Referência | `pnpm check:reference` | ✔ código 0: `389 files, 852 references, 0 problems` |

**Critérios de aceitação:**
- [x] `scripts/check-reference.mjs` e `pnpm check:reference` — `package.json` ganha só essa linha (`git diff 7ff8edc~1 7ff8edc -- package.json`); script em Node puro, sem dependências novas; corrido.
- [x] Verificações (a), (b), (c) sem parar no primeiro erro — cobertas pelos testes de relatório ("lists the problems grouped by check": dois problemas em (a) e (b) no mesmo resultado) e pela prova negativa.
- [x] Saída e códigos — código 0 com a linha de resumo; com uma referência alterada, código 1, lista agrupada por `(b) references` e resumo `... 1 problems` (prova negativa abaixo).
- [x] Funções puras exportadas e `scripts/check-reference.d.mts` presentes; `pnpm typecheck` verde; os testes importam-nas.
- [x] Fora de `pnpm test` — o script `test` não o inclui; os testes usam só dados de exemplo.
- [x] Sai com 0 sobre o repositório real — corrido.
- [x] Introdução de `docs/technical-reference.md` (linha 10) menciona `pnpm check:reference`; `docs/workflow/` só aparece como exclusão, não como fonte do formato.
- [x] Nada em `.claude/`, `.github/` ou `CLAUDE.md` — `git show --stat 7ff8edc` só toca 5 ficheiros (teste, referência, `package.json`, `.d.mts`, `.mjs`).
- [x] G1 a G3 — sem dependências novas, sem changeset (nenhum pacote publicado muda), commit em inglês com o ID.

**Testes exigidos:**
- `apps/docs/src/check-reference.test.ts` (21 casos, lidos um a um): cobertura (em falta, a mais, quatro exclusões, duplicado, completo), referências (certa, desviada com sugestão, ficheiro inexistente, além do fim, reexportação em várias linhas e de tipo, seletor CSS, prefixo de outra classe, chave JSON de topo e aninhada), estrutura (sem Tasks, teste com duas linhas, grupos fora de ordem) e relatório. Verificam conteúdo das mensagens e não só ausência de erro; não são triviais. Passam.
- Verificação independente: `grep -c "^### "` dá 389 secções (iguais aos 389 ficheiros da lista `git ls-files` com as exclusões, via `git ls-files` com `:(exclude)`) e um `grep -cE` sobre as linhas de referência dá 852; coincide com o script (389 files, 852 references).
- Prova negativa minha (temporária, reposta): `useTableSort.ts:70` passado a `:71` em `docs/technical-reference.md` deu código 1 com "(b) references: 1 problem(s)" e "the declaration is at line 70". Reposto; `git status` mostra apenas os ficheiros de registo de fluxo.
- Acessibilidade e Storybook: não aplicável (sem browser), conforme a especificação.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente e fora do âmbito; continua por corrigir.
2. A verificação (b) aceita o nome em qualquer parte da linha (como a especificação); não confirma que é a primeira ocorrência de um seletor CSS (assinalado pelo programador).
3. A coluna **Tasks** não é verificada (fora de âmbito); as secções antigas que as DS-065 e DS-067 tocaram não listam esses IDs.
4. O `pnpm check:reference` na regra do `finalizador` e no `ci.yml` fica como decisão do João (já registada por o programador).

**Testes adicionados pelo testador:** nenhum.

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote — Relatório 1 — 2026-12-29

- **Commit testado:** 22bbf36 (mais a3b857a, só registo de fluxo); `git status` limpo no início, branch `develop`
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; pré-existente, fora da tarefa; nota 1). Nenhum ficheiro da DS-066 é apontado |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 226 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pacote | `pnpm verify:package` | ✔ (mas os tarballs não têm CHANGELOG; falha 1) |
| Referência | `pnpm check:reference` | ✔ `390 files, 852 references, 0 problems` |
| Changesets | `pnpm changeset status` | ✔ patch em icons, tokens e ui, igual ao antes |

**Critérios de aceitação:**
- [x] CHANGELOG de `tokens` — lido o ficheiro: a entrada `51a7049` descreve temas claro e escuro, paleta, escalas, larguras de borda, anel de focus, sombras semânticas e exportação TypeScript; sem componentes nem props.
- [x] CHANGELOG de `icons` — a entrada descreve subconjunto do Lucide, componentes React, `size`, `title` e `aria-hidden` por omissão; "Patch Changes" (`f223b83`) mantém-se.
- [x] `packages/ui/CHANGELOG.md` não muda — `git diff 22bbf36~1 HEAD -- packages/ui` vazio.
- [x] Títulos, secções e hashes mantêm-se — diff do commit só altera o corpo de `51a7049`.
- [x] Versões, `.changeset/` e lockfile sem alterações (diff vazio); `changeset status` igual.
- [ ] `pnpm verify:package` passa e os tarballs incluem os CHANGELOG corrigidos — FALHA parcial: `verify:package` passa, mas a lista "Tarball Contents" de `tokens` (dist/*, LICENSE, package.json, README.md) e de `icons` (dist/*, LICENSE, LICENSE-LUCIDE, package.json, README.md) não contém `CHANGELOG.md`. O campo `files` de ambos (`["dist"]` e `["dist","LICENSE-LUCIDE"]`) não o inclui e o npm/pnpm não o acrescenta sozinho. Os textos corrigidos não chegam, por isso, ao tarball nem à página do npm.
- [x] G1 a G3 — sem dependências novas; Prettier não aponta os Markdown alterados nem o teste.

**Testes exigidos:**
- `apps/docs/src/changelogs.test.ts` (7 casos, lidos um a um): lista de exportações lida de `packages/ui/src/index.ts`; versão 1.0.0 igual ao `package.json`; três secções presentes; nenhuma exportação do `ui` nem `sideOffset`, `focusableWhenDisabled`, `colSpan` na secção 1.0.0. Verificam conteúdo; não são triviais. Passam.
- Prova negativa: a do programador está registada em 02-desenvolvimento.md; não repeti (o teste compara listas e o caso `toEqual([])` mostra os nomes encontrados).
- Acessibilidade e Storybook: não aplicável.

**Falhas encontradas:**
1. Os tarballs de `@up201905892/tokens` e `@up201905892/icons` não incluem `CHANGELOG.md`. Reproduzir: `pnpm verify:package` e ver "Tarball Contents" (ou `pnpm --filter @up201905892/tokens pack`). Esperado (critério 6): CHANGELOG corrigido no tarball. Obtido: ausente. Ficheiros prováveis: `packages/tokens/package.json` e `packages/icons/package.json` (campo `files`), ou a especificação do critério, se o João decidir que o CHANGELOG não deve ir no pacote (decisão a registar).

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente; igual aos relatórios anteriores.
2. O texto de `tokens` menciona "Stylelint rejects literal lengths" (regra do repositório, não conteúdo do pacote); não viola o critério, mas é ruído para quem lê o npm.
3. A entrada "Major Changes" de `tokens` e `icons` fala em "components, props, design tokens and icons"; é texto genérico mantido pelo critério 4.

**Testes adicionados pelo testador:** nenhum.

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote — Relatório 2 — 2026-12-29

- **Commit testado:** 5b87237 (mais 79ac14d, só registo de fluxo); `git status` limpo no início, branch `develop`
- **Resultado:** Reprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; pré-existente, fora da tarefa; nota 1). Nenhum ficheiro da DS-066 é apontado |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 226 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pacote | `pnpm verify:package` | ✔ ("Tarball Contents" de `tokens` e `icons` já inclui `CHANGELOG.md`; publint e attw sem problemas; consumidor 9/9) |
| Referência | `pnpm check:reference` | ✘ 2 problemas (falha 1) |
| Changesets | `pnpm changeset status` | ✔ patch em icons, tokens e ui, igual ao antes |

**Falha 1 do relatório 1 (tarballs sem CHANGELOG):** corrigida. `files` de `tokens` e `icons` inclui `CHANGELOG.md`; `verify-package.mjs` exige-o nesses dois tarballs.

**Critérios de aceitação:**
- [x] CHANGELOG de `tokens` — verificado no relatório 1; ficheiro não mudou desde 22bbf36 (`git diff 22bbf36 HEAD -- packages/tokens/CHANGELOG.md` vazio).
- [x] CHANGELOG de `icons` — idem; "Patch Changes" mantém-se.
- [x] `packages/ui/CHANGELOG.md` não muda — sem diferenças desde 22bbf36~1.
- [x] Títulos, secções e hashes mantêm-se — sem alterações além do corpo de `51a7049`.
- [x] Versões, `.changeset/` e lockfile sem alterações (`git diff 22bbf36~1 HEAD --stat` só mostra CHANGELOG, `files` dos `package.json` e `package-metadata.test.ts`); `changeset status` igual.
- [x] `pnpm verify:package` passa e os tarballs incluem os CHANGELOG — lista "Tarball Contents" lida nos dois pacotes.
- [x] G1 a G3 — sem dependências novas; Prettier não aponta nenhum ficheiro da tarefa.

**Testes exigidos:** `apps/docs/src/changelogs.test.ts` (7 casos) passa e é substantivo (relatório 1). `verify:package` falha agora se faltar o CHANGELOG nos tarballs; `package-metadata.test.ts` atualizado e a passar.

**Falhas encontradas:**
1. `pnpm check:reference` passou de 0 para 2 problemas. A alteração de 5b87237 a `scripts/verify-package.mjs` (+3 linhas em `checkTarball`) deslocou `leaves` (declaração agora na linha 97) e `main` (linha 103), mas `docs/technical-reference.md` continua a citar `scripts/verify-package.mjs:94` e `:100` (linhas 3439 e 3440). Reproduzir: `pnpm check:reference`. Esperado: `0 problems` (como no relatório 1: `390 files, 852 references, 0 problems`). Obtido: "`leaves` — `scripts/verify-package.mjs:94`: the line does not contain the name (the declaration is at line 97)" e idem `main` (100 → 103). Ficheiro provável: `docs/technical-reference.md` (linhas 3439-3440; a nota do programador diz que não foi alterado). A descrição de `checkTarball` (linha 3438) também pode precisar de referir o CHANGELOG.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente; igual aos relatórios anteriores.
2. As notas 2 e 3 do relatório 1 (texto "Stylelint rejects…" e "Major Changes" genérico) mantêm-se por decidir.

**Testes adicionados pelo testador:** nenhum.

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote — Relatório 3 — 2026-12-29

- **Commit testado:** bd889f4 (mais d811161, só registo de fluxo); `git status` limpo no início, branch `develop`
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; pré-existente, nenhum commit da DS-066 lhe toca; nota 1). ESLint e Stylelint passam; nenhum ficheiro da DS-066 é apontado |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 226 + 6 skipped, example 28) | ✔ |
| Acessibilidade | `pnpm test:a11y` (34 suites, 238 testes) | ✔ |
| Build | `pnpm build` | ✔ |
| Pacote | `pnpm verify:package` | ✔ ("Tarball Contents" de `tokens` e `icons` inclui `CHANGELOG.md`; publint e attw sem problemas; consumidor 9/9) |
| Referência | `pnpm check:reference` | ✔ `390 files, 852 references, 0 problems` |
| Changesets | `pnpm changeset status` | ✔ patch em icons, tokens e ui, igual ao antes |

**Falha 1 do relatório 2 (`check:reference`):** corrigida. `leaves` (97) e `main` (103) atualizados em `docs/technical-reference.md` e a descrição de `checkTarball` refere o CHANGELOG.

**Critérios de aceitação:**
- [x] CHANGELOG de `tokens` — lido o diff 22bbf36~1..HEAD: a entrada `51a7049` descreve temas claro e escuro, paleta, escalas, larguras de borda, anel de focus, sombras semânticas e exportação TypeScript; sem componentes nem props.
- [x] CHANGELOG de `icons` — a entrada descreve subconjunto do Lucide, componentes React, `size`, `title` e `aria-hidden` por omissão; "Patch Changes" não aparece no diff, mantém-se.
- [x] `packages/ui/CHANGELOG.md` não muda — ausente do `git diff --stat 22bbf36~1 HEAD`.
- [x] Títulos, secções e hashes mantêm-se — o diff só altera o corpo de `51a7049`.
- [x] Versões, `.changeset/` e lockfile sem alterações (o diff --stat só mostra CHANGELOG, `files` dos `package.json`, testes, scripts e docs); `changeset status` igual.
- [x] `pnpm verify:package` passa e os tarballs incluem os CHANGELOG — lista lida nos dois pacotes.
- [x] G1 a G3 — sem dependências novas; Prettier não aponta nenhum ficheiro da tarefa.

**Testes exigidos:** `apps/docs/src/changelogs.test.ts` (7 casos) passa e é substantivo (relatório 1: lê a lista de exportações de `packages/ui/src/index.ts`, versão igual ao `package.json`, três secções, nomes de componentes e props ausentes). `verify:package` falha se faltar o CHANGELOG nos tarballs; `package-metadata.test.ts` passa. Prova negativa registada pelo programador (02-desenvolvimento.md); não repetida.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente e fora do âmbito; igual aos relatórios anteriores e a tarefas já aprovadas. Sugestão para o planeador: tarefa para o corrigir.
2. As notas 2 e 3 do relatório 1 (texto "Stylelint rejects…" em `tokens` e "Major Changes" genérico) mantêm-se por decidir.

**Testes adicionados pelo testador:** nenhum.

### DS-069 · Referência técnica: descrições próprias dos seletores CSS — Relatório 1 — 2026-12-30

- **Commit testado:** 54c45de (presente no histórico de `develop`; `git status` limpo antes de começar)
- **Resultado:** Aprovado

| Verificação | Comando ou método | Resultado |
| --- | --- | --- |
| Lint | `pnpm lint` | ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier; pré-existente, fora da tarefa; nota 1). ESLint e Stylelint passam; nenhum ficheiro da DS-069 é apontado |
| Tipos | `pnpm typecheck` | ✔ |
| Unitários | `pnpm test` (tokens 92, icons 10, ui 1212, docs 230 + 6 ignorados, example 28) | ✔ (`pages.test.ts` corre depois de `build-storybook`) |
| Acessibilidade | `pnpm test:a11y` (238 testes, 34 suites) | ✔ (a tarefa não toca em componentes nem stories) |
| Build | `pnpm build` | ✔ |
| Referência | `pnpm check:reference` | ✔ (390 ficheiros, 855 referências, 0 problemas) |

**Critérios de aceitação:**
- [x] Nenhuma linha termina em `— CSS class selector.` — `grep` por "CSS class selector" só encontra a descrição da própria verificação `checkDescriptions`; amostra de 40 descrições lida: uma frase em inglês que nomeia a parte do componente.
- [x] Estados nomeados — script (fora do repositório; ficheiro temporário removido): por cada `.css`, extraiu `data-*`, `aria-*` e pseudo-classes de estado dos seletores que começam por cada classe e confirmou-os na descrição; 126 entradas, 0 em falta.
- [x] Patterns coerentes — script nas 36 secções `.css`: `data-*`, `@media` e `var(--ds-` listados só quando o ficheiro os usa; 0 incoerências.
- [x] Caminhos, linhas e nomes inalterados; sem secções acrescentadas ou removidas — `git diff --stat 54c45de~1 54c45de` (4 ficheiros) e `pnpm check:reference` a 0; as três entradas novas (`checkDescriptions` x2, `GENERIC_DESCRIPTION`) e as linhas deslocadas em `check-reference.mjs/.d.mts` estão descritas em 02-desenvolvimento.md.
- [x] Verificação (d) em `scripts/check-reference.mjs` — lido o diff: falha com descrição igual a `CSS class selector.` ou vazia (regex aceita descrição vazia para a apanhar); entra no relatório e no código de saída.
- [x] `pnpm check:reference` sai com 0; Prettier não aponta Markdown nem scripts.
- [x] Nenhum `.css`, componente, `packages/`, `.claude/`, `.github/` ou `CLAUDE.md` mudou — `git diff --stat 54c45de~1 5fb3cd0 -- .claude .github CLAUDE.md packages` vazio.
- [x] G1 a G3 — sem alterações a `package.json` nem lockfile; sem changeset.

**Testes exigidos:**
- [x] Unitários (`apps/docs/src/check-reference.test.ts`, 25 casos): falha com `CSS class selector.`, falha com descrição vazia, passa com descrição própria, aparece no relatório como `(d) descriptions`; não são triviais (verificam mensagens e contagem de problemas).
- [x] Cobertura dos estados e Patterns: scripts acima, zero em falta, zero incoerências.
- [x] Amostra manual: 15 classes (Accordion, Alert, Checkbox, Dialog, Select, Table, Tabs, Toast, Pagination, Grid; 10 componentes) conferidas com o `.tsx` (ex.: `ds-accordion__content-inner`, `ds-select__value`, `ds-select__indicator` = `ItemIndicator`, `ds-table__sort-icon`, `ds-tabs__content` = `Tabs.Content`, `ds-toast__action`, `ds-pagination__ellipsis`, `ds-dialog__close`, `ds-alert-close`) e 3 de `apps/example/src/layout.css` (`ds-example-app` = `Tabs` raiz, `ds-example-nav` = `nav`, `ds-example-table` = `DataTable`); descrições correspondem ao elemento.
- [x] Prova negativa (não commitada): repor `CSS class selector.` em `.ds-accordion__trigger-label` fez `pnpm check:reference` sair com 1 e a mensagem "(d) descriptions: 1 problem(s)"; texto reposto e `git status` sem alterações no documento.

**Falhas encontradas:** nenhuma.

**Notas (não são falhas):**
1. `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier), pré-existente e fora do âmbito; igual aos relatórios anteriores.
2. `.ds-grid` e `.ds-stack` têm listas de estados muito longas (todos os `data-gap`/`data-columns`); cumpre o critério, mas é pouco legível.

**Testes adicionados pelo testador:** nenhum.
