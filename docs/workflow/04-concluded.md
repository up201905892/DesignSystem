# 04 · Concluded

Tarefas fechadas. Só o `finalizador` escreve aqui, e só depois de confirmar que o relatório mais recente em `03-testing.md` é `Aprovado`.

## Tarefas concluídas

<!--
Modelo de entrada:

### DS-000 · Título — concluída a AAAA-MM-DD

- **Relatório de testes que aprovou:** Relatório N (AAAA-MM-DD), commit hash
- **Iterações de desenvolvimento:** N
- **Entregue:** o que o utilizador da biblioteca ganha, numa frase
- **Changeset:** ficheiro `.changeset/...` (patch | minor | major) ou "não aplicável"
- **Documentação:** story/página atualizada
- **Lições:** opcional, uma linha
-->

### DS-001 · Monorepo pnpm, TypeScript strict, ESLint e Prettier — concluída a 2026-10-09

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-09), commit d42f1ce
- **Iterações de desenvolvimento:** 1
- **Entregue:** esqueleto do monorepo com quatro workspaces, TypeScript strict, ESLint e Prettier, com `pnpm lint` e `pnpm typecheck` a funcionar.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados)
- **Documentação:** README atualizado no commit d42f1ce; stories não aplicáveis (sem componentes)
- **Lições:** nenhuma

### DS-002 · Vitest + Testing Library e build com tsup — concluída a 2026-10-09

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-09), commit b305745
- **Iterações de desenvolvimento:** 1
- **Entregue:** testes unitários com Vitest, jsdom e Testing Library, e build ESM + CJS + `.d.ts` com tsup em `ui` e `icons`, provados de ponta a ponta com o `VisuallyHidden` mínimo.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados)
- **Documentação:** stories não aplicáveis (Storybook chega na DS-003); sem `TODO` deixados no código
- **Lições:** nenhuma

### DS-003 · Storybook 8 com addon-a11y e `pnpm test:a11y` — concluída a 2026-10-11

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-11), commit 3f25ff9
- **Iterações de desenvolvimento:** 1
- **Entregue:** Storybook 8 em `apps/docs` com addon-a11y e `pnpm test:a11y` (test-runner + axe, WCAG A/AA) que falha perante violações, provado com a story do `VisuallyHidden`.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados)
- **Documentação:** `apps/docs/README.md` (inclui `test:a11y:setup`); story `Utilities/VisuallyHidden` com autodocs. Tema escuro nas stories não aplicável: tokens e tema chegam em DS-004 a DS-006. Sem `TODO` na tarefa.
- **Lições:** o CI/ciclo diário precisa de `pnpm test:a11y:setup` antes de `test:a11y` (já em "Decisões para o João")

### DS-004 · Tokens primitivos com Style Dictionary — concluída a 2026-10-11

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-11), commit 7598497
- **Iterações de desenvolvimento:** 1
- **Entregue:** tokens primitivos (cor, espaço, tipografia, raios, sombras, duração, z-index) em JSON, gerados pelo Style Dictionary como `tokens.css` (`--ds-*`) e objeto `tokens` tipado (ESM, CJS, `.d.ts`); `tokens` é construído antes de `ui`.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados)
- **Documentação:** stories e tema escuro não aplicáveis (páginas de tokens na DS-006); sem `TODO` na tarefa
- **Lições:** nenhuma

### DS-005 · Tokens semânticos e temas claro/escuro — concluída a 2026-10-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-12), commit 36fa7b6
- **Iterações de desenvolvimento:** 1
- **Entregue:** tokens semânticos (fundo, texto, borda, acento, estados, focus-ring, overlay) resolvidos em `themes.css` para tema claro, escuro e fallback `prefers-color-scheme`, exportados como `themes`, com contraste AA verificado por teste.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados)
- **Documentação:** pares de contraste documentados em `packages/tokens/src/contrast-pairs.ts`; stories e tema escuro no Storybook não aplicáveis (DS-006). Sem `TODO` na tarefa.
- **Lições:** nenhuma

### DS-008 · Pacote de ícones (subconjunto do Lucide com SVGR) — concluída a 2026-10-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-12), commit 7e74ced
- **Iterações de desenvolvimento:** 1
- **Entregue:** pacote `@ds/icons` com 30 ícones Lucide como componentes React gerados com SVGR, acessíveis por omissão (decorativos sem `title`, `role="img"` com `title`), com `size`, `className` e `ref`, em ESM + CJS + `.d.ts`.
- **Changeset:** não aplicável (`@ds/icons` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** `packages/icons/README.md` (secção "Credits") e `LICENSE-LUCIDE`; stories `Gallery`, `Sizes`, `WithTitle` e `DarkTheme`. Sem `TODO` na tarefa.
- **Lições:** nenhuma

### DS-006 · Tema no Storybook: toggle e páginas de tokens — concluída a 2026-10-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-12), commit 5ffc6f1
- **Iterações de desenvolvimento:** 1
- **Entregue:** seletor "Theme" (claro/escuro) no Storybook, com `parameters.theme` a ter prioridade, e páginas Foundations (cores, semânticos nos dois temas, espaçamento, tipografia, raios, sombras) geradas a partir dos tokens.
- **Changeset:** não aplicável (alterações só em `apps/docs`, privado; nenhum pacote publicado alterado)
- **Documentação:** convenção da story `DarkTheme` em `apps/docs/README.md`; stories `Foundations/*` e `Foundations/Theme › DarkTheme` (tema escuro coberto pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** sugestão ao planeador (do programador): retirar os fallbacks da story `DarkTheme` dos ícones (DS-008), agora que o Storybook carrega os temas. Troca de tema ao vivo não observada no browser pelo testador; verificada por leitura do decorator.

### DS-007 · CSS base, focus visível, `styles.css` agregado e Stylelint — concluída a 2026-10-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-12), commit fdb215a
- **Iterações de desenvolvimento:** 1
- **Entregue:** CSS base limitado a elementos `ds-*`, classe `ds-focus-ring` com `:focus-visible`, regra de `prefers-reduced-motion`, `styles.css` agregado (gerado em `dist/styles.css` por `build-css.mjs`, sem `@import`) carregado pelo Storybook, e Stylelint em `pnpm lint` a proibir valores escritos à mão e classes sem prefixo `ds-`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** stories `Foundations/FocusRing` e `FocusRing/DarkTheme` (tema escuro coberto pelo `test:a11y`); regras e exceções em `stylelint.config.js`. Sem `TODO` na tarefa.
- **Lições:** nota do testador: não há teste automático que prove o anel ao premir Tab (jsdom não avalia `:focus-visible`); verificado por leitura do CSS e das stories.

### DS-009 · Utilitários partilhados, helper de axe e teste de convenções — concluída a 2026-10-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-13), commit d729d7e
- **Iterações de desenvolvimento:** 1
- **Entregue:** `cx` e `Slot` em `utils/`, `VisuallyHidden` conforme C1 a C5 (com `asChild`), helper `expectNoA11yViolations` (vitest-axe), polyfills de jsdom no setup partilhado, `conventions.test.ts` e secção "How to create a component" no README de `@ds/ui`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** `packages/ui/README.md`; stories `VisuallyHidden` Default e DarkTheme (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: a prova negativa do teste de convenções e os polyfills não têm verificação automática própria.

### DS-010 · Button — concluída a 2026-10-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-13), commit dcf7d57 (mais e005cde, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** componente `Button` com quatro variantes, três tamanhos, ícones decorativos, `fullWidth` e `asChild` (incluindo `disabled` acessível em ligações), referência de API para os componentes seguintes.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade (commit docs); stories `Primary`, `Secondary`, `Ghost`, `Danger`, `Sizes`, `WithIcons`, `FullWidth`, `Disabled`, `AsLink`, `AsLinkDisabled` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: sem `play` que prove `:hover`/`:active`; verificado por leitura do CSS.

### DS-011 · IconButton — concluída a 2026-10-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-13), commit 53148f3 (mais 9a39631, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `IconButton` sobre o `Button`, quadrado (32/40/48px), `aria-label` ou `aria-labelledby` obrigatório no tipo, ícone decorativo em `aria-hidden`, com `asChild` e `disabled` acessível herdados do `Button`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Variants`, `Sizes`, `Disabled`, `AsLink`, `AsLinkDisabled`, `NextToButton` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: sem `play` visual para `danger` e `ghost` em hover; verificado por leitura do CSS.

### DS-012 · Field — concluída a 2026-10-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-13), commit 4363736 (mais 84ce2e8, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Field`, `FieldLabel`, `FieldDescription`, `FieldError` e hook `useFieldControl()` que ligam controlo, etiqueta, ajuda e erro (`aria-describedby`, `aria-invalid`, `aria-required`, `disabled`), reutilizáveis pelos componentes de formulário seguintes.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `WithDescription`, `Required`, `Invalid`, `Disabled` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: `FieldError` sem `role="alert"`; anúncio dinâmico do erro fica como sugestão ao planeador.

### DS-013 · Input — concluída a 2026-10-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-13), commit 97b7644 (mais o commit 5421d98, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Input` com `<input>` nativo dentro de um contorno, tamanhos 32/40/48px iguais aos do `Button`, estado inválido, `leadingAddon`/`trailingAddon` decorativos que focam o input, e integração automática com `Field` (props diretas têm prioridade).
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Sizes`, `WithButton`, `WithField`, `WithAddons`, `Invalid`, `Disabled`, `ReadOnly`, `Password` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: `className` vai para o `<input>` e o contorno não aceita classe própria; sugestão ao planeador: `wrapperClassName`.

### DS-015 · Checkbox — concluída a 2026-10-14

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-14), commit 4467da0 (mais 4085eca, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Checkbox` sobre `@radix-ui/react-checkbox` com estados marcada, desmarcada e indeterminada (`aria-checked="mixed"`), indicador `CheckIcon`/`MinusIcon`, tamanhos `sm`/`md`, etiqueta clicável (>= 24x24px), estado inválido, modo controlado e não controlado, `FormData` e integração automática com `Field`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Checked`, `Indeterminate`, `Disabled`, `Sizes`, `WithField`, `Group` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** nota do testador: `className` vai para o botão e o `<label>` exterior não aceita classe própria; sugestão ao planeador: `labelClassName`. Etiqueta desativada usa `text-muted` por causa do axe.

### DS-018 · Select — concluída a 2026-10-14

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-14), commit 74464f5 (mais f7552ff, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Select`, `SelectItem`, `SelectGroup` e `SelectSeparator` sobre `@radix-ui/react-select`, lista em portal com `--ds-z-dropdown`, largura mínima do gatilho, tamanhos 32/40/48px iguais aos do `Input`, estado inválido, modo controlado e não controlado, `FormData` e integração automática com `Field`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `WithDefaultValue`, `Sizes`, `Groups`, `DisabledItem`, `Disabled`, `WithField`, `LongList`, `KeyboardInteraction` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: o `tabIndex={-1}` no gatilho com a lista aberta é deliberado (axe `aria-hidden-focus`); o `play` de `KeyboardInteraction` usa `KeyboardEvent` despachados e o teste unitário cobre os atalhos com `user-event`. O critério dizia `z-index-dropdown`, o token real é `--ds-z-dropdown`.
### DS-014 · Textarea — concluída a 2026-10-15

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-15), commit 3ece050 (mais 6f8a97f, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Textarea` sobre `<textarea>` nativo com `size` (altura mínima 32/40/48px), `invalid`, `rows` (omissão 3) e `resize` (`data-resize`), mesmos tokens e estados do `Input`, modo controlado e não controlado e integração automática com `Field`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Sizes`, `WithField`, `Invalid`, `Disabled`, `ResizeNone` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: a igualdade de altura com o `Input` só é medida no Chromium (o `play` de `Sizes`); o redimensionamento pelo utilizador não é testado automaticamente.

### DS-016 · RadioGroup — concluída a 2026-10-15

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-15), commit 4aa0448 (mais 66977bf, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `RadioGroup` e `Radio` sobre `@radix-ui/react-radio-group`, com `aria-orientation` (vertical por omissão), nome acessível obrigatório no tipo, tamanhos `sm`/`md`, setas nas quatro direções com volta, desativados saltados, modo controlado e não controlado, `FormData` e integração automática com `Field`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Horizontal`, `WithDefaultValue`, `DisabledItem`, `DisabledGroup`, `WithField`, `Sizes` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: o ponto de tabulação no DOM é o contentor `radiogroup`, que reencaminha o focus; as setas só selecionam em jsdom com a tecla premida; `Radio` fora de `RadioGroup` falha. Sugestão ao planeador: `FieldLabel` com `id` ou `Fieldset`/`legend`, porque `htmlFor` não nomeia o grupo.

### DS-017 · Switch — concluída a 2026-10-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-16), commit 3fbd332 (mais 443b3ec, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Switch` sobre `@radix-ui/react-switch` (`<button role="switch">`), tamanhos `sm`/`md`, etiqueta clicável (>= 24px), estado pela posição do manípulo com contraste >= 3:1 nos dois temas, transições com `prefers-reduced-motion`, modo controlado e não controlado, `FormData` e integração automática com `Field`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Checked`, `Disabled`, `Sizes`, `WithField` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: o contraste do estado desativado fica abaixo de 3:1 (isento por WCAG 1.4.11, igual ao `Checkbox`; decisão de design a propor ao planeador se o João quiser a pista visível no tema escuro); sem `invalid`/`aria-invalid` (fora do critério); movimento reduzido e posição do manípulo verificados só no CSS, não num browser.

### DS-019 · Badge — concluída a 2026-10-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-16), commit 15b540c
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Badge` (`<span class="ds-badge">`, ou o filho com `asChild`) com `variant` (6), `appearance` (`subtle`/`solid`) e `size` (`sm`/`md`), contraste >= 4,5:1 nas 12 combinações por tema, sem `role`, texto numa só linha com reticências.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Variants`, `Solid`, `Sizes`, `LongText` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: o contraste só é medido em browser pelo `test:a11y` e por cálculo em `Badge.css.test.ts`; com `asChild` sobre `<a>` não há estilo de hover.

### DS-025 · Dialog (Modal) — concluída a 2026-10-19

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-19), commit e1c2909 (mais dbe5ab0, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Dialog` e componentes associados sobre `@radix-ui/react-dialog`, em portal com overlay e `z-index-modal`, tamanhos `sm`/`md`/`lg`, focus preso e devolvido ao gatilho, scroll interno no corpo, botão de fechar configurável, fecho por overlay opcional, gatilho desativado que não abre, modo controlado e não controlado, `prefers-reduced-motion`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Sizes`, `WithForm`, `LongContent`, `Confirmation`, `NoOverlayClose`, `DisabledTrigger`, `KeyboardInteraction` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: `KeyboardInteraction` usa eventos sintéticos (focus preso também testado com `userEvent` em jsdom); movimento reduzido e layout estreito verificados por CSS, não medidos em browser.

### DS-026 · DropdownMenu — concluída a 2026-10-19

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-19), commit d1f8738 (mais 988926b, só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `DropdownMenu` e componentes associados sobre `@radix-ui/react-dropdown-menu`, em portal com `z-index-dropdown`, navegação completa por teclado (setas, Home/End, letra, Enter/Espaço, Esc, Tab fecha), itens `danger` com ícone, itens e gatilho desativados que não ativam, modo controlado e não controlado.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `WithIcons`, `WithGroupsAndLabels`, `DisabledItem`, `DangerItem`, `OnIconButton`, `DisabledTrigger`, `KeyboardInteraction` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** notas do testador: menu não modal (`modal={false}`) para evitar `aria-hidden-focus`, logo a página atrás continua interativa; `KeyboardInteraction` usa eventos sintéticos; colisões do popper não medidas em browser.

### DS-032 · Table: estrutura base — concluída a 2026-10-19

- **Relatório de testes que aprovou:** Relatório 2 (2026-10-19), commit f83f5cf
- **Iterações de desenvolvimento:** 2
- **Entregue:** `Table`, `TableCaption`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell` e `TableCell` sobre elementos HTML nativos, numa região com scroll focável e nomeada, com `size`, `striped`, `stickyHeader`, `align`, `numeric`, legenda escondida e linha selecionada, contraste AA nos dois temas e scroll horizontal por setas verificado em browser real.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; sem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc, exemplo e notas de acessibilidade; stories `Default`, `Striped`, `Dense`, `WithCaption`, `NumericColumns`, `StickyHeader`, `HorizontalScroll`, `WithBadges` e `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** o teste das setas vive em `apps/docs/.storybook/test-runner.ts` (só corre em `pnpm test:a11y`); sem `className`/props para o contentor `ds-table-container` (sugestão ao planeador, relevante para DS-035); `stickyHeader` depende de `--ds-table-max-height` definida pelo consumidor.

### DS-050 · Pacotes do workspace resolvidos a partir do código-fonte — concluída a 2026-10-19

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-19), commit fd42d21 (mais 82b593f, só de registo); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `typecheck`, `test` e `lint` passam num estado sem `dist/`. Condição de exportação `source` em `packages/icons/package.json`, ativada por `customConditions` no `tsconfig.base.json`, `resolve.conditions` no Vitest do `@ds/ui` e `viteFinal` no Storybook; `@ds/tokens` mantém a geração automática (`globalSetup` do Vitest no `ui`). Os `exports` para `dist/` ficaram iguais e os `.d.ts` do `ui` não contêm caminhos de código-fonte.
- **Changeset:** não aplicável (tarefa só de infraestrutura; pacotes privados em 0.0.0, sem pacote publicado alterado)
- **Documentação:** não aplicável a componentes (sem alterações a componentes nem stories); inventário das dependências `@ds/*` e escolha do mecanismo registados em `02-desenvolvimento.md`. Sem `TODO` na tarefa.
- **Avaliação do critério visual:** o critério "`pnpm storybook` arranca e as stories do Checkbox e do Select mostram os ícones" não teve verificação visual manual (sem browser no ambiente). Conclui que não impede o fecho: o relatório marca todos os critérios como verificados, `pnpm build:docs` passa sem `dist/` e o bundle contém o path do `CheckIcon`, e `pnpm test:a11y` (123 testes, em browser headless) renderiza as stories do Checkbox e do Select sem `dist/` de icons. A tarefa não altera componentes nem CSS, por isso o risco residual é só de aparência. Fica como verificação opcional para o João: abrir `pnpm storybook` e ver os ícones do Checkbox e do Select.
- **Lições:** o `typecheck` do `ui` passa a verificar também o código-fonte de `icons`; o `globalSetup` constrói os tokens em cada `pnpm test` do `ui`; a reordenação provisória do `ci.yml` pode ser revertida pelo João, já que o CI não precisa de `build` antes de `typecheck`/`test`/`lint`. Fase Fundações: marco já registado a 2026-10-13, DS-050 foi acrescentada depois.

### DS-033 · Table: ordenação — concluída a 2026-10-20

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-20), commit 754b37b (código) e 36069f2 (teste do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `TableHeaderCell` com `sortable`, `sortDirection` e `onSort` (botão dentro do `<th>`, `aria-sort`, ícones decorativos ArrowUp/ArrowDown/ArrowUpDown) e hook `useTableSort` exportado de `packages/ui`, controlado e não controlado, ciclo asc → desc → nenhum, ordenação estável sem mutar `data`, com `compare` e `accessor` próprios por coluna.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props em JSDoc (autodocs) e notas de acessibilidade; stories `Sortable`, `SortableControlled`, `DefaultSort`, `CustomCompare`, `SortKeyboardInteraction` (com `play`) e `DarkTheme` com tabela ordenável, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** o `play` de `SortKeyboardInteraction` usa `focus()` + `click()` (Enter e Espaço reais só nos testes unitários); um `aria-sort` passado pelo utilizador sobrepõe-se ao calculado; sugestão ao planeador: tarefa para adicionar `@storybook/test` ou alargar o `test-runner.ts` para `play` com teclado real. Fase Layout e dados ainda incompleta (DS-028 a DS-031, DS-034 e DS-035 por concluir).

### DS-020 · Spinner e Skeleton — concluída a 2026-10-20

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-20), commit 5374d91 (código) e e34014a (testes do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Spinner` (`size` sm/md/lg, `label` com omissão "Loading", `role="status"` com nome acessível, SVG decorativo com `currentColor`) e `Skeleton` (`variant` text/rect/circle, `width`/`height` por custom properties, `lines`, `aria-hidden`), cada um na sua pasta; animações param com `prefers-reduced-motion: reduce`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** autodocs com props em JSDoc; stories `Spinner/Default`, `Sizes`, `CustomLabel`, `DarkTheme` e `Skeleton/Text`, `Rect`, `Circle`, `CardPlaceholder`, `DarkTheme` (cobertas pelo `test:a11y`). Sem `TODO` na tarefa.
- **Lições:** reduced motion verificado por leitura e testes do CSS, não por emulação em browser; `aria-labelledby` do Spinner ganha a um `aria-label` do consumidor, a menos que também seja sobreposto. Fase Overlays e feedback ainda incompleta (DS-021 a DS-024, DS-027 e outras por concluir).

### DS-021 · Button: estado `loading` — concluída a 2026-10-21

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-21), commit f9ada3d (código) e 83967fe (testes do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Button` e `IconButton` com `loading` e `loadingLabel`: o botão continua focável (`aria-busy`, `aria-disabled`, sem `disabled`), bloqueia o clique na captura (também com `asChild`), mostra um Spinner no lugar do `leadingIcon` e acrescenta o `loadingLabel` à descrição acessível, sem mudar o nome.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** JSDoc de `loading` e `disabled` (diferença intencional e resultado comunicado pelo consumidor, no autodocs); stories `Button/Loading`, `LoadingToggle` (com `play`), `AsLinkLoading`, `IconButton/Loading` e loading em `Button/DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** com um `leadingIcon` que não tenha 16px a largura muda ao entrar em loading (limitação conhecida); com `asChild`, o `aria-describedby` do filho não se perde (confirmado pelo testador, contra a nota do programador); contraste nos dois temas só por axe. Fase Overlays e feedback ainda incompleta (DS-022, DS-023, DS-024, DS-027 e outras por concluir).

### DS-022 · Alert — concluída a 2026-10-21

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-21), commit 1d99eb1 (código) e 62232d7 (testes do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Alert` com `variant` (info, success, warning, danger), `title`, `icon` (`ReactNode | false`), `onClose` e `closeLabel`; `role` `alert` em danger/warning e `status` em info/success (substituível); ícone decorativo por variante; botão de fechar (`IconButton`) só com `onClose`, o Alert nunca se esconde; CSS só com tokens e contraste AA nos dois temas.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props em JSDoc (autodocs) e notas de acessibilidade; stories `Info`, `Success`, `Warning`, `Danger`, `WithoutTitle`, `Dismissible`, `LongContent` e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** contraste real nos dois temas só por cálculo sobre tokens e axe (sem inspeção visual); um `data-variant` do consumidor sobrepõe-se ao interno (caso fora da especificação). Fase Overlays e feedback ainda incompleta (DS-023, DS-024, DS-027 e outras por concluir).

### DS-023 · Tooltip — concluída a 2026-10-22

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-22), commit 76a9b0a (código) e c883e31 (testes do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `TooltipProvider` e `Tooltip` (`content`, `side`, `align`, `delayDuration`, controlado e não controlado), em portal com token de z-index, abre com hover e focus, Esc fecha sem mover o focus (WCAG 1.4.13), animação respeita `prefers-reduced-motion`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Default`, `Sides`, `OnIconButton`, `LongContent`, `KeyboardInteraction` (com `play`) e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** comportamento hoverable e reposicionamento por colisão só verificados por simulação de eventos e leitura de CSS (jsdom não faz layout). Fase Overlays e feedback ainda incompleta (DS-024, DS-027 por concluir).

### DS-024 · Popover — concluída a 2026-10-22

- **Relatório de testes que aprovou:** Relatório 2 (2026-10-22), commit d2ca4f9 (código) e 3abc3e4 (registo); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 2 (o relatório 1 reprovou por `sideOffset` em pixéis e por o clique fora não devolver o focus ao gatilho)
- **Entregue:** `Popover`, `PopoverTrigger` (`asChild`), `PopoverContent` e `PopoverClose` (`open`, `defaultOpen`, `onOpenChange`, `side`, `align`, `sideOffset` como passo do token de espaço, `showClose` e `closeLabel`); painel não modal em portal, `role="dialog"`, focus entra no conteúdo e volta ao gatilho com Esc, `PopoverClose` e clique fora; gatilho `Button`/`IconButton` desativado não abre.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Default`, `Placement`, `WithForm`, `WithCloseButton`, `Controlled`, `DisabledTrigger`, `KeyboardInteraction` (com `play`) e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** reposicionamento por colisão só verificado por leitura de código/CSS (jsdom não faz layout). Sugestão ao planeador (já registada pelo programador): tarefa nova para aplicar `readSpaceToken` ao Tooltip, DropdownMenu (`sideOffset = 4`) e Select (`sideOffset={4}`), que mantêm offsets em pixéis. Fase Overlays e feedback ainda incompleta (DS-027 por concluir).

### DS-027 · Toast — concluída a 2026-10-23

- **Relatório de testes que aprovou:** Relatório 2 (2026-10-23), commit 0679d4b (correção) e 442dc0b (registo); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 2 (o relatório 1 reprovou por falha de contraste axe na story `DarkTheme`, medido durante a animação de entrada)
- **Entregue:** `ToastProvider` (`position`, `max`, `label`, `closeLabel`) e `useToast()` com `toast()` e `dismiss()`, sobre `@radix-ui/react-toast`; variantes `info`, `success`, `warning`, `danger`, ação opcional, `duration` (incluindo `Infinity`), anúncio assertive/polite sem mover o focus, pausa do temporizador com ponteiro ou focus na região, botão de fechar (`IconButton`), `z-index-toast` e animações com `prefers-reduced-motion`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Default`, `Variants`, `WithAction`, `Persistent`, `Stacked`, `Positions`, `AfterLoading` (com `play`, padrão botão em loading e Toast com o resultado) e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** posição, largura em ecrãs estreitos, saída animada, swipe e reduced motion só verificados por leitura de CSS e testes (jsdom não anima nem faz layout). Sugestões ao planeador (já registadas nos relatórios): `Variants` e `Stacked` também medem o axe durante a animação de entrada; esperar também por uma frame no `play` da `DarkTheme`.

### DS-028 · Stack e Grid — concluída a 2026-10-23

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-23), commit 03a4aa4 (implementação); o único commit posterior (cf67034) é só de testes; sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** primitivos de layout `Stack` (flexbox: `direction`, `gap`, `align`, `justify`, `wrap`, `asChild`) e `Grid` com `GridItem` (`columns` ou `minColumnWidth` responsivo sem media queries, `gap`, `colSpan`, `asChild`), com `gap` tipado pela escala de espaçamento dos tokens.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas em JSDoc (autodocs); stories `Stack/{Vertical,Horizontal,Gaps,AlignAndJustify,Wrap,AsList,DarkTheme}` e `Grid/{Columns,Responsive,Spans,AsList,DarkTheme}`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** layout real (`auto-fit`, `colSpan`, `wrap`) só verificado por leitura de CSS e testes de atributos (jsdom não faz layout). Sugestão ao planeador (nota do testador): `colSpan` não é validado em runtime (0, negativo ou decimal gera CSS inválido, ignorado pelo navegador).

### DS-029 · Card — concluída a 2026-10-26

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-26), commit 829c873 (implementação) e 89366b6 (registo); o único commit posterior de código (f4ad0ec) é só de testes; sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Card`, `CardHeader`, `CardTitle` (`as` h2 a h6, omissão h3), `CardDescription`, `CardBody` e `CardFooter`; `variant` (`outlined`/`elevated`), `padding` (`none` a `lg`) e `asChild` (cartão clicável sobre `<a>` com focus visível), só com tokens e nos dois temas.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Outlined`, `Elevated`, `Paddings`, `WithHeaderAndFooter`, `AsLink`, `InGrid` e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** sombra `elevated` no tema escuro pouco visível e `overflow-wrap` não definido (palavra longa sem espaços pode transbordar): sugestões ao planeador, só verificáveis num navegador.

### DS-030 · Tabs — concluída a 2026-10-26

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-26), commit 06f72e4 (implementação) e a0b210f (registo); o único commit posterior de código (6040f80) é só de testes; sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Tabs`, `TabsList`, `TabsTrigger` e `TabsContent` sobre `@radix-ui/react-tabs` (`value`, `defaultValue`, `onValueChange`, `orientation`, `activationMode`); `TabsList` exige `aria-label` ou `aria-labelledby` e faz scroll horizontal; indicador de 2px com `color-accent-default` (contraste ≥ 3:1 nos dois temas); teclado do APG (setas, Home/End, volta nas pontas, saltar desativados, ativação manual).
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Default`, `Vertical`, `ManualActivation`, `DisabledTab`, `ManyTabs`, `Controlled` e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** scroll de `ManyTabs` e indicador vertical só verificados por CSS e axe (não inspecionados num navegador). Sugestão ao planeador (já registada pelo programador): token de largura de borda/indicador (`--ds-border-width-*`) para evitar o `2px` fixo em Tabs, Card e outros. `value` com espaços gera ids inválidos (documentado no JSDoc).

### DS-031 · Accordion — concluída a 2026-10-27

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-27), commit 9e7c233 (implementação) e 7eebbdc (registo); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Accordion`, `AccordionItem`, `AccordionTrigger` e `AccordionContent` sobre `@radix-ui/react-accordion`; `type` `single`/`multiple` (`collapsible` só em `single`), `value`/`defaultValue`/`onValueChange`, `disabled`, `headingLevel` (2 a 6, omissão 3); botão dentro de título, `aria-expanded`/`aria-controls`, painel `region`; chevron rotativo e animação de altura com `prefers-reduced-motion`; teclado do APG.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Single`, `SingleCollapsible`, `Multiple`, `DisabledItem`, `LongContent`, `Controlled` e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** rotação, animação e contraste do gatilho desativado só verificados por CSS e axe (não inspecionados num navegador). Sugestão ao planeador (nota do testador): `overflow-wrap` não definido, uma palavra longa sem espaços pode transbordar. Com o item fechado, `aria-controls` aponta para um painel ausente do DOM (comportamento do Radix; axe não reporta).

### DS-034 · Pagination — concluída a 2026-10-27

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-27), commit a00a754 (código) e 05e5ae1 (teste do testador); sem commits de código de produção depois do commit testado
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Pagination` (`<nav aria-label>` com `<ul>`/`<li>`, `aria-current="page"`, reticências `aria-hidden`, `siblingCount`, `size` sm/md, etiquetas configuráveis) e hook `usePagination` exportado de `packages/ui` (`page`, `pageCount`, `startIndex`, `endIndex` exclusivo, `setPage`, `next`, `previous`, `canNext`, `canPrevious`), controlados e não controlados. Anterior/seguinte nos limites usam `aria-disabled` e `data-disabled` sem `disabled`, para o focus não se perder.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado; o versionamento fica para DS-037)
- **Documentação:** props e exceção do `aria-disabled` em JSDoc (autodocs); stories `Default`, `ManyPages`, `FirstPage`, `LastPage`, `SinglePage`, `Sizes`, `Controlled`, `KeyboardInteraction` (com `play`) e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** o `play` de `KeyboardInteraction` usa `click()` (Enter e Espaço reais só nos testes unitários), a migrar para `@storybook/test` noutra tarefa; sugestão ao planeador: prop `focusableWhenDisabled` no `Button` se o padrão `aria-disabled` focável se repetir (por exemplo na DS-035); aspeto visual do botão desativado não inspecionado num navegador. Fase Layout e dados ainda incompleta (DS-035 por concluir).

### DS-035 · DataTable — concluída a 2026-10-28

- **Relatório de testes que aprovou:** Relatório 1 (2026-10-28), commit 21f4e4f (implementação) e 38f9755 (testes do testador); sem commits de código de produção depois do commit testado (o único commit posterior em `packages/ui/src` é só de testes)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `DataTable<T>` por composição de `Table`, `useTableSort`, `usePagination` e `Pagination`; colunas com `accessor`, `cell`, `sortable`, `compare`, `align`, `numeric`; `getRowId`, `caption`/`captionHidden`, `pageSize` (omissão 10, 0 desliga), `defaultSort`, `sort`/`onSortChange`, `page`/`onPageChange`, `emptyMessage`, `size`, `striped`; ordenação antes da paginação (mudar a ordenação volta à página 1); resumo "início–fim of total" em `aria-live="polite"`; estado vazio com `colSpan`.
- **Changeset:** não aplicável (`@ds/ui` é privado e a versão é 0.0.0; não existe `.changeset/` nem pacote publicado alterado; o versionamento fica para DS-037)
- **Documentação:** props e notas de acessibilidade em JSDoc (autodocs); stories `Default`, `WithCustomCells`, `Empty`, `NoPagination`, `Controlled`, `KeyboardInteraction` (com `play`) e `DarkTheme`, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** com `pageSize={0}` o resumo também desaparece (decisão do programador). O `play` de `KeyboardInteraction` usa `focus()`/`click()`; migração para `@storybook/test` prevista na DS-054. Anúncio `aria-live` num leitor de ecrã, aspeto visual, contraste no tema escuro e transbordo de texto longo sem espaços só verificados por CSS e axe (não inspecionados num navegador).

### DS-036 · Metadados dos pacotes: `exports`, `sideEffects`, `files` e licença — concluída a 2026-11-05

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-05), commit 3abe004 (implementação) e 66a8da1 (registo); sem commits de código de produção depois do commit testado (0eaa8b4 é só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** pacotes renomeados para `@up201905892/tokens`, `@up201905892/icons` e `@up201905892/ui` e deixam de ser privados (`apps/docs` continua privado); metadados de publicação (`license` MIT, `author`, `repository`, `homepage`, `keywords`, `publishConfig.access=public`); `exports`, `main`/`module`/`types`, `sideEffects` e `files` por pacote (o `ui` separa declarações ESM e CJS e exporta `./styles.css`); dependências do `ui` arrumadas (peers, Radix e `icons` em `dependencies`, `tokens` em `devDependencies`, tudo externo no `dist`); `LICENSE` na raiz e nos pacotes; `README.md` mínimo em cada pacote; teste `packages/ui/src/package-metadata.test.ts`.
- **Changeset:** não aplicável (a tarefa só altera metadados e nomes, os pacotes continuam em 0.0.0 sem lançamento anterior e a pasta `.changeset/` ainda não existe; a configuração do Changesets e a primeira versão são da DS-037, sem a qual um ficheiro de changeset seria inerte)
- **Documentação:** READMEs mínimos dos três pacotes (nome, instalação, exemplo); a versão completa é da DS-046. Sem alterações de interface, logo sem stories novas; as existentes continuam a passar no `test:a11y` (inclui tema escuro). Sem `TODO` na tarefa.
- **Lições:** `author`, `repository`, `homepage` e copyright assumem `up201905892` (derivado do `origin`); o João deve confirmar o nome próprio. O `exports["."]` do `icons` mantém a condição `source` para `src` (não publicado): reavaliar na DS-039 (tarball). `pnpm pack` não foi verificado (DS-039).

### DS-051 · Afastamentos dos overlays pelos tokens de espaçamento (Tooltip, DropdownMenu, Select) — concluída a 2026-11-05

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-05), commit 1983c2a (implementação); sem commits de código de produção depois do commit testado (2ab813e e 872d44a são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Tooltip` (omissão `'2'`) e `DropdownMenuContent` (omissão `'1'`) com `sideOffset?: SpaceStep` convertido por `readSpaceToken`; `collisionPadding` é `readSpaceToken('2')` nos três overlays; `Select` usa `readSpaceToken('1')` no `sideOffset`, sem props novas. Passar um número a `sideOffset` é erro de compilação.
- **Changeset:** não aplicável por agora (os pacotes já são públicos desde a DS-036, mas a pasta `.changeset/` e a configuração só chegam com a DS-037, `Planeado`; um ficheiro agora seria inerte). A alteração de `sideOffset` (de número para `SpaceStep`) deve constar do changelog da primeira versão, na DS-037.
- **Documentação:** JSDoc de `sideOffset` com a escala `--ds-space-*`; stories `Offset` (com `play` que mede o intervalo em browser) no Tooltip, DropdownMenu e Select, mais as `DarkTheme` existentes, cobertas pelo `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** nos testes unitários `--ds-space-2` serve de omissão e de `collisionPadding`, por isso não os distinguem; a medição real está nas stories `Offset`. Sugestão ao planeador: a mudança de tipo de `sideOffset` no Tooltip é incompatível para quem passava números; registar no changelog da DS-037.

### DS-037 · Changesets: versionamento e changelog — concluída a 2026-11-09

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-09), commits 51a7049 (implementação) e 1af600f (registo); sem commits de código de produção depois do commit testado (bc06c81 é só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `@changesets/cli` na raiz; `.changeset/config.json` (`access: public`, `baseBranch: main`, grupo `fixed` com os três pacotes `@up201905892/*`, `ignore: ["docs"]`); scripts `changeset` e `version-packages` sem nenhum script de publicação; `.changeset/README.md`; primeiro changeset `minor` (`first-release-components.md`) com os componentes entregues e a nota de quebra do `sideOffset` (DS-051); regra C6 em `packages/ui/README.md`.
- **Changeset:** não aplicável (tarefa só de infraestrutura; o `first-release-components.md` já existente faz parte da entrega, não se criou outro)
- **Documentação:** `.changeset/README.md` e secção "How to create a component" do README do `ui`. Sem alterações de interface, logo sem stories. Sem `TODO` na tarefa.
- **Lições:** o teste intermitente `a11y.test.tsx` ("fails for an img without alt") de 2026-11-06 não foi reproduzido; causa por identificar, em observação. O commit 51a7049 foi um `wip` com a suite reportada vermelha; o estado final está verde. A versão dos pacotes só muda na DS-041 (`pnpm version-packages` não foi corrido).

### DS-044 · App de exemplo: estrutura, layout e tema — concluída a 2026-11-09

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-09), commit bc714d0 (implementação); sem commits de código de produção depois do commit testado (825f172 e 71734b2 são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** workspace privado `apps/example` (Vite + React + TypeScript `strict`) que consome `@up201905892/ui` e `@up201905892/icons` por `workspace:*`; link "Skip to content", cabeçalho, `Tabs` (Overview / Tasks), alternância de tema (`data-theme`, `localStorage`, `prefers-color-scheme`) e menu de utilizador; vista Overview com `Alert`, `Skeleton`/`Spinner`, `Grid` de `Card` com `Badge` e `Accordion`; Tasks é um marcador até à DS-045; regra `no-restricted-syntax` no ESLint e Stylelint sobre `apps/example/src/**/*.css`; script `pnpm example`; 12 testes em `App.test.tsx`.
- **Changeset:** não aplicável (a app é `private: true` e não é um pacote publicado; a tarefa não altera `tokens`, `icons` nem `ui`)
- **Documentação:** a app não tem stories (previsto na tarefa); o comportamento e as notas de acessibilidade (marcos, um `h1` por vista, ordem de Tab) estão cobertos pelos testes e pela verificação manual do relatório 1. Sem `TODO` na tarefa.
- **Lições:** o `pnpm test` da app depende do `dist` do `ui` (`pnpm build` antes, como o CI). A regra do ESLint proíbe qualquer atributo `style` em `apps/example/src`, mais estrita que o critério. Os itens "Profile" e "Sign out" do menu não fazem nada (sem backend).

### DS-045 · App de exemplo: formulário e tabela de dados — concluída a 2026-11-10

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-10), commit 6fab12e (inclui a implementação c7ad0b7); sem commits de código de produção depois do commit testado (d1009c0 é só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** vista "Tasks" em `apps/example`: `DataTable` com 34 tarefas, ordenação, paginação de 10, `DropdownMenu` por linha, `Popover` de filtros por estado, `Dialog` com formulário (`Field`, `Input`, `Textarea`, `Select`, `RadioGroup`, `Checkbox`, `Switch`) para criar e editar com validação e `loading`, `Dialog` de confirmação com `Undo` via `Toast`, `Tooltip` nos botões só com ícone; `coverage.test.ts` que falha se uma exportação de `@up201905892/ui` não for usada na app; 13 testes em `Tasks.test.tsx`.
- **Changeset:** não aplicável (a app é `private: true`; a tarefa não altera `tokens`, `icons` nem `ui`)
- **Documentação:** a app não tem stories (previsto na tarefa); comportamento e acessibilidade documentados nos testes (axe, fluxo só com teclado) e na verificação visual do relatório 1 (320 e 1280 px, tema claro e escuro). Sem `TODO` na tarefa.
- **Lições:** o `pnpm test` da app depende do `dist` do `ui` (`pnpm build` antes). O diálogo do formulário não fecha ao clicar fora (decisão deliberada). A data limite aparece em ISO (sem i18n). Sem sugestões novas para o planeador.

### DS-052 · Tokens de largura de borda e de anel de focus, e Stylelint sem exceção de `1px`/`2px` — concluída a 2026-11-10

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-10), commit d00a7dc (implementação); sem commits de código de produção depois do commit testado (843a764 e e923502 são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `packages/tokens/src/primitives/border.json` com `--ds-border-width-1`, `--ds-border-width-2`, `--ds-focus-ring-width` e `--ds-focus-ring-offset`; todos os `border*` e `outline*` dos `.css` de `packages/ui/src` (e `apps/example/src/layout.css`) passam a usar os tokens, sem mudança visual; o Stylelint rejeita comprimentos literais em `border*` e `outline*`; `css-tokens.test.ts` repete a verificação em Vitest; `play` em `FocusRing` e `Tabs/Default` mede 2px em browser real.
- **Changeset:** não aplicável como ficheiro novo. Confirmado: os pacotes continuam em `0.0.0`, sem `CHANGELOG.md`, e o `first-release-components.md` (`minor`, grupo `fixed`) ainda não foi consumido, logo cobre os tokens novos; nenhum valor resolvido muda. Acrescentei-lhe uma frase a mencionar os tokens de borda e de anel de focus.
- **Documentação:** story `Borders` em `Foundations/Scales` (gerada a partir do objeto `tokens`), comentário de `stylelint.config.js` e regra C3 do README de `packages/ui` sem a exceção `1px`/`2px`. As stories existentes (incluindo `FocusRing/DarkTheme`) passam no `test:a11y`. Sem `TODO` na tarefa.
- **Lições:** a especificação dizia `Foundations/Borders`; a story ficou em `Foundations/Scales`, ao lado de `Radii` e `Shadows` (aceite pelo testador). Não houve capturas visuais nos dois temas; a cobertura é `getComputedStyle` em browser real. O aviso do programador sobre `.qa045-tmp/` no ESLint não se reproduziu no ambiente do testador. A DS-053 (também altera `Card.css`) pode avançar sem conflito.

### DS-053 · Sombras semânticas por tema e Card: elevação no tema escuro e palavras longas — concluída a 2026-11-11

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-11), commit 9de2315 (implementação); sem commits de código de produção depois do commit testado (2b34889 e bfd47c8 são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** primitivas `shadow.strong.md|lg`; tokens semânticos `shadow-raised|floating|modal` e `color-border-raised` nos dois temas (claro sem mudança visual; escuro com sombras a 0,5); `Card elevated` e os seis overlays (Tooltip, Popover, DropdownMenu, Select, Dialog, Toast) usam os tokens semânticos; `Card` e subpartes com `overflow-wrap: anywhere` e `min-width: 0`; `shadow-tokens.css.test.ts` falha com `--ds-shadow-sm|md|lg` em `packages/ui/src`.
- **Changeset:** não foi criado ficheiro novo; acrescentei um parágrafo ao `first-release-components.md` (`minor`, grupo `fixed`), ainda não consumido (pacotes em `0.0.0`), a mencionar os tokens e o `Card` (mesmo critério da DS-052)
- **Documentação:** stories `Card/LongWord`, `Card/InGrid` e `Card/DarkTheme` (com `play` em browser real) e stories `DarkTheme` dos overlays; props do `Card` inalteradas. Sem `TODO` na tarefa.
- **Lições:** `Theme.stories.tsx` em `apps/docs` ainda usa `--ds-shadow-sm` diretamente (fora de `packages/ui`, fora do critério); observação para o planeador, sem tarefa criada. Sem capturas visuais dos dois temas nem prova negativa dos `play` (registado pelo testador).

### DS-054 · `@storybook/test` nos `play` de interação das stories — concluída a 2026-11-11

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-11), commit 05286f5 (implementação); sem commits de código de produção depois do commit testado (89a0c98 e 75a5b9d são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `@storybook/test@^8.6.18` como devDependency de `packages/ui` e `apps/docs`; os `play` de interação de `Button`, `Toast`, `Tooltip`, `Popover`, `DropdownMenu`, `Select`, `Dialog`, `Table`, `Pagination` e `DataTable` usam `userEvent` e `expect`/`waitFor`/`findBy*`, sem `KeyboardEvent` despachados, `dispatchEvent` nem `.click()` (grep vazio); `Pagination/KeyboardInteraction` valida `aria-current`, focus e `aria-disabled` no limite; `apps/docs/README.md` com a secção "Interaction stories (`play`)" e a divisão com o `postVisit`.
- **Changeset:** não aplicável (só stories, `devDependencies` e documentação; nenhum código publicado de `tokens`, `icons` nem `ui` muda)
- **Documentação:** convenção dos `play` em `apps/docs/README.md`; as stories migradas já existiam, incluindo as variantes de tema escuro. Sem `TODO` na tarefa.
- **Lições:** `Dialog/KeyboardInteraction` ainda usa `last.focus()` para posicionar o focus antes de testar o wrap do Tab (preexistente, as teclas testadas são reais). `Table/SortKeyboardInteraction` tem uma asserção redundante de linhas. Só a prova negativa 1 foi repetida pelo testador; as provas 2 e 3 ficam com o registo do programador. O painel "Interactions" não foi aberto interativamente. Sem sugestões novas para o planeador.

### DS-056 · Button e IconButton: prop `focusableWhenDisabled` e Pagination a usá-la — concluída a 2026-11-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-12), commit dd8c6ce (implementação); sem commits de código de produção depois do commit testado (14bf3a8, ef5e546 e 1dbf0de são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `ButtonProps.focusableWhenDisabled` (omissão `false`, sem efeito sem `disabled`): `<button>` sem atributo `disabled`, com `aria-disabled` e `data-disabled`, clique e envio de formulário bloqueados; com `asChild` sem `tabIndex={-1}` e sem navegação; `loading` + `disabled` + a prop continua focável. `IconButton` herda a prop. `Pagination` usa `disabled` + `focusableWhenDisabled` nos botões anterior e seguinte, sem atributos nem bloqueio escritos à mão. `Button.css` inalterado.
- **Changeset:** não foi criado ficheiro novo; acrescentei um parágrafo ao `first-release-components.md` (`minor`, grupo `fixed`), ainda não consumido (pacotes em `0.0.0`), mesmo critério da DS-052 e DS-053
- **Documentação:** JSDoc de `focusableWhenDisabled` (quando usar e comportamento por omissão), stories `Button/FocusableWhenDisabled` e `IconButton/FocusableWhenDisabled`, e exemplo com a prop nas `DarkTheme` de ambos. Sem `TODO` na tarefa.
- **Lições:** o `typecheck` de `apps/example` exige o `build` do `ui` antes. O teste "sem a prop" verifica a ordem de Tab porque o jsdom não larga o `activeElement`. A página de conformidade deve refletir a prop (já prevista noutra tarefa planeada). Sem sugestões novas para o planeador.

### DS-055 · GridItem: validação de `colSpan` e limite ao número de colunas — concluída a 2026-11-12

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-12), commit b0e40b7 (implementação); sem commits de código de produção depois do commit testado (22272fb e 07ee1fe são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `GridItem` só aceita `colSpan` inteiro ≥ 1; valores inválidos (`0`, negativos, decimais, `NaN`, `Infinity`) são ignorados (sem `data-col-span` nem `--ds-grid-col-span`) com um único `console.warn` por elemento fora de produção; `Grid` partilha `columns` numérico por contexto e `colSpan` acima de `columns` é limitado a `columns` (com `minColumnWidth` ou fora de um `Grid` o valor mantém-se).
- **Changeset:** não foi criado ficheiro novo; acrescentei um parágrafo ao `first-release-components.md` (`minor`, grupo `fixed`), ainda não consumido (pacotes em `0.0.0`), mesmo critério da DS-052 a DS-056
- **Documentação:** JSDoc de `colSpan` com valores aceites e limite; story `Grid/SpanClamped` (com `play` em browser real) e `Grid/DarkTheme` existente. Sem `TODO` na tarefa.
- **Lições:** o aviso só corre em `useEffect` (SSR seguro) e deteta produção por `process.env.NODE_ENV` com `try/catch`, com `process` declarado localmente por não haver `@types/node`. Sem sugestões novas para o planeador.

### DS-057 · Palavras longas no Accordion e no Dialog (`overflow-wrap`) — concluída a 2026-11-13

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-13), commit 07b77fd (implementação); sem commits de código de produção depois do commit testado (beb1f36 e 61c8aed são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `Accordion.css` com `overflow-wrap: anywhere` no texto do gatilho (também `flex: 1 1 auto` e `min-width: 0`) e no painel, com o ícone a manter `flex-shrink: 0`; `Dialog.css` com `overflow-wrap: anywhere` no título (também `min-width: 0`), na descrição e no corpo. Sem alterações aos `.tsx` nem à API.
- **Changeset:** não foi criado ficheiro novo; acrescentei um parágrafo ao `first-release-components.md` (`minor`, grupo `fixed`), ainda não consumido, mesmo critério da DS-052 a DS-056
- **Documentação:** stories `Accordion/LongWord` e `Dialog/LongWord` (com `play` em browser real) e `DarkTheme` existentes de ambos; props inalteradas. Sem `TODO` na tarefa.
- **Lições:** prova negativa dos `play` não executada pelo testador (exigiria alterar código de produção). Sem sugestões novas para o planeador.

### DS-058 · Páginas de fundações no Storybook: sombras semânticas e larguras de borda por token — concluída a 2026-11-17

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-17), commit 8bb9445 (implementação); sem commits de código de produção depois do commit testado (e9819ad e c104676 são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** as páginas de fundações do Storybook usam a sombra semântica `--ds-shadow-raised` e as larguras `--ds-border-width-1|2` por token (sem `px` escritos à mão); `Foundations/Scales › Shadows` ganha a secção "Semantic shadows" com um painel por tema (`light` e `dark`), gerada de `themes.*.shadow`, e um parágrafo a dizer que as primitivas não se usam diretamente.
- **Changeset:** não aplicável (só stories em `apps/docs`, que é privado; nenhum pacote publicado muda)
- **Documentação:** stories `Foundations/Theme/DarkTheme` e `Foundations/Scales/Shadows` (com `play` em browser real e os dois painéis de tema). Sem `TODO` na tarefa.
- **Lições:** a prova negativa dos `play` não foi repetida pelo testador (exigiria alterar código); fica com o registo do programador. Não houve inspeção visual manual. Sem sugestões novas para o planeador.

### DS-060 · Build tree-shakeable de `@up201905892/ui` — concluída a 2026-11-20

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-20), commit 616f722 (implementação); sem commits de código de produção depois do commit testado (dae9490 e 795ce3d são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `import { Button } from '@up201905892/ui'` já não arrasta a biblioteca inteira para o bundle do consumidor (plugin esbuild `pure-component-calls`); API pública inalterada (74 exports) e `displayName` de todos os componentes preservado.
- **Changeset:** `.changeset/ds-060-tree-shakeable-build.md` (patch)
- **Documentação:** abordagem e alternativas descartadas em `02-desenvolvimento.md`; stories e props não aplicáveis (sem alteração de comportamento nem de API). Sem `TODO` na tarefa.
- **Lições:** Stack e Badge continuam a importar `@radix-ui/react-slot` por causa de `asChild` (desvio aceite pelo testador, custo 381 B e 358 B). A DS-038 já pode ser desbloqueada pelo João em `aprovacoes.md` (a DS-060 está `Concluído`). Prova negativa não repetida pelo testador.

### DS-059 · Helper de axe: causa e estabilização do teste intermitente "fails for an img without alt" — concluída a 2026-11-20

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-20), commit 895d6ac (implementação); sem commits de código de produção depois do commit testado (39f8961 e 6e38604 são só documentação)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `expectNoA11yViolations` passa a serializar as chamadas ao axe (fila de promessas), com assinatura inalterada; `a11y.test.tsx` ganha casos negativos (`image-alt`, `button-name`, `label`) e o de chamadas sobrepostas. 0 falhas em 30 execuções isoladas e 5 da suite.
- **Changeset:** não aplicável (só o helper de teste em `packages/ui/test`, que não é publicado)
- **Documentação:** causa e hipóteses (a) a (e) em `02-desenvolvimento.md` e JSDoc do helper; stories e props não aplicáveis. Sem `TODO` na tarefa.
- **Lições:** a causa do incidente de 2026-11-06 continua desconhecida; a aprovação assenta na mitigação prevista no critério, e o caso fica em observação (se voltar, registar `violations`, `incomplete` e `inapplicable` no momento da falha). Sugestão do programador, ainda sem tarefa: o helper avisar ou falhar quando o `container` ou um ascendente for `aria-hidden`, `inert` ou `display: none` (falso verde medido); fica para o planeador propor.

### DS-038 · Limite de tamanho de bundle (< 5 kB gzip por componente) — concluída a 2026-11-26

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-26), commit 70719b2 (HEAD testado; o código de produção medido e testado é 7fb6f17, que contém DS-051 a DS-057 e DS-060); sem commits de código de produção depois do commit testado (70719b2 é só documentação)
- **Iterações de desenvolvimento:** 2
- **Entregue:** `pnpm size` mede, com `size-limit`, cada um dos 70 exports de `@up201905892/ui` (limite 5 kB gzip; o maior, `DataTable`, mede 3,38 kB), `dist/styles.css` (limite 15 kB, mede 8,66 kB) e a biblioteca inteira (informativo), e falha com código 1 se um limite for ultrapassado; testes garantem que um export novo não fica sem limite e que `import { Button }` não arrasta `@radix-ui/react-dialog`.
- **Changeset:** não aplicável (tarefa de infraestrutura: só devDependencies, script `size`, configuração e testes em `packages/ui`; o código publicado não muda)
- **Documentação:** secção "Bundle size" em `packages/ui/README.md` (método, limites e entradas); stories e props não aplicáveis (sem componente novo). Sem `TODO` na tarefa.
- **Lições:** Stack e Badge continuam a incluir `@radix-ui/react-slot` por `asChild` (desvio da DS-060, aceite). O tree-shaking depende de o consumidor usar um bundler com tree-shaking; a DS-039 valida com um projeto consumidor. O passo `pnpm size` já está no `ci.yml` (pedido ao João fechado). DS-039 e DS-041 deixam de depender desta tarefa.

### DS-039 · Verificação do pacote: `pnpm pack`, publint e projeto consumidor — concluída a 2026-11-26

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-26), commit 2dbde8c (código de produção em f223b83)
- **Iterações de desenvolvimento:** 1
- **Entregue:** `pnpm verify:package` constrói, empacota os três pacotes e prova, com publint, attw e um projeto consumidor fora do workspace (ESM, CJS, tipos strict, SSR e `styles.css`), que os tarballs instalam e funcionam; os tipos CJS de `tokens` e `icons` ficaram corrigidos.
- **Changeset:** `.changeset/ds-039-cjs-types-tokens-icons.md` (patch para `@up201905892/tokens` e `@up201905892/icons`; o `ui` não muda)
- **Documentação:** stories não aplicáveis (sem componente); o comando e o guia de publicação ficam documentados na DS-041 e nos README da DS-046. Sem `TODO` na tarefa.
- **Lições:** a condição `source` do `icons` ficou só no monorepo (`publishConfig.exports` retira-a do tarball). `verify:package` precisa de rede e não está no CI (fora de âmbito). Resíduo inofensivo do testador em `/tmp/qa-ds039/`.

### DS-062 · Helper de axe: falhar quando o alvo ou um ascendente está escondido — concluída a 2026-11-26

- **Relatório de testes que aprovou:** Relatório 1 (2026-11-26), commit 2a70142 (código de produção em d015bf2); depois dele só há testes (fd97595) e documentação, sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** `expectNoA11yViolations` verifica, dentro da fila de serialização e antes do axe, se o alvo ou um ascendente está escondido (`aria-hidden="true"`, `inert`, `hidden`, `display: none`) e rejeita com mensagem que indica motivo, elemento e se é alvo ou ascendente; fim do falso verde da DS-059. Assinatura inalterada.
- **Changeset:** não aplicável (só o helper de teste em `packages/ui/test`, que não é publicado)
- **Documentação:** JSDoc do helper reescrito (verificação, quatro motivos e o que fazer); stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** o testador acrescentou 4 casos (`inert`, `hidden` e `display: none` no alvo; `display: none` por folha de estilo) e repetiu a prova negativa (12 falhas em 19 sem a verificação). Nenhuma violação real nova encontrada. Sem sugestões novas para o planeador.

### DS-042 · Página "Getting started" no Storybook — concluída a 2026-12-15

- **Relatório de testes que aprovou:** Relatório 4 (2026-12-15), commit 424e254; depois dele só há documentação do fluxo (e216215, 4de6386), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 3 (reprovada nos relatórios 2 e 3 por contraste dos comentários dos blocos de código e das ligações)
- **Entregue:** `apps/docs/src/getting-started.mdx` é a página inicial do Storybook (em inglês, primeira por `storySort`): instalação com pnpm, npm e yarn, estilos, primeiro `Button` renderizado, tema escuro, ícones, TypeScript e ligações; exemplos em `apps/docs/src/snippets/` verificados pelo `typecheck`. `apps/docs/.storybook/docs.css` garante contraste mínimo de 4,5:1 nos comentários dos blocos de código e nas ligações (sublinhadas), com tokens.
- **Changeset:** não aplicável (só `apps/docs`, que é privado e está em `ignore` no Changesets; nenhum pacote publicado muda)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (página MDX, sem componente). Sem `TODO` na tarefa (os únicos `TODO` em `apps/docs/src` são expressões de testes que proíbem conteúdo provisório).
- **Lições:** o `pnpm test:a11y` não cobre páginas só de docs, por isso o axe sobre a página inteira tem de ser feito em browser. A ligação para "Accessibility/Conformance" fica para a DS-061 (já `Planeado`). Anotado pelo testador, fora de âmbito: os botões "Copy" dos blocos de código não mostram contorno de focus. Sem sugestões novas para o planeador além desta nota.

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA) — concluída a 2026-12-15

- **Relatório de testes que aprovou:** Relatório 5 (2026-12-15), commit da36756; depois dele só há documentação do fluxo (2ee6275, 648a1e8), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 2 (reprovada no relatório 4: as tabelas da página de conformidade não renderizavam como `<table>` por falta de `remark-gfm`)
- **Entregue:** página "Accessibility/Conformance" (`apps/docs/src/accessibility.mdx`) com uma linha por export (26 linhas, 6 colunas) e tabelas com região de scroll focável e navegável por teclado a 320px; testes de teclado em falta, `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` (32/40/48px e alvos de 24px); verificação de movimento; revisão visual do DataTable (a) a (d) e teclado manual de Select, Dialog, DropdownMenu, Popover, Tooltip e DataTable, nos dois temas, sem defeitos.
- **Changeset:** `.changeset/ds-040-sort-button-target.md` (patch para `@up201905892/ui`: o botão de ordenação do cabeçalho de `Table` tem pelo menos 24px de altura); a segunda iteração só toca em `apps/docs` (privado) e não precisa de changeset.
- **Documentação:** a própria tarefa é documentação (página de conformidade com ARIA, padrão do APG, teclas, WCAG, verificação, exceções e limitações conhecidas); stories e props não aplicáveis (sem componente novo). Sem `TODO` na tarefa (os únicos em `apps/docs/src` são expressões de testes).
- **Lições:** a prova negativa das alturas não foi repetida pelo testador (exigiria alterar código de produção); fica com o registo do programador, aceite sem falha. O `pnpm test:a11y` corre stories isoladas e não cobre páginas `docs`. Sugestões para o planeador (relatório 5, notas do testador):
  1. `Getting started` a 320px: axe `scrollable-region-focusable` (6 nós) nos blocos de código `<Source>` do Storybook; tarefa possível para tornar focáveis (ou evitar o scroll dos) blocos de código das páginas de docs, se o João quiser reflow nas páginas de docs (o critério da DS-040 cobre as stories e a página de conformidade). Anterior a esta tarefa.
  2. Páginas `docs` de componentes (`Button`, `Table`, `DataTable`, `Icons`): scroll horizontal a 320px e violações axe do chrome do Storybook (`aria-allowed-attr`, `button-name`, `nested-interactive` nos controlos `ArgTypes`) que o `pnpm test:a11y` não cobre; tarefa possível para auditar as páginas `docs`, se o João quiser.
  3. Melhoria menor: `aria-label="Table"` genérico na região de scroll da página de conformidade (só há uma tabela real).
  Relacionado: a DS-061 (já `Planeado`) passa a poder ser desenvolvida, com a DS-042 e a DS-040 `Concluído`.

### DS-041 · Preparação da versão 1.0.0 e guia de publicação manual — concluída a 2026-12-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-16), commit ec53184; depois dele só há documentação do fluxo (188fe43, 3e396b8), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** versão 1.0.0 nos três pacotes (`@up201905892/tokens`, `icons`, `ui`) via changeset `major` e `pnpm version-packages`, com `CHANGELOG.md` gerado em cada um; `docs/publishing.md` (em inglês) com os nove passos manuais do João, recomendação de publicar só depois da fase Documentação e secção "Releasing later versions"; teste `packages/ui/src/release-version.test.ts` (versão única e primeira entrada do changelog).
- **Changeset:** não aplicável como novo ficheiro: a própria tarefa consumiu o changeset `major` (versão 1.0.0) com `version-packages`; não restam changesets pendentes
- **Documentação:** o guia de publicação é o entregável; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** `pnpm changeset status` sai com código 1 enquanto o `develop` não for fundido no `main` (compara com `main`); deve passar a 0 depois do merge. Nada foi publicado nem enviado (push); os passos 4 a 6 do guia são do João. Sugestões para o planeador (notas do testador): (1) os `CHANGELOG.md` de `tokens` e `icons` repetem o texto "First release" que descreve também os componentes (cosmético, vem do changeset único); (2) o passo 2 do guia usa `git checkout main`, que é para o João e não para os agentes.

### DS-043 · Guias de temas e de personalização de estilos — concluída a 2026-12-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-16), commit 16b3d0f; depois dele só há documentação do fluxo (0b46ba3, ab641db), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** páginas "Guides/Theming" (`theming.mdx`) e "Guides/Styling" (`styling.mdx`) com snippets verificados pelo typecheck e Stylelint em `apps/docs/src/snippets/guides/`, exemplos renderizados (alternância de tema, tema "forest", tema numa secção, `TeamCard`), ligações a partir de "Getting started" e entre si; `guides.test.ts` e `guides.stories.tsx` (claro e escuro; 0 violações axe e contraste AA).
- **Changeset:** não aplicável (só `apps/docs`, pacote privado; nenhum pacote publicado alterado)
- **Documentação:** a própria tarefa é documentação; stories e props de componente não aplicáveis. Sem `TODO` na tarefa (o único em `guides.test.ts` é uma expressão de teste).
- **Lições:** duas "Decisões para o João" do programador ficam por decidir (política de API pública; alteração a `stylelint.config.js` e ao script `lint`). Ao recarregar a story `Theme toggle` o `play` volta a alternar, pelo que a persistência só se vê nos testes unitários.

### DS-046 · README do repositório e dos pacotes — concluída a 2026-12-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-16), commit 0c7cead; depois dele só há o teste acrescentado pelo testador (85115a9, `readme-content.test.ts`) e documentação do fluxo, sem alterações de código de produção
- **Iterações de desenvolvimento:** 1
- **Entregue:** `README.md` da raiz reescrito em inglês (conteúdo, instalação e exemplo, pacotes, componentes por fase, comandos, "Accessibility", "How this project is built", "License", "Credits"); o README anterior foi preservado em `docs/workflow-kit.md`; READMEs de `ui`, `tokens` e `icons` com instalação, utilização, API/documentação e licença; testes `readme.test.ts` e `readme-content.test.ts` (30 testes).
- **Changeset:** `.changeset/ds-046-readmes.md` (patch para `@up201905892/ui`, `tokens` e `icons`: READMEs novos nos tarballs; o programador não o criou, acrescentado pelo finalizador)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** sem ligações para npm nem Storybook publicado (decisão do programador, a rever pelo João). Sugestão para o planeador: quando a DS-047 estiver `Concluído`, trocar as referências a `pnpm storybook` nos READMEs dos pacotes pela ligação para o Storybook publicado.

### DS-047 · Storybook no GitHub Pages: build estático e proposta de workflow — concluída a 2026-12-16

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-16), commit 22e0720; depois dele só há registos de fluxo (87acb38, 5604431), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** `pnpm build:pages`, `pnpm preview:pages` e `pnpm test:pages` (scripts em `apps/docs/scripts/`, caminhos relativos, `.nojekyll`, nome do repositório lido de `repository`); `docs/github-pages.md` com o workflow proposto `pages.yml`, passos do João e URL esperado; secção "Documentation" no `README.md` e `homepage` dos três pacotes; `pages.test.ts` (27 testes).
- **Changeset:** `.changeset/ds-047-homepage.md` (patch para `@up201905892/ui`, `tokens` e `icons`: campo `homepage`)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** o João tem de copiar o workflow para `.github/workflows/pages.yml` e ativar o Pages (origem "GitHub Actions"); a ligação do README só funciona depois disso. Sugestão para o planeador: com a DS-047 `Concluído`, trocar nos READMEs dos pacotes as referências a `pnpm storybook` pela ligação publicada. `PAGES_SERVE_ROOT` fica no script de produção só para a prova negativa.

### DS-048 · App de exemplo no GitHub Pages (subpasta `example/`) — concluída a 2026-12-17

- **Relatório de testes que aprovou:** Relatório 2 (2026-12-17), commit febf881; depois dele só há registos de fluxo (9f12488, 9a3793d), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 2 (o relatório 1 reprovou a ligação "Live example" de "Getting started", corrigida com uma âncora `target="_top"`)
- **Entregue:** `base: './'` em `apps/example/vite.config.ts`; `copy-example.mjs` (Node puro) chamado por `pnpm build:pages`, que passa a incluir a app em `storybook-static/example/`; `pnpm test:pages` cobre a app (Overview, Tasks, tema, sem 404); ligação "Live example" no `README.md`, em "Getting started" e secção "Example app" em `docs/github-pages.md`; testes em `pages.test.ts` (177 casos em docs).
- **Changeset:** não aplicável (só `apps/docs`, `apps/example`, README e documentação; nenhum pacote publicado alterado)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** o `pages.yml` da DS-047, se já copiado pelo João, não precisa de mudanças (o artefacto passa a incluir `example/`). `pnpm test:a11y` apaga `example/` de `storybook-static`; voltar a correr `pnpm build:pages`. Sugestão para o planeador (já registada pelo programador): `test-pages.mjs` clicar em "Live example" a partir de "Getting started"; hoje só o teste estático protege a ligação.

### DS-049 · Referência técnica e apresentação do projeto (versão inicial) — concluída a 2026-12-17

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-17), commit 34e39e4; depois dele só há registos de fluxo (5c63af4, 6c0c4fe), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** `docs/technical-reference.md` (379 ficheiros, 801 referências `path:line`, todas verificadas) e `docs/project-overview.md` (apresentação para não técnicos, 25 componentes do MVP mais DataTable e VisuallyHidden, todos `Ready`), ambos em inglês.
- **Changeset:** não aplicável (só documentação em `docs/`; nenhum pacote publicado alterado)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** a regra de manutenção dos dois documentos ainda não está em `.claude/agents/finalizador.md` (fora de âmbito da tarefa; pedido ao João no registo diário). Até ser acrescentada, os documentos não são atualizados ao fechar tarefas e desatualizam-se (os números de linha mudam a cada alteração de código).

### DS-061 · "Getting started": ligação para "Accessibility/Conformance" — concluída a 2026-12-18

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-18), commit c9fd742; depois dele só há registos de fluxo (819ff97, b11db3c), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** entrada "Accessibility conformance" na secção "Next steps" de `apps/docs/src/getting-started.mdx`, apontando para `?path=/docs/accessibility-conformance--docs`; o teste condicional de `getting-started.test.ts` passou a "links to the accessibility conformance page" (ficheiro, `Meta title`, id derivado e destino da ligação). Verificado em browser (clique e Enter, nos dois temas).
- **Changeset:** não aplicável (só `apps/docs`, que é privado)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (página MDX, sem componente). Sem `TODO` na tarefa (o único em `getting-started.test.ts` é uma expressão de teste).
- **Lições:** o registo do programador não tem o hash (modo autónomo); o testador usou o fornecido pelo orquestrador. Sem sugestões novas para o planeador.

### DS-063 · READMEs dos pacotes: ligações para o Storybook publicado — concluída a 2026-12-25

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-25), commit f2b0711; depois dele só há o registo de fluxo f980676, sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** os READMEs de `ui`, `tokens` e `icons` deixam de mandar correr `pnpm storybook` e de citar caminhos do repositório; passam a ligar para o Storybook publicado (Getting started, Accessibility conformance, páginas de fundações, galeria de ícones); `readme-content.test.ts` exige o URL base do Pages e proíbe `pnpm storybook`, `localhost`, `apps/` e `.mdx`; `pages.test.ts` confirma os ids das ligações no `index.json`.
- **Changeset:** `.changeset/ds-063-readme-links.md` (`patch` para ui, tokens e icons; o README publicado muda)
- **Documentação:** a própria tarefa é documentação; stories e props não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** as ligações só abrem depois de o GitHub Pages estar ativo; a primeira publicação manual (DS-041) deve acontecer depois disso. `pnpm lint` falha por `packages/tokens/src/tokens.test.ts` (Prettier, commit externo, fora do âmbito); convém corrigir antes de o CI correr.

### DS-064 · Páginas MDX do Storybook a 320px: blocos de código focáveis, focus visível nos botões "Copy", nomes próprios das regiões de tabela e `pnpm test:a11y:docs` — concluída a 2026-12-25

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-25), commit ad5fef8; depois dele só há o registo de fluxo 5d76d3a, sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** as quatro páginas MDX do Storybook passam no axe (WCAG 2.1 AA) a 320px e 1280px (blocos de código com quebra de linha, anel de focus nos botões "Copy" com os tokens de focus, regiões de tabela com nome próprio) e `pnpm test:a11y:docs` verifica-o, com páginas lidas do `index.json`.
- **Changeset:** não aplicável (só `apps/docs`, que é privado, e a raiz)
- **Documentação:** `apps/docs/README.md` documenta o comando; stories não aplicáveis (páginas MDX, sem componente; sem tema escuro nas páginas de docs, fora de âmbito). Sem `TODO` na tarefa.
- **Lições:** `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier, commit externo). Sugestões do testador para o planeador: (1) `test:a11y:docs` deve falhar com regiões de tabela sem nome próprio, repetidas ou chamadas "Table" (hoje a derivação do nome no DOM não tem cobertura automática); (2) o anel do botão "Copy" fica cortado nos lados direito e inferior pelo `overflow` do bloco; (3) "Components table" é genérico, um `h2` ou nome explícito mais específico seria melhor (alteração ao MDX).

### DS-065 · Páginas `docs` dos componentes (autodocs) a 320px e 1280px: auditoria axe e reflow — concluída a 2026-12-28

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-28), commit 5926f17; depois dele só há o registo de fluxo 5730854, sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** as 32 páginas `docs` do Storybook (componentes e ícones) passam no axe (WCAG 2.1 AA) a 320px e 1280px, sem scroll horizontal da página: tabela de props só de leitura (`ArgTypes`) numa região "Props" focável, exemplos de JSDoc em bloco de código, stories com tema próprio em caixa e Select fechado em modo docs; `pnpm test:a11y:docs` cobre todas as páginas lidas do `index.json`.
- **Changeset:** não aplicável (só `apps/docs`, privado, e uma story em `packages/ui`, fora de `dist`; nenhum componente, `.css` ou API mudou)
- **Documentação:** `apps/docs/README.md` atualizado; stories não aplicáveis (a tarefa é sobre as páginas de docs; sem exceções, logo sem secção "Known limitations"). Sem `TODO` na tarefa.
- **Lições:** `pnpm lint` falha só por `packages/tokens/src/tokens.test.ts` (Prettier, externo). Sugestões para o planeador: (1) tema escuro nas páginas `docs` (hoje a página é branca e as stories embebidas escuras dão `color-contrast` em Button e DataTable); (2) cercar o `@example` do JSDoc em `packages/ui` e retirar `fenceJsxExamples`; (3) `.ds-dialog__body` com scroll não é focável em viewports pequenos; (4) itens de menu realçados só por fundo e o indicador de "Show code" (cerca de 2,9:1) abaixo de 3:1.

### DS-067 · `pnpm test:pages`: seguir a ligação "Live example" a partir de "Getting started" — concluída a 2026-12-28

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-28), commit 0c2676c; depois dele só há o registo de fluxo 9e01db4, sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** `pnpm test:pages` ganha o passo 5: clica (e repete com focus + Enter) na ligação "Live example" de "Getting started", exige que a janela de topo chegue a `<base>example/` com o h1 "Overview" e confirma com `page.reload()`; cada condição falhada gera a sua mensagem com o URL obtido. O servidor `preview-pages.mjs` passa a responder `301` para pastas sem `/` final (query preservada), como o GitHub Pages. Prova negativa feita pelo programador e pelo testador.
- **Changeset:** não aplicável (só `apps/docs`, privado)
- **Documentação:** comentário de cabeçalho de `test-pages.mjs` atualizado; stories não aplicáveis (script de verificação, sem componente). `docs/github-pages.md` já descreve `pnpm test:pages` em termos gerais e alterá-lo estava fora de âmbito. Sem `TODO` na tarefa.
- **Lições:** correr `pnpm build:pages` antes de `pnpm test:pages` (`test:a11y` apaga `example/` de `storybook-static`). `pnpm lint` continua a falhar só por `packages/tokens/src/tokens.test.ts` (Prettier, externo; sugestão ao planeador já registada). A variante `PAGES_SERVE_ROOT=1` não foi testada por restrição de permissões do testador.

### DS-068 · `pnpm check:reference`: verificação automática da referência técnica (cobertura, `path:line` e estrutura) — concluída a 2026-12-29

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-29), commit 7ff8edc; depois dele só há registo de fluxo (c027ebd, 12549d6), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** `pnpm check:reference` verifica `docs/technical-reference.md` (cobertura de ficheiros, referências `path:line` com sugestão da linha certa, estrutura das secções), com funções puras testadas (21 casos) e o documento corrigido (389 ficheiros, 852 referências, 0 problemas).
- **Changeset:** não aplicável (só infraestrutura e documentação; nenhum pacote publicado muda)
- **Documentação:** introdução de `docs/technical-reference.md` menciona o comando; stories não aplicáveis (script de verificação, sem componente). Sem `TODO` na tarefa.
- **Lições:** o comando ainda não está na regra do `finalizador` nem no `ci.yml` (decisão do João, já pedida pelo programador); sem isso o documento volta a desatualizar-se. `pnpm lint` continua a falhar só por `packages/tokens/src/tokens.test.ts` (Prettier, externo). Sugestão ao planeador: verificar a coluna Tasks contra `git log --follow`.

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote — concluída a 2026-12-29

- **Relatório de testes que aprovou:** Relatório 3 (2026-12-29), commit bd889f4; depois dele só há registo de fluxo (d811161, 571ab03), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 3
- **Entregue:** a entrada 1.0.0 ("First release") de `packages/tokens/CHANGELOG.md` descreve só os tokens e a de `packages/icons/CHANGELOG.md` só os ícones; `packages/ui/CHANGELOG.md`, versões e hashes ficam iguais. Os tarballs de `tokens` e `icons` passam a incluir `CHANGELOG.md` (`files`), `verify:package` exige-o, e `apps/docs/src/changelogs.test.ts` (7 casos) impede o regresso do texto de componentes.
- **Changeset:** não aplicável (a tarefa corrige o texto de changelogs já gerados; o critério 5 proíbe um changeset novo; `changeset status` igual)
- **Documentação:** `docs/technical-reference.md` atualizado (linhas de `verify-package.mjs` e descrição de `checkTarball`); stories não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** acrescentar linhas a `scripts/verify-package.mjs` desloca as referências `path:line`; correr `pnpm check:reference` antes de passar a `Pronto para teste`. `pnpm lint` continua a falhar só por `packages/tokens/src/tokens.test.ts` (Prettier, externo; sugestão ao planeador já registada). Notas 2 e 3 do relatório 1 (texto "Stylelint rejects…" em `tokens` e "Major Changes" genérico) continuam por decidir.

### DS-069 · Referência técnica: descrições próprias dos seletores CSS — concluída a 2026-12-30

- **Relatório de testes que aprovou:** Relatório 1 (2026-12-30), commit 54c45de; depois dele só há registo de fluxo (5fb3cd0, 4ac0daf), sem alterações em `packages/*/src`
- **Iterações de desenvolvimento:** 1
- **Entregue:** as 126 entradas de classes CSS de `docs/technical-reference.md` têm descrição própria (parte do componente e estados lidos dos seletores); `scripts/check-reference.mjs` ganha a verificação (d), que falha com descrição vazia ou igual a `CSS class selector.`, coberta por 4 casos novos em `apps/docs/src/check-reference.test.ts`.
- **Changeset:** não aplicável (só documentação e script; nenhum pacote publicado muda)
- **Documentação:** `docs/technical-reference.md` atualizado; stories não aplicáveis (sem componente). Sem `TODO` na tarefa.
- **Lições:** `pnpm lint` continua a falhar só por `packages/tokens/src/tokens.test.ts` (Prettier, externo; sugestão ao planeador já registada). Nota 2 do relatório: as listas de estados de `.ds-grid` e `.ds-stack` são longas e pouco legíveis.

## Marcos

- Fundações concluídas — 2026-10-13 (DS-001 a DS-009)
- Formulários concluídos — 2026-10-16 (DS-010 a DS-018)
- Overlays e feedback concluídos — 2026-10-23 (DS-019 a DS-027)
- Layout e dados concluídos — 2026-10-28 (DS-028 a DS-035; as tarefas de seguimento DS-053, DS-055 e DS-057 continuam como Proposta, tal como nas fases anteriores)

- Fundações: com a DS-062 todas as tarefas da fase estão `Concluído`; o marco já tinha sido registado a 2026-10-13 (DS-001 a DS-009), por isso não há marco novo.

- Publicação concluída — 2026-12-16 (DS-036 a DS-041 e DS-060; a publicação efetiva no npm continua a ser um passo manual do João, descrito em `docs/publishing.md`)

- Documentação concluída — 2026-12-18 (DS-042 a DS-049 e DS-061; as tarefas de seguimento DS-063 a DS-065 e DS-067 a DS-069 continuam como Proposta, tal como nas fases anteriores)

- Documentação: com a DS-068 o marco já estava registado a 2026-12-18; a DS-069 continua `Planeado`, por isso não há marco novo.

- Publicação: com a DS-066 todas as tarefas da fase estão `Concluído`; o marco já tinha sido registado a 2026-12-16 (DS-036 a DS-041 e DS-060), por isso não há marco novo.

- Documentação: com a DS-069 o marco já estava registado a 2026-12-18; não há marco novo.

<!-- O finalizador regista aqui quando uma fase do MVP fica toda Concluído (ex.: "Fundações concluídas — 2026-10-30"). -->
