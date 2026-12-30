# 02 · Desenvolvimento

Registo do trabalho de implementação. Só o `programador` escreve aqui. Uma entrada por tarefa; se a tarefa voltar reprovada dos testes, acrescenta-se uma nova **Iteração** à mesma entrada.

Regra de entrada: a tarefa tem de estar `Planeado` em `01-planeamento.md` e todas as dependências `Concluído`.

## Entradas

<!--
Modelo de entrada:

### DS-000 · Título (igual ao Planeamento)

**Iteração 1 — AAAA-MM-DD**
- **Estado no fim:** Pronto para teste
- **O que foi feito:** resumo em 2–4 linhas
- **Ficheiros alterados:** lista de caminhos
- **Commit(s):** hash curto + mensagem
- **Critérios de aceitação cobertos:** quais e onde (ficheiro ou story)
- **Testes escritos pelo programador:** ficheiros de teste criados/alterados
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔
- **Notas para o testador:** como verificar, casos limite conhecidos

**Iteração 2 — AAAA-MM-DD** (só se reprovada)
- **Falhas recebidas:** referência ao relatório em 03-testing.md
- **Correções:** …
-->

### DS-001 · Monorepo pnpm, TypeScript strict, ESLint e Prettier

**Iteração 1 — 2026-10-09**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** esqueleto do monorepo com os quatro workspaces (`@ds/tokens`, `@ds/ui`, `@ds/icons`, `docs`), `tsconfig.base.json` strict, ESLint 9 flat config com typescript-eslint, react, react-hooks e jsx-a11y, Prettier e ficheiros de ignore.
- **Ficheiros alterados:** `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `tsconfig.base.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.gitignore`, `packages/{tokens,ui,icons}/{package.json,tsconfig.json,src/index.ts}`, `apps/docs/{package.json,tsconfig.json,src/index.ts}`; reformatados pelo Prettier: `README.md`, `.vscode/settings.json`.
- **Commit(s):** d42f1ce `feat(ui): DS-001 pnpm monorepo with strict TypeScript, ESLint and Prettier`
- **Critérios de aceitação cobertos:** todos os da especificação; verificados no terminal (ver abaixo).
- **Testes escritos pelo programador:** nenhum (não aplicável nesta tarefa).
- **Verificações locais:** lint ✔ · typecheck ✔ · test n/a · build n/a. Também: `pnpm install --frozen-lockfile` ✔; erro de tipos temporário em `packages/ui` faz `pnpm typecheck` sair ≠ 0; `<img>` sem `alt` num `.tsx` temporário faz `pnpm lint` falhar com `jsx-a11y/alt-text` (ficheiros temporários removidos).
- **Notas para o testador:**
  - Versões instaladas: ESLint 9.39, TypeScript 6.x (fixado com `^6`), Prettier 3. O `pnpm add` escolheu por omissão ESLint 10 e TypeScript 7, mas o ESLint 10 é incompatível com `eslint-plugin-jsx-a11y` (peer) e o typescript-eslint 8.71 recusa TS 7; por isso `eslint@^9` e `typescript@^6`. Há ainda avisos de peer do `eslint-plugin-react-hooks`/`jsx-a11y` com ESLint 9 / TS 6 que não bloqueiam.
  - `settings.react.version` está fixo em `19.0` no ESLint porque `react` ainda não é dependência (surge com os componentes).
  - O Prettier reformatou `README.md` e `.vscode/settings.json` (necessário para `prettier --check .` passar; só mudanças de formatação).
  - Sugestão ao planeador: decidir quando passar a ESLint 10 / TS 7 (dependem de os plugins suportarem).

### DS-002 · Vitest + Testing Library e build com tsup

**Iteração 1 — 2026-10-09**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** Vitest 5 com jsdom e Testing Library em `packages/ui` e `packages/icons`, setup partilhado com jest-dom em `test/setup.ts`, build com tsup (ESM + CJS + `.d.ts`) nos dois pacotes, scripts `test`, `test:watch` e `build` na raiz, e `VisuallyHidden` mínimo (`forwardRef`) em `packages/ui` com teste.
- **Ficheiros alterados:** `package.json`, `pnpm-workspace.yaml` (`onlyBuiltDependencies: esbuild`), `pnpm-lock.yaml`, `tsconfig.base.json`, `test/setup.ts`, `packages/{ui,icons}/{package.json,tsconfig.json,tsup.config.ts,vitest.config.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/VisuallyHidden/{VisuallyHidden.tsx,VisuallyHidden.test.tsx,index.ts}`.
- **Commit(s):** b305745 `feat(ui): DS-002 Vitest with Testing Library and tsup builds`
- **Critérios de aceitação cobertos:** todos os da especificação; verificados no terminal (ver abaixo).
- **Testes escritos pelo programador:** `packages/ui/src/VisuallyHidden/VisuallyHidden.test.tsx` (renderização com `toBeInTheDocument`, `ref` encaminhada, props nativas).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔. Também: `pnpm install --frozen-lockfile` ✔ sem avisos de scripts ignorados; `require` do `.cjs` e `import()` do `.js` de `packages/ui/dist` ✔; teste temporário a falhar faz `pnpm test` sair ≠ 0 (ficheiro removido). `packages/icons` não tem testes: `passWithNoTests: true`.
- **Notas para o testador:**
  - `vitest` e `@testing-library/jest-dom` estão também nas devDependencies da raiz, porque `test/setup.ts` (fora dos pacotes) tem de os resolver; os restantes pacotes de teste ficam nos pacotes.
  - `globals: true` no Vitest, para o cleanup automático do Testing Library.
  - `tsconfig.base.json` ganhou `"ignoreDeprecations": "6.0"`: o tsup injeta `baseUrl` no build de `.d.ts`, que o TypeScript 6 marca como obsoleto e faz o build falhar. Deve ser revisto na migração para TS 7.
  - Versões resolvidas: vitest 5.0.3, jsdom 30, tsup 8.5, react 19.3.

### DS-003 · Storybook 8 com addon-a11y e `pnpm test:a11y`

**Iteração 1 — 2026-10-11**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** Storybook 8.6 (`@storybook/react-vite`, addon-essentials, addon-a11y) em `apps/docs/.storybook`, glob `packages/*/src/**/*.stories.tsx` + `apps/docs/src/**/*.mdx`; `@storybook/test-runner` com `axe-playwright` (`injectAxe` + `checkA11y` com tags wcag2a/wcag2aa/wcag21a/wcag21aa); script `apps/docs/scripts/test-a11y.mjs` que constrói, serve (http-server na porta 6007), espera pelo servidor, corre o test-runner e termina o servidor; scripts de raiz `storybook`, `build:docs`, `test:a11y`, `test:a11y:setup`; README do `apps/docs`; story `Utilities/VisuallyHidden` com `autodocs`.
- **Ficheiros alterados:** `package.json`, `pnpm-lock.yaml`, `apps/docs/{package.json,tsconfig.json,README.md}`, `apps/docs/.storybook/{main.ts,preview.ts,test-runner.ts}`, `apps/docs/scripts/test-a11y.mjs`, `packages/ui/package.json` (devDependency `@storybook/react`), `packages/ui/src/VisuallyHidden/VisuallyHidden.stories.tsx`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 3f25ff9 `feat(ui): DS-003 Storybook 8 with addon-a11y and test:a11y`
- **Critérios de aceitação cobertos:** todos os da especificação. `pnpm storybook` não foi arrancado interativamente (só `build:docs` e o build estático dentro de `test:a11y`).
- **Testes escritos pelo programador:** story de exemplo (smoke test + axe via `pnpm test:a11y`). Prova negativa: story temporária com `<button></button>` fez `pnpm test:a11y` sair ≠ 0 com `button-name` (ficheiro removido, não commitado).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · build:docs ✔ · test:a11y ✔ (após `pnpm test:a11y:setup`).
- **Notas para o testador:**
  - `@storybook/test-runner` fixado em `^0.22` (a 0.26 exige Storybook 10); `vite` fixado em `^6` (o 8 não é suportado pelo Storybook 8.6).
  - Aviso esperado: "No story files found for src/**/*.mdx" (ainda não há MDX; o glob é exigido pela tarefa).
  - O CI/ciclo diário precisa de correr `pnpm test:a11y:setup` (Chromium) antes de `pnpm test:a11y`; `.github/` não é meu, fica para "Decisões para o João".
  - O pnpm avisa de build scripts ignorados (`@parcel/watcher`, `@swc/core`, `unrs-resolver`); não impediram nada do que foi testado.

### DS-004 · Tokens primitivos com Style Dictionary

**Iteração 1 — 2026-10-11**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** fontes JSON (formato `value` + `type`) por categoria em `packages/tokens/src/primitives/` (`color`, `space`, `typography`, `radius`, `shadow`, `motion`, `z-index`); `scripts/build.mjs` corre o Style Dictionary e gera `dist/tokens.css` (`:root`, prefixo `--ds-`) e `dist/index.js` + `index.cjs` + `index.d.ts` (objeto `tokens` aninhado, com tipos literais `readonly`); `@ds/tokens` passa a ser dependência `workspace:*` de `@ds/ui`, pelo que `pnpm build` constrói `tokens` primeiro.
- **Ficheiros alterados:** `packages/tokens/{package.json,tsconfig.json,vitest.config.ts,scripts/build.mjs,src/tokens.test.ts,src/primitives/*.json}`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 7598497 `feat(tokens): DS-004 primitive tokens with Style Dictionary`
- **Critérios de aceitação cobertos:** todos os da especificação.
- **Testes escritos pelo programador:** `packages/tokens/src/tokens.test.ts` (14 testes sobre o resultado do build: 10 passos por paleta, espaçamentos múltiplos de 4px, prefixo `--ds-`, nº de variáveis CSS = nº de folhas TS, sem valores vazios nem `{...}`, ESM = CJS).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔.
- **Notas para o testador:**
  - O Style Dictionary instalado é a 5.6 (a mais recente); aceita o formato `value` + `type` sem alterações.
  - `pnpm test` do pacote corre primeiro o build, porque os testes leem `dist/`.
  - Nomes: `--ds-font-family-sans`, `--ds-font-size-md`, `--ds-font-weight-bold`, `--ds-font-line-height-normal`, `--ds-radius-*`, `--ds-shadow-*`, `--ds-duration-*`, `--ds-z-*`. Tamanhos `xs` a `3xl` incluem `sm, md, lg, xl, 2xl`.
  - `tsconfig` do pacote tem `types: ["node"]` (TS 6 já não inclui os tipos por omissão) e `@types/node` como devDependency.
  - Valores das paletas escolhidos pelo programador (escala tipo Tailwind); o contraste é da DS-005.
  - Sugestão ao planeador: o `ui` ainda não importa `tokens.css`; fica para as tarefas de componentes/DS-005/DS-006.

### DS-005 · Tokens semânticos e temas claro/escuro

**Iteração 1 — 2026-10-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** fontes semânticas `packages/tokens/src/semantic/light.json` e `dark.json` (só referências `{color.*}` a primitivos); o `scripts/build.mjs` resolve cada tema com um Style Dictionary próprio (primitivos em `include`, semânticos em `source`) e gera `dist/themes.css` com `:root, [data-theme="light"]`, `[data-theme="dark"]` e `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`, cada bloco com `color-scheme`; o objeto `themes` (`light` e `dark`) é exportado em `index.js`, `index.cjs` e `index.d.ts`; `exports` do pacote ganhou `./themes.css`; `src/contrast-pairs.ts` documenta os pares de contraste.
- **Ficheiros alterados:** `packages/tokens/{package.json,scripts/build.mjs,src/semantic/light.json,src/semantic/dark.json,src/contrast-pairs.ts,src/themes.test.ts,src/contrast.test.ts}`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 36fa7b6 `feat(tokens): DS-005 semantic tokens and light/dark themes`
- **Critérios de aceitação cobertos:** todos os da especificação.
- **Testes escritos pelo programador:** `themes.test.ts` (JSON só com referências; mesmo conjunto de chaves nos dois temas; todos os tokens obrigatórios; valores resolvidos; três seletores, `color-scheme` e mesmas variáveis em cada bloco; fallback igual ao tema escuro) e `contrast.test.ts` (rácio WCAG de cada par de `contrast-pairs.ts` nos dois temas: 4,5:1 texto, 3:1 não textual; cobre `text-default|muted` e os quatro `*-text` sobre `bg-canvas|surface` e `*-subtle`, `text-on-accent` sobre `accent-default|hover|active`, `border-strong` e `focus-ring` sobre os três fundos).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 89 testes) · build ✔. `test:a11y` não corrido: a tarefa não altera stories nem `apps/docs` (Storybook é da DS-006).
- **Notas para o testador:**
  - `color-overlay` precisa de transparência e os semânticos só podem referenciar primitivos: o JSON tem a propriedade `alpha` (0.5 claro, 0.6 escuro) e uma transformação `ds/color/alpha` no build gera `#0f172a80` / `#00000099`. Os valores de `tokens.css` não mudam.
  - No tema escuro `text-on-accent` é `neutral.900` e o acento é `primary.400|300|200` (branco sobre `primary.500` ficaria abaixo de 4,5:1).
  - `themes.css` não faz parte do objeto `tokens` (a contagem CSS = folhas TS da DS-004 mantém-se); os semânticos estão em `themes.light|dark`, com a mesma estrutura aninhada (ex.: `themes.light.color.bg.canvas`).
  - Os pares `*-default` de estado (ex.: `success-default`) não têm requisito de contraste na especificação e não estão em `contrast-pairs.ts`.
  - Sugestão ao planeador: a DS-007 deve importar `themes.css` no `styles.css`; o `exports` de `@ds/tokens` já tem `./themes.css`.

### DS-008 · Pacote de ícones (subconjunto do Lucide com SVGR)

**Iteração 1 — 2026-10-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** 30 SVG de `lucide-static` (1.55.0, versão exata) copiados para `packages/icons/svg/`; `scripts/generate.mjs` (comando `pnpm --filter @ds/icons generate`) copia os SVG da lista, converte-os com `@svgr/core` + `@svgr/plugin-jsx` em `src/generated/<Nome>Icon.tsx` e regenera `src/index.ts` (formatados com Prettier; correr outra vez não produz diferenças, verificado). Cada ícone é um `forwardRef<SVGSVGElement, IconProps>` fino sobre o `IconBase` partilhado (`src/IconBase.tsx`), que trata de `size` (omissão `"1em"`), `title`, `stroke="currentColor"` e ARIA (sem `title`: `aria-hidden="true"` e `focusable="false"`; com `title`: `role="img"` e `<title>`). `LICENSE-LUCIDE` (licença do Lucide, copiada do `lucide-static`) e `README.md` com secção "Credits". `package.json` com `sideEffects: false`, `main`/`module`/`types`/`exports` mínimos.
- **Ficheiros alterados:** `packages/icons/{package.json,tsconfig.json,README.md,LICENSE-LUCIDE,scripts/generate.mjs,svg/*.svg,src/IconBase.tsx,src/index.ts,src/generated/*.tsx,src/icons.test.tsx,src/Icons.stories.tsx,src/vitest-env.d.ts}`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 7e74ced `feat(icons): DS-008 add icon package from a Lucide subset with SVGR`
- **Critérios de aceitação cobertos:** todos os da especificação.
- **Testes escritos pelo programador:** `src/icons.test.tsx` (10 testes: lista de `svg/` = exports, 30 ícones, tamanho por omissão e `size={24}`, `currentColor`, ref, className/props, `aria-hidden` sem título, `getByRole('img', { name: 'Close' })` com título, axe sem violações nos dois casos, contrato de ARIA em todos os 30 ícones). Stories: `Gallery`, `Sizes`, `WithTitle`, `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (icons: 10) · build ✔ · test:a11y ✔ (5 testes).
- **Notas para o testador:**
  - Dependências novas de `@ds/icons` (devDependencies): `lucide-static` 1.55.0, `@svgr/core` 8.1.0, `@svgr/plugin-jsx` 8.1.0 (versões exatas), mais `axe-core` (o helper `vitest-axe` só chega com a DS-009, por isso o teste usa `axe.run` diretamente), `@storybook/react` e `@types/node` (leitura de `svg/` no teste).
  - `@types/node` dá ao vitest do pacote uma instância própria, pelo que os tipos do jest-dom não chegavam via `test/setup.ts`; `src/vitest-env.d.ts` regista-os também aqui.
  - O teste lê `svg/` a partir de `process.cwd()` (em jsdom `import.meta.url` não é um URL `file:`), logo tem de correr com o diretório do pacote como cwd (o que `pnpm test` faz).
  - Não usei `@svgr/plugin-svgo` para não reescrever os caminhos do Lucide; o invólucro `<svg>` é substituído por `IconBase` no gerador.
  - Story `DarkTheme` usa `var(--ds-color-bg-canvas, <fallback>)`: os fallbacks mantêm-na escura até o Storybook carregar o CSS dos temas (DS-006); depois podem ser retirados.
  - Sugestão ao planeador: a DS-009 podia migrar o teste de axe para `expectNoA11yViolations` e a DS-036 completar os metadados (`files`, licença) do pacote.

### DS-006 · Tema no Storybook: toggle e páginas de tokens

**Iteração 1 — 2026-10-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `preview.tsx` importa `tokens.css` e `themes.css`, tem o seletor "Theme" (`light`/`dark`, global `theme`) e um decorator que aplica `data-theme` ao `<html>` do iframe e põe o fundo/cor do body com `--ds-color-bg-canvas`/`--ds-color-text-default`; `parameters.theme` tem prioridade sobre a barra. Páginas "Foundations" geradas a partir de `tokens` e `themes` (sem listas à mão): Colors, Semantic (os dois temas lado a lado), Spacing, Typography, Radii, Shadows, e Theme (`Default` e `DarkTheme`). Convenção `DarkTheme` documentada em `apps/docs/README.md`.
- **Ficheiros alterados:** `apps/docs/.storybook/preview.ts` (removido) → `apps/docs/.storybook/preview.tsx`, `apps/docs/.storybook/main.ts` (inclui `../src/**/*.stories.tsx`), `apps/docs/package.json`, `apps/docs/scripts/test-a11y.mjs`, `apps/docs/README.md`, `apps/docs/src/foundations/utils.tsx`, `apps/docs/src/foundations/Colors.stories.tsx`, `apps/docs/src/foundations/Scales.stories.tsx`, `apps/docs/src/foundations/Theme.stories.tsx`, `pnpm-lock.yaml`.
- **Commit(s):** 5ffc6f1 `feat(ui): DS-006 Storybook theme toggle and foundations token pages`
- **Critérios de aceitação cobertos:** preview e seletor em `.storybook/preview.tsx`; prioridade de `parameters.theme` no decorator `withTheme` e story `Foundations/Theme › DarkTheme`; convenção em `apps/docs/README.md`; páginas em `apps/docs/src/foundations/`; G1–G3.
- **Testes escritos pelo programador:** unitários n/a. Stories verificadas pelo `pnpm test:a11y` (13 stories, 0 violações).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · test:a11y ✔. Prova negativa: story temporária com `parameters.theme = 'dark'` e texto `--ds-color-neutral-700` falhou por `color-contrast` (ficheiro removido, não commitada).
- **Notas para o testador:**
  - Única dependência nova: `@ds/tokens` (workspace) em `apps/docs`, para importar o CSS e os objetos. Como o pacote só existe em `dist/`, os scripts `storybook`, `build-storybook`, `typecheck` (docs) e `scripts/test-a11y.mjs` fazem primeiro `pnpm --filter @ds/tokens build`; sem isto o `typecheck` do CI (que corre antes do build) falharia.
  - `preview.ts` passou a `preview.tsx` (JSX no decorator).
  - A story `Semantic` mostra cada tema num painel com `data-theme` próprio, independente do seletor; as restantes seguem o seletor (verificar no browser que fundo e texto mudam sem recarregar).
  - Os fallbacks da story `DarkTheme` dos ícones (DS-008) já podem ser retirados; não o fiz por estar fora do âmbito. Sugestão ao planeador.
  - `globals` ao nível da story não foi implementado; só `parameters.theme`.

### DS-007 · CSS base, focus visível, `styles.css` agregado e Stylelint

**Iteração 1 — 2026-10-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `packages/ui/src/styles/{base,focus,motion}.css` (base só para `[class^="ds-"], [class*=" ds-"]`; classe `.ds-focus-ring:focus-visible` com outline 2px `--ds-color-focus-ring` e offset 2px; `prefers-reduced-motion: reduce` a zero para `ds-*` e pseudo-elementos). `packages/ui/src/styles.css` importa tokens, temas, base, focus, motion (por esta ordem; os componentes acrescentam-se a seguir). `packages/ui/scripts/build-css.mjs` (corre depois do `tsup` no `pnpm build`) inlina os `@import` e gera `dist/styles.css` único. `.storybook/preview.tsx` importa `packages/ui/src/styles.css` em vez dos CSS dos tokens. `stylelint.config.js` na raiz e `stylelint "packages/ui/src/**/*.css"` em `pnpm lint`.
- **Ficheiros alterados:** `packages/ui/src/styles.css`, `packages/ui/src/styles/{base,focus,motion}.css`, `packages/ui/src/styles/FocusRing.stories.tsx`, `packages/ui/src/styles.test.ts`, `packages/ui/scripts/build-css.mjs`, `packages/ui/package.json`, `packages/ui/tsup.config.ts`, `apps/docs/.storybook/preview.tsx`, `stylelint.config.js`, `package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** fdb215a `feat(ui): DS-007 base CSS, focus ring, aggregated styles.css and Stylelint`
- **Critérios de aceitação cobertos:** todos; prova negativa feita com um `.css` temporário (`.button { color: #ff0000 }`, `padding: 8px`, `red`, `rgb()`), que falhou o `pnpm lint` com 6 erros (ficheiro removido, não commitado). `currentColor` e `border: 1px solid` passam.
- **Testes escritos pelo programador:** `styles.test.ts` (4 testes sobre `dist/styles.css`: variáveis dos tokens e `[data-theme="dark"]`, `:focus-visible` e reduced-motion, sem `@import`, ordem das secções). Stories `Foundations/FocusRing` › `FocusRing` e `DarkTheme` (nome `FocusRing/DarkTheme`).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · test:a11y ✔ (15 testes).
- **Notas para o testador:**
  - Dependência nova: `stylelint` 17.16.0 (devDependency da raiz); regras só nativas do Stylelint, sem `stylelint-config-standard`.
  - O `tsup` não resolve `@import` de pacotes (exports) em CSS, por isso o agregado é gerado por `scripts/build-css.mjs` (inlining simples, sem PostCSS). Falha se ficar algum `@import`.
  - `styles.test.ts` corre o script de CSS antes de ler `dist/styles.css`; precisa de `@ds/tokens` construído (o `pnpm test` da raiz já o faz pela ordem topológica).
  - Não existem ainda `.tsx` com `import '*.css'`; nenhum componente tem CSS (fora de âmbito). O `ui/package.json` não tem `exports` para `./styles.css` (fica para a DS-036).
  - A regra das unidades usa regex sobre o valor das propriedades listadas (inclui `margin-block`, `padding-inline`, etc.).
  - A story FocusRing usa `style` inline com tokens só para o layout da story.
- **Pedidos para o João:** o CI (`.github/workflows/ci.yml`) já corre `pnpm run lint`, que inclui Stylelint; não é preciso alterar nada em `.github/`.

### DS-009 · Utilitários partilhados, helper de axe e teste de convenções

**Iteração 1 — 2026-10-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `cx` e `Slot` em `packages/ui/src/utils/`; `VisuallyHidden` refeito segundo C1 a C5 (classe `ds-visually-hidden`, técnica de `clip`, `asChild`, `className` somada à base, CSS no `styles.css`, stories `Default` e `DarkTheme`); helper `expectNoA11yViolations` em `packages/ui/test/a11y.ts` (vitest-axe); polyfills de jsdom no setup partilhado; `conventions.test.ts`; `packages/ui/README.md` com "How to create a component".
- **Ficheiros alterados:** `packages/ui/package.json`, `pnpm-lock.yaml`, `test/setup.ts`, `packages/ui/README.md`, `packages/ui/src/styles.css`, `packages/ui/src/conventions.test.ts`, `packages/ui/src/utils/{cx.ts,cx.test.ts,Slot.ts}`, `packages/ui/test/{a11y.ts,a11y.test.tsx}`, `packages/ui/src/VisuallyHidden/{VisuallyHidden.tsx,VisuallyHidden.css,VisuallyHidden.test.tsx,VisuallyHidden.stories.tsx}`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** d729d7e `feat(ui): DS-009 shared utils, axe helper and conventions test`
- **Critérios de aceitação cobertos:** todos; `cx.test.ts`, `VisuallyHidden.test.tsx`, `a11y.test.tsx`, `conventions.test.ts`, stories `Utilities/VisuallyHidden`.
- **Testes escritos pelo programador:** os cinco ficheiros acima. Prova negativa: remover `VisuallyHidden.css` fez falhar `conventions.test.ts` (ficheiro reposto, não commitado).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · test:a11y ✔ · `pnpm install --frozen-lockfile` ✔.
- **Notas para o testador:**
  - Dependências novas: `@radix-ui/react-slot` (dependencies) e `vitest-axe` (devDependencies) em `packages/ui`.
  - Os polyfills ficaram em `test/setup.ts` (setup partilhado já usado pelo Vitest), não em `packages/ui/test/`.
  - O CSS usa `margin: 0` em vez de `-1px` porque o Stylelint proíbe comprimentos fixos; o elemento é `position: absolute`, por isso o efeito é o mesmo.
  - O aviso "HTMLCanvasElement getContext not implemented" nos testes vem do axe em jsdom e é inofensivo.
  - O helper lança um erro com a lista de violações em vez de usar um matcher `toHaveNoViolations`, para não ser preciso estender os tipos do `expect`.

### DS-010 · Button

**Iteração 1 — 2026-10-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Button` (`forwardRef`, `variant` primary/secondary/ghost/danger, `size` sm/md/lg, `fullWidth`, `leadingIcon`/`trailingIcon`, `asChild`, `disabled`) com `data-variant`, `data-size`, `data-full-width` e `data-disabled`. `disabled` com `asChild` usa `aria-disabled`, `tabIndex=-1` e bloqueio do clique em `onClickCapture`. Ícones em `<span class="ds-button__icon" aria-hidden>` e `Slottable` para `asChild`. CSS só com tokens; `min-height` 32/40/48px por `--ds-space-8|10|12`.
- **Ficheiros alterados:** `packages/ui/src/Button/{Button.tsx,Button.css,Button.test.tsx,Button.stories.tsx,index.ts}`, `packages/ui/src/utils/Slot.ts` (reexporta `Slottable`), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** dcf7d57 `feat(ui): DS-010 Button with variants, sizes, icons and asChild`
- **Critérios de aceitação cobertos:** todos; testes em `Button.test.tsx`, stories `Primary`, `Secondary`, `Ghost`, `Danger`, `Sizes` (com `play` que mede a altura), `WithIcons`, `FullWidth`, `Disabled`, `AsLink`, `AsLinkDisabled`, `DarkTheme`.
- **Testes escritos pelo programador:** `Button.test.tsx` (defaults, variantes, tamanhos, className, ref, submit, `asChild`, `disabled` com e sem `asChild`, ícones com e sem `asChild`, axe, Tab/Enter/Espaço).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 58) · build ✔ · test:a11y ✔ (27).
- **Notas para o testador:**
  - Sem dependências novas. O `play` de `Sizes` usa `throw` em vez de `expect` porque `@storybook/test` não é dependência (G2).
  - Cores só com pares de contraste já testados na DS-005: `danger` usa `danger-text` sobre `danger-subtle` com contorno `danger-text` (não há token de texto sobre `danger-default`); `secondary` usa `border-strong`; `ghost` e `secondary` usam `text-default`. O estado desativado usa `text-disabled` sobre `bg-subtle` (isento de contraste em WCAG).
  - O estado desativado com `asChild` não usa `pointer-events: none`, para o clique chegar ao bloqueio em captura.
  - As stories usam `style` inline só para o layout da story (como em `FocusRing`).
  - `type` não é passado ao filho com `asChild`.

### DS-011 · IconButton

**Iteração 1 — 2026-10-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `IconButton` sobre o `Button` (o `icon` vai como `leadingIcon`, com `data-icon-only`), sem duplicar lógica de `disabled`/`asChild`. `aria-label` obrigatório no tipo (união com `aria-labelledby`); `fullWidth`, `leadingIcon` e `trailingIcon` omitidos do tipo. `IconButton.css` com largura e altura 32/40/48px por `--ds-space-8|10|12`.
- **Ficheiros alterados:** `packages/ui/src/IconButton/{IconButton.tsx,IconButton.css,IconButton.test.tsx,IconButton.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 53148f3 `feat(ui): DS-011 add IconButton on top of Button`
- **Critérios de aceitação cobertos:** todos; testes em `IconButton.test.tsx`, stories `Default`, `Variants`, `Sizes` (play), `Disabled`, `AsLink`, `AsLinkDisabled`, `NextToButton` (play), `DarkTheme`.
- **Testes escritos pelo programador:** `IconButton.test.tsx` (ícone `aria-hidden`, data-*, ref/className, onClick, `aria-labelledby`, `@ts-expect-error`, disabled nativo, teclado, `asChild` e `asChild` desativado, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 78) · build ✔ · test:a11y ✔ (35).
- **Notas para o testador:**
  - As regras de tamanho ficaram em `IconButton.css` (a convenção C1 exige um `.css` por componente); as cores vêm de `Button.css`.
  - Testes e stories têm `eslint-disable jsx-a11y/anchor-has-content` porque o conteúdo do `<a>` vem do `icon` via `asChild`.
  - `fullWidth` não faz parte da API do `IconButton`.

### DS-012 · Field (label, descrição e mensagem de erro)

**Iteração 1 — 2026-10-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Field`, `FieldLabel`, `FieldDescription`, `FieldError` e `useFieldControl()`. O contexto guarda `id` (de `useId` se faltar), `invalid`, `required`, `disabled` e os ids de descrição e erro (`<id>-description`, `<id>-error`). `FieldDescription` e `FieldError` registam-se no `Field` (em `useLayoutEffect`) para o `aria-describedby` só referir elementos que existem; o erro só entra se `invalid`. Fora de um `Field` o hook devolve um objeto vazio e as partes não falham. `required` mostra `*` com `aria-hidden`.
- **Ficheiros alterados:** `packages/ui/src/Field/{Field.tsx,Field.css,Field.test.tsx,Field.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 4363736 `feat(ui): DS-012 add Field with label, description and error`
- **Critérios de aceitação cobertos:** todos; testes em `Field.test.tsx`, stories `Default`, `WithDescription`, `Required`, `Invalid`, `Disabled`, `DarkTheme`.
- **Testes escritos pelo programador:** `Field.test.tsx` (label/controlo, ids, describedby com e sem `invalid`, com e sem descrição, required, disabled, ids únicos, clique na etiqueta, refs/className, uso fora do Field, descrição acessível, axe nos 4 estados).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 105) · build ✔ · test:a11y ✔ (41).
- **Notas para o testador:**
  - Sem dependências novas.
  - `Field` omite `id` das props do `div`: o `id` é o do controlo, não o da raiz.
  - No estado `disabled` só a etiqueta passa a `text-disabled`; a descrição mantém `text-muted`, porque o axe apontou `color-contrast` na descrição com `text-disabled` (só o texto de controlos desativados está isento).
  - `FieldError` não usa `role="alert"`; a mensagem chega ao leitor de ecrã por `aria-describedby`. Anúncio dinâmico fica como sugestão para o planeador.
  - O hook devolve `aria-invalid`/`aria-required`/`disabled` como `true` ou `undefined` (nunca `false`).

### DS-013 · Input

**Iteração 1 — 2026-10-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Input` com um contorno (`div.ds-input`, com `data-size`/`data-invalid`/`data-disabled`) à volta de um `<input class="ds-input__control">`. Usa `useFieldControl()` e as props passadas diretamente têm prioridade (`id`, `disabled`, `aria-*`, `invalid`). `leadingAddon`/`trailingAddon` em `span aria-hidden`; premir um addon foca o input (`onMouseDown` no contorno). A altura mínima 32/40/48px (`--ds-space-8|10|12`) está no contorno, com o mesmo `padding-block` do `Button` para a altura renderizada ser igual (o `Button sm` renderiza ~35,5px, por conteúdo).
- **Ficheiros alterados:** `packages/ui/src/Input/{Input.tsx,Input.css,Input.test.tsx,Input.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 97b7644 `feat(ui): DS-013 add Input with sizes, addons and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `Input.test.tsx`; stories `Default`, `Sizes` (play), `WithButton` (play), `WithField`, `WithAddons`, `Invalid`, `Disabled`, `ReadOnly`, `Password`, `DarkTheme`.
- **Testes escritos pelo programador:** `Input.test.tsx` (tipos, escrita controlada e não controlada, sem avisos na consola, defaultValue, disabled, readOnly, data-size, ref/className/displayName, invalid, addons, Tab, integração com Field, prioridade das props, clique na etiqueta, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 140) · build ✔ · test:a11y ✔ (51).
- **Notas para o testador:**
  - Sem dependências novas.
  - `ref`, `className` e as props nativas vão para o `<input>` (o critério pede que o `ref` aponte para o `<input>`); `data-size` e `data-invalid` estão no `<input>` e no contorno. O contorno não aceita `className` (sugestão para o planeador: `wrapperClassName` ou similar, p.ex. para largura).
  - O focus visível usa `.ds-input:has(.ds-input__control:focus-visible)`, porque o outline é desenhado no contorno.
  - `invalid` direto > `aria-invalid` direto > `Field`. `aria-invalid="false"` explícito é mantido.
  - O contorno tem `eslint-disable jsx-a11y/no-static-element-interactions` (só reencaminha o rato dos addons para o input).
  - Cores: borda `border-strong`, inválido `danger-default`, placeholder `text-muted`, desativado `border-default`/`bg-subtle`/`text-disabled`.

### DS-015 · Checkbox

**Iteração 1 — 2026-10-14**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Checkbox` sobre `@radix-ui/react-checkbox`. Um `<label class="ds-checkbox">` (área clicável mínima 24x24px por `--ds-space-6`) envolve o `<button role="checkbox">` (raiz Radix) e o texto de `children`. Indicador com `CheckIcon` e `MinusIcon` de `@ds/icons`, alternados por CSS conforme o `data-state` (`checked`/`indeterminate`). Usa `useFieldControl()`; as props diretas (`id`, `disabled`, `required`, `aria-describedby`, `aria-invalid`, `invalid`) têm prioridade. Tamanhos `sm` 16px (`--ds-space-4`) e `md` 20px (`--ds-space-5`).
- **Ficheiros alterados:** `packages/ui/src/Checkbox/{Checkbox.tsx,Checkbox.css,Checkbox.test.tsx,Checkbox.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 4467da0 `feat(ui): DS-015 add Checkbox with indeterminate state and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `Checkbox.test.tsx`; stories `Default`, `Checked`, `Indeterminate`, `Disabled`, `Sizes` (play, área >= 24px), `WithField`, `Group` (Select all indeterminado), `DarkTheme`.
- **Testes escritos pelo programador:** `Checkbox.test.tsx` (role e nome, alternar não controlado, defaultChecked, controlado, `mixed`, clique na etiqueta, disabled, `FormData`, Tab/Espaço/Enter, Tab salta disabled, ref/className/data-size/displayName, indicador, integração com Field e prioridade das props, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 167) · build ✔ · test:a11y ✔ (59) · `pnpm install --frozen-lockfile` ✔.
- **Notas para o testador:**
  - Dependências novas: `@radix-ui/react-checkbox` (nomeada na tarefa) e `@ds/icons` (workspace, necessária para `CheckIcon`/`MinusIcon`). `@ds/icons` tem de estar construído (`pnpm build`) para typecheck/testes do `ui`.
  - `ref`, `className` e props nativas vão para o botão `role="checkbox"`; o `<label>` exterior não aceita `className` (sugestão para o planeador: `labelClassName` ou similar).
  - O texto da etiqueta desativada usa `text-muted` (não `text-disabled`): o axe em browser acusou `color-contrast` porque não isenta a etiqueta de um controlo `button`. A caixa desativada usa `border-default`/`bg-subtle`.
  - `required` sem `Field` vai para o Radix (`aria-required` + input oculto em formulários).

### DS-018 · Select

**Iteração 1 — 2026-10-14**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Select`, `SelectItem`, `SelectGroup` e `SelectSeparator` sobre `@radix-ui/react-select` (`position="popper"`, lista em portal com `z-index: var(--ds-z-dropdown)` e `min-width: var(--radix-select-trigger-width)`). O gatilho (`button role="combobox"`, classe `ds-select`) recebe `ref`, `className` e props nativas, mostra `ChevronDownIcon`; cada item mostra `CheckIcon` quando selecionado. Usa `useFieldControl()` (props diretas têm prioridade). Alturas mínimas 32/40/48px por `--ds-space-8|10|12`, com o mesmo `padding-block`, borda, raio e estados do `Input`.
- **Ficheiros alterados:** `packages/ui/src/Select/{Select.tsx,Select.css,Select.test.tsx,Select.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`.
- **Commit(s):** 74464f5 `feat(ui): DS-018 add Select with groups, sizes and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `Select.test.tsx`; stories `Default`, `WithDefaultValue`, `Sizes` (play: alturas e igualdade com `Input`), `Groups`, `DisabledItem`, `Disabled`, `WithField`, `LongList`, `KeyboardInteraction` (play), `DarkTheme` (lista aberta).
- **Testes escritos pelo programador:** `Select.test.tsx` (placeholder, defaultValue, seleção e fecho, `aria-selected` + ícone, controlado, `open` controlado, item desativado, `disabled`, `FormData`, ref/className/data-size/displayName, invalid, grupos e separador, portal, teclado: Enter/Espaço/setas abrem, setas saltam desativados, Home/End, letra, Enter/Espaço selecionam com focus de volta, Esc, integração com Field, axe fechada e aberta).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 207) · build ✔ · test:a11y ✔ (69) · `pnpm install --frozen-lockfile` ✔.
- **Notas para o testador:**
  - Dependência nova: `@radix-ui/react-select` (nomeada na tarefa).
  - O critério fala em "token `z-index-dropdown`"; o token real gerado é `--ds-z-dropdown` (1000), que é o usado.
  - Com a lista aberta o gatilho recebe `tabIndex={-1}` (estado `open` seguido internamente, incluindo `defaultOpen`): o Radix põe o resto da página em `aria-hidden` e o axe acusava `aria-hidden-focus` no gatilho (4 stories com lista aberta). O focus volta ao gatilho ao fechar e o tabindex é retirado.
  - O jsdom não tem `scrollIntoView`, `hasPointerCapture`/`setPointerCapture` nem `ResizeObserver`: o `Select.test.tsx` define-os localmente em `beforeAll` (não alterei `test/setup.ts`).
  - O axe aberto no teste unitário corre com a regra `region` desativada (a lista está num portal fora de qualquer landmark); no `test:a11y` não foi preciso.
  - O `play` de `KeyboardInteraction` usa `KeyboardEvent` despachados (o repositório não tem `@storybook/test`); o teste unitário usa `user-event` e cobre todos os atalhos pedidos.
  - O `SelectSeparator` do Radix é `aria-hidden` (decorativo), logo não tem `role="separator"` na árvore de acessibilidade.
  - Radix só marca `aria-selected="true"` no item selecionado quando está também focado (acontece ao abrir a lista).
  - O gatilho tem `width: 100%`; para largura fixa o consumidor usa `className` ou um contentor.

### DS-014 · Textarea

**Iteração 1 — 2026-10-15**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Textarea` sobre `<textarea>` nativo, com `size` (`sm`/`md`/`lg`), `invalid`, `rows` (omissão 3) e `resize` (`none`/`vertical`/`both`, omissão `vertical`, exposto em `data-resize`). Usa `useFieldControl()` da mesma forma que o `Input` (props diretas têm prioridade). `Textarea.css` usa os mesmos tokens e estados do `Input` (borda, raio, hover, focus, inválido, só de leitura, desativado, placeholder), com `min-height` `--ds-space-8|10|12` e o mesmo `padding-block`, `padding-inline`, `font-size` e `line-height` por tamanho; com `rows={1}` a altura iguala a do `Input`.
- **Ficheiros alterados:** `packages/ui/src/Textarea/{Textarea.tsx,Textarea.css,Textarea.test.tsx,Textarea.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 3ece050 `feat(ui): DS-014 add Textarea with sizes, resize and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `Textarea.test.tsx`; stories `Default`, `Sizes` (play: altura >= 32/40/48px com `rows={1}`, igual à do `Input` ao lado, e maior com `rows` por omissão), `WithField`, `Invalid`, `Disabled`, `ResizeNone`, `DarkTheme`.
- **Testes escritos pelo programador:** `Textarea.test.tsx` (elemento nativo, quebras de linha, controlado, sem avisos na consola, defaultValue, rows, data-resize, data-size, disabled, readOnly, ref/className/displayName, invalid, Tab e Enter sem submeter, integração com Field e prioridade das props, clique na etiqueta, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 240) · build ✔ · test:a11y ✔ (76).
- **Notas para o testador:**
  - Sem dependências novas. `@ds/icons` tem de estar construído (`pnpm build`) antes do typecheck do `ui`.
  - Não há contorno: `ref`, `className` e props nativas vão para o próprio `<textarea>` (que tem `data-size`, `data-resize` e `data-invalid`). Largura: `width: 100%`.
  - `invalid` direto > `aria-invalid` direto > `Field`; `aria-invalid="false"` explícito é mantido.
  - O CSS não importa o do `Input`: repete as mesmas variáveis `--ds-*`, sem valores literais.

### DS-019 · Badge

**Iteração 1 — 2026-10-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Badge` como `<span class="ds-badge">` (ou o filho com `asChild`, via `Slot`), com `variant` (`neutral` por omissão, `primary`, `success`, `warning`, `danger`, `info`), `appearance` (`subtle` por omissão, `solid`) e `size` (`sm`, `md` por omissão), expostos em `data-variant`, `data-appearance` e `data-size`. Sem `role`. O CSS usa as variáveis locais `--ds-badge-bg` e `--ds-badge-fg` sobre tokens; `white-space: nowrap`, `max-width: 100%`, `overflow: hidden` e `text-overflow: ellipsis`.
- **Ficheiros alterados:** `packages/ui/src/Badge/{Badge.tsx,Badge.css,Badge.css.test.ts,Badge.test.tsx,Badge.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 15b540c `feat(ui): DS-019 add Badge with variants, appearances and sizes`
- **Critérios de aceitação cobertos:** todos; testes em `Badge.test.tsx` e `Badge.css.test.ts`; stories `Default`, `Variants`, `Solid`, `Sizes`, `LongText` (play: não ultrapassa o contentor e o texto é cortado), `DarkTheme`.
- **Testes escritos pelo programador:** `Badge.test.tsx` (texto e valores por omissão, cada variante, aparência e tamanho, className, ref, props nativas, displayName, sem role, `asChild` com `<a>`, axe nas 12 combinações). `Badge.css.test.ts` calcula o contraste (>= 4,5:1) das 12 combinações nos dois temas a partir de `themes.css` e verifica as regras de não quebrar linha e reticências.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 357) · build ✔ · test:a11y ✔ (96).
- **Notas para o testador:**
  - Sem dependências novas. `pnpm build` tem de correr antes do typecheck (`@ds/icons`, `@ds/tokens`).
  - O axe em jsdom não mede `color-contrast` (sem canvas); por isso o contraste é verificado por cálculo em `Badge.css.test.ts` e no `test:a11y` (browser real).
  - Escolhas de cor: `subtle` usa `<variante>-subtle` com `<variante>-text`; `primary` subtle usa `accent-subtle` com `text-default`. `solid` usa `<variante>-text` como fundo com `text-on-accent` (os tokens `*-default` não chegam a 4,5:1 com texto branco no tema claro); `neutral` solid usa `bg-inverse`, `primary` solid usa `accent-default`.
  - Com `asChild` sobre um `<a>`, o badge não ganha estilos de hover; só tem `:focus-visible`.

### DS-017 · Switch

**Iteração 1 — 2026-10-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Switch` sobre `@radix-ui/react-switch`. A raiz é `<button role="switch">` (classe `ds-switch__control`) e recebe `ref`, `className` e props nativas; vem dentro de um `<label class="ds-switch">` (área mínima 24px) com o texto de `children`. Usa `useFieldControl()` (`id`, `aria-describedby`, `required`, `disabled`; props diretas têm prioridade). Tamanhos `sm` (32x20px) e `md` (40x24px) por variáveis CSS locais sobre tokens `--ds-space-*`. Desligado: pista `border-strong` e manípulo à esquerda; ligado: pista `accent-default` e manípulo à direita (posição, não só cor). As transições ficam a 0s com `prefers-reduced-motion` através de `styles/motion.css`.
- **Ficheiros alterados:** `packages/ui/src/Switch/` (`Switch.tsx`, `Switch.css`, `Switch.test.tsx`, `Switch.stories.tsx`, `index.ts`), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 3fbd332 `feat(ui): DS-017 add Switch with sizes and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `Switch.test.tsx`; stories `Default`, `Checked`, `Disabled`, `Sizes`, `WithField`, `DarkTheme`.
- **Testes escritos pelo programador:** `Switch.test.tsx` (role e nome, alternar e `onCheckedChange`, `defaultChecked`, controlado e com pai com estado, clique na etiqueta, `disabled`, `FormData` ligado/desligado/desativado, Tab/Espaço/Enter, Tab salta desativado, ref/className/size/displayName, Field com id/descrição/required/disabled e prioridade das props, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 313) · build ✔ · test:a11y ✔ (90).
- **Notas para o testador:**
  - Dependência nova: `@radix-ui/react-switch` (nomeada na tarefa).
  - Contraste 3:1 da pista e do manípulo nos dois temas: não medi numericamente; a pista desligada usa `border-strong` (o mesmo token da borda do `Checkbox`) e o manípulo `bg-surface`; a pista ligada usa `accent-default` com manípulo `text-on-accent`. Convém confirmar com os valores dos temas.
  - Estado desativado: pista `border-default` e manípulo `text-disabled`. O Stylelint do projeto proíbe larguras escritas à mão, por isso não há contorno via `box-shadow`.
  - O `Switch` não tem `invalid` (a tarefa não o pede); `aria-invalid` do `Field` não é aplicado. Se o João o quiser, fica para outra tarefa.
  - Esta entrada foi inserida antes da de DS-016 por limitação da ferramenta de edição (o fim do ficheiro tem linhas duplicadas); o conteúdo é independente.

### DS-016 · RadioGroup

**Iteração 1 — 2026-10-15**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `RadioGroup` e `Radio` sobre `@radix-ui/react-radio-group`. A raiz (`div role="radiogroup"`, classe `ds-radio-group`) recebe `ref`, `className` e props nativas; `orientation` (`vertical` por omissão) vai para `aria-orientation` e `data-orientation`; o nome acessível é obrigatório no tipo (`aria-label` ou `aria-labelledby`). Usa `useFieldControl()` (`id`, `aria-describedby`, `aria-invalid`, `required`, `disabled`; props diretas têm prioridade). Cada `Radio` é um `<label class="ds-radio">` (área mínima 24px) com o `<button role="radio">` e o texto de `children`; tamanhos `sm` 16px e `md` 20px; indicador de ponto central por CSS.
- **Ficheiros alterados:** `packages/ui/src/RadioGroup/{RadioGroup.tsx,RadioGroup.css,RadioGroup.test.tsx,RadioGroup.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 4aa0448 `feat(ui): DS-016 add RadioGroup and Radio with roving focus and Field integration`
- **Critérios de aceitação cobertos:** todos; testes em `RadioGroup.test.tsx`; stories `Default`, `Horizontal`, `WithDefaultValue`, `DisabledItem`, `DisabledGroup`, `WithField` (descrição e erro), `Sizes`, `DarkTheme`.
- **Testes escritos pelo programador:** `RadioGroup.test.tsx` (roles e nomes, `aria-labelledby`, seleção por clique e pela etiqueta, `onValueChange`, `defaultValue`, controlado, rádio e grupo `disabled`, `FormData`, `aria-orientation`, ref/className/size/displayName, invalid, Tab/Shift+Tab, primeiro ativo sem seleção, as quatro setas com seleção, volta, orientação horizontal, desativados saltados, Espaço, integração com Field e prioridade das props, axe).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 284) · build ✔ · test:a11y ✔ (84) · `pnpm install --frozen-lockfile` ✔.
- **Notas para o testador:**
  - Dependência nova: `@radix-ui/react-radio-group` (nomeada na tarefa).
  - A `orientation` não é passada ao Radix: com `vertical` o roving focus do Radix ignora Seta esquerda/direita, e a tarefa exige as quatro setas em qualquer orientação. `aria-orientation` é posto à mão na raiz.
  - O Radix seleciona o rádio ao receber focus por seta só enquanto a tecla está premida, e move o focus num temporizador. Nos testes unitários as setas usam `{Tecla>}` seguido de `{/Tecla}` (helper `press`); com `user.keyboard('{ArrowDown}')` a tecla é largada cedo demais no jsdom. Num browser real não há diferença.
  - Ordem de tabulação: no Radix o contentor `radiogroup` é que está na ordem de tabulação e reencaminha o focus para o rádio selecionado (ou o primeiro ativo); os botões têm `tabindex=-1`. O comportamento (um só ponto de tabulação, Tab e Shift+Tab) está testado; não se verifica `tabindex=0` no botão.
  - Dentro de um `Field`, o `FieldLabel` usa `htmlFor`, que não nomeia um `div`; o nome do grupo vem de `aria-labelledby` (ver story `WithField`, que usa um `<span id>`). Sugestão para o planeador: tarefa para um `FieldLabel` com `id` ou um `Fieldset`/`legend` (já fora de âmbito).
  - Como no `Checkbox`, o `<label>` exterior de cada `Radio` não aceita `className`; o texto desativado usa `text-muted` (contraste AA no axe) e o estilo desativado usa `:has(:disabled)`.
  - `Radio` fora de um `RadioGroup` falha no Radix (contexto em falta).

### DS-025 · Dialog (Modal)

**Iteração 1 — 2026-10-19**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter` e `DialogClose` sobre `@radix-ui/react-dialog`. `DialogContent` (classe `ds-dialog`) vem num portal com overlay (`ds-dialog__overlay`, `color-overlay`), ambos com `z-index-modal`; `size` (`sm`/`md` por omissão/`lg`) em `data-size`; `closeLabel` (omissão `"Close"`), `hideClose` e `closeOnOverlayClick` (via `onPointerDownOutside`). O botão de fechar é um `IconButton` ghost com `XIcon`. O corpo faz scroll (`overflow-y: auto`) com cabeçalho e rodapé fixos; largura `min(<tamanho>, 100vw - space-8)`. Animações `fade`/`slide` de entrada e saída, anuladas por `prefers-reduced-motion` em `styles/motion.css`.
- **Ficheiros alterados:** `packages/ui/src/Dialog/{Dialog.tsx,Dialog.css,Dialog.test.tsx,Dialog.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** e1c2909 `feat(ui): DS-025 add Dialog with focus trap, sizes and overlay`
- **Critérios de aceitação cobertos:** todos; testes em `Dialog.test.tsx`; stories `Default`, `Sizes`, `WithForm`, `LongContent`, `Confirmation`, `NoOverlayClose`, `DisabledTrigger`, `KeyboardInteraction` (play: focus preso com Tab/Shift+Tab, Esc e regresso do focus ao gatilho), `DarkTheme` (aberto).
- **Testes escritos pelo programador:** `Dialog.test.tsx` (fechado por omissão, abrir, `defaultOpen`, controlado, `onOpenChange(false)` pelo botão, `DialogClose` e overlay, `closeOnOverlayClick={false}`, `hideClose`, `closeLabel`, `size`, ref/className/displayName, nome e descrição, ausência de `aria-describedby` e de aviso sem descrição, portal, conteúdo de fundo `aria-hidden`, scroll bloqueado, focus ao abrir, focus preso, Esc, Enter/Espaço no gatilho, gatilho `Button`/`IconButton` desativado (não abre, sem `onOpenChange`, Tab salta), axe com o diálogo aberto).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 393) · build ✔ · test:a11y ✔ (105) · `pnpm install --frozen-lockfile` ✔.
- **Notas para o testador:**
  - Dependência nova: `@radix-ui/react-dialog` (nomeada na tarefa).
  - O Radix Dialog não põe `aria-modal`; é acrescentado em `DialogContent`.
  - Sem `DialogDescription` o Radix avisa na consola; para evitar ruído, `Dialog` regista a presença da descrição (contexto) e sem ela `DialogContent` passa `aria-describedby={undefined}`. Com descrição o Radix liga o id normalmente.
  - Largura em tokens: `sm` = `space-16 * 6` (24rem), `md` = `space-16 * 8` (32rem), `lg` = `space-16 * 12` (48rem); margem em ecrãs estreitos = `space-8` no total.
  - O axe em jsdom não mede `color-contrast`; a verificação real é o `test:a11y` (browser). Em `LongContent` o `DialogBody` tem `tabIndex={0}` para o scroll por teclado (regra `scrollable-region-focusable`).
  - A story `KeyboardInteraction` usa `KeyboardEvent` sintéticos (como a do Select); o Radix FocusScope trata o Tab nos extremos.
  - Com `hideClose`, o diálogo continua a fechar com Esc e com `DialogClose`.

### DS-026 · DropdownMenu

**Iteração 1 — 2026-10-19**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuGroup` e `DropdownMenuSeparator` sobre `@radix-ui/react-dropdown-menu`. `DropdownMenuContent` (classe `ds-dropdown-menu`) vai num portal com `z-index-dropdown`; `side` (omissão `bottom`), `align` (omissão `start`), `ref` e `className`. `DropdownMenuItem` tem `variant` (`default`/`danger`, em `data-variant`), `leadingIcon` (decorativo, `aria-hidden`), `onSelect` e `disabled` (Radix põe `aria-disabled="true"`). O realce é por `data-highlighted` (focus real no item). `danger` usa `danger-text` (e `danger-subtle` no realce); com ícone a distinção não depende só da cor.
- **Ficheiros alterados:** `packages/ui/src/DropdownMenu/{DropdownMenu.tsx,DropdownMenu.css,DropdownMenu.css.test.ts,DropdownMenu.test.tsx,DropdownMenu.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** d1f8738 `feat(ui): DS-026 add DropdownMenu with keyboard navigation and danger items`
- **Critérios de aceitação cobertos:** todos; testes em `DropdownMenu.test.tsx`; stories `Default`, `WithIcons`, `WithGroupsAndLabels`, `DisabledItem`, `DangerItem`, `OnIconButton`, `DisabledTrigger`, `KeyboardInteraction` (play), `DarkTheme` (aberto).
- **Testes escritos pelo programador:** `DropdownMenu.test.tsx` (fechado por omissão, `aria-haspopup`/`aria-expanded`, abrir, `defaultOpen`, `onSelect` + fecho + focus no gatilho, item desativado, controlado e `open={false}`, clicar fora, label/group/separator, portal e `side`/`align`, ref/className/variant/displayName, ícone decorativo, Enter/Espaço/Seta para baixo abrem com o primeiro item focado, setas com saltos de desativados, Home/End, pesquisa por letra, Enter/Espaço ativam, Esc, Tab fecha, gatilho `Button`/`IconButton` desativado (não abre, sem `onOpenChange`, Tab salta), axe com o menu aberto); `DropdownMenu.css.test.ts` (tokens existentes, `z-index-dropdown`, `data-highlighted`, `danger-text`, sem cores fixas).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 438) · build ✔ · test:a11y ✔ (114).
- **Notas para o testador:**
  - Dependência nova: `@radix-ui/react-dropdown-menu` (nomeada na tarefa).
  - O menu é não modal (`modal={false}` no Radix). Em modo modal o Radix põe `aria-hidden` no `#storybook-root` com o gatilho focável lá dentro, e o `test:a11y` falhava com `aria-hidden-focus` em 7 stories abertas. Consequência: a página por trás não fica inerte nem com scroll bloqueado; clicar fora fecha na mesma.
  - O Radix não fecha o menu com Tab (mantém o focus lá dentro). A tarefa exige que Tab feche; `DropdownMenu` guarda o estado aberto (suporta controlado e não controlado) e `DropdownMenuContent` chama `setOpen(false)` em Tab. O focus volta ao gatilho (o Radix impede o Tab nativo).
  - O Radix só respeita o seu `disabled`; com `asChild` sobre um `Button disabled`, o `pointerdown` e as teclas chegavam ao gatilho no teste e o menu abria. `DropdownMenuTrigger` faz `preventDefault` em `onPointerDown`/`onKeyDown` quando o elemento tem `disabled` ou `aria-disabled="true"`.
  - O axe unitário corre sobre o `role="menu"` (sobre o `body` dava a regra `region`, ruído de jsdom); o contraste real fica no `test:a11y`.
  - `sideOffset` tem omissão de 4px (valor literal, passado ao Radix, não é CSS).
  - A story `KeyboardInteraction` usa `KeyboardEvent` sintéticos (como as de Select e Dialog).

### DS-032 · Table: estrutura base

**Iteração 1 — 2026-10-19**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Table`, `TableCaption`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell` e `TableCell` sobre elementos HTML nativos. `Table` renderiza `div.ds-table-container` (`role="region"`, `tabIndex=0`, `overflow: auto`, nome por `aria-label`/`aria-labelledby`, obrigatório no tipo) à volta de `<table class="ds-table">`; o nome também vai para a `<table>`. `size` (`sm`/`md`), `striped` e `stickyHeader` em `data-size`, `data-striped`, `data-sticky-header`. `TableHeaderCell`: `scope` (omissão `col`) e `align`; `TableCell`: `align` e `numeric` (alinha ao fim, `tabular-nums`). `TableCaption`: `visuallyHidden`. `TableRow`: `selected` (`aria-selected` e `data-selected`). Striped, hover e selecionado usam `bg-subtle` / `accent-subtle` com `text-default`.
- **Ficheiros alterados:** `packages/ui/src/Table/{Table.tsx,Table.css,Table.css.test.ts,Table.test.tsx,Table.stories.tsx,index.ts}`, `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 6d8452a `feat(ui): DS-032 add Table base structure with sticky header and scroll region`
- **Critérios de aceitação cobertos:** todos, exceto a verificação em browser das setas a fazer scroll (ver notas); testes em `Table.test.tsx`; stories `Default`, `Striped`, `Dense`, `WithCaption`, `NumericColumns`, `StickyHeader`, `HorizontalScroll`, `WithBadges`, `DarkTheme`.
- **Testes escritos pelo programador:** `Table.test.tsx` (estrutura nativa, região focável e nomeada, `aria-labelledby`, `getByRole('table', { name })`, contagens de `columnheader`/`rowheader`/`row`, `scope`, `align`/`numeric`, `size`/`striped`/`stickyHeader`, `selected`, legenda escondida, `ref`/`className` em cada subparte, `displayName`, Tab foca o contentor, axe com `Badge` numa célula); `Table.css.test.ts` (tokens existentes, `overflow: auto`, `tabular-nums`, sem cores fixas).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 466) · build ✔ · test:a11y ✔ (123). Sem dependências novas.
- **Notas para o testador:**
  - O scroll com as setas é comportamento nativo do browser num elemento com scroll e focus; o jsdom não o simula, por isso o teste unitário só confirma `tabIndex=0`, `role="region"` e o nome. Verificar no Storybook (`HorizontalScroll`).
  - `stickyHeader` só tem efeito visível com altura limitada: o consumidor define `--ds-table-max-height` num ancestral (a story `StickyHeader` mostra como). Sem props extra no contentor.
  - O nome é aplicado ao contentor e à `<table>`; por isso `getByRole('table', { name })` funciona mesmo sem `TableCaption`.
  - `aria-selected` só é emitido quando `selected` é definido (`true`/`false`); `data-selected` só com `true`.
  - O `tabIndex` no contentor tem um `eslint-disable` justificado (`jsx-a11y/no-noninteractive-tabindex`), exigido pela regra axe `scrollable-region-focusable`.
  - Sugestão para o planeador: `Table` não permite passar `className` nem props ao contentor (`ds-table-container`); se for preciso (ex.: DS-035), criar tarefa.
  - O contraste de `accent-subtle`/`bg-subtle` com `text-default` passou no `test:a11y` (browser), mas a story `DarkTheme` só confirma o tema escuro se o toggle for aplicado; o testador deve rever.

### DS-032 · Table: estrutura base (continuação)

**Iteração 2 — 2026-10-19**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** corrigida a falha 1 do relatório 1 (falta o teste do scroll horizontal com as setas). Em `apps/docs/.storybook/test-runner.ts`, o `postVisit` da story `components-table--horizontal-scroll` usa teclado real do Playwright: confirma que a tabela é mais larga do que o contentor, foca a região, `ArrowRight` leva `scrollLeft` a > 0 e `ArrowLeft` devolve-o a 0. Um `play` na story não serve, porque eventos sintéticos não provocam o scroll nativo. Nota não bloqueante tratada: `position: relative` em `.ds-table-container` para o caption `visuallyHidden` (absolute) não escapar ao scroll.
- **Ficheiros alterados:** `apps/docs/.storybook/test-runner.ts`, `packages/ui/src/Table/Table.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** f83f5cf `fix(ui): DS-032 test arrow-key horizontal scroll of Table region`
- **Critérios de aceitação cobertos:** o teste de acessibilidade do scroll por setas passa a existir e corre em `pnpm test:a11y`.
- **Testes escritos pelo programador:** verificação no test runner (Chromium). Confirmei que é efetiva: com a condição `scrollLeft > 99999` a suite da Table falha; com `> 0` passa.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 466) · build ✔ · test:a11y ✔ (123).
- **Notas para o testador:** o teste vive no `test-runner.ts` (corre depois da story, junto do axe), não na story. Afeta só a story `HorizontalScroll`.

### DS-050 · Pacotes do workspace resolvidos a partir do código-fonte (typecheck e testes sem build prévio)

**Iteração 1 — 2026-10-19**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** mecanismo escolhido: condição de exportação própria `"source"` (a primeira entrada de `exports["."]` em `packages/icons/package.json`, a apontar para `./src/index.ts`), ativada com `customConditions: ["source"]` no `tsconfig.base.json` (TypeScript), `resolve.conditions: ['source']` no Vitest do `@ds/ui` e `viteFinal` com `resolve.conditions` no Storybook. Motivo: uma só fonte de verdade (o `package.json` do pacote), sem duplicar caminhos em `paths`/`alias` em cada configuração; `main`, `module`, `types`, `import`, `require` continuam a apontar para `dist/`, e o `tsup` e os consumidores normais não usam a condição `source`. Para `@ds/tokens` (solução a: geração automática como passo prévio): o `src/index.ts` está vazio e o CSS/objeto só existem depois do Style Dictionary; `apps/docs` (`storybook`, `build-storybook`, `typecheck`, `test:a11y`) e `@ds/tokens test` já corriam o build dos tokens; faltava o `@ds/ui`, cujos testes de CSS leem `tokens/dist/*.css` e cujo `styles.test.ts` resolve `@ds/tokens/*.css` para `dist/`. Acrescentei `packages/ui/test/global-setup.ts` (`globalSetup` do Vitest), que corre `node scripts/build.mjs` em `packages/tokens` antes dos testes (também em `test:watch`).
- **Inventário das dependências `@ds/*`:**

  | Origem | Destino | Tipo | Resolução em desenvolvimento |
  | --- | --- | --- | --- |
  | `ui` (`Checkbox`, `Select`, `Dialog`, `DropdownMenu.stories`) | `@ds/icons` | TS/JS | condição `source` → `icons/src/index.ts` (tsc, Vitest, Storybook/Vite) |
  | `ui` (`src/styles.css`, `scripts/build-css.mjs`) | `@ds/tokens/tokens.css`, `@ds/tokens/themes.css` | CSS | `dist/` gerado pelo Style Dictionary; `pnpm --filter @ds/tokens build` automático (globalSetup do Vitest do `ui`; script do `docs`) |
  | `ui` (`*.css.test.ts`) | `tokens/dist/*.css` (caminho relativo) | CSS (leitura de ficheiro) | idem, gerado pelo globalSetup |
  | `docs` (`Scales.stories.tsx`, `Colors.stories.tsx`) | `@ds/tokens` (`tokens`, `themes`) | TS/JS | `dist/` gerado; os scripts `storybook`, `build-storybook`, `typecheck` e `test:a11y` do `docs` correm o build dos tokens antes |
  | `docs` (`.storybook/preview.tsx`) | `packages/ui/src/styles.css` (caminho relativo), que importa `@ds/tokens/*.css` | CSS | `dist/` dos tokens (acima) |
  | `docs` (stories do `ui`, em `packages/*/src/**/*.stories.tsx`) | `@ds/icons` (indireto, sem dependência declarada no `docs`) | TS/JS | condição `source` no `viteFinal` |
  | `docs` | `@ds/ui` | n/a | não há importação por nome (as stories usam caminhos relativos) e o `@ds/ui` não tem `main`/`exports`; nada a resolver |

- **Ficheiros alterados:** `tsconfig.base.json`, `packages/icons/package.json`, `packages/ui/vitest.config.ts`, `packages/ui/test/global-setup.ts` (novo), `apps/docs/.storybook/main.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** fd42d21 `feat(ui): DS-050 resolve workspace packages from source in development`
- **Critérios de aceitação cobertos:** todos (verificação abaixo). Sem testes novos: o próprio `pnpm test` num estado sem `dist/` é a prova (os testes do `ui` dependem de `@ds/icons` e de `tokens/dist`).
- **Testes escritos pelo programador:** nenhum novo (ver acima); `test/global-setup.ts` é infraestrutura de testes.
- **Verificação de regressão (sem clone novo; `dist/` e `storybook-static/` removidos com `rm -rf packages/tokens/dist packages/icons/dist packages/ui/dist apps/docs/storybook-static`, depois `pnpm install --frozen-lockfile`):**
  - `pnpm typecheck` → 0 (isolado, sem `dist/`)
  - `rm -rf packages/*/dist` + `pnpm test` → 0 (tokens 89, icons 10, ui 466)
  - `rm -rf packages/*/dist` + `pnpm lint` → 0
  - `pnpm build` → 0; ficheiros em `dist/` iguais aos de antes: tokens (`index.cjs`, `index.d.ts`, `index.js`, `themes.css`, `tokens.css`), icons (`index.{cjs,cjs.map,d.cts,d.ts,js,js.map}`), ui (`index.{cjs,cjs.map,d.cts,d.ts,js,js.map}`, `styles.css`)
  - `grep -nE "icons/src|packages/icons|src/index|IconBase|@ds/icons" packages/ui/dist/*.d.ts packages/ui/dist/*.d.cts` → sem resultados (o `.d.ts` do `ui` não referencia o `@ds/icons` nem copia declarações)
  - `cd packages/ui && node -e "console.log(require.resolve('@ds/icons'))"` → `packages/icons/dist/index.cjs`; `import.meta.resolve('@ds/icons')` (ESM) → `packages/icons/dist/index.js`
  - sem `dist/` nem `storybook-static/`: `pnpm build:docs` → 0
  - sem `dist/` nem `storybook-static/`: `pnpm test:a11y` → 0 (123 testes)
  - prova negativa (temporária, revertida, não commitada): em `packages/icons/src/IconBase.tsx`, `size?: number | string` passou a `size?: boolean`; `pnpm --filter @ds/ui typecheck` falhou (TS2322 em `../icons/src/IconBase.tsx`), logo os tipos vêm do código-fonte.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · test:a11y ✔ · build:docs ✔. Sem dependências novas; `.github/` intocado.
- **Notas para o testador:**
  - O critério "`require('@ds/ui')` a partir de `apps/docs`" não é aplicável: o `docs` não declara `@ds/ui` nem `@ds/icons` e o `@ds/ui` não tem `main`/`exports` (metadados na DS-036). Verifiquei a resolução de `@ds/icons` a partir de `packages/ui`.
  - `pnpm storybook` interativo não foi aberto (ambiente sem browser); as stories do Checkbox e do Select correm no `test:a11y` e o `build:docs` bundla `@ds/icons` a partir do código-fonte sem `dist/`. A verificação visual dos ícones fica ao testador.
  - O `typecheck` de `ui` agora também verifica o código-fonte de `icons` com as opções do `ui` (iguais, vêm do `tsconfig.base.json`).
  - Pedido para o João (não feito, ficheiro dele): nenhum obrigatório; o CI já não precisa de `build` antes de `typecheck`/`test`/`lint`, por isso a reordenação provisória do `ci.yml` pode ser revertida se quiser.

### DS-033 · Table: ordenação

**Iteração 1 — 2026-10-20**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `TableHeaderCell` ganha `sortable`, `sortDirection` e `onSort`: quando `sortable`, o conteúdo fica num `<button type="button">` com `ArrowUpIcon`/`ArrowDownIcon`/`ArrowUpDownIcon` (decorativos, `aria-hidden` por omissão do `IconBase`) e o `<th>` recebe `aria-sort` (`ascending`/`descending`/`none`); sem `sortable` não há botão nem `aria-sort`. Hook `useTableSort<T>({ data, columns, sort?, defaultSort?, onSortChange? })` em `Table/useTableSort.ts`, exportado de `packages/ui/src/index.ts`, com tipos. Ciclo asc → desc → nenhum, uma coluna de cada vez; números por valor, datas por tempo, strings com `Intl.Collator` (`numeric`, `sensitivity: 'base'`, equivalente a `localeCompare` com essas opções), `null`/`undefined` sempre no fim nas duas direções; `compare` próprio por coluna (invertido em `desc`) e `accessor` opcional; ordenação estável sobre uma cópia. Modo controlado quando `sort !== undefined` (`null` é um valor controlado válido). CSS do botão e do ícone em `Table.css` só com tokens; o focus do botão desenha-se por dentro da célula para o contentor com scroll não o cortar. Âmbito: não toquei no contentor `ds-table-container` (a nota sobre `className`/props no contentor não é exigida pela especificação).
- **Ficheiros alterados:** `packages/ui/src/Table/Table.tsx`, `Table.css`, `Table.stories.tsx`, `index.ts`, `useTableSort.ts` (novo), `useTableSort.test.tsx` (novo), `TableSort.test.tsx` (novo), `packages/ui/src/index.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 754b37b `feat(ui): DS-033 add sortable Table headers and useTableSort hook`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3; C1 a C5 (pasta `Table` já existente).
- **Testes escritos pelo programador:** `useTableSort.test.tsx` (16: ciclo, mudar de coluna, números, strings com acentos/maiúsculas/numeração, datas, nulos nas duas direções, `compare`, `accessor`, estabilidade, não mutação, `defaultSort`, coluna desconhecida, `onSortChange` e modo controlado); `TableSort.test.tsx` (aria-sort, sem botão nos não ordenáveis, clique/Enter/Espaço, Tab pela ordem das colunas, ícone decorativo, axe, focus mantido e ordem das linhas no DOM). Stories: `Sortable`, `SortableControlled`, `DefaultSort`, `CustomCompare`, `SortKeyboardInteraction` (com `play`), e `DarkTheme` com tabela ordenável.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 488) · build ✔ · test:a11y ✔ (128).
- **Notas para o testador:**
  - O `play` de `SortKeyboardInteraction` usa DOM simples (`focus()` + `click()` e espera de um frame), porque `@storybook/test` não está instalado e a G2 não permite dependências novas. Enter e Espaço reais estão nos testes unitários (`userEvent`).
  - Não acrescentei a `Table.test.tsx` para não o inflar: os testes de ordenação do componente estão em `TableSort.test.tsx`.
  - Sugestão para o planeador: se se quiser `play` com teclado real nas stories, uma tarefa para adicionar `@storybook/test`, ou alargar o `test-runner.ts` como na DS-032.

### DS-020 · Spinner e Skeleton

**Iteração 1 — 2026-10-20**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** dois componentes, cada um na sua pasta (C1). `Spinner` (`size` sm/md/lg, `label` omissão "Loading"): `<span role="status">` com SVG decorativo (`aria-hidden`, `currentColor`) e o `label` em `VisuallyHidden`. O `role="status"` não tira o nome do conteúdo, por isso o root tem `aria-labelledby` (via `useId`) a apontar para o texto escondido; assim `getByRole('status', { name: 'Saving' })` funciona. Um `aria-label`/`aria-labelledby` do consumidor sobrepõe-se por vir depois no spread. `Skeleton` (`variant` text/rect/circle, `width`/`height`, `lines`): `<div aria-hidden="true">`; `width`/`height` vão para `--ds-skeleton-width`/`--ds-skeleton-height` (números em px) no atributo `style`, fundidos com o `style` do consumidor; `lines` só na variante `text` (mínimo 1; a última linha tem 70% de largura). Animações: o Spinner roda (800ms) e fica estático com `prefers-reduced-motion: reduce`; o brilho do Skeleton é escondido nesse caso. Tamanhos do Spinner por `--ds-space-4/6/8` (não há tokens de tamanho). Exportados em `packages/ui/src/index.ts`; CSS em `styles.css`.
- **Ficheiros alterados:** `packages/ui/src/Spinner/{Spinner.tsx,Spinner.css,Spinner.test.tsx,Spinner.stories.tsx,index.ts}` (novos), `packages/ui/src/Skeleton/{Skeleton.tsx,Skeleton.css,Skeleton.test.tsx,Skeleton.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 5374d91 `feat(ui): DS-020 add Spinner and Skeleton`
- **Critérios de aceitação cobertos:** todos; G1 a G3; C1 a C5 para os dois componentes.
- **Testes escritos pelo programador:** `Spinner.test.tsx` (8: role e nome por omissão, `label`, `data-size`, gráfico `aria-hidden` e texto escondido, ref/className, displayName, Tab sem focus, axe); `Skeleton.test.tsx` (12: defaults e `aria-hidden`, variantes, `lines={3}`, `lines` ignorado fora de `text`, custom properties, sem propriedades por omissão, `style` do consumidor, ref/className, displayName, fora da árvore de acessibilidade, Tab sem focus, axe). Stories: Spinner `Default`, `Sizes`, `CustomLabel`, `DarkTheme`; Skeleton `Text`, `Rect`, `Circle`, `CardPlaceholder`, `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 533) · build ✔ · test:a11y ✔ (137).
- **Notas para o testador:**
  - A regra de `prefers-reduced-motion` está em CSS (nos dois `.css` e na regra global de `motion.css`); o jsdom não avalia media queries, por isso a verificação é visual/por leitura do CSS ou por emulação no browser (Playwright `reducedMotion: 'reduce'`).
  - O Skeleton não tem contraste de texto (é decorativo, `aria-hidden`); a cor de fundo usa `--ds-color-bg-subtle`, com o brilho em `--ds-color-bg-surface`.
  - Sugestão para o planeador: nenhuma obrigatória.

### DS-021 · Button: estado `loading`

**Iteração 1 — 2026-10-21**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Button` ganha `loading` e `loadingLabel` (omissão "Loading"); `IconButton` herda-as. Com `loading`, o root tem `aria-busy="true"`, `aria-disabled="true"` e `data-loading`, sem `disabled` nem `tabIndex={-1}` (continua na ordem de Tab), e o clique é bloqueado na captura (`blockClick`), incluindo com `asChild`. Um `Spinner` (`size="sm"`, `label={loadingLabel}`) substitui o `leadingIcon` no mesmo `<span aria-hidden>` (criado se não houver ícone); o `trailingIcon` não muda. O `id` do Spinner entra no `aria-describedby` do root, acrescentado ao que o consumidor passe, e o nome do botão não muda. Com `disabled` + `loading`, `disabled` prevalece (atributo `disabled` ou `tabIndex={-1}` no `asChild`) e o Spinner continua visível. JSDoc de `loading` e `disabled` documenta a diferença face a `disabled` e que o resultado é comunicado pelo consumidor (Toast ou outro feedback). CSS: `cursor: progress` em `[data-loading]:not([data-disabled])`.
- **Ficheiros alterados:** `packages/ui/src/Button/{Button.tsx,Button.css,Button.test.tsx,Button.stories.tsx}`, `packages/ui/src/IconButton/{IconButton.test.tsx,IconButton.stories.tsx}`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** f9ada3d `feat(ui): DS-021 add loading state to Button and IconButton`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3; C1 a C5 (pastas existentes). `IconButton.tsx` não precisou de alterações (a prop passa por `...props`).
- **Testes escritos pelo programador:** `Button.test.tsx` (bloco `loading`, 13 testes: Spinner no lugar do ícone, span criado sem ícone, sem loading nada muda, descrição "Loading" e `loadingLabel` próprio, `aria-describedby` acrescentado, clique cancelado, submit bloqueado com rato/Enter/Espaço, `disabled` + `loading`, Tab loading vs disabled, focus mantido ao alternar, `asChild` (atributos, Spinner antes do texto, clique e Enter bloqueados, Tab), axe); `IconButton.test.tsx` (Spinner no lugar do ícone, nome pelo `aria-label`, axe). Stories: `Button/Loading`, `Button/LoadingToggle` (com `play`), `Button/AsLinkLoading`, `IconButton/Loading`, e loading em `Button/DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 555) · build ✔ · test:a11y ✔ (141).
- **Notas para o testador:**
  - Largura: o Spinner usa `size="sm"` (`--ds-space-4`, 16px), igual aos ícones de 16px das stories; com um `leadingIcon` de outra largura o botão muda de largura. Não há forma de medir o ícone do consumidor sem JS de layout. A verificação é visual (o `play` de `LoadingToggle` confirma largura igual com ícone de 16px).
  - O `play` de `LoadingToggle` usa DOM simples (`focus()` + `click()`), como na DS-033, porque `@storybook/test` não está instalado.
  - Com `asChild`, um `aria-describedby` do próprio filho sobrepõe-se ao calculado pelo `Slot` (comportamento do Radix), pelo que perderia a descrição de loading. Caso limite não coberto pela especificação.
  - Sugestão para o planeador: nenhuma obrigatória.

### DS-022 · Alert

**Iteração 1 — 2026-10-21**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** componente `Alert` (`<div>` raiz) com `variant` (`info` por omissão, `success`, `warning`, `danger`), `title`, `icon` (`ReactNode | false`), `onClose` e `closeLabel` (omissão "Close"); `title` do HTML é omitido do tipo nativo para aceitar `ReactNode`. `role` por omissão `alert` para `danger`/`warning` e `status` para `info`/`success`, substituível pelo consumidor. Ícones por omissão `InfoIcon`, `CircleCheckIcon`, `TriangleAlertIcon`, `CircleXIcon` num `<span aria-hidden>`; ícone personalizado vai no mesmo span. O botão de fechar é um `IconButton` (`ghost`, `sm`, `XIcon`) e só existe com `onClose`; o Alert nunca se esconde. Os blocos de título e descrição só são renderizados quando existem. CSS só com tokens: fundo `*-subtle`, texto, ícone e borda `*-text` da variante (via `--ds-alert-bg`/`--ds-alert-fg`); `overflow-wrap: anywhere` para conteúdo longo.
- **Ficheiros alterados:** `packages/ui/src/Alert/{Alert.tsx,Alert.css,Alert.css.test.ts,Alert.test.tsx,Alert.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 1d99eb1 `feat(ui): DS-022 add Alert with variants, icon and close button`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3; C1 a C5.
- **Testes escritos pelo programador:** `Alert.test.tsx` (role por variante e personalizado, ícone decorativo por variante e diferente em cada uma, ícone personalizado e `icon={false}`, sem botão sem `onClose`, clique chama `onClose` uma vez e o Alert não desaparece, `closeLabel`, sem título/descrição, ref/className/props, Tab + Enter + Espaço, axe nas quatro variantes); `Alert.css.test.ts` (contraste ≥ 4,5:1 de `*-text` sobre `*-subtle` nos dois temas). Stories: `Info`, `Success`, `Warning`, `Danger`, `WithoutTitle`, `Dismissible`, `LongContent`, `DarkTheme` (as quatro variantes com fecho).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 594) · build ✔ · test:a11y ✔ (149).
- **Notas para o testador:**
  - O botão de fechar é um `IconButton` `ghost` com `color: var(--ds-alert-fg)`; o contraste dele sobre `*-subtle` é o mesmo de `*-text` (coberto pelo teste de CSS), mas o jsdom não avalia o CSS real, por isso a verificação visual dos dois temas é no Storybook.
  - A borda do alerta usa `*-text` (não está na especificação, é só um reforço visual).
  - Sugestão para o planeador: nenhuma obrigatória.

### DS-023 · Tooltip

**Iteração 1 — 2026-10-22**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Tooltip` e `TooltipProvider` sobre `@radix-ui/react-tooltip`. `Tooltip` aceita `content`, `children` (um elemento gatilho, usado com `asChild`), `side` (omissão `top`), `align`, `delayDuration` (omissão 400 ms), `open`, `defaultOpen`, `onOpenChange`; as restantes props, `ref` e `className` vão para o conteúdo (`.ds-tooltip`), renderizado num portal. Sem `TooltipProvider`, o `Tooltip` cria o seu próprio provider (um contexto interno deteta o provider do consumidor), por isso funciona isolado. O Radix dá `role="tooltip"` e o `aria-describedby` no gatilho enquanto aberto; Esc fecha sem mover o focus, o conteúdo aceita hover e não há fecho por tempo (WCAG 1.4.13). CSS só com tokens: `z-index: var(--ds-z-tooltip)`, fundo `bg-inverse` com texto `bg-canvas` (contraste verificado nos dois temas), `max-width` por `--ds-space-16` e `overflow-wrap: anywhere`; animação de entrada só em `delayed-open`/`instant-open`, anulada pela regra global de `prefers-reduced-motion`.
- **Ficheiros alterados:** `packages/ui/src/Tooltip/{Tooltip.tsx,Tooltip.css,Tooltip.css.test.ts,Tooltip.test.tsx,Tooltip.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 76a9b0a `feat(ui): DS-023 add Tooltip with provider, sides and keyboard support`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (dependência nova: `@radix-ui/react-tooltip`); C1 a C5.
- **Testes escritos pelo programador:** `Tooltip.test.tsx` (fechado por omissão, `defaultOpen`, `data-side`, portal, modo controlado, `open={false}`, abre com Tab e descrição acessível igual ao `content`, Esc mantém o focus, Tab para fora fecha, hover com timers falsos (399/401 ms, `delayDuration` próprio, sem fecho por tempo, Esc após hover), ref/className/props, `displayName`, dentro de `TooltipProvider`, `ReactNode`, axe aberto e fechado); `Tooltip.css.test.ts` (tokens existentes, z-index, largura máxima, contraste nos dois temas). Stories: `Default`, `Sides`, `OnIconButton`, `LongContent`, `KeyboardInteraction` (com `play`), `DarkTheme` (com `defaultOpen`).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 633) · build ✔ · test:a11y ✔ (155).
- **Notas para o testador:**
  - O Radix cria um elemento visualmente oculto com `role="tooltip"` para leitores de ecrã, com o mesmo texto do elemento visível (`.ds-tooltip`, que recebe `ref`/`className`/`data-side`). `getByRole('tooltip')` devolve o oculto.
  - jsdom não faz layout: o teste de `side` usa `avoidCollisions={false}`, senão o Radix inverte o lado. O reposicionamento real verifica-se no Storybook.
  - O hover é simulado com `fireEvent.pointerMove` (`pointerType: 'mouse'`) e timers falsos.
  - `sideOffset` (6) e `collisionPadding` (8) estão em pixéis no código, porque o Radix os recebe como números. Sugestão para o planeador: se se quiser que venham de tokens, definir uma tarefa para isso (vale também para outros overlays).

### DS-024 · Popover

**Iteração 1 — 2026-10-22**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Popover`, `PopoverTrigger`, `PopoverContent` e `PopoverClose` sobre `@radix-ui/react-popover`. `Popover` aceita `open`, `defaultOpen`, `onOpenChange` e não renderiza elemento. `PopoverTrigger` (com `asChild`) recebe `aria-haspopup="dialog"`, `aria-expanded` e `aria-controls` do Radix. `PopoverContent` (`role="dialog"`, portal) tem `side` (omissão `bottom`), `align` (omissão `center`), `sideOffset` (omissão 6), `showClose` e `closeLabel` (omissão "Close"), `ref` e `className`; o nome acessível é exigido pelo tipo (união: `aria-label` ou `aria-labelledby`). O botão de fechar é um `IconButton` `ghost` `sm` dentro de `Radix.Close`. Colisão do Radix ativa (`collisionPadding` 8). Gatilho desativado: um `Button`/`IconButton` `disabled` já tem o atributo nativo, por isso o Radix não abre nem o focus lá chega; não foi preciso código extra (ao contrário do DropdownMenu, que abre em `pointerdown`). CSS só com tokens: `z-index: var(--ds-z-dropdown)`, `max-width: min(..., 100vw - space-4)`, `max-height` pela altura disponível do Radix, `overflow-wrap: anywhere`, outline de focus visível no conteúdo, animação de entrada anulada pela regra global de `prefers-reduced-motion`.
- **Ficheiros alterados:** `packages/ui/src/Popover/{Popover.tsx,Popover.css,Popover.css.test.ts,Popover.test.tsx,Popover.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** a09a0ff `feat(ui): DS-024 add Popover with trigger, content and close button`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (dependência nova: `@radix-ui/react-popover`); C1 a C5.
- **Testes escritos pelo programador:** `Popover.test.tsx` (fechado por omissão, abrir/fechar com o gatilho, `defaultOpen`, controlado e controlado que recusa abrir, clique fora, `PopoverClose`, `showClose` e `closeLabel`, `aria-labelledby`, `side`/`align` e omissões, ref/className/props, portal, `displayName`; gatilho desativado com `Button` e `IconButton` (clique, Enter, Espaço, `onOpenChange` não chamado, Tab salta); axe aberto e fechado; `aria-haspopup`/`aria-expanded`/`aria-controls`; Enter e Espaço abrem com o focus dentro; Tab dentro do conteúdo; Esc e `PopoverClose` devolvem o focus ao gatilho); `Popover.css.test.ts` (tokens existentes, z-index, largura máxima, sem cores fixas, animação só na entrada). Stories: `Default`, `Placement`, `WithForm`, `WithCloseButton`, `Controlled`, `DisabledTrigger`, `KeyboardInteraction` (com `play`), `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 674) · build ✔ · test:a11y não executado (precisa do Storybook/Playwright; o axe corre nos testes unitários).
- **Notas para o testador:**
  - jsdom não faz layout: o teste de `side` usa `avoidCollisions={false}`. O reposicionamento por colisão e o limite à largura do viewport verificam-se no Storybook (redimensionar a janela, story `Placement`).
  - Com `showClose`, o conteúdo ganha `data-close` e padding extra à direita para o botão não tapar texto.
  - O nome acessível obrigatório é garantido só pelo tipo (TypeScript), não em runtime.
  - Sugestão para o planeador: `sideOffset` (6) e `collisionPadding` (8) estão em pixéis no código, porque o Radix os recebe como números; o mesmo já foi referido na DS-023. Se se quiser que venham de tokens, definir uma tarefa transversal.

**Iteração 2 — 2026-10-22** (correção do relatório 1)

- **Estado no fim:** Pronto para teste
- **O que foi feito:**
  - Falha 1 (sideOffset por token): novo `packages/ui/src/utils/spaceToken.ts` (`readSpaceToken`, tipo `SpaceStep`) lê `--ds-space-<passo>` em runtime com `getComputedStyle` e converte `rem` para pixéis pelo tamanho de letra da raiz. `PopoverContent.sideOffset` passou de número para passo do token (`'0'`…`'16'`, omissão `'2'` = 0.5rem); `collisionPadding` usa `--ds-space-2`. Alteração de API: o valor omisso passa de 6 px para 8 px (o token mais próximo; não existe `space-1.5`), e o tipo deixa de aceitar números. Sem o CSS carregado o valor cai para 0 (o componente já depende de `styles.css`).
  - Falha 2 (clique fora): `PopoverContent` trata `onCloseAutoFocus` (chama o do utilizador; se não houver `preventDefault` e o focus estiver no `body`, devolve-o ao gatilho). `Popover` guarda o gatilho num contexto e `PopoverTrigger` regista-o, mantendo o `ref` externo. Se o clique fora cair noutro elemento focável, o focus fica nesse elemento (comportamento esperado, evita roubar o focus).
- **Ficheiros alterados:** `packages/ui/src/Popover/Popover.tsx`, `packages/ui/src/Popover/Popover.test.tsx`, `packages/ui/src/utils/spaceToken.ts`, `packages/ui/src/utils/spaceToken.test.ts` (novos testes), `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** d2ca4f9 `fix(ui): DS-024 read Popover offsets from space tokens and restore focus after outside click`
- **Critérios de aceitação cobertos:** os da iteração 1, mais `sideOffset` por token e regresso do focus após clique fora.
- **Testes escritos pelo programador:** regressão em `Popover.test.tsx` (focus volta ao gatilho após clique fora num texto; fica no elemento focável clicado; `onCloseAutoFocus` próprio com `preventDefault` respeitado; `ref` do gatilho mantido; `--ds-space-4` e `--ds-space-2` lidos); `spaceToken.test.ts` (rem, px, fallback).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 683) · build ✔ · test:a11y não executado (precisa do Storybook/Playwright).
- **Notas para o testador:**
  - jsdom não faz layout: o valor em pixéis do offset não é medido; o teste verifica que os tokens são lidos e `spaceToken.test.ts` a conversão.
  - O Tooltip (DS-023, Concluído) tem o mesmo problema (`sideOffset ?? 6`, `collisionPadding={8}`) e NÃO foi alterado. Sugestão para o planeador: tarefa nova para aplicar `readSpaceToken` ao Tooltip, DropdownMenu (`sideOffset = 4`) e Select (`sideOffset={4}`).

### DS-027 · Toast

**Iteração 1 — 2026-10-23**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `ToastProvider` e `useToast()` sobre `@radix-ui/react-toast`. `ToastProvider` aceita `position` (omissão `bottom-right`), `max` (omissão 3), `label` (nome da região, omissão "Notifications") e `closeLabel` (omissão "Close"); renderiza os toasts e a região (`Viewport`, `role="region"`, F8 do Radix). `useToast()` devolve `toast(opções)` (devolve o `id`) e `dismiss(id?)`, estáveis entre renders; fora do provider lança `useToast must be used inside a <ToastProvider>.`. Opções: `title`, `description?`, `variant` (`info` por omissão), `duration` (5000 por omissão; `Infinity` não fecha) e `action { label, onClick, altText }`. `danger`/`warning` usam `type="foreground"` (assertive) e `info`/`success` `type="background"` (polite); o focus nunca é movido ao abrir. A pausa do temporizador com ponteiro ou focus na região é a do Radix. O botão de fechar é um `IconButton` (`ghost`, `sm`, `XIcon`) dentro de `Radix.Close`; o ícone da variante é decorativo. Ao exceder `max`, o toast aberto mais antigo é fechado; os fechados ficam 300 ms montados (animação de saída) e depois saem da lista. CSS só com tokens: região com `z-index: var(--ds-z-toast)`, largura `min(space-16 * 5, 100vw - space-8)` (ocupa a largura disponível em ecrãs estreitos), posição por `data-position`, animações de entrada e saída anuladas pela regra global de `prefers-reduced-motion`.
- **Ficheiros alterados:** `packages/ui/src/Toast/{Toast.tsx,Toast.css,Toast.css.test.ts,Toast.test.tsx,Toast.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 93c3cbb `feat(ui): DS-027 add Toast with provider, useToast hook and pause on hover and focus`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (dependência nova: `@radix-ui/react-toast`); C1 a C5.
- **Testes escritos pelo programador:** `Toast.test.tsx` com timers falsos (título e descrição, ids distintos, `data-variant` e omissão `info`, fecho aos 5000 ms, `duration` própria, `Infinity`, `dismiss(id)`, `dismiss()`, `max` por omissão e personalizado com o mais antigo a sair, ação chama `onClick` e fecha, botão de fechar e `closeLabel`, erro fora do provider, nome da região e `position`, ícone decorativo); acessibilidade (axe com toast visível, `aria-live` assertive/polite por variante, `document.activeElement` inalterado, F8 leva o focus à região, Tab chega à ação e ao fechar e Esc fecha, pausa com focus na região e com ponteiro); `Toast.css.test.ts` (tokens existentes, `z-index-toast`, largura com `100vw`, sem cores fixas, keyframes). Stories: `Default`, `Variants`, `WithAction`, `Persistent`, `Stacked`, `Positions`, `AfterLoading` (com `play`), `DarkTheme` (quatro toasts abertos).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 719) · build ✔ · test:a11y não executado (precisa do Storybook/Playwright; o axe corre nos testes unitários).
- **Notas para o testador:**
  - O Radix cria um elemento visualmente oculto (`role="status"`, `aria-live`) por toast para o anúncio; é ele que carrega assertive/polite, e não o `<li>`. Os toasts visíveis são os `listitem` da região. Esse anúncio aparece após dois frames e sai ao fim de 1 s.
  - jsdom não faz layout nem animações: a posição, a largura em ecrãs estreitos, a saída animada e o swipe verificam-se no Storybook (stories `Positions` e `AfterLoading`, redimensionar a janela).
  - O hover é simulado com `pointerMove` na região (o Radix pausa em `pointermove` e retoma em `pointerleave`).
  - Nota de contexto sobre offsets: o Toast não usa `readSpaceToken` porque não usa posicionamento flutuante do Radix; todos os afastamentos (margem da região, intervalos) estão em CSS com `--ds-space-*`, sem pixéis à mão. Em `Tooltip` e `Select` (e `DropdownMenu`) os offsets continuam em pixéis (`readSpaceToken` só está aplicado ao `Popover`), contrariamente ao que o pedido de hoje assumia; não foram alterados por estarem fora do âmbito (já está sugerida tarefa nova na DS-024).
  - Sugestão para o planeador: tarefa transversal para aplicar `readSpaceToken` ao Tooltip, DropdownMenu e Select.

**Iteração 2 — 2026-10-23**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** corrigida a falha 1 do relatório 1 (contraste axe na story `DarkTheme`). A causa provável é o axe correr durante a animação de entrada (`ds-toast-in`, opacidade 0 a 1): o toast `info`, o primeiro a abrir, ainda estava semitransparente. Os tokens de cor não foram alterados. A story `DarkTheme` ganhou um `play` que espera que os quatro toasts existam e que nenhuma animação esteja a correr (`getAnimations()`) antes de o axe medir. Com isto `Components/Toast › DarkTheme` passa.
- **Ficheiros alterados:** `packages/ui/src/Toast/Toast.stories.tsx`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 0679d4b `fix(ui): DS-027 wait for toast entry animation in DarkTheme story before axe`
- **Critérios de aceitação cobertos:** os da iteração 1; G1 a G3 e C1 a C5 (acessibilidade das stories).
- **Testes escritos pelo programador:** nenhum teste unitário novo: a causa (animação em curso num navegador real) não existe em jsdom, que não anima; a cobertura é a própria story com `play`, validada por `pnpm test:a11y`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔ · test:a11y ✔ (25 suites, 171 testes).
- **Notas para o testador:**
  - Executei `pnpm test:a11y` uma vez após a correção (passou); convém repetir algumas vezes para confirmar a estabilidade.
  - Sugestão para o planeador (opcional): `Variants` e `Stacked` também medem o axe durante a animação de entrada; passam hoje porque o tema claro tem folga de contraste.

### DS-028 · Stack e Grid

**Iteração 1 — 2026-10-23**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Stack` (flexbox), `Grid` (CSS grid) e `GridItem`, cada um com a sua pasta (`GridItem` vive na pasta `Grid`). `Stack`: `direction` (omissão `vertical`), `gap` (omissão `4`), `align`, `justify`, `wrap`, `asChild`; as props saem como `data-direction`, `data-gap`, `data-align`, `data-justify` e `data-wrap` (os três últimos só existem se a prop for dada). `Grid`: `columns` (`1|2|3|4|6|12`, omissão 1) ou `minColumnWidth` (união de tipos: as duas são mutuamente exclusivas), `gap`, `asChild`; `columns` vai para `data-columns`; `minColumnWidth` para a custom property `--ds-grid-min-column` (em `style`, como o Skeleton) e `data-responsive`, com `repeat(auto-fit, minmax(min(var(--ds-grid-min-column), 100%), 1fr))`, sem media queries. `GridItem`: `colSpan` em `data-col-span` e `--ds-grid-col-span`. `SpaceKey` (`0|1|2|3|4|5|6|8|10|12|16`) é o tipo do `gap` e é exportado de `Stack`; `gap={7}` não compila. No CSS cada chave mapeia para `var(--ds-space-*)`. Sem `role`, sem `tabIndex`, sem `order` nem `row-reverse`.
- **Ficheiros alterados:** `packages/ui/src/Stack/{Stack.tsx,Stack.css,Stack.css.test.ts,Stack.test.tsx,Stack.stories.tsx,index.ts}` e `packages/ui/src/Grid/{Grid.tsx,Grid.css,Grid.css.test.ts,Grid.test.tsx,Grid.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 03a4aa4 `feat(ui): DS-028 add Stack and Grid layout primitives`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (sem dependências novas); C1 a C5.
- **Testes escritos pelo programador:** `Stack.test.tsx` (omissões, cada prop em `data-*`, todas as chaves de `gap`, `@ts-expect-error` para `gap={7}`, className/ref/props/displayName, `asChild` com `<ul>` e `<li>` filhos diretos, ordem de Tab, axe); `Grid.test.tsx` (omissões, colunas, gap, `minColumnWidth` na custom property e sem `data-columns`, `style` do consumidor preservado, `@ts-expect-error` para gap, colunas e uso conjunto, `asChild`, `GridItem colSpan={2}`, className/ref, Tab, axe); `Stack.css.test.ts` e `Grid.css.test.ts` (cada chave mapeia para um token existente, sem `order`/`row-reverse`, sem `@media`, sem cores nem comprimentos fixos). Stories: `Stack/{Vertical,Horizontal,Gaps,AlignAndJustify,Wrap,AsList,DarkTheme}`, `Grid/{Columns,Responsive,Spans,AsList,DarkTheme}`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 791) · build ✔ · test:a11y ✔ (27 suites, 183 testes).
- **Notas para o testador:**
  - O valor de `minColumnWidth` é a única exceção a "só tokens" (documentada no JSDoc e no CSS); o `style` só leva custom properties (`--ds-grid-min-column`, `--ds-grid-col-span`), como o Skeleton.
  - jsdom não faz layout: o número real de colunas, o `auto-fit`, o `colSpan` e o `wrap` verificam-se no Storybook (`Grid/Responsive`, `Grid/Spans`, `Stack/Wrap`; redimensionar a janela).
  - `colSpan` maior do que `columns` cria colunas implícitas (documentado no JSDoc); não há validação em runtime.
  - Sem `align`/`justify`, o `Stack` usa o comportamento por omissão do flexbox (esticar / início); por isso não há `data-align`/`data-justify` nesse caso.
  - Os `style` inline das stories são só de demonstração (caixas com tokens).

### DS-029 · Card

**Iteração 1 — 2026-10-26**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardBody` e `CardFooter` numa só pasta. `Card`: `variant` (`outlined` por omissão, `elevated`), `padding` (`none|sm|md|lg`, omissão `md`) em `data-variant` e `data-padding`, e `asChild` (via `Slot`). `CardTitle` aceita `as` (`h2` a `h6`, omissão `h3`). Sem `role` nem `tabIndex`; o focus visível (`:focus-visible` com o token de focus) serve o cartão clicável feito com `asChild` sobre `<a>`. CSS só com tokens: `color-bg-surface`, `color-border-default`, `radius-lg`, `shadow-md`; a variante `elevated` tem a borda transparente (a sombra faz o limite).
- **Ficheiros alterados:** `packages/ui/src/Card/{Card.tsx,Card.css,Card.css.test.ts,Card.test.tsx,Card.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 829c873 `feat(ui): DS-029 add Card with header, title, description, body and footer`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (sem dependências novas); C1 a C5.
- **Testes escritos pelo programador:** `Card.test.tsx` (partes, omissões nos `data-*`, sem role/tabindex, variant e padding, `CardTitle` h3 por omissão e `as="h2"`, `asChild` com `<article>`, Tab e Enter num `<a>`, className/ref/props em cada subparte, displayName, axe); `Card.css.test.ts` (tokens, `:focus-visible`, sem cores nem comprimentos fixos). Stories: `Outlined`, `Elevated`, `Paddings`, `WithHeaderAndFooter`, `AsLink`, `InGrid` (com `Grid`, DS-028 concluída), `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 813) · build ✔ · test:a11y não executado (precisa do Storybook/Playwright; o axe corre nos testes unitários).
- **Notas para o testador:**
  - Convém correr `pnpm test:a11y`, sobretudo `AsLink` e `DarkTheme`: a borda `outlined` e o contraste do texto secundário (`text-muted` sobre `bg-surface`) nos dois temas só se medem num navegador.
  - Na variante `elevated` a borda é transparente; no tema escuro a sombra é pouco visível (decisão visual a avaliar).
  - O enchimento (`padding`) é do `Card`; as subpartes não têm padding próprio, o espaçamento entre elas é um `gap` de `space-3`.
  - Em `AsLink`, a story coloca `CardHeader`/`CardBody` (`div`) dentro de um `<a>` (permitido em HTML5); o `CardTitle` fica dentro da ligação.

### DS-030 · Tabs

**Iteração 1 — 2026-10-26**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Tabs`, `TabsList`, `TabsTrigger` e `TabsContent` sobre `@radix-ui/react-tabs` (dependência nova em `packages/ui`). `Tabs` com `orientation` (`horizontal` por omissão) e `activationMode` (`automatic` por omissão) explícitos; `TabsList` exige `aria-label` ou `aria-labelledby` no tipo e faz scroll horizontal (`overflow-x: auto`); o separador ativo tem uma barra de 2px com `color-accent-default` (inferior na horizontal, no lado final na vertical). Papéis, `aria-*`, roving tabindex, `tabIndex=0` no painel e teclado (setas, Home/End, volta nas pontas, saltar desativados) vêm do Radix.
- **Ficheiros alterados:** `packages/ui/src/Tabs/{Tabs.tsx,Tabs.css,Tabs.css.test.ts,Tabs.test.tsx,Tabs.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 06f72e4 `feat(ui): DS-030 add Tabs with list, trigger and content`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (dependência nova `@radix-ui/react-tabs`); C1 a C5.
- **Testes escritos pelo programador:** `Tabs.test.tsx` (painel do `defaultValue`, semântica tablist/tab/tabpanel, clique + `onValueChange`, controlado, separador desativado, Tab para o separador ativo e depois para o painel, setas com volta e salto de desativados, Home/End, vertical, modo manual com Enter e Espaço, ref/className, axe); `Tabs.css.test.ts` (barra de acento, scroll, `:focus-visible`, sem cores nem comprimentos fixos). Stories: `Default`, `Vertical`, `ManualActivation`, `DisabledTab`, `ManyTabs`, `Controlled`, `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 840) · build ✔ · test:a11y ✔ (29 suites, 197 testes; correu `pnpm test:a11y:setup` antes).
- **Notas para o testador:**
  - O Stylelint do projeto proíbe `px` em `box-shadow`, e não há token de largura de borda; por isso o indicador é uma `border-bottom`/`border-inline-end` de `2px` (o mesmo valor de 2px permitido já usado no anel de focus). A tarefa não fixa a espessura. Convém medir o contraste ≥ 3:1 de `accent-default` contra `bg-canvas` nos dois temas.
  - Os `value` dos separadores entram nos ids (`aria-controls`); com espaços o axe reporta `aria-valid-attr-value` (apanhado na story `ManyTabs`, já com valores sem espaços). Está documentado no JSDoc de `TabsTrigger`.
  - Radix: o `tablist` tem `tabindex=0` até receber focus e encaminha-o para o separador ativo; com a lista a fazer scroll não há violação `scrollable-region-focusable`.
  - Sugestão ao planeador: um token de largura de borda/indicador (`--ds-border-width-*`) evitaria o `2px` fixo em Tabs, Card e outros.

### DS-031 · Accordion

**Iteração 1 — 2026-10-27**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Accordion`, `AccordionItem`, `AccordionTrigger` e `AccordionContent` sobre `@radix-ui/react-accordion` (dependência nova em `packages/ui`). `Accordion` aceita `type` (obrigatório, união discriminada `single`/`multiple` com `collapsible` só em `single`), `value`/`defaultValue`/`onValueChange`, `disabled` e `headingLevel` (2 a 6, omissão 3; passa por contexto e o `AccordionTrigger` envolve o botão num `<hN>` via `Header asChild`). O gatilho mostra o `ChevronDownIcon` (`aria-hidden`), que roda 180 graus com `data-state="open"`; o painel anima a altura com `--radix-accordion-content-height`. Com `prefers-reduced-motion` a rotação e a animação de altura ficam desligadas. `dir` e `orientation` foram retirados do tipo.
- **Ficheiros alterados:** `packages/ui/src/Accordion/{Accordion.tsx,Accordion.css,Accordion.css.test.ts,Accordion.test.tsx,Accordion.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `packages/ui/package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 9e7c233 `feat(ui): DS-031 add Accordion with items, triggers and content`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3 (dependência nova `@radix-ui/react-accordion`); C1 a C5.
- **Testes escritos pelo programador:** `Accordion.test.tsx` (semântica botão/título/região, `aria-expanded`/`aria-controls`/`aria-labelledby`, `headingLevel`, single com e sem `collapsible`, multiple com array, string em single, `defaultValue`, controlado, item e acordeão `disabled`, Tab, Enter e Espaço, setas com volta, Home/End, salto de desativados, Tab para dentro do painel aberto, ref/className/displayName, axe aberto/fechado/desativado); `Accordion.css.test.ts` (rotação, altura, reduced motion, `:focus-visible`, sem cores nem comprimentos fixos). Stories: `Single`, `SingleCollapsible`, `Multiple`, `DisabledItem`, `LongContent`, `Controlled`, `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 883) · build ✔ · test:a11y ✔ (30 suites, 204 testes)
- **Notas para o testador:**
  - O Radix desmonta o conteúdo fechado (não só `hidden`): o texto do painel fechado nem existe no DOM, por isso não é focável nem lido. Só o painel aberto tem `role="region"`.
  - Em `single` sem `collapsible` o item aberto mantém-se aberto ao clicar; `onValueChange` não é chamado nesse caso.
  - A rotação e a animação de altura só se veem num navegador (`prefers-reduced-motion` verifica-se nas DevTools).
  - Convém ver `DarkTheme` e `DisabledItem` no Storybook (aspeto e contraste do gatilho desativado).
  - Sem sugestões novas para o planeador além do token de largura de borda já registado em DS-030 (o `2px` do anel de focus mantém-se).

### DS-034 · Pagination

**Iteração 1 — 2026-10-27**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Pagination` (`<nav aria-label>` com `<ul>`/`<li>` de botões) e o hook `usePagination`, exportados em `packages/ui/src/index.ts`. Os botões são `Button`/`IconButton` (`ghost`; a página atual `primary` com `aria-current="page"`), com `ChevronLeftIcon`/`ChevronRightIcon`. Anterior/seguinte nos limites usam `aria-disabled="true"` e `data-disabled`, sem `disabled` nem `tabIndex`, e o clique é ignorado; a exceção face ao `Button` está no JSDoc e nas descrições das stories `FirstPage` e `LastPage`. Reticências em `<li aria-hidden>` (não focáveis); com `pageCount` grande mostra sempre `2*siblingCount + 5` entradas (ex.: `1 … 4 5 6 … 20`). `pageCount <= 1` mostra a página 1 com os dois botões desativados. A `Pagination` usa o próprio `usePagination` (`totalItems = pageCount`, `pageSize = 1`) para o limite da página e o modo controlado/não controlado. Dependências novas: nenhuma.
- **Ficheiros alterados:** `packages/ui/src/Pagination/{Pagination.tsx,usePagination.ts,Pagination.css,Pagination.css.test.ts,Pagination.test.tsx,Pagination.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** a00a754 `feat(ui): DS-034 add Pagination and usePagination`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3; C1 a C5.
- **Testes escritos pelo programador:** `Pagination.test.tsx` (semântica nav/lista/botões, `aria-current`, etiquetas personalizadas, clique/anterior/seguinte, limites com `aria-disabled` sem `disabled`, `pageCount` 1 e 0, página fora do intervalo, reticências para `pageCount=20` nas páginas 1, 5 e 20, `siblingCount={2}`, controlado e não controlado, Tab por ordem, Enter/Espaço com focus mantido, "anterior" focável e inerte na página 1, focus em "seguinte" ao chegar à última página, ref/className/size/displayName, axe; hook: 95 itens/10 por página nas páginas 1 e 10, página fora do intervalo, 0 itens, `setPage`/`next`/`previous`, correção quando `totalItems` diminui, controlado e não controlado); `Pagination.css.test.ts`. Stories: `Default`, `ManyPages`, `FirstPage`, `LastPage`, `SinglePage`, `Sizes`, `Controlled`, `KeyboardInteraction` (com `play`), `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 925) · build ✔ · test:a11y ✔ (31 suites, 213 testes)
- **Notas para o testador:**
  - `endIndex` do hook é exclusivo (`items.slice(startIndex, endIndex)`): 95 itens, 10 por página, página 10 dá `startIndex=90`, `endIndex=95`; com 0 itens ambos são 0. A especificação não fixa se é inclusivo ou exclusivo.
  - Quando `totalItems` diminui, o hook não controlado corrige o estado durante o render (o lint `react-hooks/set-state-in-effect` proíbe fazê-lo num efeito) e não chama `onPageChange`; no modo controlado só limita o valor devolvido, porque o estado é do consumidor.
  - O `@storybook/test` não está instalado (G2 só permite dependências nomeadas), por isso o `play` de `KeyboardInteraction` usa `click()` no botão focado (o que o Enter faz num `<button>`) e verifica que `document.activeElement` nunca sai de "seguinte". As teclas reais Enter/Espaço estão cobertas nos testes unitários com `userEvent`.
  - O botão desativado usa o aspeto `[data-disabled]` do `Button` (texto `text-disabled` sobre `bg-subtle`); convém ver `FirstPage`, `LastPage` e `DarkTheme` no Storybook. Texto desativado está isento de contraste mínimo no WCAG.
  - Sugestão ao planeador: a lógica de `aria-disabled` focável repete-se à mão em dois botões; se a DS-035 ou outro componente precisar do mesmo padrão, avaliar uma prop no `Button` (por exemplo `focusableWhenDisabled`).

### DS-035 · DataTable: Table com ordenação e paginação integradas

**Iteração 1 — 2026-10-28**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `DataTable<T>` genérico (`forwardRef` com cast para manter o genérico; `ref` aponta para o `div` raiz), implementado só por composição de `Table`, `useTableSort`, `usePagination` e `Pagination`. As colunas são `DataTableColumn<T>` (`accessor: keyof T | (row) => unknown`, `cell`, `sortable`, `compare`, `align`, `numeric`). A tabela é nomeada pela `caption` (`aria-labelledby` para o id da legenda, que `captionHidden` esconde só visualmente). `usePagination` corre sobre `data.length` e a ordenação sobre todos os dados antes de `slice(startIndex, endIndex)`; o `onSortChange` interno chama `setPage(1)` (no modo controlado pede `onPageChange(1)`) e depois o `onSortChange` do consumidor. O rodapé tem o resumo `<início>–<fim> of <total>` (`getRangeLabel`) num `<p aria-live="polite">` e a `Pagination`. Com `data` vazio mostra uma linha com `colSpan` e sem rodapé; `pageSize={0}` mostra todas as linhas sem rodapé. Dependências novas: nenhuma.
- **Ficheiros alterados:** `packages/ui/src/DataTable/{DataTable.tsx,DataTable.css,DataTable.css.test.ts,DataTable.test.tsx,DataTable.stories.tsx,index.ts}` (novos), `packages/ui/src/index.ts`, `packages/ui/src/styles.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 21f4e4f `feat(ui): DS-035 add DataTable with sorting and pagination`
- **Critérios de aceitação cobertos:** todos os da tarefa; G1 a G3; C1 a C5.
- **Testes escritos pelo programador:** `DataTable.test.tsx` (25 linhas com `pageSize=10`: 10 linhas e 3 páginas, 5 linhas na página 3, ordenar `desc` por coluna numérica põe o maior valor global na página 1, ordenar na página 2 volta à 1, `pageSize={0}`, `data=[]` com `colSpan` e sem paginação, mensagem vazia personalizada, `cell` personalizado, accessor em função, `compare`, `numeric`, só colunas `sortable` têm botão, `sort` controlado, `page` controlado (e pedido de página 1 ao ordenar), ambos controlados, `getRangeLabel`, ref/className/props nativas/displayName, `size`/`striped`, `data` não alterado, `@ts-expect-error` para accessor inexistente, axe com dados e vazia, região `aria-live` atualizada com focus mantido no botão da paginação, ordem de tabulação cabeçalhos → células → paginação, ordenar e mudar de página só com teclado); `DataTable.css.test.ts`. Stories: `Default` (50 linhas), `WithCustomCells` (Badge e IconButton), `Empty`, `NoPagination`, `Controlled`, `KeyboardInteraction` (com `play`), `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 963) · build ✔ · test:a11y ✔ (32 suites, 220 testes; correu `pnpm test:a11y:setup` antes)
- **Notas para o testador:**
  - Com `pageSize={0}` o rodapé inteiro (resumo e paginação) desaparece; a especificação só diz que não há `Pagination`, e optei por esconder também o resumo.
  - O tipo de `DataTable` é uma função genérica com `ref`; nas stories usa-se `component: DataTable<Person>` (instantiation expression) para o Storybook tipar as props.
  - Como na DS-034, o `play` de `KeyboardInteraction` usa `focus()` e `click()` (o que Enter faz num `<button>`), porque `@storybook/test` não está instalado; as teclas reais estão nos testes unitários com `userEvent`.
  - `aria-live` está no `<p>` do resumo, que só existe com dados e paginação; o leitor de ecrã anuncia a alteração de texto ao mudar de página. Convém confirmar num leitor real.
  - O `Table` exige `aria-label`/`aria-labelledby`; o `DataTable` usa `aria-labelledby` para a `caption`, por isso o `region` e a `table` têm o mesmo nome.
  - Sem sugestões novas para o planeador.

### DS-036 · Metadados dos pacotes: `exports`, `sideEffects`, `files` e licença

**Iteração 1 — 2026-11-05**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** pacotes renomeados para `@up201905892/tokens`, `@up201905892/icons` e `@up201905892/ui` (todas as referências a `@ds/*` fora de `docs/workflow/` e `pnpm-lock.yaml` regenerado); `"private"` removido dos três; acrescentados `description`, `license`, `author`, `repository` (com `directory`), `homepage`, `keywords` e `publishConfig.access=public`; `exports`, `main`/`module`/`types`, `sideEffects` e `files` conforme a especificação. No `ui`, `exports["."]` tem `import.types=index.d.ts` e `require.types=index.d.cts` (o tsup já gera ambos), mais `./styles.css` e `./package.json`; `@up201905892/icons` passa a `workspace:^` e `@up201905892/tokens` passa a `devDependencies` (só alimenta o CSS inlinado em `dist/styles.css`). `apps/docs` ganhou `@up201905892/ui` (`workspace:*`) para resolver o pacote pelos `exports`. `LICENSE` (MIT) na raiz e nos três pacotes; `README.md` mínimo em cada um (novo no `tokens`). O Prettier reformatou imports longos em `Alert.tsx` e `Toast.tsx`.
- **Ficheiros alterados:** `packages/{tokens,icons,ui}/package.json`, `packages/{tokens,icons,ui}/LICENSE`, `LICENSE`, `packages/{tokens,icons,ui}/README.md`, `packages/ui/src/package-metadata.test.ts` (novo), `pnpm-lock.yaml`, `apps/docs/package.json`, `apps/docs/README.md`, `apps/docs/.storybook/main.ts`, `apps/docs/scripts/test-a11y.mjs`, `apps/docs/src/foundations/{Colors,Scales}.stories.tsx`, `packages/ui/{vitest.config.ts,test/global-setup.ts,scripts/build-css.mjs,src/styles.css}`, imports de `@up201905892/icons` em `packages/ui/src/{Accordion,Alert,Checkbox,DataTable,Dialog,DropdownMenu,Pagination,Popover,Select,Table,Toast,Tooltip}/*`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 3abe004 `feat(ui): DS-036 add package metadata, exports, licences and final @up201905892 names`
- **Critérios de aceitação cobertos:** todos; G1 a G3.
- **Testes escritos pelo programador:** `packages/ui/src/package-metadata.test.ts` (nome final, público, MIT, `publishConfig`; todos os caminhos de `exports`/`main`/`module`/`types` existem; `files` sem `src`; `./package.json` exportado; LICENSE e README presentes; chaves de `exports` e `sideEffects`/`files` por pacote; declarações ESM/CJS separadas, peers e dependências do `ui`; dependências externas no `dist/index.js`). Se faltar `dist`, o teste corre o build dos três pacotes antes. Sem stories novas (sem alterações de interface).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 984) · build ✔ · test:a11y ✔ (32 suites, 220 testes). Manual a partir de `apps/docs`: `require('@up201905892/ui')`, `import('@up201905892/ui')` e `import.meta.resolve('@up201905892/ui/styles.css')` resolvem sem erro.
- **Notas para o testador:**
  - `repository.url`, `homepage` e `author` assumem `github.com/up201905892/DesignSystem` e o autor `up201905892` (derivado do `origin` e do scope); o copyright dos `LICENSE` usa o mesmo nome. Confirmar com o João se querem o nome próprio.
  - Os `exports` do `icons` mantêm a condição `source` (usada pelo Storybook/Vitest); não é publicada por apontar para `src`, que não está em `files`. O teste ignora-a. `tokens` e `icons` usam um só `types` (`index.d.ts`), como a especificação pede; só o `ui` separa as declarações ESM e CJS.
  - O `LICENSE` na raiz e nos pacotes são cópias do mesmo texto.
  - Não se verificou o tarball (`pnpm pack`): é a DS-039.
  - Sem sugestões novas para o planeador.

### DS-051 · Afastamentos dos overlays pelos tokens de espaçamento (Tooltip, DropdownMenu, Select)

**Iteração 1 — 2026-11-05**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Tooltip` e `DropdownMenuContent` passam a ter `sideOffset?: SpaceStep` (tipo do Radix omitido, como no `Popover`), com omissões `'2'` e `'1'`, convertidas com `readSpaceToken`; `collisionPadding` é `readSpaceToken('2')` nos três overlays (`collisionPadding` do Radix também omitido nos tipos do `Tooltip` e do `DropdownMenuContent`). O `Select` usa `sideOffset={readSpaceToken('1')}` e `collisionPadding={readSpaceToken('2')}`, sem props novas. JSDoc de `sideOffset` indica que é um passo da escala `--ds-space-*`.
- **Ficheiros alterados:** `packages/ui/src/Tooltip/{Tooltip.tsx,Tooltip.offset.test.tsx,Tooltip.stories.tsx}`, `packages/ui/src/DropdownMenu/{DropdownMenu.tsx,DropdownMenu.offset.test.tsx,DropdownMenu.stories.tsx}`, `packages/ui/src/Select/{Select.tsx,Select.offset.test.tsx,Select.stories.tsx}`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 1983c2a `feat(ui): DS-051 use spacing tokens for Tooltip, DropdownMenu and Select offsets`
- **Critérios de aceitação cobertos:** todos; G1 a G3; C1 a C5.
- **Testes escritos pelo programador:** três ficheiros `*.offset.test.tsx` com `vi.spyOn(CSSStyleDeclaration.prototype, 'getPropertyValue')` (leitura de `--ds-space-<passo>` e `--ds-space-2`; com `sideOffset="4"` lê `--ds-space-4` no `Tooltip` e no `DropdownMenuContent`; `@ts-expect-error` para `sideOffset={6}` nos dois). Os testes existentes não usavam `sideOffset` numérico e não foram alterados. Stories `Offset` no `Tooltip` (`bottom`, passo `4`), `DropdownMenu` (passo `3`) e `Select` (passo `1`), com `play` que mede o intervalo gatilho/conteúdo e falha se diferir mais de 1px. Não escrevi teste axe novo: os testes axe existentes com os overlays abertos e o `test:a11y` das stories cobrem-no.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 991) · build ✔ · test:a11y ✔ (32 suites, 223 testes, inclui as três `Offset`)
- **Notas para o testador:**
  - O `grep` de `sideOffset|collisionPadding` com número literal em `.tsx` fora de testes e stories não devolve resultados (corrido após o commit).
  - O `play` da story `Offset` usa um elemento sonda com `height: var(--ds-space-N)` para obter o valor em pixéis, em vez de `readSpaceToken` (não exportado pela biblioteca).
  - No `Select`, o `play` abre a lista com `ArrowDown` despachado no gatilho, como a story `KeyboardInteraction`.
  - Sem sugestões novas para o planeador.

### DS-037 · Changesets: versionamento e changelog

**Iteração 1 — 2026-11-09**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `@changesets/cli` instalado na raiz; `.changeset/config.json` com `access: public`, `baseBranch: main`, os três pacotes `@up201905892/*` num grupo `fixed` e `apps/docs` (nome de pacote `docs`) em `ignore`; scripts `changeset` e `version-packages` (`changeset version`) na raiz, sem nenhum script de publicação; `.changeset/README.md` com a regra e os tipos patch/minor/major; primeiro changeset `minor` (`first-release-components.md`) com os componentes entregues e a nota de quebra do `sideOffset` (DS-051); regra C6 na secção "How to create a component" de `packages/ui/README.md`. Não se correu `pnpm version-packages`.
- **Ficheiros alterados:** `.changeset/README.md`, `.changeset/config.json`, `.changeset/first-release-components.md`, `package.json`, `pnpm-lock.yaml`, `packages/ui/README.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 51a7049 `wip(repo): DS-037 add Changesets config and first-release changeset` (trabalho de 2026-11-06, feito com a suite reportada vermelha, ver incidente); commit de fecho desta iteração com o registo e a passagem de estado (`git log --grep DS-037`).
- **Critérios de aceitação cobertos:** todos verificados no terminal em 2026-11-09: config conforme o pedido; scripts presentes; `grep -rE "(changeset|pnpm|npm) publish" package.json packages/*/package.json` sem resultados; README do `.changeset` presente; `pnpm changeset status` sai com 0 e lista tokens, icons e ui em `minor`; regra C6 no README do `ui`. G1 a G3 (dependência nova `@changesets/cli`): sem alterações de código nos pacotes.
- **Testes escritos pelo programador:** nenhum (não aplicável, conforme a especificação).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 63 ficheiros, 991 testes) · build ✔
- **Incidente do teste intermitente:** no commit wip de 2026-11-06 o registo diário reportava `pnpm test` vermelho em `packages/ui/test/a11y.test.tsx` ("fails for an img without alt"). Em 2026-11-09, sem alterações de código entre os dois momentos, a suite completa (lint, typecheck, test, build) passou à primeira, incluindo esse ficheiro (991/991). Tratou-se como falhanço intermitente ou de ambiente; a causa não foi identificada. Se voltar a surgir, o testador deve registá-lo.
- **Notas para o testador:**
  - `ignore` usa `docs` (nome do pacote de `apps/docs`), pois o Changesets ignora por nome de pacote e não por glob de pasta.
  - O primeiro changeset menciona a quebra do `sideOffset` porque a DS-051 (Concluído) não criou changeset.
  - Sem sugestões novas para o planeador.

### DS-044 · App de exemplo: estrutura, layout e tema

**Iteração 1 — 2026-11-09**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** novo workspace `apps/example` (Vite + React + TypeScript `strict`, `private`), com `@up201905892/ui` e `@up201905892/icons` por `workspace:*` e `@up201905892/ui/styles.css` importado pelo `exports`. Estrutura: link "Skip to content" (primeiro focável), cabeçalho (`banner`) com o nome, `nav` com `Tabs` (Overview / Tasks), `IconButton` de tema (`SunIcon`/`MoonIcon`, muda `data-theme` em `<html>`, grava em `localStorage` na chave `example-theme`, usa `prefers-color-scheme` na primeira visita) e `DropdownMenu` de utilizador; `main` com as duas vistas. Overview: `Alert`, carregamento simulado (600 ms) com `Spinner` e `Skeleton`, `Grid` de `Card` com `Badge` e `Accordion` de perguntas frequentes. Tasks é um marcador (`Alert`) até à DS-045. Dados em `src/data.ts`. Um único ficheiro de CSS (`src/layout.css`, só tokens, classes `ds-example-*`). Raiz: script `pnpm example`, Stylelint passa a abranger `apps/example/src/**/*.css`, regra `no-restricted-syntax` em `eslint.config.js` para `apps/example/src`.
- **Ficheiros alterados:** `apps/example/{package.json,tsconfig.json,vite.config.ts,index.html}`, `apps/example/src/{main.tsx,App.tsx,Overview.tsx,Tasks.tsx,data.ts,theme.ts,layout.css,vite-env.d.ts,vitest-env.d.ts,App.test.tsx}`, `eslint.config.js`, `package.json`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** bc714d0 `feat(ui): DS-044 add example app with layout, tabs navigation and theme toggle`
- **Critérios de aceitação cobertos:** todos, exceto a verificação visual a 320px e nos dois temas, que fica para o testador (`pnpm example`). G1 a G3.
- **Testes escritos pelo programador:** `apps/example/src/App.test.tsx` (12 testes): vista Overview inicial; mudança para Tasks; carregamento simulado; abrir pergunta do `Accordion`; alternância de tema com `data-theme` e `localStorage`; tema guardado aplicado ao recarregar; `prefers-color-scheme` na primeira visita; menu de utilizador; axe sem violações nas duas vistas (helper da DS-009); marcos `banner`/`navigation`/`main` e um só `h1` por vista; ordem de Tab (skip link, navegação, tema, menu).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 991, example: 12) · build ✔ (a app constrói e sai com 0). Verificação manual: um `<button>` temporário em `apps/example/src` faz o ESLint falhar (`no-restricted-syntax`); removido, não commitado.
- **Notas para o testador:**
  - A regra do ESLint proíbe também qualquer atributo `style` em `apps/example/src` (mais estrita que "sem cores ou espaçamentos").
  - A app resolve `@up201905892/ui` pelo `dist` (sem condição `source`), por isso o `pnpm test` da app precisa do `pnpm build` do `ui` feito antes (como o CI, que faz build antes dos testes).
  - O `Skeleton` usa `height={96}` (prop da biblioteca, não é `style` escrito na app) e o `Grid` usa `minColumnWidth="14rem"`.
  - O tema só é gravado quando o utilizador clica; a primeira visita não grava nada.
  - Os itens "Profile" e "Sign out" do menu de utilizador não fazem nada (sem backend).
  - Não verifiquei visualmente a 320px nem os dois temas num navegador.
  - Sem sugestões novas para o planeador.

### DS-045 · App de exemplo: formulário e tabela de dados

**Iteração 1 — 2026-11-10**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** vista "Tasks" completa em `apps/example`. `DataTable` com 34 tarefas fictícias (`src/data.ts`), colunas ordenáveis (título, responsável, prioridade com `compare` próprio, data limite), estado e prioridade em `Badge`, paginação de 10 em 10 (página controlada, volta à 1 ao ordenar ou filtrar), e `DropdownMenu` por linha ("Edit", "Delete") aberto por um `IconButton` com `Tooltip`. `Popover` de filtros por estado (`RadioGroup`, com `PopoverClose` "Clear filter"). Botão "New task" abre um `Dialog` com o `TaskForm` (`Field`, `Input`, `Textarea`, `Select`, `Input type="date"`, `RadioGroup`, `Checkbox`, `Switch`); "Edit" abre o mesmo formulário preenchido. Validação ao submeter: título vazio mostra o `FieldError`, `aria-invalid`, focus no campo e o diálogo mantém-se aberto. Submeter com sucesso mostra o botão em `loading` durante 400 ms simulados, fecha, atualiza a tabela, mostra `Toast` de sucesso e devolve o focus a quem abriu (`onCloseAutoFocus` com um `opener` explícito: botão "New task" ou botão de ações da linha). "Delete" abre `Dialog` de confirmação com `Button variant="danger"`; confirmar remove a linha e mostra `Toast` com "Undo", que repõe a tarefa na posição original. `TooltipProvider` e `ToastProvider` passam a envolver a app em `App.tsx`, e os botões só com ícone do cabeçalho ganham `Tooltip`.
- **Ficheiros alterados:** `apps/example/src/{Tasks.tsx,TaskForm.tsx,App.tsx,data.ts,layout.css,Tasks.test.tsx,coverage.test.ts}`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** c7ad0b7 `feat(ui): DS-045 add task form, data table, filters and delete with undo to the example app`
- **Critérios de aceitação cobertos:** todos, exceto a verificação visual a 320px e nos dois temas (para o testador, `pnpm example`). A regra "só com a biblioteca" (ESLint) e o Stylelint passam; o CSS acrescentou apenas `.ds-example-toolbar` e `.ds-example-table`, com tokens. G1 a G3.
- **Testes escritos pelo programador:** `Tasks.test.tsx` (13 testes): 30+ tarefas e página de 10; mudar de página; ordenar por data limite (asc/desc, `aria-sort`); filtro por estado; criar tarefa válida (loading, toast, focus em "New task"); título vazio (erro, `aria-invalid`, focus, diálogo aberto); editar (focus volta ao botão da linha); apagar e "Undo"; Esc sem guardar; fluxo completo só com teclado (Tab até "New task", Enter, título, `Select` com setas e Enter, prioridade com setas, Espaço na checkbox, Enter para submeter, focus de volta); axe na vista, com o diálogo aberto e com o formulário em erro. `coverage.test.ts` (3 testes): percorre as exportações de `@up201905892/ui` e falha se alguma não for importada em `apps/example/src`, com lista `EXCEPTIONS` justificada.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 991, example: 28) · build ✔
- **Notas para o testador:**
  - O `pnpm test` da app precisa do `dist` do `ui` já construído (`pnpm build` antes).
  - `EXCEPTIONS` (15 nomes) cobre as peças de `Table`, `Pagination`/`usePagination`/`useTableSort` (compostas pelo `DataTable`), `useFieldControl`, `GridItem`, `DropdownMenuGroup`, `SelectGroup`, `SelectSeparator`, `CardDescription` e `CardFooter`. O teste também falha se uma exceção passar a ser usada.
  - No `RadioGroup`, o Radix só seleciona ao focar com a seta enquanto a tecla está premida; no teste de teclado a seta é mantida (`{ArrowRight>}` e `{/ArrowRight}`), como nos testes do `ui`.
  - Fecho do diálogo de apagar: o focus vai para "New task" (a linha deixa de existir); ao cancelar volta ao botão de ações da linha.
  - O diálogo do formulário não fecha ao clicar fora (`closeOnOverlayClick={false}`), para não perder dados por engano; Esc e "Cancel" fecham.
  - A data limite aparece em formato ISO (`AAAA-MM-DD`), sem formatação por locale (internacionalização está fora de âmbito).
  - Não verifiquei visualmente a 320px nem os dois temas num navegador.
  - Sem sugestões novas para o planeador.

### DS-052 · Tokens de largura de borda e de anel de focus, e Stylelint sem exceção de `1px`/`2px`

**Iteração 1 — 2026-11-10**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** novo `packages/tokens/src/primitives/border.json` com `border.width.1` (`1px`), `border.width.2` (`2px`), `focus.ring.width` (referência a `border.width.2`) e `focus.ring.offset` (`2px`); o build gera `--ds-border-width-1`, `--ds-border-width-2`, `--ds-focus-ring-width` e `--ds-focus-ring-offset` e as chaves `border.width.*` e `focus.ring.*` no objeto `tokens`. Todos os `border*`, `outline` e `outline-offset` dos `.css` de `packages/ui/src` (incluindo `styles/focus.css`) passam a usar os tokens; o indicador dos `Tabs` usa `--ds-border-width-2`, o offset negativo (`Tabs`, `Accordion`) usa `calc(-1 * var(--ds-focus-ring-offset))` e a regra `forced-colors` dos `Tabs` usa o token. Os separadores de `DropdownMenu` e `Select` usam `--ds-border-width-1` na altura; o `clip` de `VisuallyHidden` e da legenda da `Table` fica com `1px`. O Stylelint passa a abranger `border*` e `outline*` (a regra de `border-radius` fica coberta pelo mesmo prefixo) e o comentário no topo de `stylelint.config.js` deixa de listar a exceção. Nada muda visualmente (mesmos valores resolvidos).
- **Ficheiros alterados:** `packages/tokens/src/primitives/border.json` (novo), `packages/tokens/src/tokens.test.ts`, `stylelint.config.js`, `packages/ui/README.md` (C3), `packages/ui/src/styles/focus.css`, `packages/ui/src/{Accordion,Alert,Badge,Button,Card,Checkbox,Dialog,DropdownMenu,Input,Popover,RadioGroup,Select,Switch,Table,Tabs,Textarea,Toast}/*.css`, `packages/ui/src/css-tokens.test.ts` (novo), `packages/ui/src/Card/Card.css.test.ts`, `packages/ui/src/Switch/Switch.css.test.ts`, `packages/ui/src/Tabs/Tabs.stories.tsx`, `packages/ui/src/styles/FocusRing.stories.tsx`, `apps/docs/src/foundations/Scales.stories.tsx`, `apps/example/src/layout.css`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** d00a7dc `feat(ui): DS-052 add border width and focus ring tokens and forbid literal lengths in border and outline`
- **Critérios de aceitação cobertos:** tokens e testes de tokens (`tokens.test.ts`); CSS sem comprimentos literais em border/outline (`css-tokens.test.ts`, Stylelint); separadores (`DropdownMenu.css`, `Select.css`); Stylelint e README; secção `Foundations/Scales` > `Borders` gerada de `tokens` (`Scales.stories.tsx`; a especificação diz `Foundations/Borders`, mas as escalas já vivem em `Foundations/Scales`, onde `Borders` é uma story ao lado de `Radii` e `Shadows`); `play` em `FocusRing` (`outlineWidth === '2px'`) e em `Tabs/Default` (`border-bottom-width` de `2px`). G1 a G3 (sem dependências novas).
- **Testes escritos pelo programador:** `packages/ui/src/css-tokens.test.ts` (percorre todos os `.css` e falha se `border*` exceto `border-radius`, ou `outline*`, tiver `px`/`rem`/`em`); `tokens.test.ts` (valores dos quatro tokens em `dist/tokens.css` e no objeto, e o número de ficheiros primitivos passa de 7 para 8); `Card.css.test.ts` e `Switch.css.test.ts` ajustados às novas strings com tokens.
- **Verificações locais:** typecheck ✔ · test ✔ (tokens: 90, icons: 10, ui: 1023, example: 28) · build ✔ · Stylelint e Prettier ✔ · ESLint ✔ em `packages`, `apps` e `stylelint.config.js`. `pnpm lint` global sai com erro só por `.qa045-tmp/check.mjs` (diretório não rastreado da DS-045, fora do âmbito; erros `no-undef` de `process`/`document`). Verificação negativa: um `.css` temporário com `border: 1px solid ...` e `outline-offset: 2px` faz o Stylelint falhar (removido, não commitado).
- **Notas para o testador:**
  - `apps/example/src/layout.css` tinha um `border-bottom: 1px` e também passou a usar `--ds-border-width-1` (o Stylelint abrange essa pasta e falharia); é a única alteração na app de exemplo.
  - As stories com `play` não foram corridas em browser aqui (`pnpm test:a11y` não executado); o `play` de `FocusRing` usa `button.focus()`, que em Chromium ativa `:focus-visible` se não houve interação com o rato antes. Se falhar, trocar por `userEvent.tab()`.
  - Sobreposição com DS-053 (também altera `Card.css`): a DS-053 está `Planeado`, não houve trabalho em simultâneo.
  - Não foi acrescentado changeset: a primeira versão (`first-release-components.md`) ainda não saiu e já cobre tokens e componentes; nenhum valor resolvido muda.
  - Sugestão para o planeador: uma tarefa para corrigir o ESLint global, que hoje analisa diretórios não rastreados como `.qa045-tmp/` (ou apagar esse diretório).

### DS-053 · Sombras semânticas por tema e Card: elevação no tema escuro e palavras longas

**Iteração 1 — 2026-11-11**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** novas sombras primitivas `shadow.strong.md` e `shadow.strong.lg` (mesma geometria de `md`/`lg`, preto a 0,5). Novos tokens semânticos nos dois temas: `shadow-raised`, `shadow-floating`, `shadow-modal` (claro: `md`, `md`, `lg`, sem mudança visual; escuro: `strong.md`, `strong.md`, `strong.lg`) e `color-border-raised` (claro: `color.white`, o mesmo primitivo de `color-bg-surface`; escuro: `color.neutral.700`, o mesmo de `color-border-default`). `Card elevated` usa `--ds-shadow-raised` e `--ds-color-border-raised`; Tooltip, Popover, DropdownMenu e Select usam `--ds-shadow-floating`; Dialog e Toast usam `--ds-shadow-modal`. `Card` e as subpartes com `min-width: 0` e `overflow-wrap: anywhere`.
- **Ficheiros alterados:** `packages/tokens/src/primitives/shadow.json`, `packages/tokens/src/semantic/{light,dark}.json`, `packages/tokens/src/{themes,tokens}.test.ts`, `packages/ui/src/Card/{Card.css,Card.css.test.ts,Card.stories.tsx}`, `packages/ui/src/{Dialog,DropdownMenu,Popover,Select,Toast,Tooltip}/*.css`, `packages/ui/src/shadow-tokens.css.test.ts` (novo), `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 9de2315 `feat(ui): DS-053 add semantic shadow tokens per theme and break long words in Card`
- **Critérios de aceitação cobertos:** todos. G1 a G3 (sem dependências novas).
- **Testes escritos pelo programador:** `themes.test.ts` (chaves novas nos dois temas, `color-border-raised` igual ao primitivo esperado, opacidade das sombras escuras >= 0,5, sombras do tema claro iguais a `md`/`lg`; o teste das fontes semânticas passa a aceitar referências `{shadow.*}` e o dos valores resolvidos aceita sombras); `tokens.test.ts` (chaves de `shadow` incluem `strong.md|lg`); `shadow-tokens.css.test.ts` (percorre `packages/ui/src/**/*.css` e falha com `--ds-shadow-sm|md|lg`); `Card.css.test.ts` (tokens novos e `overflow-wrap`). Stories: `Card/LongWord` (240px, palavra de 200 caracteres, `play` com `scrollWidth <= clientWidth`), `Card/InGrid` (agora com um cartão de palavra longa e `play` equivalente), `Card/DarkTheme` (`play` com `border-top-color` e `box-shadow`).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 92, icons: 10, ui: 1025, example: 28) · build ✔
- **Notas para o testador:**
  - Os `play` não foram corridos em browser (`pnpm test:a11y` não executado aqui). Confirmar `Card/DarkTheme`, `Card/LongWord` e `Card/InGrid` e as stories `DarkTheme` dos overlays.
  - A especificação pedia o caso da `Grid` na story `InGrid`; acrescentei um terceiro cartão com a palavra longa (substitui "Cobalt") em vez de uma story nova.
  - `Theme.stories.tsx` (apps/docs) ainda usa `--ds-shadow-sm` diretamente; está fora de `packages/ui` e, por isso, fora do critério.
  - Sem sugestões novas para o planeador.

### DS-054 · `@storybook/test` nos `play` de interação das stories

**Iteração 1 — 2026-11-11**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `@storybook/test@^8.6.18` instalado como devDependency de `packages/ui` e de `apps/docs`. Os `play` de `Button/LoadingToggle`, `Toast/AfterLoading`, `Tooltip/KeyboardInteraction`, `Popover/KeyboardInteraction`, `DropdownMenu/KeyboardInteraction`, `Select/KeyboardInteraction` e `Select/Offset` (também usava `dispatchEvent`), `Dialog/KeyboardInteraction`, `Table/SortKeyboardInteraction`, `Pagination/KeyboardInteraction` e `DataTable/KeyboardInteraction` (DS-035 já `Concluído`) usam `userEvent` (`tab`, `keyboard`, `click`) e `expect`/`waitFor`/`findBy*` com `within(canvasElement)` ou `within(document.body)` (portais). Os `setTimeout` de duração fixa e os helpers `press`/`wait` deixaram de existir nas stories migradas (ficam só nos `play` de medição `Offset` de Tooltip, DropdownMenu e Select, e em `waitForToastsSettled`). `apps/docs/README.md` ganhou a secção "Interaction stories (`play`)" com a convenção e a divisão com o `postVisit` do `test-runner.ts` (`Table/HorizontalScroll` fica com teclas reais do Playwright, inalterado).
- **Ficheiros alterados:** `packages/ui/package.json`, `apps/docs/package.json`, `pnpm-lock.yaml`, `packages/ui/src/{Button,Toast,Tooltip,Popover,DropdownMenu,Select,Dialog,Table,Pagination,DataTable}/*.stories.tsx`, `apps/docs/README.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nenhum componente alterado.
- **Commit(s):** 05286f5 `feat(ui): DS-054 use @storybook/test userEvent and expect in interaction stories`
- **Critérios de aceitação cobertos:** todos. `grep -nE "new KeyboardEvent|dispatchEvent\(|\.click\(\)"` em `packages/ui/src/**/*.stories.tsx` não devolve nada. G1 a G3 (dependência `@storybook/test`, mesma versão do Storybook).
- **Testes escritos pelo programador:** os próprios `play` migrados (os testes Vitest não mudam). Em `Pagination/KeyboardInteraction` acrescentei, no fim, sair do botão "seguinte" desativado com Shift+Tab e voltar com Tab: sem isto a terceira prova negativa não falhava (o focus fica retido num botão que passa a `tabIndex=-1` depois de focado).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 92, icons: 10, ui: 1025, example: 28) · build ✔ · `pnpm test:a11y` ✔ (225 testes, `play` corridos em Chromium).
- **Provas negativas (temporárias, revertidas, não commitadas):** (1) `aria-sort` esperado errado em `Table/SortKeyboardInteraction` faz o test:a11y falhar nessa story; (2) `onKeyDown={(e) => e.preventDefault()}` no botão de ordenação faz falhar a mesma story no passo do Enter; (3) `tabIndex={-1}` no "seguinte" desativado da `Pagination` faz falhar `Pagination/KeyboardInteraction`.
- **Notas para o testador:**
  - `Table/SortKeyboardInteraction`: a região de scroll (`tabIndex=0`) apanha o primeiro Tab, por isso o `play` repete `tab()` até chegar ao botão (máx. 3). O mesmo padrão (`tab()` em ciclo até ao alvo) é usado em `Pagination` e `DataTable`.
  - `Toast/AfterLoading` espera agora com `waitForToastsSettled` antes de terminar, para o axe não medir o toast a meio da animação (sem isso o test:a11y falhava por contraste).
  - `Table/SortKeyboardInteraction` inclui uma asserção redundante de linhas (`getAllByRole('row')`) que pode ser retirada sem perda.
  - Sem sugestões novas para o planeador.

### DS-056 · Button e IconButton: prop `focusableWhenDisabled` e Pagination a usá-la

**Iteração 1 — 2026-11-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `ButtonProps.focusableWhenDisabled` (omissão `false`). Com `disabled` num `<button>`: sem atributo `disabled`, com `aria-disabled="true"` e `data-disabled`, clique bloqueado em captura (`blockClick`, como no `loading`). Com `asChild`: sem `tabIndex={-1}`, `aria-disabled` e clique bloqueado. Sem `disabled` a prop não tem efeito. Com `loading` + `disabled` + a prop, o botão continua focável; o JSDoc de `loading` foi atualizado. `IconButton` herda a prop (só JSDoc alterado). `Pagination` usa `disabled={!canPrevious}`/`disabled={!canNext}` com `focusableWhenDisabled` e deixou de escrever `aria-disabled`, `data-disabled` e o bloqueio do clique; o JSDoc refere a prop. `Button.css` não mudou.
- **Ficheiros alterados:** `packages/ui/src/Button/{Button.tsx,Button.stories.tsx,Button.focusable.test.tsx}`, `packages/ui/src/IconButton/{IconButton.tsx,IconButton.stories.tsx,IconButton.focusable.test.tsx}`, `packages/ui/src/Pagination/Pagination.tsx`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** dd8c6ce `feat(ui): DS-056 add focusableWhenDisabled to Button and IconButton and use it in Pagination`
- **Critérios de aceitação cobertos:** todos. G1 a G3 (sem dependências novas). Testes e stories da DS-010, DS-011, DS-021 e DS-034 inalterados e verdes; stories da `Pagination` não alteradas.
- **Testes escritos pelo programador:** `Button.focusable.test.tsx` (sem `disabled` sem efeito; atributos e clique bloqueado; `type="submit"` sem envio por clique nem por Enter num `Input`; `asChild` com `<a href>` e `defaultPrevented`; `loading` + `disabled` focável; Tab, Enter e Espaço; focus mantido ao passar a `disabled` com a prop; axe) e `IconButton.focusable.test.tsx` (atributos, clique e Enter bloqueados, focável, axe, `asChild`). Stories: `Button/FocusableWhenDisabled`, `IconButton/FocusableWhenDisabled`, e um exemplo com a prop em ambas as `DarkTheme`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 92, icons: 10, ui: 1036, example: 28) · build ✔ · `pnpm test:a11y` não executado.
- **Notas para o testador:**
  - O `typecheck` de `apps/example` falha se o `build` do `ui` ainda não existir (dist em falta); corre-se depois do `pnpm build`.
  - No teste "sem a prop", o jsdom mantém `document.activeElement` no botão que passou a `disabled` (os browsers largam o focus), por isso o teste verifica que o botão deixa de estar na ordem de Tab (Tab para o botão seguinte, Shift+Tab não volta a ele) em vez de `activeElement`.
  - `pnpm test:a11y` (stories `FocusableWhenDisabled`, `DarkTheme`, `Pagination/FirstPage`, `LastPage`, `KeyboardInteraction`) deve ser corrido em browser pelo testador.
  - Sem sugestões novas para o planeador.

### DS-055 · GridItem: validação de `colSpan` e limite ao número de colunas

**Iteração 1 — 2026-11-12**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `GridItem` só aceita inteiros ≥ 1 em `colSpan`; `0`, negativos, decimais, `NaN` e `Infinity` são ignorados (sem `data-col-span` nem `--ds-grid-col-span`, ocupa uma coluna). `Grid` partilha o `columns` numérico por um contexto (`undefined` com `minColumnWidth`); dentro dele, `colSpan` acima de `columns` é limitado a `columns` (também em `data-col-span`). Fora de produção, um valor inválido emite um único `console.warn` por elemento (`GridItem: colSpan must be a whole number ≥ 1, received <valor>`), num `useEffect` com `ref` que evita repetir o mesmo valor em re-renders e no StrictMode. JSDoc de `colSpan` reescrito. Story `Grid/SpanClamped` com `play`.
- **Mecanismo de produção:** `try { return process.env.NODE_ENV === 'production' } catch { return false }`. Os bundlers substituem o literal `process.env.NODE_ENV`; sem `process` (browser sem bundler) o acesso lança e conta como desenvolvimento. O `process` é declarado localmente no módulo (`declare const process`) porque o pacote não tem `@types/node` (G1: sem dependências novas). Não corre no servidor durante o render (só em `useEffect`), logo não afeta SSR; build ESM/CJS e `.d.ts` verificados.
- **Ficheiros alterados:** `packages/ui/src/Grid/{Grid.tsx,Grid.test.tsx,Grid.stories.tsx}`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** b0e40b7 `feat(ui): DS-055 validate GridItem colSpan and clamp it to the Grid columns`
- **Critérios de aceitação cobertos:** todos. G1 a G3 e C1 a C5.
- **Testes escritos pelo programador:** em `Grid.test.tsx`, `colSpan` `0`, `-1`, `1.5`, `NaN`, `Infinity` (sem atributo, sem custom property, um só aviso, sem repetição em re-render); sem aviso em produção (`vi.stubEnv`); sem aviso com valores válidos; `colSpan={5}` em `columns={3}` → `3`; `minColumnWidth` e fora do `Grid` mantêm o valor; axe. Story `Grid/SpanClamped` (largura do item igual à largura de conteúdo do `Grid`, 3 valores em `gridTemplateColumns`).
- **Verificações locais:** lint ✔ · typecheck ✔ (depois do `build`) · test ✔ (tokens: 92, icons: 10, ui: 1046, example: 28) · build ✔ · `pnpm test:a11y` ✔ (228 testes, `play` corridos em Chromium).
- **Notas para o testador:**
  - O `pnpm test` do `ui` corre o `build` (`package-metadata.test.ts`), por isso falhava antes de eu declarar o `process` localmente.
  - O commit `139d6f1` (finalizador, DS-056) apanhou a linha de estado `Em desenvolvimento` da DS-055 no `01-planeamento.md`; o commit de código é `b0e40b7`.
  - Sem sugestões novas para o planeador.

### DS-042 · Página "Getting started" no Storybook

**Iteração 1 — 2026-11-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** página `getting-started.mdx` em inglês, com `<Meta title="Getting started" />`, primeira na barra lateral por `storySort` (`Getting started`, `Foundations`, `Components`, `Utilities`, `Icons`). Secções pela ordem pedida: o que é, requisitos, instalação (pnpm, npm, yarn), estilos, primeiro `Button` (código e renderizado), tema escuro, ícones, TypeScript e ligações (Colors, Scales, Theme, repositório). Exemplos em `apps/docs/src/snippets/*.tsx`, importados como `?raw` e verificados pelo `typecheck`. `apps/docs` ganhou `vitest` (script `test`, `vitest.config.ts`), `@storybook/blocks` e `@up201905892/icons` como devDependencies (lockfile atualizado) e `env.d.ts` com os tipos do Vite para `?raw`.
- **Ligação para a página de acessibilidade:** `apps/docs/src/accessibility.mdx` não existe (DS-040 por fazer), por isso a página não tem ligação nem texto provisório. A ligação fica por acrescentar depois da DS-040 (registar em "Decisões para o João").
- **Ficheiros alterados:** `apps/docs/src/getting-started.mdx`, `apps/docs/src/getting-started.test.ts`, `apps/docs/src/env.d.ts`, `apps/docs/src/snippets/{first-button,theme-toggle,icons,typescript,entry}.tsx`, `apps/docs/vitest.config.ts`, `apps/docs/package.json`, `apps/docs/.storybook/preview.tsx`, `pnpm-lock.yaml`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** b920cc7 `feat(ui): DS-042 add Getting started page to Storybook`
- **Critérios de aceitação cobertos:** todos, exceto a ligação de acessibilidade (condicional, não aplicável). G1: só `@storybook/blocks`, `vitest` e `icons` (já existentes no monorepo) como devDependencies do `docs`; G2 e G3 sem alterações.
- **Testes escritos pelo programador:** `getting-started.test.ts` (todos os snippets referenciados, nomes reais dos pacotes, sem conteúdo provisório, sem ligação de acessibilidade enquanto a página não existir, títulos sem saltos).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 92, icons: 10, ui: 1046, docs: 9) · build ✔ · `build:docs` ✔ · `pnpm test:a11y` não executado.
- **Notas para o testador:**
  - O test runner do Storybook ignora páginas só de docs, por isso o axe não cobre a página; o contraste dos blocos de código e a hierarquia de títulos devem ser verificados no browser nos dois temas.
  - O `typecheck` de `apps/docs` precisa do `build` do `ui` (os snippets importam `@up201905892/ui` por `dist`).
  - Sugestão para o planeador: tarefa para acrescentar a ligação à página de acessibilidade depois da DS-040.

**Iteração 2 — 2026-12-15** (correção do relatório 2 de `03-testing.md`)

- **Estado no fim:** Pronto para teste
- **O que foi feito:** falha 1 (comentários dos blocos de código a 4,09:1, `rgb(124,124,124)` sobre `rgb(27,28,29)`, nos dois temas). Novo `apps/docs/.storybook/docs.css`, importado por `preview.tsx`: `.docblock-source .token.comment` (e `prolog`, `doctype`, `cdata`) usa `color: var(--ds-color-neutral-400)` (`#94a3b8`, cerca de 6,9:1 sobre `#1b1c1d`). Precisa de `!important` porque o Storybook define a cor dos tokens com CSS de maior especificidade (emotion). Sem cores à mão. O fundo dos blocos `<Source dark>` é o mesmo nos dois temas, por isso a correção vale para ambos.
- **Ficheiros alterados:** `apps/docs/.storybook/docs.css` (novo), `apps/docs/.storybook/preview.tsx`, `apps/docs/src/docs-code-contrast.test.ts` (novo), `apps/docs/vitest.config.ts` (`css.include` para ler `.css?raw` como texto), `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 4aab936 `fix(ui): DS-042 raise contrast of code comments in docs code blocks`
- **Falhas tratadas:** falha 1 do relatório 2.
- **Testes escritos pelo programador:** `docs-code-contrast.test.ts` (o CSS é carregado pelo preview, usa um token e nenhuma cor literal, e o valor do token em `packages/tokens/dist/tokens.css` tem >= 4,5:1 contra `#1b1c1d`; falha se alguém voltar a baixar o contraste ou trocar por um valor fixo).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (docs: 94) · build ✔ · `pnpm test:a11y` ✔ (233 testes; não cobre páginas só de docs). Verificação em browser (script em `apps/docs/coverage/qa/`, ignorado, não commitado): nos dois temas, os 11 tokens `.comment` calculam `rgb(148, 163, 184)`.
- **Notas para o testador:** repetir o axe `color-contrast` na página `getting-started--docs` nos dois temas. O teste novo lê `packages/tokens/dist/tokens.css`, por isso precisa do build dos tokens (já feito pelo `typecheck` e pelo `build`). Sem sugestões para o planeador.

**Iteração 3 — 2026-12-15** (correção do relatório 3 de `03-testing.md`)

- **Estado no fim:** Pronto para teste
- **O que foi feito:** falha 1 (4 ligações `a.sbdocs-a` — "Colors", "Scales", "Theme", "Source code on GitHub" — com `#029cfd` sobre `#fff` = 2,92:1). `docs.css` ganhou a regra `.sbdocs-a { color: var(--ds-color-primary-700) !important; text-decoration: underline !important; }` (`#1d4ed8`, cerca de 6,7:1 sobre branco). O sublinhado é necessário: na primeira tentativa (só cor) o axe passou a assinalar `link-in-text-block` (1,88:1 contra o texto à volta, mínimo 3:1; WCAG 1.4.1), e a cor escura deixou de distinguir as ligações. Sem cores à mão. A página de docs mantém fundo branco nos dois temas, por isso um só token serve.
- **Ficheiros alterados:** `apps/docs/.storybook/docs.css`, `apps/docs/src/docs-code-contrast.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 424e254 `fix(ui): DS-042 raise contrast of links in docs pages`
- **Falhas tratadas:** falha 1 do relatório 3.
- **Testes escritos pelo programador:** `docs-code-contrast.test.ts` com 2 casos novos: a cor de `.sbdocs-a` é um token com >= 4,5:1 contra `#ffffff`, e as ligações estão sublinhadas.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (docs: 96) · build ✔ · build do Storybook ✔. Verificação em browser (script em `apps/docs/coverage/qa/`, ignorado, apagado no fim, não commitado): axe (wcag2a, wcag2aa, wcag21a, wcag21aa) sobre a página inteira de `getting-started--docs` e de `accessibility-conformance--docs`, nos temas claro e escuro: 0 violações (incluindo `color-contrast`: 0 nós, 0 incompletos; as ligações calculam `rgb(29, 78, 216)`). `pnpm test:a11y` não executado (não cobre páginas só de docs).
- **Notas para o testador:** o axe sobre a página inteira, nos dois temas, já foi feito por mim e está limpo; basta repetir. Sem sugestões para o planeador.

### DS-057 · Palavras longas no Accordion e no Dialog (`overflow-wrap`)

**Iteração 1 — 2026-11-13**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Accordion.css`: `.ds-accordion__trigger-label` com `flex: 1 1 auto`, `min-width: 0` e `overflow-wrap: anywhere`; `.ds-accordion__content-inner` com `overflow-wrap: anywhere`; o `.ds-accordion__icon` mantém `flex-shrink: 0`. `Dialog.css`: `.ds-dialog__title` (também com `min-width: 0`), `.ds-dialog__description` e `.ds-dialog__body` com `overflow-wrap: anywhere`. Sem alterações aos `.tsx` nem à API.
- **Sobreposição com a DS-052:** a DS-052 não estava `Em desenvolvimento`; sem conflito.
- **Ficheiros alterados:** `packages/ui/src/Accordion/{Accordion.css,Accordion.css.test.ts,Accordion.stories.tsx}`, `packages/ui/src/Dialog/{Dialog.css,Dialog.css.test.ts,Dialog.stories.tsx}`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 07b77fd `feat(ui): DS-057 break long words in Accordion and Dialog`
- **Critérios de aceitação cobertos:** todos. G1 a G3 e C1 a C5.
- **Testes escritos pelo programador:** um teste novo em cada `*.css.test.ts` (regras de `overflow-wrap` e `min-width`); stories `Accordion/LongWord` e `Dialog/LongWord` com `play` (sem overflow horizontal no gatilho, painel, diálogo e corpo; chevron e botão de fechar dentro dos retângulos respetivos).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 1048) · build ✔ · `pnpm test:a11y` ✔ (230 testes).
- **Notas para o testador:** texto com espaços não muda (a regra só quebra palavras que não cabem sozinhas). Sem sugestões para o planeador.

### DS-038 · Limite de tamanho de bundle (< 5 kB gzip por componente)

**Iteração 1 — 2026-11-16**

- **Estado no fim:** Em desenvolvimento (BLOQUEADA: decisão do João necessária; não passa a `Pronto para teste`)
- **O que foi feito:** `size-limit` + `@size-limit/preset-small-lib` em `packages/ui`, script `size` no `ui` e na raiz (`pnpm size`), `.size-limit.mjs` com entradas geradas de `src/index.ts` por `scripts/size-entries.mjs` (uma por export em runtime, 5 kB gzip, externos: dependências e peers do pacote + `react/jsx-runtime`; `styles.css` 15 kB gzip, medido como ficheiro; biblioteca inteira sem limite). Secção "Bundle size" no README do pacote. Teste `src/size-limit.test.ts` (ambiente `node`, o jsdom parte o esbuild).
- **Ficheiros alterados:** `packages/ui/{package.json,.size-limit.mjs,.size-limit.d.mts,README.md}`, `packages/ui/scripts/size-entries.{mjs,d.mts}`, `packages/ui/src/size-limit.test.ts`, `package.json`, `pnpm-lock.yaml`, `docs/workflow/{01-planeamento.md,02-desenvolvimento.md}`.
- **Commit(s):** 317140f `feat(ui): DS-038 add size-limit entries per export, size script and tree-shaking check`. Contém os commits de DS-051 a DS-057 (`git log --oneline | grep -E "DS-05[1-7]"` devolve commits de todas, incl. 07b77fd DS-057, dd8c6ce DS-056, b0e40b7 DS-055, 05286f5 DS-054).
- **Dependências novas (G1 a G3):** `size-limit`, `@size-limit/preset-small-lib` (^14.3.0) e `esbuild@^0.27.7` (já transitivo via tsup; direto para o teste de tree-shaking). O pnpm avisa de que o script de build de `@swc/core` foi ignorado (não é necessário).
- **Resultado da medição (commit medido 317140f, `pnpm build && pnpm size`):** FALHA, `pnpm size` sai com código ≠ 0. TODAS as 70 entradas por export medem 8,05 a 8,66 kB gzip (limite 5 kB): `ToastProvider` 8,66; `DropdownMenu` 8,13; `useToast` 8,11; `Dialog` 8,1; `Tooltip`/`Popover` 8,09; `DropdownMenuTrigger` 8,06; todas as restantes (`Button`, `Input`, `Stack`, …) 8,05. `styles.css` 8,63 kB (limite 15 kB, passa). Biblioteca inteira (informativa) 9,44 kB.
- **Causa:** o tree-shaking não funciona em `dist/index.js`. `import { Button }` arrasta a biblioteca inteira (verificado com esbuild: o bundle contém `@radix-ui/react-dialog` e `ds-dialog`). Cada componente é seguido de `Nome.displayName = '…'`, que o esbuild mantém como efeito secundário, e as chamadas `forwardRef(...)`/`createContext(...)` de `react` não têm `/* @__PURE__ */`. Experimentei anotar `forwardRef`/`createContext` com um plugin esbuild no tsup: não chega (o `displayName` mantém o código), por isso revertido e não commitado. Não alterei o build (fora do âmbito: mudaria o artefacto publicado).
- **Critérios de aceitação cobertos:** configuração, script, lista gerada e validada por teste, entrada de CSS e da biblioteca, README, G1 a G3, commit medido. NÃO cumpridos: limite de 5 kB por componente (ultrapassado por todos) e tree-shaking. Como a especificação proíbe aumentar o limite, a tarefa fica por aprovar até haver decisão.
- **Testes escritos pelo programador:** `src/size-limit.test.ts`: lista de entradas igual aos exports em runtime (`Object.keys(import './index')`), limites/externos/gzip, CSS e biblioteca inteira, parser de exports (`export type`, listas multi-linha) e tree-shaking de `import { Button }`, este com `it.fails` (falha conhecida; passa a falhar quando o build for tree-shakeable, para o lembrar de passar a `it`).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui: 1052 + 1 falha esperada) · build ✔ · `pnpm size` ✘ (esperado, ver acima). Verificação do limite de `100 B` dispensada: o comando já sai ≠ 0.
- **Notas para o testador:** não pegar na tarefa até haver decisão do João. Decisões para o João: (1) tornar o build tree-shakeable (p. ex. `displayName` sem efeito secundário e `/* @__PURE__ */` nas chamadas do React, ou entradas por componente/`preserveModules`), tarefa nova a planear; (2) passo `pnpm size` no CI (`.github/`, ficheiro do João).
- **Sugestão para o planeador:** nova tarefa "build tree-shakeable de `@up201905892/ui`" (dependência de DS-038 e prévia à medição final); DS-039 e DS-041 dependem de DS-038.

**Iteração 2 — 2026-11-26** (retoma após `Desbloquear` do João em aprovacoes.md, 2026-11-26; DS-060 `Concluído`; passo `pnpm size` já no `ci.yml`)

- **Estado no fim:** Pronto para teste
- **O que foi feito:** repetidos `pnpm build` e `pnpm size` sobre o build tree-shakeable da DS-060. Não foi preciso alterar código: o teste de tree-shaking de `packages/ui/src/size-limit.test.ts` já passou de `it.fails` a `it` (e o comentário "KNOWN FAILURE" já foi removido) no commit 616f722 da DS-060; os três casos (Button, Stack, Badge) e o de `displayName` correm com `it` e passam. Esta iteração só acrescenta o registo (sem commit de código).
- **Ficheiros alterados:** `docs/workflow/{01-planeamento.md,02-desenvolvimento.md}` (nenhum ficheiro de código).
- **Commit(s):** código medido e testado: HEAD 7fb6f17 (contém 616f722 `feat(ui): DS-060 make the ui build tree-shakeable`; `git log --oneline | grep DS-060` devolve 5 commits; contém DS-051 a DS-057, ex.: 1983c2a, d00a7dc, 9de2315, 05286f5, b0e40b7, dd8c6ce, 07b77fd). O commit desta iteração é de documentação: `docs(workflow): DS-038 record development iteration 2, ready for test`.
- **Resultado da medição (commit medido 7fb6f17, `pnpm build && pnpm size`):** código de saída 0, todos os limites cumpridos. Substitui a medição de 317140f (histórico: 8,05 a 8,66 kB por export). Tabela em B (bytes) / kB gzip, mesmos externos da iteração 1:
  - Maiores: `DataTable` 3,38 kB; `ToastProvider` 1,89; `Pagination` 1,86; `PopoverContent` 1,49; `Alert` 1,31; `DialogContent` 1,29; `Select` 1,08; `IconButton` 1,02; `Button` 979 B.
  - Entre 500 B e 700 B: `Tooltip` 674, `useTableSort` 667, `DropdownMenuContent` 630, `Textarea` 619, `Switch` 617, `RadioGroup` 612, `GridItem` 592, `Spinner` 560, `TableHeaderCell` 522, `Field` 508, `Skeleton` 505.
  - Restantes exports (sub-componentes e hooks): 244 a 484 B (p. ex. `Input` 791, `Checkbox` 733, `Stack` 381, `Badge` 358, `Dialog` 315, `VisuallyHidden` 310, `DialogClose` 245, `PopoverClose` 244 B mínimo).
  - `styles.css` 8,66 kB (limite 15 kB, passa). Biblioteca inteira (informativa) 9,3 kB.
  - Nenhum export chega perto de 5 kB; o maior é `DataTable` com 3,38 kB. Nenhum limite foi alterado.
- **Critérios de aceitação cobertos:** todos: configuração e `pnpm size` (iteração 1); limite de 5 kB cumprido por todos os exports; lista de entradas validada por teste; CSS 15 kB e entrada informativa; tree-shaking (`import { Button }` sem `@radix-ui/react-dialog` nem `ds-dialog`, teste com `it`); medição depois de DS-051 a DS-057 e de DS-060; sem necessidade de "Decisões para o João" por tamanho; G1 a G3 na iteração 1. O pedido do passo `pnpm size` no CI foi fechado pelo João (ci.yml).
- **Testes escritos pelo programador:** nenhum novo nesta iteração (os de `size-limit.test.ts` são da iteração 1 e da DS-060).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1161, docs 91, example 28; zero falhas esperadas) · build ✔ · `pnpm size` ✔ (código 0). A verificação manual de baixar um limite para `100 B` não foi repetida nesta iteração (a iteração 1 já a dispensou); fica ao testador, se quiser.
- **Notas para o testador:** confirmar `pnpm build && pnpm size` com código 0, que `size-limit.test.ts` não tem `it.fails` e a prova negativa do limite de `100 B` (temporária, não commitada). Sem sugestões para o planeador.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA)

**Iteração 1 — 2026-11-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:**
  - Página `Accessibility/Conformance` (`apps/docs/src/accessibility.mdx`, em inglês como o resto do Storybook): uma linha por export de `index.ts` (componentes e partes) com ARIA, padrão APG, teclas, critérios WCAG e verificação; secções de reflow (sem exceções), movimento, alturas e alvos (exceções justificadas), revisão do DataTable e limitações. Linhas de `Button`, `IconButton` e `Pagination` descrevem `focusableWhenDisabled`; a coluna de verificação refere os `play` com `userEvent` (DS-054).
  - `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (raiz e `apps/docs`): `scripts/test-a11y.mjs` aceita o modo (`axe`, `reflow`, `sizes`) e passa-o ao test runner por `A11Y_MODE`; as verificações estão em `apps/docs/.storybook/a11y-checks.ts` e `test-runner.ts`. Reflow: viewport de 320px, falha se a página tiver scroll horizontal (lista `reflowExceptions`, vazia). Sizes: story nova `Accessibility/Sizes` (`apps/docs/src/a11y-sizes.stories.tsx`, `Matrix` e `DarkTheme`) mede Button, IconButton (largura também), Input (wrapper), Select e Textarea `rows={1}` por `size` (32/40/48px); em todas as stories mede todos os alvos interativos (mínimo 24x24px; ligações em linha, elementos escondidos e controlos dentro de `label`/`.ds-input`, medidos pelo `label` ou pelo wrapper).
  - Revisão do DataTable automatizada (`checkDataTable`, nos dois temas): rodapé dentro do componente e sem sobreposição entre resumo e `Pagination`, anel de focus nos cabeçalhos ordenáveis e nos botões da paginação (`:focus-visible` e outline calculado); corre em 320px (`reflow`) e 1280px (`axe`). No modo `axe` as stories do `DataTable` correm o axe nos dois temas (contraste). Story nova `DataTable/LiveSummary` com `play` que lê o `aria-live="polite"` antes e depois de mudar de página (Enter e Space).
  - Movimento: `packages/ui/src/motion.test.ts` lê todo o CSS dos componentes e exige que cada regra com `animation`/`transition` selecione um elemento com classe `ds-` (coberto pela regra `prefers-reduced-motion` de `styles/motion.css`, que também é verificada).
  - Teclado: `packages/ui/src/keyboard-coverage.test.ts` exige que os testes de cada componente interativo cubram as teclas do padrão. Não encontrei lacunas: os testes existentes já cobriam todas as teclas listadas, por isso não escrevi testes de comportamento novos.
  - Defeitos corrigidos: botão de ordenação do cabeçalho da `Table` com 20px de altura, agora `min-height: var(--ds-space-6)` (teste em `Table.css.test.ts`, changeset `patch`). O resto foram stories com controlos nativos pequenos ou larguras fixas (Field, FocusRing, Toast `Positions`, VisuallyHidden; Dialog `Sizes`, Grid `Columns`, Input, Popover `Controlled`/`Placement`, Select, Stack `Gaps`, Table `HorizontalScroll`/`SortableControlled`, Textarea, Tooltip `Sides`), sem alteração à API.
- **Prova negativa (não commitada):** `.ds-button[data-size='md']` com `min-height: var(--ds-space-8)` fez `pnpm test:a11y:sizes` falhar com `Button size md: height 38px < 40px` nas stories `Accessibility/Sizes` (`Matrix` e `DarkTheme`); revertido. Também retirei temporariamente o outline do `.ds-table__sort-button:focus-visible` e a revisão do DataTable falhou (`no focus ring on a sortable header`); revertido.
- **Ficheiros alterados:** `apps/docs/{package.json,scripts/test-a11y.mjs}`, `apps/docs/.storybook/{a11y-checks.ts,test-runner.ts}`, `apps/docs/src/{accessibility.mdx,accessibility.test.ts,a11y-sizes.stories.tsx}`, `package.json`, `.changeset/ds-040-sort-button-target.md`, `packages/ui/src/{motion.test.ts,keyboard-coverage.test.ts}`, `packages/ui/src/Table/{Table.css,Table.css.test.ts,Table.stories.tsx}`, `packages/ui/src/DataTable/DataTable.stories.tsx`, e as stories de Dialog, Field, Grid, Input, Popover, Select, Stack, Textarea, Toast, Tooltip, VisuallyHidden e `styles/FocusRing.stories.tsx`, `docs/workflow/{01-planeamento.md,02-desenvolvimento.md}`.
- **Commit(s):** 674e068 `feat(ui): DS-040 add accessibility conformance page, reflow and sizes checks`
- **Critérios de aceitação cobertos:** página de conformidade (teste `accessibility.test.ts` compara com os exports); teclado (`keyboard-coverage.test.ts`, sem lacunas); `pnpm test:a11y` e `DarkTheme` em todos (teste de convenções); reflow; movimento; alturas; alvos 24px; linhas de `Button`/`IconButton`/`Pagination` e referência aos `play` da DS-054; `LongWord` de Card/Accordion/Dialog passam o reflow sem exceções; revisão do DataTable (parte automatizada, ver notas); changeset `patch`. G1: sem dependências novas. G2 e G3 sem alterações.
- **Testes escritos pelo programador:** `accessibility.test.ts` (9 + uma por export), `motion.test.ts`, `keyboard-coverage.test.ts`, teste novo em `Table.css.test.ts`; stories `Accessibility/Sizes` e `DataTable/LiveSummary`.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens: 92, icons: 10, ui: 1151 + 1 falha esperada da DS-038, docs: 91, example: 28) · build ✔ · `pnpm test:a11y` ✔ (233) · `pnpm test:a11y:reflow` ✔ (233) · `pnpm test:a11y:sizes` ✔ (233). Nenhum comando foi bloqueado pelas permissões (o servidor do `storybook-static` em segundo plano e o Chromium funcionaram).
- **Notas para o testador:**
  - O `typecheck` do `docs` precisa do `build` do `ui` (como nas tarefas anteriores); correr `pnpm build` antes.
  - Não fiz a verificação manual só com teclado nem olhei para o DataTable no browser: a revisão visual da DS-040 (320px e 1280px, dois temas, stories `Default`, `Empty`, `NoPagination`, `KeyboardInteraction`, `DarkTheme`) está coberta só pelas verificações geométricas e de estilo acima, e a página de conformidade di-lo. O testador deve registar o resultado de cada ponto (a) a (d) e a verificação manual de Select, Dialog, DropdownMenu, Popover, Tooltip e DataTable nos dois temas.
  - A página de conformidade não foi aberta num browser (só construída pelo `storybook build`, sem erros); o axe não cobre páginas só de docs.
  - O botão de ordenação passou de 20px a 24px de altura, o que pode aumentar ligeiramente a altura da linha de cabeçalho das tabelas ordenáveis.
- **Decisões para o João:**
  - A página "Getting started" (DS-042, `Em teste`) não liga para `Accessibility/Conformance`; a ligação fica por acrescentar depois de a DS-042 estar fechada (tarefa nova para o planeador, ou ajuste na própria DS-042).
  - Opcional: passos `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` no CI (`.github/`, ficheiro do João).
- **Sugestões para o planeador:** tarefa para a ligação "Getting started" → "Accessibility/Conformance" depois da DS-042; nenhuma limitação conhecida nova ficou por corrigir.

**Iteração 2 — 2026-12-15** (correção da falha 1 do relatório 4)

- **Estado no fim:** Pronto para teste
- **O que foi feito:**
  - Causa: o MDX do Storybook 8 não compila tabelas GFM sem `remark-gfm`; a tabela da página saía como texto com `|`. `apps/docs/.storybook/main.ts` passa a configurar `@storybook/addon-docs` com `mdxPluginOptions.mdxCompileOptions.remarkPlugins: [remarkGfm]` e carrega o `addon-essentials` com `docs: false` (para o docs não ser carregado duas vezes).
  - Reflow a 320px: com a tabela já renderizada, a página tinha `scrollWidth` 943px. `ScrollableTable.tsx` (novo, ligado em `preview.tsx` por `parameters.docs.components.table`) envolve cada tabela das páginas MDX numa região com scroll próprio (`role="region"`, `aria-label`, `tabIndex={0}` para o scroll por teclado e para o axe `scrollable-region-focusable`); `docs.css` com `overflow-x: auto` e anel de focus.
  - Dependências (justificação): `remark-gfm` (devDependency de `apps/docs`, é o plugin oficial que o Storybook documenta para tabelas GFM; sem alternativa mais pequena que não obrigue a reescrever a tabela de 26 linhas em JSX) e `@storybook/addon-docs` (já estava na árvore como dependência do `addon-essentials`; passa a declarada porque o pnpm não deixa resolvê-la de `main.ts` sem isso, mesma versão 8.6.x).
- **Verificação em browser (Chromium, `storybook-static` servido por script node em `apps/docs/coverage/qa/`, apagado no fim, não commitado):** `Accessibility/Conformance` com 1280px e 320px, tema claro e escuro: `<table>` presente (a outra tabela da página é a `ArgTypes` oculta do Storybook), 26 linhas no `tbody` (uma por grupo de componente), axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) sem violações nos 4 casos, `scrollWidth` da página = 320px a 320px (a região da tabela tem 923px de conteúdo para 280px visíveis, com `tabindex=0`).
- **Ficheiros alterados:** `apps/docs/.storybook/{main.ts,preview.tsx,docs.css,ScrollableTable.tsx}`, `apps/docs/src/accessibility.test.ts`, `apps/docs/package.json`, `pnpm-lock.yaml`.
- **Commit(s):** da36756 `fix(ui): DS-040 render GFM tables on the conformance page`
- **Critérios de aceitação cobertos:** página de conformidade com uma tabela legível por componente; reflow (WCAG 1.4.10) na própria página.
- **Testes escritos pelo programador:** em `accessibility.test.ts`, "Storybook MDX configuration" (3 casos: `remark-gfm` nas opções do `addon-docs`, `addon-essentials` com `docs: false`, região com scroll focusável e `overflow-x: auto` no CSS). Falham se o plugin for retirado.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (docs: 99, example: 28) · build ✔ · `build-storybook` ✔. `pnpm test:a11y` e `pnpm test:a11y:reflow` não repetidos (a alteração só toca nas páginas MDX; o axe e o reflow da página foram medidos no script acima).
- **Notas para o testador:** o `aria-label` das regiões é genérico ("Table"); só há uma tabela real na página. Se o testador preferir um nome por tabela, é uma melhoria para o planeador.
- **Decisões para o João:** nenhuma (`pnpm approve-builds` avisa que `@swc/core` tem scripts ignorados; já acontecia, não é novo).
- **Sugestões para o planeador:** nenhuma.

### DS-058 · Páginas de fundações no Storybook: sombras semânticas e larguras de borda por token

**Iteração 1 — 2026-11-17**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `Theme.stories.tsx`: superfície com `var(--ds-shadow-raised)` e `var(--ds-border-width-1)`; `Colors.stories.tsx` (2 bordas) e `Scales.stories.tsx` (`Radii`) com `var(--ds-border-width-1|2)`. Story `Foundations/Scales › Shadows` com secção "Primitive shadows" (parágrafo em inglês a dizer que os componentes usam as semânticas) e secção "Semantic shadows": um painel por tema com `data-theme`, gerado de `themes.light.shadow` e `themes.dark.shadow`, cada linha com variável CSS, valor e amostra sobre `--ds-color-bg-surface`.
- **`play` novos:** `Foundations/Theme/DarkTheme` (box-shadow da superfície diferente de `none`, igual ao valor normalizado de `--ds-shadow-raised` e diferente da primeira sombra primitiva, lida de `tokens.shadow`, para o grep da tarefa ficar vazio); `Foundations/Scales/Shadows` (3 amostras por painel; `raised` no painel `dark` com box-shadow diferente do `light`).
- **Prova negativa (não commitada):** repor `var(--ds-shadow-sm)` na superfície fez `pnpm test:a11y` falhar em `Foundations/Theme › DarkTheme › play-test` (`expected 'rgba(0, 0, 0, 0.05) 0px 1px 2px 0px' to be 'rgba(0, 0, 0, 0.5) 0px 4px 6px -1px, …'`); revertido.
- **Ficheiros alterados:** `apps/docs/src/foundations/{Theme,Colors,Scales}.stories.tsx`, `docs/workflow/{01-planeamento.md,02-desenvolvimento.md}`. Nada em `packages/`.
- **Commit(s):** 8bb9445 `feat(ui): DS-058 use semantic shadows and border width tokens in foundations pages`
- **Critérios de aceitação cobertos:** todos; o grep `grep -rnE "\-\-ds-shadow-(sm|md|lg)\b|'[0-9]+px solid|\"[0-9]+px solid" apps/docs/src` não devolve resultados. G1 a G3: sem dependências novas.
- **Testes escritos pelo programador:** os dois `play` acima (`apps/docs` não tem testes unitários para stories).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1151 + 1 falha esperada da DS-038, docs 91, example 28) · build ✔ · `pnpm test:a11y` ✔ (233). Nenhum comando foi recusado pelas permissões, exceto comandos compostos e `sed -i`/`python3` que usei de outra forma (Edit).
- **Notas para o testador:** o contraste dos rótulos nos dois painéis é verificado pelo axe em `Shadows`; não abri as páginas num browser para inspeção visual. O `play` de `DarkTheme` normaliza o valor da variável com um elemento de apoio, porque o `getComputedStyle` reescreve cores e ordem.

### DS-060 · Build tree-shakeable de `@up201905892/ui`

**Iteração 1 — 2026-11-20**

- **Estado no fim:** Em desenvolvimento (implementação e verificações concluídas; o commit NÃO foi feito, ver "Bloqueio")
- **Bloqueio:** neste ambiente autónomo `git add` e `git commit` pedem aprovação e foram recusados. O trabalho está na árvore de trabalho, sem commit. A tarefa não passa a `Pronto para teste` sem commit (o testador exige o hash). Quem tiver permissão deve fazer o commit `feat(ui): DS-060 make the ui build tree-shakeable` dos ficheiros listados abaixo (excluindo `docs/workflow/`, ou incluindo-os num commit `docs(workflow)`), e só depois passar a tarefa a `Pronto para teste` com o hash.
- **Abordagem escolhida e motivo:** o esbuild mantém `Nome.displayName = '…'` como efeito secundário, e mantém também os argumentos de uma chamada `/* @__PURE__ */ f(arg)` que tenham efeitos. Por isso o `tsup.config.ts` ganhou um plugin esbuild (`pure-component-calls`, `onLoad` sobre `src/**/*.tsx`) que reescreve `const X = forwardRef(...); X.displayName = 'X';` em `const X = /* @__PURE__ */ Object.assign(/* @__PURE__ */ forwardRef(...), { displayName: 'X' });` e marca `createContext` como puro. As fontes ficam como estavam (legíveis; o `displayName` continua a ser atribuição normal em testes e Storybook). Fora do plugin: `ToastProvider` (era `function` com `displayName` atribuído) passou a `const ToastProvider = /* @__PURE__ */ Object.assign(ToastProviderBase, { displayName })` e `new Intl.Collator` em `useTableSort.ts` ganhou `/* @__PURE__ */`. Sem dependências novas (`esbuild` já era devDependency; usado só como tipo `Plugin`).
- **Alternativas experimentadas e descartadas (medido sobre o bundle de `import { Stack }`/`Button`):**
  1. `treeshake: true` do tsup (rollup) sozinho: o `dist/index.js` mantém todos os exports, por isso o rollup não pode remover nada; o bundle de `Button` continuava com `@radix-ui/react-dialog`. Descartado (removido da config).
  2. `/* @__PURE__ */` só em `forwardRef`/`createContext` nas fontes ou por plugin (já tinha sido tentado na DS-038): o `Nome.displayName = …` seguinte continua a ser efeito secundário; sem alteração.
  3. `Object.assign(forwardRef(...), { displayName })` com `/* @__PURE__ */` só no `Object.assign`: o esbuild conserva o `forwardRef(...)` interno (argumento com efeitos); sem alteração. Funciona com o `forwardRef` também marcado.
  4. Edição das ~60 declarações nas fontes: descartada por ruído e porque os `displayName` deixariam de se ler como atribuição simples; o plugin dá o mesmo resultado no artefacto.
- **Ficheiros alterados (não commitados):** `packages/ui/tsup.config.ts`, `packages/ui/src/Toast/Toast.tsx`, `packages/ui/src/Table/useTableSort.ts`, `packages/ui/src/size-limit.test.ts`, `packages/ui/src/exports.test.ts` (novo), `.changeset/ds-060-tree-shakeable-build.md` (novo), `docs/workflow/{01-planeamento.md,02-desenvolvimento.md}`.
- **Commit(s):** nenhum (bloqueado, ver acima).
- **Critérios de aceitação cobertos:** abordagem descrita (acima); API inalterada: `exports` do `package.json` não foi tocado, `dist/index.{js,cjs,d.ts,d.cts}` existem, as 74 chaves de `Object.keys` iguais antes e depois (`exports.test.ts` guarda a lista; o teste de `size-limit.test.ts` compara a lista do `dist/index.js` com a de `src/index.ts`); `displayName` de todos os exports (`exports.test.ts` sobre `src`, e teste sobre o `dist/index.js` em `size-limit.test.ts`; componentes que são funções simples, como `Dialog`, usam o nome da função, como antes); caso de `Button` passou de `it.fails` para `it`, com o comentário "KNOWN FAILURE" removido; casos novos de `Stack` e `Badge`; `require` e `import()` de `@up201905892/ui` a partir de `apps/docs` sem erro (74 exports nos dois); `package-metadata.test.ts` verde; changeset `patch`; `.size-limit.mjs` não foi tocado; sem alterações fora de `packages/ui`.
- **Desvio ao critério:** o critério pede que o bundle de `Stack` e de `Badge` não contenha `@radix-ui/`. Não é possível: ambos usam `asChild` e importam `Slot` de `@radix-ui/react-slot`, que é legitimamente necessário. O teste exige que não apareça nenhum outro pacote Radix (`/@radix-ui\/(?!react-slot")/`). Para o `Button`, o teste marca os pacotes `@radix-ui/*` e `@up201905892/icons` externos com `sideEffects: false` (como um bundler de consumidor, uma vez que esses pacotes declaram `sideEffects: false`), senão um `import * as RadixDialog from '…'` não usado fica como import de efeitos. Isto é uma leitura do critério; o testador deve confirmar.
- **Testes escritos pelo programador:** `exports.test.ts` (2), `size-limit.test.ts` (+3 casos de tree-shaking, +1 sem `displayName` de topo em `dist/index.js`, +1 exports/`displayName` do `dist`).
- **Prova negativa (não commitada):** inserir um comentário entre o `});` e `Stack.displayName = 'Stack';` em `Stack.tsx` (o plugin deixa de reescrever) fez falhar o teste "has no top-level `displayName` assignment left in dist/index.js"; revertido.
- **Medição informativa (`pnpm build && pnpm size`, árvore de trabalho sobre o commit d5a7b6a, saída 0, nenhum limite excedido; kB gzip):** antes (commit 317140f): 70 entradas entre 8,05 e 8,66 e biblioteca inteira 9,44. Depois, em bytes: VisuallyHidden 310, Button 979, IconButton 1018, Field 508, FieldLabel 412, FieldDescription 381, FieldError 400, useFieldControl 341, Input 791, Textarea 619, Checkbox 733, RadioGroup 612, Radio 381, Switch 617, Alert 1313, Badge 358, Dialog 315, DialogTrigger 247, DialogContent 1292, DialogHeader 287, DialogTitle 294, DialogDescription 389, DialogBody 284, DialogFooter 286, DialogClose 245, DropdownMenu 342, DropdownMenuTrigger 371, DropdownMenuContent 630, DropdownMenuItem 388, DropdownMenuLabel 299, DropdownMenuGroup 299, DropdownMenuSeparator 301, Table 407, TableCaption 324, TableHead 284, TableBody 283, TableRow 312, TableHeaderCell 522, TableCell 338, useTableSort 667, Tooltip 674, TooltipProvider 267, Popover 277, PopoverTrigger 314, PopoverContent 1486, PopoverClose 244, ToastProvider 1886, useToast 248, Spinner 560, Skeleton 505, Select 1079, SelectItem 374, SelectGroup 340, SelectSeparator 297, Stack 381, Grid 461, GridItem 592, Card 339, CardHeader 285, CardTitle 288, CardDescription 285, CardBody 283, CardFooter 285, Tabs 326, TabsList 293, TabsTrigger 296, TabsContent 296, Accordion 340, AccordionItem 294, AccordionTrigger 453, AccordionContent 322, Pagination 1859, usePagination 484, DataTable 3384; `styles.css` 8665 (limite 15 kB); biblioteca inteira 9297. Nenhum export acima de 5 kB.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1158, docs 91, example 28) · build ✔. Não corri `pnpm test:a11y` (precisa de Storybook e Chromium; sem alterações de comportamento) nem abri o Storybook.
- **Notas para o testador:** a DS-038 tem de ser desbloqueada pelo João só depois de a DS-060 estar `Concluído`. Confirmar o desvio ao critério de `Stack`/`Badge` (acima) e correr `pnpm test:a11y` e `pnpm test` do `apps/docs`/`apps/example` (os dois últimos já passaram).
- **Decisões para o João:** permitir `git add`/`git commit` ao agente programador no modo autónomo (ou fazer o commit desta tarefa à mão).
- **Sugestões para o planeador:** nenhuma.

**Atualização — 2026-11-20 (modo autónomo)**

- **Commit:** 616f722 `feat(ui): DS-060 make the ui build tree-shakeable` (resolve o bloqueio acima; estado passa a Pronto para teste).
- **Ficheiros alterados no commit:** `.changeset/ds-060-tree-shakeable-build.md`, `packages/ui/src/Table/useTableSort.ts`, `packages/ui/src/Toast/Toast.tsx`, `packages/ui/src/exports.test.ts`, `packages/ui/src/size-limit.test.ts`, `packages/ui/tsup.config.ts`.

### DS-059 · Helper de axe: causa e estabilização do teste intermitente "fails for an img without alt"

**Iteração 1 — 2026-11-20**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** medição antes/depois, verificação das cinco hipóteses, helper `expectNoA11yViolations` com as chamadas serializadas (mitigação, ver abaixo) e `a11y.test.tsx` com mais três casos. Assinatura pública inalterada; nenhum teste de componente alterado.
- **Reprodução (comandos, executados a partir da raiz; sem ficheiros de script no repositório):**
  - isolado: `for i in $(seq 1 100); do pnpm --filter @up201905892/ui exec vitest run test/a11y.test.tsx >/dev/null 2>&1 || echo FAIL; done | sort | uniq -c`
  - suite: o mesmo ciclo (20 vezes, em lotes de 10 por causa do tempo limite da ferramenta) com `pnpm --filter @up201905892/ui test`.
  - Contagem de FAIL **antes** da correção: isolado 0/100; suite 0/20. **Depois:** isolado 0/100; suite 0/20. O incidente de 2026-11-06 não foi reproduzido nem antes nem depois.
- **Hipóteses (sondas temporárias em `packages/ui/test/`, removidas):**
  - (a) chamadas concorrentes: **confirmada como defeito, mas não explica o incidente.** Quatro `axe()` em paralelo: uma resolve com `image-alt`, as outras três rejeitam com "Axe is already running…". É uma rejeição, não um falso verde, e os testes de um ficheiro correm em série; por isso não explica "resolveu sem violações". Corrigida por serialização (teste novo com `Promise.allSettled`; sem a serialização falharia com a mensagem do axe, como a sonda mostrou).
  - (b) estado do `document`: **descartada como causa neste ficheiro; confirmada como risco real noutros.** O Vitest isola o ambiente por ficheiro (jsdom criado 71 vezes para 71 ficheiros), por isso o estado de outros ficheiros não chega a `a11y.test.tsx`, que só tem testes de markup simples com limpeza automática do Testing Library. Mas, medido: `<img>` sem `alt` dentro de um `container` com `aria-hidden="true"`, `inert` ou `display: none` no `body` dá `image-alt` em `inapplicable` e **nenhuma violação** (falso verde). É o que um overlay Radix aberto pode fazer ao `container` do RTL. Não corrigido (muda o comportamento do helper e pode afetar testes de componentes; fora de âmbito); documentado no JSDoc e proposto abaixo.
  - (c) `image-alt` em `incomplete`: **descartada.** 300 execuções sequenciais com render novo: 300 em `violations`, 0 em `incomplete`, 0 em `inapplicable`.
  - (d) versões (`pnpm-lock.yaml`): `axe-core@4.14.0`, `vitest-axe@0.1.0`, `jsdom@30.1.2`, `vitest@5.0.3`. Sem indício de que a versão seja a causa; nada foi atualizado.
  - (e) tempo limite: **descartada.** O ficheiro demora ~1 s (limite 5 s), a suite ~35 s, e um tempo limite daria "timed out", não um passe do helper.
- **Causa:** **não encontrada** (incidente não reproduzível em 120 execuções antes e 120 depois). Aplicada a mitigação mais restrita: serialização das chamadas ao axe (fila de promessas no módulo do helper), descrita como mitigação no JSDoc. Não se usou `retry`, `skip`, aumento de tempos limite nem `runOnly`.
- **Ficheiros alterados:** `packages/ui/test/a11y.ts`, `packages/ui/test/a11y.test.tsx`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** `feat(ui): DS-059 serialise axe calls in the a11y helper and add negative cases` (hash no histórico da tarefa em `01-planeamento.md`).
- **Critérios de aceitação cobertos:** reprodução medida; hipóteses (a) a (e); mitigação; casos negativos `button-name` e `label` com o id da regra verificado, caso positivo mantido; assinatura mantida; nada em `.github/`; sem dependências novas nem changeset.
- **Testes escritos pelo programador:** `packages/ui/test/a11y.test.tsx` (5 casos: positivo, `image-alt`, `button-name`, `label`, chamadas sobrepostas).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (ui 1161) · build ✔. `pnpm test:a11y` não corrido (precisa de Storybook e Chromium; o helper não é usado lá).
- **Notas para o testador:** repetir 30 execuções isoladas e 5 da suite. Como a causa não foi encontrada, o critério de a mitigação "deixar as execuções a verde" é fraco (já estavam verdes antes); avaliar se a serialização é aceite.
- **Decisões para o João:** causa do incidente de 2026-11-06 não identificada; mitigação aplicada (serialização). Confirmar se o caso se mantém em observação.
- **Sugestões para o planeador:** tarefa nova para o helper falhar (ou avisar) quando o `container` ou um ascendente estiver `aria-hidden`, `inert` ou `display: none` (falso verde medido em (b)), com revisão dos testes de componentes com overlays que possam passar a falhar.

### DS-039 · Verificação do pacote: `pnpm pack`, publint e projeto consumidor

**Iteração 1 — 2026-11-26**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** script `pnpm verify:package` (`scripts/verify-package.mjs`): build, `pnpm pack` dos três pacotes para uma pasta em `os.tmpdir()` (fora do repositório, apagada no fim), `publint` (`--level warning --strict`) e `attw` (`--profile node16`, que só ignora a resolução node10; `bundler` fica verificado) sobre cada `.tgz`, verificação do conteúdo, e instalação dos tarballs num projeto consumidor (`tests/consumer/`, copiado para a pasta temporária; `npm install` com `overrides` para o `@up201905892/icons`, que ainda não está no registo). O consumidor corre 9 testes `node:test` (ESM e CJS em Node 22, SSR com `renderToString`, `styles.css`) e `tsc --noEmit` strict.
- **Problemas encontrados pelas ferramentas e corrigidos (necessário ao critério "attw sem problemas"):** (1) `tokens` e `icons` tinham `types` a `.d.ts` na condição `require` (`FalseESM`, erro do publint): `exports["."]` passa a ter `import.types`/`require.types` (`.d.ts`/`.d.cts`) como o `ui`; o build do tokens passa a gerar `index.d.cts`. (2) Condição `source` do `icons` (avaliada aqui, como pedido pelo João): aponta para `src/index.ts`, que não vai no tarball (o script falha se algum alvo de `main`/`module`/`types`/`exports` não estiver no `.tgz`). Mantida em `exports` (serve o monorepo: Storybook, vitest, `customConditions` do tsconfig) e retirada do `package.json` publicado com `publishConfig.exports` (o pnpm aplica-o no `pack`). Confirmado: o tarball do icons não tem `source`. (3) O `attw` não resolve `styles.css`, `tokens.css`, `themes.css` (sem JS nem tipos): o script exclui as entradas `*.css` do `attw` (`--exclude-entrypoints`); o `styles.css` do ui e os CSS do tokens são verificados pelos testes do consumidor (d) e pela verificação de que o alvo existe no tarball.
- **Ficheiros alterados:** `scripts/verify-package.mjs`, `tests/consumer/{package.json,tsconfig.json,src/usage.tsx,test/esm.test.mjs,test/cjs.test.cjs}`, `package.json` (script + `publint` e `@arethetypeswrong/cli` em devDependencies), `pnpm-lock.yaml`, `packages/tokens/package.json`, `packages/tokens/scripts/build.mjs`, `packages/icons/package.json`, `eslint.config.js` (blocos para os scripts Node e o teste CJS: globais `console`/`require`; não é ficheiro reservado), `.changeset/ds-039-cjs-types-tokens-icons.md` (patch tokens e icons).
- **Commit(s):** f223b83 `feat(ui): DS-039 add verify:package with publint, attw and a consumer project`
- **Critérios de aceitação cobertos:** script na raiz com saída 0; publint e attw verdes nos três tarballs (`All good!` / `No problems found`); conteúdo dos tarballs só `dist/`, `package.json`, `README.md`, `LICENSE` (+ `LICENSE-LUCIDE` no icons), sem `src/`, testes, stories nem configuração, sem `workspace:`; consumidor (a) a (d) em `tests/consumer/`; nenhum `pnpm publish`; só as duas dependências nomeadas (G2).
- **Testes escritos pelo programador:** `tests/consumer/test/esm.test.mjs` (5), `tests/consumer/test/cjs.test.cjs` (4), `tests/consumer/src/usage.tsx` (tsc strict: `Button`, `DataTable<User>`, `CheckIcon`, `tokens`, e dois `@ts-expect-error` que provam que a tipagem rejeita linhas erradas e `getRowId` em falta).
- **Prova negativa (não commitada):** retirar `"./styles.css"` dos `exports` do ui: com `pnpm verify:package` completo o build do `apps/example` falha primeiro (importa o `styles.css`); com `pnpm verify:package --skip-build` (opção só para tentativas locais) falha o teste (d) com `ERR_PACKAGE_PATH_NOT_EXPORTED` e o script sai com 1. Revertido.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1161, docs 91, example 28) · build ✔ · `pnpm size` ✔ · `pnpm verify:package` ✔ (código 0). `pnpm test:a11y` não corrido (nenhum componente nem story alterado).
- **Notas para o testador:** correr `pnpm verify:package` (precisa de rede para o `npm install` do consumidor); para `tar -tzf` de um tarball, `pnpm pack --pack-destination <pasta>` à mão em `packages/ui` (o script apaga a sua pasta no fim); prova negativa com `--skip-build`. O `publint` usa `--strict` (avisos são erros); o `tsconfig` do consumidor tem `skipLibCheck: false`.
- **Decisões para o João:** nenhuma. A condição `source` do icons foi resolvida dentro desta tarefa. Acrescentar `verify:package` ao CI está fora de âmbito (precisa de rede e demora cerca de um minuto).
- **Sugestões para o planeador:** nenhuma.


### DS-062 · Helper de axe: falhar quando o alvo ou um ascendente está escondido (`aria-hidden`, `inert`, `hidden`, `display: none`)

**Iteração 1 — 2026-11-26**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `expectNoA11yViolations` chama `assertExposed(container)` dentro da fila de serialização, antes do axe. Percorre o alvo e os ascendentes até `document.documentElement` e lança `expectNoA11yViolations: target is hidden from assistive technology (<motivo> on the target|an ancestor <tag>#id.classes). Pass the exposed element, ...` para `aria-hidden="true"`, `inert`, `hidden` ou `display: none` (computed). `aria-hidden="false"` e conteúdo escondido dentro do alvo não falham. JSDoc reescrito (verificação, quatro motivos, o que fazer). Assinatura inalterada.
- **Ficheiros alterados:** `packages/ui/test/a11y.ts`, `packages/ui/test/a11y.test.tsx`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** d015bf2 `feat(ui): DS-062 make the axe helper fail when the target or an ancestor is hidden`
- **Revisão dos testes existentes:** `pnpm test` (raiz) com o helper novo: ui 1171, docs 91, example 28, tokens 92, icons 10, todos verdes. **Nenhum teste existente passou a falhar** pela verificação; lista de testes corrigidos: vazia (nenhum ficheiro de componente, story ou CSS alterado). Nenhuma violação real nova encontrada, logo nada em "Decisões para o João".
- **Critérios de aceitação cobertos:** verificação e mensagem (alvo/ascendente, motivo, tag/id/class); não-falhas (`aria-hidden="false"`, ícone `aria-hidden` dentro de botão); `document.body` com `Dialog` aberto resolve e o `container` rejeita; verificação dentro da fila; JSDoc; só `test/a11y*` alterados em código; nada em `.github/`; sem dependências nem changeset.
- **Testes escritos pelo programador:** `packages/ui/test/a11y.test.tsx`, os 5 casos da DS-059 mantidos mais 10 (4 ascendentes escondidos via `it.each`, alvo escondido, regressão do falso verde, `aria-hidden="false"`, conteúdo escondido dentro do alvo, Dialog aberto `container` vs `document.body`, serialização com alvo escondido e válido).
- **Prova negativa (não commitada):** com `assertExposed(container)` comentado, `a11y.test.tsx` passa a 8 falhas / 7 passes (os 4 ascendentes, alvo escondido, regressão, Dialog, serialização). Revertido.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ · build ✔. `pnpm test:a11y` não corrido (não usa o helper; sem Storybook/Chromium aqui).
- **Notas para o testador:** repetir a prova negativa. No caso do Dialog, o Radix põe `aria-hidden` no `container` (irmão do portal), e a mensagem pode dizer "the target" ou "an ancestor" conforme o elemento; o teste aceita ambos.
- **Decisões para o João:** nenhuma.
- **Sugestões para o planeador:** nenhuma.

### DS-041 · Preparação da versão 1.0.0 e guia de publicação manual

**Iteração 1 — 2026-12-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** criado um changeset `major` para os três pacotes e corrido `pnpm version-packages`: `tokens`, `icons` e `ui` passam a `1.0.0`, cada um com `CHANGELOG.md` gerado, e os quatro changesets anteriores foram consumidos (a pasta `.changeset/` fica só com `README.md` e `config.json`). Escrito `docs/publishing.md` (inglês) com os nove passos pela ordem pedida, a recomendação de publicar só depois da DS-042 a DS-048, como lançar versões seguintes e a afirmação de que nenhum agente publica nem faz push e de que os passos 4 a 6 estão bloqueados nas permissões.
- **Ficheiros alterados:** `.changeset/ds-039-cjs-types-tokens-icons.md`, `.changeset/ds-040-sort-button-target.md`, `.changeset/ds-060-tree-shakeable-build.md`, `.changeset/first-release-components.md` (consumidos pelo `version-packages`), `packages/{tokens,icons,ui}/package.json`, `packages/{tokens,icons,ui}/CHANGELOG.md` (novos), `packages/ui/src/release-version.test.ts` (novo), `docs/publishing.md` (novo), `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** ec53184 `feat(ui): DS-041 prepare version 1.0.0 and add the manual publishing guide`
- **Critérios de aceitação cobertos:** versões 1.0.0 e changelogs (`packages/*/package.json`, `packages/*/CHANGELOG.md`); `pnpm build`, `pnpm size` e `pnpm verify:package` passam; guia com os nove passos e nomes dos pacotes reais; recomendação de publicar depois da fase Documentação e secção de versões seguintes; afirmação sobre agentes e permissões; nenhum comando de publicação executado.
- **Testes escritos pelo programador:** `packages/ui/src/release-version.test.ts` (4 casos: versão igual nos três `package.json` e igual a 1.0.0; primeira entrada de cada `CHANGELOG.md` igual à versão do pacote).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1179, docs 99, example 28) · build ✔ · size ✔ · verify:package ✔ (código 0). `pnpm test:a11y` não corrido (nenhum componente, story ou CSS alterado).
- **Notas para o testador:** `pnpm typecheck` e o teste `size-limit.test.ts` precisam de `pnpm build` feito antes (as versões novas mudam o `dist`). `pnpm changeset status` sai com código 1 enquanto o `develop` não for fundido no `main`: compara com o `baseBranch` (`main`), vê `package.json` alterados e nenhum changeset novo, porque o `version-packages` já os consumiu; não há changesets pendentes (a pasta só tem `README.md` e `config.json`). Não corri `npm view` (nada foi publicado). O critério "não restam changesets pendentes" não foi automatizado de propósito: o teste falharia assim que uma tarefa seguinte acrescente um changeset.
- **Decisões para o João:** nenhuma. Pedidos para `.github/` ou `.claude/`: nenhum.
- **Sugestões para o planeador:** nenhuma.

### DS-043 · Guias de temas e de personalização de estilos

**Iteração 1 — 2026-12-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** duas páginas MDX em inglês, `Guides/Theming` (`apps/docs/src/guides/theming.mdx`) e `Guides/Styling` (`styling.mdx`), com "Guides" a seguir a "Getting started" no `storySort`. Theming: como os temas são resolvidos (`:root`/`[data-theme]` e fallback `prefers-color-scheme`), botão de alternância com `localStorage`, script em linha no `<head>` contra o flash (e nota sobre CSP), tema próprio "forest" (redefine os tokens semânticos com `var()` da paleta), tema só numa secção (e a nota de que os portais usam o tema da página). Styling: classes `ds-*` e atributos `data-*`, `className`, redefinir tokens semânticos dentro da classe do consumidor, tokens em CSS e em TypeScript, o que é API pública e o que pode mudar sem aviso. "Getting started" ganhou as duas ligações; as duas páginas ligam-se entre si. Exemplos em `apps/docs/src/snippets/guides/` (subpasta, porque `getting-started.test.ts` exige que todos os `snippets/*.tsx` da raiz estejam na página de arranque), importados com `?raw` e verificados pelo `pnpm typecheck`; os `.css` passam o Stylelint (`pnpm lint` agora inclui `apps/docs/src/snippets/**/*.css`; `stylelint.config.js` ganhou um `overrides` só para esses ficheiros que desliga `selector-class-pattern`, porque os exemplos usam classes do consumidor como `.team-card`; todas as outras regras, incluindo "sem cores nem px à mão", continuam). Stories `Guides/Examples` (alternância de tema com `play`, tema próprio, tema numa secção, cartão personalizado nos dois temas).
- **Achados durante a verificação em browser:** (1) com `<html data-theme='forest'>` e o sistema escuro, o fallback `:root:not([data-theme='light'])` (especificidade 0,2,0) ganha a um `[data-theme='forest']` simples, por isso o tema usa `:root[data-theme='forest'], [data-theme='forest']` (confirmado em Chromium com `colorScheme: dark`: accent `#15803d`). (2) O Storybook pinta `h3` e `p` das páginas de docs com cores próprias e a secção escura ficou com contraste insuficiente; `docs.css` ganhou `.sbdocs [data-theme] :is(h1…h6, p, li) { color: inherit !important }`. (3) O primeiro `ThemeToggle` fazia `setState` num `useEffect` (regra `react-hooks/set-state-in-effect`); passou a `useSyncExternalStore` (subscreve `data-theme` com `MutationObserver` e `prefers-color-scheme`).
- **Ficheiros alterados:** `apps/docs/src/guides/{theming.mdx,styling.mdx,guides.stories.tsx,guides.test.ts}`, `apps/docs/src/snippets/guides/{theme.ts,theme-toggle-button.tsx,theme-init.ts,forest-theme.css,forest-theme-demo.tsx,theme-panel.css,section-theme.tsx,team-card.css,team-card.tsx,tokens-in-typescript.tsx}`, `apps/docs/src/getting-started.mdx`, `apps/docs/.storybook/{docs.css,preview.tsx}`, `package.json` (script `lint`), `stylelint.config.js`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 16b3d0f `feat(ui): DS-043 add Theming and Styling guides to Storybook`
- **Critérios de aceitação cobertos:** Theming e Styling com todos os pontos pedidos; snippets verificados pelo typecheck e CSS pelo Stylelint, com exemplos renderizados em ambas as páginas; tema "forest" com contraste AA (`guides.test.ts` calcula 10 pares a partir de `tokens.css`, e a story `CustomTheme` passa o axe em `pnpm test:a11y`); ligações a partir de "Getting started" e entre as páginas; G1 a G3 (sem dependências novas, sem ficheiros do João).
- **Testes escritos pelo programador:** `apps/docs/src/guides/guides.test.ts` (142 testes no `docs` no total): helpers do tema com fakes (alternar muda `data-theme` na raiz e grava a chave; valores inválidos; armazenamento bloqueado), botão (nome fixo, `aria-pressed`, `IconButton` sem handlers de teclado), script em linha (mesma chave), contraste do tema "forest" (10 pares), cobertura das páginas (snippets usados, títulos sem saltos, ligações, tópicos), regra de `docs.css`, CSS só com tokens. Story `Theme toggle` com `play` (clique, Enter e Espaço mudam `data-theme` e `localStorage`).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1179, docs 142, example 28) · build ✔ · `pnpm test:a11y` ✔ (238 testes, mais 5 stories). Verificação em Chromium (script em `apps/docs/coverage/qa/`, ignorado, apagado, não commitado): axe (wcag2a/aa, 21a/aa) sobre a página inteira de `guides-theming--docs`, `guides-styling--docs` e `getting-started--docs`, com o sistema claro e escuro: 0 violações.
- **Notas para o testador:** o teste "clicar muda `data-theme` e grava em `localStorage`" está em duas camadas: lógica pura em `guides.test.ts` (o `docs` corre em Node e não tem jsdom nem Testing Library; acrescentá-los violaria G2) e o clique real, Enter e Espaço no `play` da story `Theme toggle` (corre no `pnpm test:a11y`). Repetir o axe sobre as páginas de docs inteiras nos dois temas (o test runner ignora páginas só de docs). O `typecheck` do `docs` precisa do `build` do `ui` e do `icons`.
- **Decisões para o João:** (1) a secção "What is public API" do guia de estilos é uma proposta minha (API pública: props, classe raiz `ds-<componente>`, atributos `data-*`, nomes de tokens; sem garantia: DOM interno, classes de partes internas, variáveis CSS dos componentes como `--ds-alert-bg`, ordem e especificidade das regras). Confirmar se é a política que se quer assumir na 1.0. (2) A alteração a `stylelint.config.js` e ao script `lint` da raiz não toca em ficheiros reservados, mas muda a verificação do repositório; rever. Pedidos para `.github/` ou `.claude/`: nenhum.
- **Sugestões para o planeador:** nenhuma.

### DS-046 · README do repositório e dos pacotes

**Iteração 1 — 2026-12-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `README.md` da raiz reescrito em inglês (descrição, conteúdo, instalação e exemplo iguais aos de "Getting started", tabela de pacotes, componentes por fase, comandos, "Accessibility", "How this project is built", "License", "Credits"). O README anterior (kit do fluxo de trabalho: instalação, segurança, ajustes) foi movido sem alterações para `docs/workflow-kit.md` e a secção "How this project is built" liga-lhe. Os READMEs de `ui`, `tokens` e `icons` ganharam secções "License" e, conforme o caso, "API", "Themes" e "Documentation"; `ui` mantém "How to create a component" e `icons` mantém "Credits".
- **Ficheiros alterados:** `README.md`, `docs/workflow-kit.md` (novo, conteúdo do README anterior), `packages/ui/README.md`, `packages/tokens/README.md`, `packages/icons/README.md`, `packages/ui/src/readme.test.ts` (novo).
- **Commit(s):** 0c7cead `feat(ui): DS-046 add repository and package READMEs with link tests`
- **Critérios de aceitação cobertos:** README da raiz e dos três pacotes (secções pedidas, em inglês); conteúdo antigo preservado em `docs/workflow-kit.md`; nomes reais dos pacotes, sem placeholders; ligações relativas verificadas por teste; Prettier passa (`pnpm lint`).
- **Testes escritos pelo programador:** `packages/ui/src/readme.test.ts` (ligações relativas existem, nome do pacote em cada README, sem placeholders, títulos sem saltos de nível e um só `h1`, texto das ligações descritivo, secções obrigatórias).
- **Verificações locais:** lint ✔ · typecheck ✔ (precisa de `pnpm build` antes, por causa de `apps/example`) · test ✔ (tokens 92, icons 10, ui 1201, docs 142, example 28) · build ✔ · `pnpm verify:package` ✔.
- **Notas para o testador:**
  - Não há ligações para o Storybook publicado (DS-047) nem para o npm: as ligações da raiz para "Getting started" e "Accessibility conformance" apontam para os `.mdx` do repositório. Os READMEs dos pacotes não têm ligações relativas para fora do pacote (não existiriam no tarball); remetem para `pnpm storybook`.
  - Sem imagens nem badges (fora de âmbito).
  - Verificar que os tarballs incluem os README novos (`pnpm verify:package` passa).
- **Decisões para o João:** (1) as ligações para o npm foram omitidas por não haver confirmação de que os pacotes estão publicados; quando estiverem, podem acrescentar-se. (2) O README antigo foi movido para `docs/workflow-kit.md` em vez de apagado.
- **Sugestões para o planeador:** quando a DS-047 estiver concluída, trocar as referências a `pnpm storybook` nos READMEs dos pacotes pela ligação para o Storybook publicado. Não foi acrescentado changeset: só mudam READMEs.

### DS-047 · Storybook no GitHub Pages: build estático e proposta de workflow

**Iteração 1 — 2026-12-16**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** scripts em `apps/docs/scripts/` com atalhos na raiz. `pnpm build:pages` corre `pnpm build` e `pnpm build:docs` e cria `.nojekyll` em `apps/docs/storybook-static/`. `pnpm preview:pages` serve a pasta com um servidor Node mínimo (sem dependências) em `http://localhost:6008/<repo>/` (porta alterável com `PAGES_PORT`). `pnpm test:pages` serve o site debaixo do caminho base e, com Playwright/Chromium, confirma a página "Getting started", a story `Button/Primary` (no gestor e em `iframe.html`) e que nenhum pedido devolve ≥ 400 ou falha. O nome do repositório vem do campo `repository` do `package.json` da raiz (`pages-config.mjs`), que não tinha esse campo e passou a tê-lo. O build do Storybook 8 já gera caminhos relativos (`./assets/...`), por isso não foi preciso configurar `base`. `docs/github-pages.md` (inglês) traz o `pages.yml` proposto, os passos do João, o teste local e o URL esperado. `README.md` ganhou "Documentation" com `https://up201905892.github.io/DesignSystem/`; `homepage` dos três pacotes aponta para o mesmo URL; changeset `patch` para os três.
- **Ficheiros alterados:** `apps/docs/scripts/{pages-config.mjs,pages-config.d.mts,build-pages.mjs,preview-pages.mjs,test-pages.mjs}`, `apps/docs/src/pages.test.ts`, `apps/docs/package.json`, `package.json`, `README.md`, `docs/github-pages.md`, `packages/{ui,tokens,icons}/package.json`, `packages/ui/src/readme-content.test.ts`, `.changeset/ds-047-homepage.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 22e0720 `feat(ui): DS-047 add static Storybook build for GitHub Pages and workflow proposal`
- **Critérios de aceitação cobertos:** `build:pages` e `.nojekyll`; caminhos relativos (nenhum `src="/` nem `href="/` em `index.html` e `iframe.html`, nem `url(/` nos CSS); `preview:pages` com nome lido de `repository`; `test:pages` com código 0; `docs/github-pages.md` com os quatro pontos; nada em `.github/`; "Documentation" no README e `homepage`; G1 a G3 (sem dependências novas).
- **Testes escritos pelo programador:** `apps/docs/src/pages.test.ts` (27 casos; docs total 169): cálculo do URL a partir de `repository`, URL igual no README (secção "Documentation"), nos três `homepage` e em `docs/github-pages.md`, conteúdo exigido do workflow proposto, e site construído (`index.html`, `iframe.html`, `.nojekyll`, sem caminhos absolutos; ignorado se `.nojekyll` não existir, para o `pnpm test` correr antes do build). Ajustado `packages/ui/src/readme-content.test.ts` (DS-046), que proibia `github.io` em todos os README: passa a permitir o URL do Pages só no README da raiz.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1209, docs 169, example 28) · build ✔ · `pnpm build:pages && pnpm test:pages` ✔ (código 0). `pnpm test:a11y` não corrido (nenhuma story, componente ou CSS alterado).
- **Notas para o testador:** a prova negativa pedida (servir a pasta na raiz e pedir `/<repo>/...`) não foi feita: o script suporta `PAGES_SERVE_ROOT=1` para isso, mas o comando com variável de ambiente foi recusado pelas permissões do ambiente e não o contornei. Convém correr `PAGES_SERVE_ROOT=1 node apps/docs/scripts/test-pages.mjs` e confirmar código ≠ 0. A verificação manual do seletor de tema e da consola em `preview:pages` também não foi feita. Não usei `apps/docs/coverage/qa/`.
- **Decisões para o João:** (1) copiar o workflow de `docs/github-pages.md` para `.github/workflows/pages.yml`, ativar Settings → Pages com a origem "GitHub Actions" e confirmar `https://up201905892.github.io/DesignSystem/`. (2) A ligação no README e o `homepage` dos pacotes só funcionam depois de o Pages estar ativo. (3) Acrescentei o campo `repository` ao `package.json` da raiz (necessário para ler o nome do repositório). Pedidos para `.github/`: o `pages.yml` acima; `.claude/`: nenhum.
- **Sugestões para o planeador:** os READMEs dos pacotes ainda remetem para `pnpm storybook` (sugestão da DS-046); a DS-047 não os alterou por não estar nos critérios. A DS-048 pode reutilizar `startServer` de `preview-pages.mjs`.

### DS-048 · App de exemplo no GitHub Pages (subpasta `example/`)

**Iteração 1 — 2026-12-17**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `apps/example/vite.config.ts` com `base: './'` (o `index.html` gerado usa `./assets/...`). Novo `apps/docs/scripts/copy-example.mjs` (Node puro: `rmSync` + `cpSync`) copia `apps/example/dist` para `apps/docs/storybook-static/example/` sem tocar no resto do site; `build-pages.mjs` chama-o depois de `build` e `build:docs` (o `build:docs` limpa a pasta, por isso a cópia vem depois). `preview-pages.mjs` já servia subpastas com `index.html`, por isso `/<repo>/example/` funciona sem alterações. `test-pages.mjs` passa a abrir `<base>example/`, confirmar o h1 "Overview", mudar para "Tasks" e ver a tabela, e verificar que o botão de tema muda `data-theme`; os pedidos com erro (>= 400) continuam a falhar o teste. Ligações: "Live example" na secção "Documentation" do `README.md`, `[Live example](./example/)` em "Next steps" de "Getting started", e secção "Example app" em `docs/github-pages.md` (URL da app e nota de que o workflow não muda).
- **Ficheiros alterados:** `apps/example/vite.config.ts`, `apps/docs/scripts/{copy-example.mjs,copy-example.d.mts,build-pages.mjs,test-pages.mjs}`, `apps/docs/src/pages.test.ts`, `apps/docs/src/getting-started.mdx`, `README.md`, `docs/github-pages.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** 29fa904 `feat(ui): DS-048 publish example app in a sub-folder of the GitHub Pages site`
- **Critérios de aceitação cobertos:** base relativa; `build:pages` com cópia para `example/` e Storybook intacto na raiz; `preview:pages` serve a app (provado por `test:pages`); `test:pages` cobre a app (Overview, Tasks, tema, sem 404); ligações no README, em "Getting started" e em `docs/github-pages.md`; nada em `.github/`; testes da app (28) e `pnpm example` não afetados; G1 a G3 (sem dependências novas).
- **Testes escritos pelo programador:** em `apps/docs/src/pages.test.ts` (docs: 176 casos, 6 condicionais): URL "Live example" do README igual ao calculado de `repository`; URL e nota "does not change" em `docs/github-pages.md`; ligação relativa em "Getting started"; `base: './'` na configuração; `copyExample` numa pasta temporária (copia, substitui `example/` antigo, preserva o resto, falha sem build); site construído (`example/index.html` sem `src="/` nem `href="/`, Storybook ainda na raiz).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1209, docs 176, example 28) · build ✔ · `pnpm build:pages && pnpm test:pages` ✔ (código 0). `pnpm test:a11y` não corrido (só uma ligação em MDX; nenhum componente ou CSS alterado).
- **Notas para o testador:** a prova negativa (repor `base: '/'`, reconstruir, copiar e correr `test:pages`, que deve falhar com 404) não foi feita: o comando composto foi recusado pelas permissões do ambiente e não o contornei. Convém fazê-la à mão e repor `base: './'` (não commitar). A verificação manual com `preview:pages` nos dois temas e do clique na ligação de "Getting started" também não foi feita. Nota: a ligação `./example/` só existe no site construído (no `pnpm storybook` de desenvolvimento dá 404, como esperado).
- **Decisões para o João:** se o `pages.yml` da DS-047 já estiver copiado, não é preciso fazer mais nada (o artefacto `apps/docs/storybook-static` passa a incluir `example/`). Pedidos para `.github/` ou `.claude/`: nenhum.
- **Sugestões para o planeador:** nenhuma.

**Iteração 2 — 2026-12-17**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** corrige a falha 1 do relatório 1 de `03-testing.md`. A ligação "Live example" de "Getting started" era um link Markdown (`[Live example](./example/)`), que o gestor do Storybook intercetava, fazendo `pushState` da janela de topo para `/example/` sem o prefixo `/DesignSystem/`. Passou a uma âncora `<a href="./example/" target="_top">Live example</a>`: o `href` resolve dentro do iframe para `/DesignSystem/example/` e a navegação sai do gestor. A frase foi reordenada ("A small app built with these components: Live example.") porque o Prettier parte a âncora em linha no MDX quando está no início do item e deixaria ": ..." numa linha isolada.
- **Ficheiros alterados:** `apps/docs/src/getting-started.mdx`, `apps/docs/src/pages.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** febf881 `fix(ui): DS-048 open the Live example link in the top window`
- **Critérios de aceitação cobertos:** ligação a partir de "Getting started" funciona (critério visual e de ligações); os restantes critérios não foram tocados.
- **Testes escritos pelo programador:** em `apps/docs/src/pages.test.ts`, o teste da ligação relativa passa a procurar `href="./example/"`, e novo teste que exige `target="_top"` na âncora (apanharia a regressão para link Markdown). Docs: 177 casos.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1209, docs 177, example 28) · build ✔ · `pnpm build:pages` e `pnpm test:pages` ✔. Browser (Playwright/Chromium, script em `apps/docs/coverage/qa/`, não commitado): com `preview-pages.mjs`, clicar em "Live example" em `/DesignSystem/?path=/docs/getting-started--docs` leva a janela de topo a `http://127.0.0.1:6008/DesignSystem/example/`, com o h1 "Overview". `pnpm test:a11y` não corrido (uma ligação em MDX; nenhum componente ou CSS alterado).
- **Notas para o testador:** o `test-pages.mjs` não clica na ligação; a cobertura do clique é a verificação manual acima (se quiserem, é sugestão para o planeador). A prova negativa da iteração 1 continua por fazer à mão. Lembrar que `pnpm test:a11y` apaga `example/` de `storybook-static`; voltar a correr `pnpm build:pages`.
- **Decisões para o João:** nenhuma. Pedidos para `.github/` ou `.claude/`: nenhum.
- **Sugestões para o planeador:** acrescentar ao `test-pages.mjs` o clique em "Live example" a partir de "Getting started" (hoje só o teste estático em `pages.test.ts` protege a ligação).

### DS-049 · Referência técnica e apresentação do projeto (versão inicial)

**Iteração 1 — 2026-12-17**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** criados `docs/technical-reference.md` (379 secções `###`, uma por ficheiro versionado fora das exclusões, mais os dois documentos novos; agrupadas por `packages/tokens`, `packages/ui`, `packages/icons`, `apps/docs`, `apps/example` e raiz) e `docs/project-overview.md` (apresentação para leitores não técnicos: o que é, tabela de 27 componentes `Ready`, qualidade, próximos passos por fase, data `2026-12-17`). Os dados mecânicos (símbolos exportados e a linha onde cada declaração começa, via API do TypeScript; IDs de tarefa a partir de `git log --follow --format=%s`; contagem de casos e nomes das suites dos testes; classes `ds-` dos CSS) foram extraídos por um gerador temporário e as descrições (Purpose, descrição de cada símbolo sem JSDoc) foram escritas à mão a partir da leitura dos ficheiros. O gerador e o verificador ficam em `apps/docs/coverage/qa/gen/` (ignorada pelo git, não commitada), conforme a resposta do João de 2026-12-14.
- **Ficheiros alterados:** `docs/technical-reference.md` (novo), `docs/project-overview.md` (novo), `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nenhum ficheiro de código, `.claude/`, `.github/`, `CLAUDE.md` ou `aprovacoes.md` foi tocado.
- **Commit(s):** 34e39e4 `feat(ui): DS-049 add technical reference and project overview`. Nenhum ficheiro-fonte mudou depois deste commit, por isso as referências `path:line` valem para ele e para o commit de registo seguinte.
- **Critérios de aceitação cobertos:**
  - Existência e língua: os dois documentos em inglês.
  - Cobertura: 377 ficheiros esperados mais os dois documentos novos = 379 secções, sem duplicados, sem secções para excluídos. Comando para o testador repetir (bash; saída vazia = cobertura completa): `comm -3 <(git ls-files | grep -v '^docs/workflow/' | grep -v '^pnpm-lock.yaml$' | grep -v '/generated/' | grep -v '^packages/icons/src/index.ts$' | sort) <(grep '^### ' docs/technical-reference.md | sed 's/^### //' | sort)`.
  - Cinco entradas (Purpose, Exports and functions, Patterns, Tools, Tasks, com "None" quando não se aplica) em cada secção que não é teste nem story; uma só linha nos testes e nas stories (verificado por script: zero incompletas).
  - Símbolos dos `index.ts` não gerados: 29 ficheiros `index.ts` (os 27 das pastas de componentes mais `packages/ui/src/index.ts` e `packages/tokens/src/index.ts`, este último só com `export {}`), zero símbolos em falta. Para reexportações a linha é a do início da instrução `export { … } from`. `packages/icons/src/index.ts` está excluído (regenerado pelo script), como a especificação manda.
  - Referências: 801 referências `path:line`; todas apontam para uma linha que começa uma declaração com o nome indicado, exceto 13 que apontam para a linha da chave de topo dos ficheiros JSON de tokens (comportamento esperado: não há `export`).
  - Tasks: vêm de `git log --follow` (assunto dos commits); para os dois documentos novos é `DS-049`.
  - `project-overview.md`: zero barras, zero extensões de ficheiro, zero backticks e zero blocos de código; tabela de componentes com os 25 do âmbito mais `DataTable` e `VisuallyHidden`, todos `Ready` (todas as tarefas de componentes `Concluído` na tabela-índice); secções de qualidade, próximos passos por fase (Foundations, Forms, Overlays and feedback, Layout and data, Publishing, Documentation) e data.
  - `pnpm lint` com código 0 (o Prettier verificou os dois documentos); `.claude/agents/finalizador.md` não foi tocado.
- **Testes escritos pelo programador:** nenhum (tarefa só de documentação, como a especificação indica).
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1209, docs 177, example 28) · build ✔. `pnpm test:a11y` não corrido (nenhuma story, componente ou CSS alterado).
- **Notas para o testador:**
  - Para a amostra de referências: nas secções de componentes, `line` é a linha do `export`/`function`/`const`/`interface`/`type` (para funções internas, a do `function`/`const`); em ficheiros CSS é a linha onde a classe `.ds-…` aparece pela primeira vez; nos JSON de tokens é a linha do grupo de topo.
  - Os símbolos não exportados mas com lógica (funções e contextos) aparecem marcados "(internal, not exported)". Constantes simples não exportadas não foram listadas.
  - A coluna Patterns e Tools dos ficheiros de código e CSS é deduzida por regras (`forwardRef`, `Slot`/`asChild`, `data-*`, Radix, contexto, controlado/não controlado, imports); as descrições dos CSS por classe são genéricas ("CSS class selector"). Se o testador achar isto insuficiente, a falha é de qualidade das descrições, não de cobertura.
  - Os dois documentos novos entram na secção da raiz com Tasks `DS-049`; `git log --follow` só mostrará esse ID depois deste commit.
  - Os scripts de geração e verificação estão em `apps/docs/coverage/qa/gen/` (`gen.mjs`, `meta.mjs`, `verify.mjs`); correr `node apps/docs/coverage/qa/gen/verify.mjs` repete as verificações de cobertura, referências e símbolos.
- **Decisões para o João:** nenhuma. Pedidos para `.github/`, `.claude/`, `CLAUDE.md` ou `aprovacoes.md`: nenhum (a regra de manutenção no `finalizador` é do João e não foi tocada).
- **Sugestões para o planeador:** (1) quando o João acrescentar ao `finalizador` a regra de manter os dois documentos, convém uma tarefa para validar a coerência (por exemplo um teste que compare `git ls-files` com os títulos `###`), porque a referência envelhece a cada alteração de linhas. (2) As descrições dos seletores CSS são genéricas; uma tarefa futura poderia enriquecê-las se o João quiser mais detalhe.

### DS-061 · "Getting started": ligação para "Accessibility/Conformance"

**Iteração 1 — 2026-12-18**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** acrescentada à secção "Next steps" de `getting-started.mdx` a entrada `[Accessibility conformance](?path=/docs/accessibility-conformance--docs): how each component meets WCAG 2.1 AA.`, logo depois de "Theme" e no mesmo formato das restantes. A frase de apresentação e as restantes secções não mudaram. O caso condicional de `getting-started.test.ts` foi substituído por "links to the accessibility conformance page": confirma que `accessibility.mdx` existe, que o `Meta title` é `Accessibility/Conformance`, deriva o id `accessibility-conformance--docs` e verifica que a página contém a ligação com esse destino.
- **Ficheiros alterados:** `apps/docs/src/getting-started.mdx`, `apps/docs/src/getting-started.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nada em `packages/`, `accessibility.mdx`, `.github/`, `.claude/`.
- **Commit(s):** nenhum (modo autónomo; o orquestrador faz o commit).
- **Critérios de aceitação cobertos:** ligação com texto descritivo em inglês; só a secção de ligações mudou; teste novo no lugar do ramo condicional; `pnpm build:docs` corrido e o id `accessibility-conformance--docs` existe em `apps/docs/storybook-static/index.json`; testes de conteúdo provisório e de hierarquia de títulos continuam verdes; sem dependências novas nem changeset.
- **Testes escritos pelo programador:** o caso novo acima. Prova negativa temporária (revertida): com o destino `accessibility-conformance--story` o teste falhou.
- **Verificações locais:** lint ✔ · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1209, docs 171 + 6 skipped, example 28) · build ✔ · build:docs ✔. `pnpm test:a11y` não corrido (nenhuma story nem componente mudou; só uma linha de ligação numa página MDX). Nota: numa primeira corrida sem `dist` construído, `typecheck` e `test` falharam por ordem de execução; depois do `build` passaram.
- **Notas para o testador:** a verificação em browser dos dois temas e o clique na ligação ficam para o testador (scripts em `apps/docs/coverage/qa/`, ignorada pelo git).
- **Decisões para o João:** nenhuma. Pedidos para `.github/`, `.claude/`, `CLAUDE.md` ou `aprovacoes.md`: nenhum.
- **Sugestões para o planeador:** nenhuma.

### DS-063 · READMEs dos pacotes: ligações para o Storybook publicado em vez de `pnpm storybook`

**Iteração 1 — 2026-12-25**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `packages/ui/README.md` (secção "API") liga agora para o Storybook publicado ("Getting started") e para "Accessibility/Conformance"; `packages/tokens/README.md` (secção "Documentation") liga para as páginas Foundations Colors, Scales e Theme; `packages/icons/README.md` ganhou a secção "Documentation" com a ligação para `Icons/Icons`, antes de "Credits". Como `Foundations/*` não tem páginas docs, as ligações usam `?path=/story/<id>` com ids verificados no `index.json` construído (`foundations-colors--colors`, `foundations-scales--spacing`, `foundations-theme--default`). Changeset `patch` para os três pacotes.
- **Ficheiros alterados:** `packages/ui/README.md`, `packages/tokens/README.md`, `packages/icons/README.md`, `packages/ui/src/readme-content.test.ts`, `apps/docs/src/pages.test.ts`, `.changeset/ds-063-readme-links.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** nenhum (modo autónomo; o orquestrador faz o commit).
- **Critérios de aceitação cobertos:** todos os pontos da especificação; URL base calculado a partir de `repository` no teste; sem `pnpm storybook`, `localhost`, `apps/` nem `.mdx` nos três READMEs; README da raiz e `apps/docs/README.md` intactos.
- **Testes escritos pelo programador:** `readme-content.test.ts` (o caso do Pages passou a exigir a ligação com o URL base e a proibir os textos acima; o caso do npm mantém-se); `pages.test.ts` com o teste dos ids contra `storybook-static/index.json` (ignorado sem build). Prova negativa não feita.
- **Verificações locais:** typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1212, docs 174 + 6 skipped, example 28) · build ✔ · build:docs ✔ · verify:package ✔ · Prettier dos ficheiros alterados ✔. `pnpm lint` ✘ por `packages/tokens/src/tokens.test.ts` (formatação Prettier, ficheiro alterado antes desta tarefa, fora do âmbito; nenhum ficheiro desta tarefa falha). `pnpm test:a11y` não corrido (sem stories nem CSS alterados).
- **Notas para o testador:** correr `pnpm build:pages && pnpm test:pages`; o teste dos ids só corre com `storybook-static` construído. Os tarballs só foram verificados via `verify:package`.
- **Decisões para o João:** nenhuma. Pedidos para `.github/`, `.claude/`, `CLAUDE.md` ou `aprovacoes.md`: nenhum.
- **Sugestões para o planeador:** corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts` (faz `pnpm lint` falhar; commit "Update tokens.test.ts").

### DS-064 · Páginas MDX do Storybook a 320px: blocos de código focáveis, focus visível nos botões "Copy", nomes próprios das regiões de tabela e `pnpm test:a11y:docs`

**Iteração 1 — 2026-12-25**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** (1) `apps/docs/scripts/test-a11y-docs.mjs` (+ `test:a11y:docs` na raiz e em `apps/docs`): serve o `storybook-static` com o `startServer` de `preview-pages.mjs`, lê do `index.json` as entradas `type: "docs"` com a tag `unattached-mdx` (4 páginas) e, a 320px e 1280px, corre axe (`wcag2a/2aa/21a/21aa`), verifica `scrollWidth` e percorre a página com Tab a exigir indicador de focus. (2) (a) escolhida a opção "deixa de fazer scroll": em `docs.css`, `.docblock-source pre div` passa a `white-space: pre-wrap` + `overflow-wrap: anywhere`, por isso os blocos não têm nada para fazer scroll e deixam de ser regiões por focar (evita 16 paragens de Tab extra em 320px e a armadilha de teclado); o código copiado não muda. (3) (d) regra `.docblock-source button:focus-visible` com `--ds-focus-ring-width`, `--ds-focus-ring-offset` e `--ds-color-primary-600`; a regra `.docs-table-scroll:focus-visible` passou a usar os mesmos tokens (já sem `px`). (4) (c) `ScrollableTable` deriva o nome do `h2`/`h3` anterior ("<título> table"), aceita `regionLabel` explícito e acrescenta " (1)", " (2)" se houver nomes repetidos na página; o nome "Table" deixou de existir. (5) `docs.css`: correções que o script novo revelou e sem as quais não passa: ligação HTML simples "Live example" (contraste 2,92:1, `color-contrast`) e código inline comprido em "Guides/Theming" a 320px (`scrollWidth` 371).
- **Ficheiros alterados:** `apps/docs/scripts/test-a11y-docs.mjs` (novo), `apps/docs/.storybook/ScrollableTable.tsx`, `apps/docs/.storybook/docs.css`, `apps/docs/src/scrollable-table.test.ts` (novo), `apps/docs/package.json`, `package.json`, `apps/docs/README.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Os MDX não mudaram.
- **Commit(s):** nenhum (modo autónomo; o orquestrador faz o commit).
- **Critérios de aceitação cobertos:** todos, ver acima; `pnpm test:a11y:docs` sai com 0 depois de `pnpm build:docs` (4 páginas × 2 larguras); `pnpm test:a11y` e `pnpm test:a11y:reflow` verdes (238 testes cada); sem dependências novas; sem changeset (`apps/docs` é privado).
- **Testes escritos pelo programador:** `apps/docs/src/scrollable-table.test.ts` (nome derivado do título, `h3` mais próximo, sem título, nomes únicos, nome explícito, nunca "Table", região focável; `docs.css` com `:focus-visible` e `var(--ds-focus-ring-*)` nos botões e nas tabelas, sem `px` em `outline`, quebra de linha nos blocos).
- **Provas negativas (temporárias, revertidas):** (i) `aria-label="Table"` fixo em `ScrollableTable`: 2 testes unitários falham ("uses the explicit name…" e "is never named Table"). (ii) seletor de quebra de linha dos blocos estragado (`divX`): `pnpm test:a11y:docs` sai com 1 e lista 16 nós `scrollable-region-focusable` (antes da correção eram os mesmos 16 em 3 páginas, a 320px). (iii) seletor da regra de focus dos botões "Copy" estragado (`buttonX`): o script falha com `focus: no indicator on button.css-otxova "Copy"` nas 3 páginas com blocos.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, ficheiro externo e já conhecido; ESLint, Stylelint e Prettier dos meus ficheiros ✔) · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1212, docs 186 + 6 skipped, example 28) · build ✔ · build:docs ✔ · test:a11y:docs ✔ · test:a11y ✔ · test:a11y:reflow ✔.
- **Notas para o testador:**
  - Desvios: (1) o teste unitário de axe com o helper da DS-009 não foi escrito: `apps/docs` corre Vitest em `node` e não tem `jsdom`/`vitest-axe` (dependência nova, proibida por G1); a verificação axe da tabela e das páginas é feita no browser real por `test:a11y:docs`. (2) No script, os elementos dentro de `.docblock-source` só contam com `outline`: o Storybook dá aos botões "Copy" uma sombra interna de 3px (`#029cfd`) que o critério "box-shadow ≠ none" aceitaria e que torna a prova negativa (iii) impossível. (3) Os nomes têm o sufixo " table" ("Components table" na página de conformidade, "Classes and data attributes table" em Styling), não "Component conformance": o título da página é "Components" e GFM não permite passar `regionLabel`; se o João quiser o nome do exemplo, basta um título ou uma tabela JSX com `regionLabel` (alteração ao MDX).
  - Cor do anel: `--ds-color-primary-600` (#2563eb), 5,2:1 contra a página branca e 3,4:1 contra o fundo do bloco (#1b1c1d); `primary-700` (usado antes nas tabelas) dá 2,3:1 contra o bloco. O anel das tabelas passou também a `primary-600`.
  - Captura: `apps/docs/coverage/qa/gs-320-focus.png` (Getting started a 320px, focus num botão "Copy"; não commitada). Teclado: Tab percorre os "Copy" e os botões da página; os blocos já não têm scroll horizontal, logo não há blocos focáveis nem armadilha.
  - `pnpm test:a11y:docs` precisa de `pnpm build:docs` e do Chromium (`pnpm test:a11y:setup`).
- **Decisões para o João:** acrescentar ao `.github/workflows/ci.yml` um passo `pnpm test:a11y:docs` depois de `pnpm build:docs` (e depois de `pnpm test:a11y:setup`). Pedidos para `.claude/`, `CLAUDE.md` ou `aprovacoes.md`: nenhum.
- **Sugestões para o planeador:** (1) o conteúdo "Live example" em `getting-started.mdx` e o código inline comprido apanhados pelo script novo eram violações não listadas na tarefa; ficaram corrigidos só em CSS. (2) Corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts`.

### DS-065 · Páginas `docs` dos componentes (autodocs) a 320px e 1280px: auditoria axe e reflow

**Iteração 1 — 2026-12-28**

- **Estado no fim:** Pronto para teste
- **Auditoria antes de corrigir** (`pnpm test:a11y:docs` alargado a todas as 32 entradas `type: "docs"`, página `docs` por defeito do Storybook; nós por página, largura e regra; ver tabela completa por página em `apps/docs/coverage/qa/`, não commitada). Resumo por regra:

| Regra | Largura | Páginas (nós) | Origem |
| --- | --- | --- | --- |
| `reflow` (`scrollWidth` 393 a 802) | 320 | 28 de 28 páginas de componentes/ícones | Código do Storybook (tabela de props sem região de scroll) |
| `aria-allowed-attr` (`aria-readonly` num `div`) | 320 e 1280 | 17 páginas (1 a 4 por página) | Código do Storybook (bloco `Controls`) |
| `select-name` | 320 e 1280 | Badge, Stack, Tooltip (1 cada) | Código do Storybook (`Controls`) |
| `button-name` (1), `nested-interactive` (1) | 320 e 1280 | Button | Texto de JSDoc do repositório (`@example` com JSX sem cerca, renderizado como HTML) |
| `aria-prohibited-attr` (2 + 1), `link-name`, `list` (1) | 320 e 1280 | IconButton, Tooltip | JSDoc (JSX como HTML) e `Controls` (`.rejt-*`) |
| `label` (1) | 320 e 1280 | Field, Input, Textarea | JSDoc (`<input>`/`<textarea>` do exemplo renderizados como HTML) |
| `color-contrast` (1 a 41, intermitente) | 320 e 1280 | Accordion, Switch, RadioGroup, Stack, Dropdown, Tooltip, IconButton, Visuallyhidden | CSS/decorador de `apps/docs` (uma story com `parameters.theme: 'dark'` mudava o tema de todo o documento) e `Controls` (`.rejt-name`, #029cfd) |
| `aria-hidden-focus`, `scrollable-region-focusable` | 1280 | Select | Stories do repositório (lista aberta ao carregar, modal, esconde a página) |
| `focus` sem indicador | 320 e 1280 | Select, DropdownMenu, Popover | Conteúdo de overlays abertos por stories (focus entra neles ao primeiro Tab) |

- **O que foi feito:** (1) `apps/docs/.storybook/DocsPage.tsx` (novo) e `parameters.docs.page` em `preview.tsx`: página igual à por defeito (Title, Subtitle, Description, Primary, Stories) mas com `ArgTypes` (só leitura, mantém a descrição das props por JSDoc) no lugar de `Controls`, dentro de uma região com nome "Props", focável (novo `ScrollRegion`, extraído de `ScrollableTable.tsx`). Resolve o reflow a 320px e `aria-allowed-attr`/`select-name`/`.rejt-*`. (2) `description.ts` (`fenceJsxExamples`): a descrição do componente passa por uma função que põe em bloco de código as linhas de JSX do `@example` sem cerca; resolve `button-name`, `nested-interactive`, `aria-prohibited-attr`, `label`, `link-name` e `list` sem tocar nos componentes (alternativa seria editar o JSDoc em `packages/ui`). (3) `preview.tsx`: em `viewMode === 'docs'`, uma story com tema próprio é desenhada numa caixa `data-theme` em vez de mudar o `data-theme` do documento (resolve `color-contrast` e a intermitência por ordem de montagem). (4) `Select.stories.tsx`: as 4 stories que abriam a lista ao carregar abrem-na só fora do modo docs (`openOnLoad(viewMode)`), o que resolve `aria-hidden-focus`. (5) `test-a11y-docs.mjs`: passa a ler todas as entradas `docs` do `index.json` (32 páginas), isola cada página num `try/catch`, espera animações finitas e estabilização da altura antes do axe (leituras intermédias davam falhas intermitentes), ignora na verificação de focus o conteúdo de overlays abertos por stories (`[role=dialog|menu]`, wrapper do popper, `focus-guard` do Radix; verificado por `pnpm test:a11y`), e aceita `A11Y_DOCS_ONLY=<texto>` para repetir páginas. README de `apps/docs` atualizado.
- **Tentativa abandonada:** `parameters.docs.story.inline: false` nas stories com overlay aberto (Select, DropdownMenu, Popover, Dialog). Nas frames o overlay fecha (a frame não tem focus) e algumas `play` falham ("Menu did not open"), logo a documentação ficava pior. Revertido.
- **Ficheiros alterados:** `apps/docs/.storybook/DocsPage.tsx` (novo), `apps/docs/.storybook/description.ts` (novo), `apps/docs/.storybook/ScrollableTable.tsx`, `apps/docs/.storybook/preview.tsx`, `apps/docs/scripts/test-a11y-docs.mjs`, `apps/docs/src/docs-pages.test.ts` (novo), `apps/docs/README.md`, `packages/ui/src/Select/Select.stories.tsx`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nenhum componente, `.css`, API ou `package.json` de `packages/ui`; nada em `.github/`, `.claude/`.
- **Commit(s):** ver histórico da tarefa em 01-planeamento.md (commit da iteração).
- **Critérios de aceitação cobertos:** `pnpm test:a11y:docs` cobre as 32 páginas `docs` (4 MDX + 28 de componentes e ícones; não há páginas docs de fundações) e sai com 0, repetido várias vezes; auditoria registada acima; violações do repositório corrigidas sem alterar `packages/ui` (exceto stories); tabela de props resolvida por configuração (`ArgTypes`) com as descrições JSDoc; reflow a 320px sem scroll horizontal da página, tabela de props numa região com nome; zero exceções, logo não há lista de exceções, secção "Known limitations" nem pedido de exceção; `pnpm test:a11y`, `:reflow` e `:sizes` verdes (238 testes); sem dependências nem changeset.
- **Testes escritos pelo programador:** `apps/docs/src/docs-pages.test.ts` (página `docs` com `ArgTypes` e sem `Controls`, região "Props", moldura de tema em docs, `fenceJsxExamples`, o script lê todas as entradas `docs` e não tem lista de exceções, Select fechado em docs). Prova negativa (equivalente, não commitada): com a página por defeito e o decorador antigo, a auditoria deu as falhas da tabela acima (por exemplo `aria-allowed-attr` em 17 páginas e reflow em 28).
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, pré-existente e fora do âmbito; ESLint, Stylelint e Prettier dos restantes ficheiros ✔) · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1212, docs 197 + 6 skipped, example 28) · build ✔ · build:docs ✔ · test:a11y:docs ✔ · test:a11y, :reflow, :sizes ✔ (238 cada).
- **Notas para o testador:**
  - Desvios: (1) não há lista de exceções nem secção "Known limitations" na página de conformidade, porque não sobrou nenhuma violação; os testes de exceções e a prova negativa da lista não se aplicam. (2) A verificação de focus ignora o conteúdo de overlays abertos por stories; um item de menu realçado só por fundo não é medido aqui. (3) As stories com `parameters.theme: 'dark'` aparecem agora numa caixa escura dentro da página; os conteúdos em portal (listas abertas) usam o tema da página.
  - Repetir a amostra Button, Table, DataTable, Icons a 320px/1280px e o teclado em Table a 320px (Tab na região "Props"). Capturas em `apps/docs/coverage/qa/` (`button-320.png`, `datatable-320.png`).
  - `pnpm build` (para o `dist` de `ui`) tem de correr antes de `pnpm build:docs`.
- **Decisões para o João:** acrescentar ao `.github/workflows/ci.yml` o passo `pnpm test:a11y:docs` (se ainda não existir; o comando agora cobre 32 páginas e demora vários minutos). Pedidos para `.claude/`, `CLAUDE.md` ou `aprovacoes.md`: nenhum.
- **Sugestões para o planeador:** (1) o `@example` do JSDoc dos componentes está escrito sem cerca de código; seria mais limpo corrigi-lo em `packages/ui` (tarefa própria) e retirar `fenceJsxExamples`. (2) `.ds-dialog__body` (`overflow-y: auto`) não é focável quando faz scroll em viewports pequenos (apareceu em "Dialog > LongWord" numa frame de 320px de largura); tarefa de componente. (3) Itens de menu e de lista realçados só por fundo não têm outline; avaliar se o focus visible cumpre 2.4.7 com contraste de 3:1.

### DS-067 · `pnpm test:pages`: seguir a ligação "Live example" a partir de "Getting started"

**Iteração 1 — 2026-12-28**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** (1) `apps/docs/scripts/test-pages.mjs`: passo 5 novo. Abre "Getting started", encontra no iframe `getByRole('link', { name: 'Live example' })`, clica (e, numa segunda volta, faz focus + Enter) e espera que a janela de topo chegue exatamente a `${origin}${base}example/` com o h1 "Overview"; após o clique faz `page.reload()` e confirma que "Overview" continua visível. Cada uma das três condições (ligação inexistente, URL de topo errado, h1 ausente) acrescenta a `failures` uma linha própria com o URL obtido; os pedidos com estado ≥ 400 continuam a contar. Comentário de cabeçalho atualizado. (2) `apps/docs/scripts/preview-pages.mjs`: uma pasta dentro de `base` sem `/` final recebe `301` com `Location` igual ao caminho com `/` e a query preservada; a raiz sem barra mantém o comportamento anterior; ficheiros sem redirecionamento. (3) `apps/docs/scripts/preview-pages.d.mts` (novo): tipos de `startServer` para o teste em TypeScript.
- **Ficheiros alterados:** `apps/docs/scripts/test-pages.mjs`, `apps/docs/scripts/preview-pages.mjs`, `apps/docs/scripts/preview-pages.d.mts` (novo), `apps/docs/src/pages.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. `getting-started.mdx`, `.github/`, `packages/`, `apps/example/` não mudaram; sem dependências nem changeset.
- **Commit(s):** 0c2676c (código); o registo de estado vem num commit `docs(workflow)` seguinte.
- **Critérios de aceitação cobertos:** passo novo com clique, teclado e reload; mensagens por condição; redirecionamento 301 de pastas com query; cabeçalho atualizado; `pnpm build:pages && pnpm test:pages` sai com 0.
- **Testes escritos pelo programador:** `apps/docs/src/pages.test.ts`, bloco "preview server folder redirects" (`startServer` sobre pasta temporária com `sub/index.html`: `sub` e `sub?x=1` dão 301 com a `Location` certa, `sub/` e `sub/index.html` dão 200, `/repo` sem barra dá 301 para a base).
- **Prova negativa (não commitada):** trocar a âncora por `[Live example](./example/)` e correr `pnpm build:pages && pnpm test:pages` deu código 1 com "live example (click): top window is at http://127.0.0.1:6008/example/, expected http://127.0.0.1:6008/DesignSystem/example/" (e a mesma linha para o teclado). Âncora reposta (sem diferenças em `getting-started.mdx`): `pnpm build:pages && pnpm test:pages` sai com 0.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, pré-existente, fora do âmbito; o resto ✔) · typecheck ✔ · test ✔ · build ✔ · build:pages + test:pages ✔. `pnpm test:a11y` não foi corrido (nenhum ficheiro de stories ou componentes mudou).
- **Notas para o testador:** correr `pnpm build:pages` antes de `pnpm test:pages` (`test:a11y` apaga `example/` de `storybook-static`). Desvio: o reload só é feito depois da volta com clique (a volta com teclado termina no mesmo URL e h1).
- **Decisões para o João:** nenhuma (nada em `.github/`, `.claude/`, `CLAUDE.md` ou `aprovacoes.md`).
- **Sugestões para o planeador:** corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts` (já sugerida antes), que mantém `pnpm lint` a falhar.

### DS-068 · `pnpm check:reference`: verificação automática da referência técnica (cobertura, `path:line` e estrutura)

**Iteração 1 — 2026-12-29**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** (1) `scripts/check-reference.mjs` (Node puro, sem dependências): funções puras `checkCoverage`, `checkReferences`, `checkStructure`, `checkReference`, `formatReport` (recebem o texto, a lista de ficheiros e uma função de leitura), exclusões numa só constante (`EXCLUSIONS`), `git ls-files` por `execFileSync` sem shell. Reporta (a) cobertura (ficheiro sem secção, secção sem ficheiro, secção de ficheiro excluído, título duplicado), (b) referências (ficheiro, linha, nome na linha; reexportações `export {`/`export type {` só quando a descrição começa por "Re-exports"; JSON só com chave de topo; seletores CSS sem o `.` e sem aceitar prefixo de outra classe; sugere a linha quando há uma só declaração) e (c) estrutura (cinco entradas por ordem, uma linha em testes e stories, grupos `##` por ordem). Sem parar no primeiro erro; código 0 com `n files, m references, 0 problems`, senão ≠ 0 com a lista por (a), (b), (c). (2) `scripts/check-reference.d.mts` com os tipos. (3) `pnpm check:reference` no `package.json` da raiz (fora de `pnpm test`). (4) `docs/technical-reference.md`: linha na introdução sobre o comando e correção do documento (lista abaixo).
- **Ficheiros alterados:** `scripts/check-reference.mjs` (novo), `scripts/check-reference.d.mts` (novo), `apps/docs/src/check-reference.test.ts` (novo), `package.json`, `docs/technical-reference.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nada em `.claude/`, `.github/`, `CLAUDE.md`; sem dependências nem changeset.
- **Commit(s):** 7ff8edc (código e referência); o registo de estado vem num commit `docs(workflow)` seguinte.
- **Correções ao documento (desatualizado desde a DS-049):** `pnpm check:reference` encontrou 386 ficheiros (379 secções), 7 sem secção e 6 referências erradas. Secções acrescentadas: `.changeset/ds-063-readme-links.md`, `apps/docs/.storybook/DocsPage.tsx`, `apps/docs/.storybook/description.ts`, `apps/docs/scripts/preview-pages.d.mts`, `apps/docs/scripts/test-a11y-docs.mjs`, `apps/docs/src/docs-pages.test.ts`, `apps/docs/src/scrollable-table.test.ts`, mais as três desta tarefa (`scripts/check-reference.mjs`, `scripts/check-reference.d.mts`, `apps/docs/src/check-reference.test.ts`). Referências corrigidas: `default` de `packages/ui/tsup.config.ts` (28 → 29); `ScrollableTable` (8 → 107, e acrescentadas as outras exportações do ficheiro: `NodeLike`, `headingName`, `regionName`, `uniqueNames`, `ScrollRegionProps`, `ScrollRegion`, `ScrollableTableProps`); `isTheme`, `ThemeFrame`, `withTheme` e `default` de `apps/docs/.storybook/preview.tsx` (mais `DocsThemeFrame`, novo). Resultado: 389 ficheiros, 852 referências, 0 problemas.
- **Critérios de aceitação cobertos:** script e `pnpm check:reference` (exclusões numa constante); verificações (a), (b), (c) sem parar no primeiro erro; saída e códigos de saída; funções puras exportadas e `.d.mts`, `pnpm typecheck` ✔; fora de `pnpm test` (os testes usam só dados de exemplo); `pnpm check:reference` sai com 0 no commit; introdução do documento com a linha sobre o comando (sem referir `docs/workflow/` como fonte do formato); G1 a G3, sem changeset.
- **Testes escritos pelo programador:** `apps/docs/src/check-reference.test.ts` (21 casos: cobertura (ficheiro em falta, secção a mais, secção excluída para `pnpm-lock.yaml`, `docs/workflow/x.md`, `generated/A.tsx` e `icons/src/index.ts`, título duplicado, documento completo); referências (linha certa, desviada com sugestão, ficheiro inexistente, linha além do fim, reexportação em várias linhas e de tipo, seletor CSS, prefixo de outra classe, chave JSON de topo e aninhada); estrutura (sem **Tasks**, teste com duas linhas, grupos fora de ordem); relatório).
- **Prova negativa (não commitada):** com `useTableSort` passado de 70 para 71 e o cabeçalho `### tests/consumer/src/usage.tsx` apagado, `pnpm check:reference` saiu com código 1 e listou "file without a section: tests/consumer/src/usage.tsx" e "`useTableSort` — `packages/ui/src/Table/useTableSort.ts:71`: the line does not contain the name (the declaration is at line 70)". Repostos os dois (sem diferenças em relação ao commit), voltou a 0.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, pré-existente e fora do âmbito; o resto ✔) · typecheck ✔ · test ✔ (tokens 92, icons 10, ui 1212, docs 219 + 6 skipped, example 28; `pnpm build:docs` correu antes, que o `pages.test.ts` precisa) · build ✔ · `pnpm check:reference` ✔.
- **Notas para o testador:** o script usa `git ls-files`, por isso os ficheiros novos têm de estar em stage ou commit para contarem (estão). A verificação (b) aceita o nome em qualquer parte da linha (como a especificação); não confirma que a linha é a primeira ocorrência de um seletor CSS. A coluna **Tasks** não é verificada (fora de âmbito): as das secções antigas que a DS-065 e a DS-067 tocaram (`preview-pages.mjs`, `test-pages.mjs`, `pages.test.ts`, `README.md` e `package.json` de `apps/docs`) não incluem esses IDs; não as reescrevi por estar fora do critério.
- **Decisões para o João:** acrescentar `pnpm check:reference` à regra do `finalizador` (`.claude/agents/finalizador.md`) e, se quiser, ao `.github/workflows/ci.yml`. Nada em `CLAUDE.md` nem `aprovacoes.md`.
- **Sugestões para o planeador:** (1) tarefa para a coluna **Tasks** (verificar contra `git log --follow`). (2) corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts`, que mantém `pnpm lint` a falhar.

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote

**Iteração 1 — 2026-12-29**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** a entrada `51a7049` ("First release") da 1.0.0 de `packages/tokens/CHANGELOG.md` descreve só os tokens (temas claro e escuro, paleta, escalas, larguras de borda e anel de focus, sombras semânticas, exportação TypeScript); a de `packages/icons/CHANGELOG.md` descreve só os ícones (subconjunto do Lucide, componentes React, `size`, `title`, `aria-hidden` por omissão). Títulos, secções, hashes e "Patch Changes" ficam iguais; `packages/ui/CHANGELOG.md`, versões e `.changeset/` não mudaram.
- **Ficheiros alterados:** `packages/tokens/CHANGELOG.md`, `packages/icons/CHANGELOG.md`, `apps/docs/src/changelogs.test.ts` (novo), `docs/technical-reference.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Sem dependências nem changeset.
- **Commit(s):** 22bbf36 (código); o registo de estado vem num commit `docs(workflow)` seguinte.
- **Critérios de aceitação cobertos:** todos; `pnpm verify:package` passa; `pnpm changeset status` dá o mesmo resultado (patch em icons, tokens e ui, dos changesets existentes).
- **Testes escritos pelo programador:** `apps/docs/src/changelogs.test.ts` (7 casos): a lista de exportações do `ui` é lida de `packages/ui/src/index.ts`; para `tokens` e `icons` confirma a versão 1.0.0 igual ao `package.json`, as três secções, e que a secção 1.0.0 não contém nenhuma exportação do `ui` nem `sideOffset`, `focusableWhenDisabled`, `colSpan`.
- **Prova negativa (não commitada):** acrescentar "Accordion." ao CHANGELOG de `tokens` fez o teste falhar (`expected ['Accordion'] to deeply equal []`); reposto.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, pré-existente, fora do âmbito) · typecheck ✔ · test ✔ · build ✔ · verify:package ✔ · check:reference ✔.
- **Notas para o testador:** o teste vive em `apps/docs` porque lê ficheiros de vários pacotes via `?raw`.
- **Decisões para o João:** nenhuma.
- **Sugestões para o planeador:** corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts` (mantém `pnpm lint` a falhar).

**Iteração 2 — 2026-12-29** (correção do relatório 1)

- **Estado no fim:** Pronto para teste
- **O que foi feito:** falha 1 do relatório 1 (tarballs sem `CHANGELOG.md`). Acrescentado `CHANGELOG.md` ao campo `files` de `tokens` (`["dist","CHANGELOG.md"]`) e `icons` (`["dist","CHANGELOG.md","LICENSE-LUCIDE"]`). O critério 6 exige os CHANGELOG nos tarballs, por isso a mudança está dentro do âmbito. `scripts/verify-package.mjs` passou a aceitar `CHANGELOG.md` na raiz e a exigi-lo nos tarballs de `tokens` e `icons`; `ui` não muda (o seu `files` e CHANGELOG ficam iguais). `packages/ui/src/package-metadata.test.ts` esperava os `files` antigos e foi atualizado.
- **Ficheiros alterados:** `packages/tokens/package.json`, `packages/icons/package.json`, `scripts/verify-package.mjs`, `packages/ui/src/package-metadata.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Sem versões, dependências nem changesets novos.
- **Commit(s):** 5b87237 (código); o registo de estado vem num commit `docs(workflow)` seguinte.
- **Critérios de aceitação cobertos:** critério 6 (`pnpm verify:package` passa e a lista "Tarball Contents" de `tokens` e `icons` inclui `CHANGELOG.md`); os restantes não foram tocados.
- **Testes escritos pelo programador:** `verify:package` falha agora se faltar o CHANGELOG nos tarballs de `tokens` ou `icons`; asserção de `files` em `package-metadata.test.ts` atualizada.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (pré-existente, nota 1) · typecheck ✔ · test ✔ (ui 1212) · build ✔ · verify:package ✔ · changeset status igual (patch em icons, tokens e ui).
- **Notas para o testador:** o `package.json` dos dois pacotes mudou (só `files`; `version` igual). `docs/technical-reference.md` não foi alterado: a descrição de `checkTarball` continua correta em substância.
- **Decisões para o João:** nenhuma.
- **Sugestões para o planeador:** as notas 2 e 3 do relatório 1 (texto "Stylelint rejects…" e "Major Changes" genérico) ficam por decidir.

**Iteração 3 — 2026-12-29** (correção do relatório 2)

- **Estado no fim:** Pronto para teste
- **O que foi feito:** `pnpm check:reference` falhava com 2 problemas porque as linhas de `leaves` (94→97) e `main` (100→103) em `scripts/verify-package.mjs` mudaram na iteração 2. Referências atualizadas em `docs/technical-reference.md`; a descrição de `checkTarball` passa a mencionar o CHANGELOG exigido nos tarballs de `tokens` e `icons`.
- **Ficheiros alterados:** `docs/technical-reference.md`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`.
- **Commit(s):** bd889f4 (o registo de estado vem num commit `docs(workflow)` seguinte).
- **Critérios de aceitação cobertos:** nenhum código mudou; restaura-se a verificação `check:reference`.
- **Testes escritos pelo programador:** nenhum novo (o próprio `check:reference` é a verificação).
- **Verificações locais:** check:reference ✔ (0 problemas) · typecheck ✔ · test ✔ · build ✔.
- **Notas para o testador:** nenhuma.
- **Decisões para o João:** nenhuma.
- **Sugestões para o planeador:** nenhuma.

### DS-069 · Referência técnica: descrições próprias dos seletores CSS

**Iteração 1 — 2026-12-30**

- **Estado no fim:** Pronto para teste
- **O que foi feito:** as 126 entradas `.ds-…` de `docs/technical-reference.md` passam a ter uma frase própria em inglês que nomeia a parte do componente que a classe estiliza e, quando existem, os estados (`states: …`) lidos dos seletores que começam por essa classe (`data-*`, `:hover`, `:focus-visible`, `:disabled`, `aria-sort`, etc.). Para `.ds-checkbox__icon--minus/--check`, `.ds-pagination__button`, `.ds-table__row` e os `.ds-button` (Alert, Toast, IconButton, guia) a classe aparece em seletores compostos e os estados foram lidos desses seletores. `scripts/check-reference.mjs` ganha a verificação (d) `checkDescriptions` (descrição vazia ou exatamente `CSS class selector.`); o regex de entrada passou a aceitar uma descrição vazia para que (d) a apanhe. As entradas **Patterns** dos `.css` já coincidiam com o conteúdo dos ficheiros (verificado por script: `data-*`, `@media`, `var(--ds-`, prefixo `ds-`; 0 incoerências), por isso não mudaram. As linhas de `check-reference.mjs` e `.d.mts` foram atualizadas na referência (mudaram por causa da nova verificação), com três entradas novas (`checkDescriptions` nos dois ficheiros e `GENERIC_DESCRIPTION`); o texto da referência menciona agora quatro verificações.
- **Ficheiros alterados:** `docs/technical-reference.md`, `scripts/check-reference.mjs`, `scripts/check-reference.d.mts`, `apps/docs/src/check-reference.test.ts`, `docs/workflow/01-planeamento.md`, `docs/workflow/02-desenvolvimento.md`. Nenhum `.css`, componente ou ficheiro de `packages/` mudou; sem dependências nem changeset.
- **Commit(s):** 54c45de `feat(ui): DS-069 add own descriptions for CSS selectors in the technical reference`; o registo de estado vem num commit `docs(workflow)` seguinte.
- **Critérios de aceitação cobertos:** todos. Zero linhas com `— CSS class selector.`; script de cobertura (não commitado, em `apps/docs/coverage/qa/`): 126 entradas, 0 estados em falta; `pnpm check:reference` sai com 0 (390 ficheiros, 855 referências, 0 problemas).
- **Testes escritos pelo programador:** `apps/docs/src/check-reference.test.ts`, nova suite "check-reference: descriptions" (4 casos): falha com `CSS class selector.`, falha com descrição vazia, passa com descrição própria, aparece no relatório como `(d) descriptions`. Total do ficheiro: 25 casos.
- **Verificações locais:** lint ✘ só por `packages/tokens/src/tokens.test.ts` (Prettier, pré-existente, fora do âmbito; Markdown e scripts passam) · typecheck ✔ · test ✔ em tokens (92), icons (10), ui (1212) e docs (197 testes), mas `apps/docs/src/pages.test.ts` falha por falta de `apps/docs/storybook-static/index.json` (precisa de `build-storybook`; ambiente, não relacionado) · build ✔ · check:reference ✔.
- **Notas para o testador:** as descrições listam em `states:` todos os `data-*` e pseudo-classes dos seletores que começam pela classe, incluindo variantes e tamanhos (ex.: `data-variant=danger`) e estruturais (`:last-child`, `:nth-child`); para `.ds-grid` e `.ds-stack` as listas de `data-gap`/`data-columns` são completas, por isso longas. Em `.ds-tabs__list` aparece `data-state=active` porque o seletor `.ds-tabs__list[data-orientation='vertical'] .ds-tabs__trigger[data-state='active']` começa nessa classe. Os `.ds-button` de Alert, Toast, IconButton e do guia descrevem o seletor composto em que a classe é usada.
- **Decisões para o João:** nenhuma.
- **Sugestões para o planeador:** corrigir a formatação Prettier de `packages/tokens/src/tokens.test.ts` (mantém `pnpm lint` a falhar).
