# 01 · Planeamento

Fonte da verdade do projeto: todas as tarefas existem aqui. Só o `planeador` cria ou altera especificações; os outros agentes só atualizam a coluna **Estado** da tabela e o **Histórico** da tarefa.

Estados: `Proposta` → `Planeado` → `Em desenvolvimento` → `Pronto para teste` → `Em teste` → `Aprovado` → `Concluído` (desvios: `Reprovado` → `Em desenvolvimento`; `Proposta` → `Rejeitada`).

## Tabela-índice

| ID | Tarefa | Fase do MVP | Prioridade | Depende de | Estado |
| --- | --- | --- | --- | --- | --- |
| DS-001 | Monorepo pnpm, TypeScript strict, ESLint e Prettier | Fundações | Alta | — | Concluído |
| DS-002 | Vitest + Testing Library e build com tsup | Fundações | Alta | DS-001 | Concluído |
| DS-003 | Storybook 8 com addon-a11y e `pnpm test:a11y` | Fundações | Alta | DS-002 | Concluído |
| DS-004 | Tokens primitivos com Style Dictionary | Fundações | Alta | DS-002 | Concluído |
| DS-005 | Tokens semânticos e temas claro/escuro | Fundações | Alta | DS-004 | Concluído |
| DS-006 | Tema no Storybook: toggle e páginas de tokens | Fundações | Alta | DS-003, DS-005 | Concluído |
| DS-007 | CSS base, focus visível, `styles.css` agregado e Stylelint | Fundações | Alta | DS-006 | Concluído |
| DS-008 | Pacote de ícones (subconjunto do Lucide com SVGR) | Fundações | Alta | DS-003 | Concluído |
| DS-009 | Utilitários partilhados, helper de axe e teste de convenções | Fundações | Alta | DS-007 | Concluído |
| DS-010 | Button | Formulários | Alta | DS-009 | Concluído |
| DS-011 | IconButton | Formulários | Alta | DS-008, DS-010 | Concluído |
| DS-012 | Field (label, descrição e mensagem de erro) | Formulários | Alta | DS-009 | Concluído |
| DS-013 | Input | Formulários | Alta | DS-010, DS-012 | Concluído |
| DS-014 | Textarea | Formulários | Média | DS-013 | Concluído |
| DS-015 | Checkbox | Formulários | Alta | DS-008, DS-012 | Concluído |
| DS-016 | RadioGroup | Formulários | Média | DS-012 | Concluído |
| DS-017 | Switch | Formulários | Média | DS-012 | Concluído |
| DS-018 | Select | Formulários | Alta | DS-008, DS-013 | Concluído |
| DS-019 | Badge | Overlays e feedback | Média | DS-009 | Concluído |
| DS-020 | Spinner e Skeleton | Overlays e feedback | Média | DS-009 | Concluído |
| DS-021 | Button: estado `loading` | Overlays e feedback | Média | DS-011, DS-020 | Concluído |
| DS-022 | Alert | Overlays e feedback | Média | DS-011 | Concluído |
| DS-023 | Tooltip | Overlays e feedback | Média | DS-011 | Concluído |
| DS-024 | Popover | Overlays e feedback | Média | DS-011, DS-013 | Concluído |
| DS-025 | Dialog (Modal) | Overlays e feedback | Alta | DS-011, DS-013 | Concluído |
| DS-026 | DropdownMenu | Overlays e feedback | Alta | DS-011 | Concluído |
| DS-027 | Toast | Overlays e feedback | Média | DS-011, DS-021 | Concluído |
| DS-028 | Stack e Grid | Layout e dados | Média | DS-009 | Concluído |
| DS-029 | Card | Layout e dados | Média | DS-010 | Concluído |
| DS-030 | Tabs | Layout e dados | Média | DS-009 | Concluído |
| DS-031 | Accordion | Layout e dados | Média | DS-008, DS-009 | Concluído |
| DS-032 | Table: estrutura base | Layout e dados | Alta | DS-019 | Concluído |
| DS-033 | Table: ordenação | Layout e dados | Alta | DS-008, DS-032 | Concluído |
| DS-034 | Pagination | Layout e dados | Média | DS-011 | Concluído |
| DS-035 | DataTable: Table com ordenação e paginação integradas | Layout e dados | Média | DS-033, DS-034 | Concluído |
| DS-036 | Metadados dos pacotes: `exports`, `sideEffects`, `files` e licença | Publicação | Alta | DS-008, DS-010 | Concluído |
| DS-037 | Changesets: versionamento e changelog | Publicação | Alta | DS-036 | Concluído |
| DS-038 | Limite de tamanho de bundle (< 5 kB gzip por componente) | Publicação | Alta | DS-036, DS-010 a DS-035, DS-051 a DS-057, DS-060 | Concluído |
| DS-039 | Verificação do pacote: `pnpm pack`, publint e projeto consumidor | Publicação | Alta | DS-037, DS-038 | Concluído |
| DS-040 | Auditoria final de acessibilidade (WCAG 2.1 AA) | Publicação | Alta | DS-010 a DS-035, DS-051 a DS-057 | Concluído |
| DS-041 | Preparação da versão 1.0.0 e guia de publicação manual | Publicação | Alta | DS-039, DS-040 | Concluído |
| DS-042 | Página "Getting started" no Storybook | Documentação | Alta | DS-036 | Concluído |
| DS-043 | Guias de temas e de personalização de estilos | Documentação | Média | DS-042 | Concluído |
| DS-044 | App de exemplo: estrutura, layout e tema | Documentação | Alta | DS-036, DS-010 a DS-035 | Concluído |
| DS-045 | App de exemplo: formulário e tabela de dados | Documentação | Alta | DS-044 | Concluído |
| DS-046 | README do repositório e dos pacotes | Documentação | Média | DS-039, DS-042, DS-045 | Concluído |
| DS-047 | Storybook no GitHub Pages: build estático e proposta de workflow | Documentação | Média | DS-042 | Concluído |
| DS-048 | App de exemplo no GitHub Pages (subpasta `example/`) | Documentação | Média | DS-045, DS-047 | Concluído |
| DS-049 | Referência técnica e apresentação do projeto (versão inicial) | Documentação | Média | DS-041, DS-048 | Concluído |
| DS-050 | Pacotes do workspace resolvidos a partir do código-fonte (typecheck e testes sem build prévio) | Fundações | Alta | — | Concluído |
| DS-051 | Afastamentos dos overlays pelos tokens de espaçamento (Tooltip, DropdownMenu, Select) | Overlays e feedback | Média | DS-018, DS-023, DS-024, DS-026 | Concluído |
| DS-052 | Tokens de largura de borda e de anel de focus, e Stylelint sem exceção de `1px`/`2px` | Fundações | Média | DS-007, DS-029, DS-030 | Concluído |
| DS-053 | Sombras semânticas por tema e Card: elevação no tema escuro e palavras longas | Layout e dados | Média | DS-005, DS-029, DS-052 | Concluído |
| DS-054 | `@storybook/test` nos `play` de interação das stories | Fundações | Média | DS-003, DS-033, DS-034 | Concluído |
| DS-055 | GridItem: validação de `colSpan` e limite ao número de colunas | Layout e dados | Baixa | DS-028 | Concluído |
| DS-056 | Button e IconButton: prop `focusableWhenDisabled` e Pagination a usá-la | Formulários | Média | DS-021, DS-034 | Concluído |
| DS-057 | Palavras longas no Accordion e no Dialog (`overflow-wrap`) | Layout e dados | Baixa | DS-025, DS-031 | Concluído |
| DS-058 | Páginas de fundações no Storybook: sombras semânticas e larguras de borda por token | Fundações | Baixa | DS-006, DS-052, DS-053 | Concluído |
| DS-059 | Helper de axe: causa e estabilização do teste intermitente "fails for an img without alt" | Fundações | Média | DS-009 | Concluído |
| DS-060 | Build tree-shakeable de `@up201905892/ui` | Publicação | Alta | DS-036, DS-010 a DS-035, DS-051 a DS-057 | Concluído |
| DS-061 | "Getting started": ligação para "Accessibility/Conformance" | Documentação | Média | DS-040, DS-042 | Concluído |
| DS-062 | Helper de axe: falhar quando o alvo ou um ascendente está escondido (`aria-hidden`, `inert`, `hidden`, `display: none`) | Fundações | Média | DS-059 | Concluído |
| DS-063 | READMEs dos pacotes: ligações para o Storybook publicado em vez de `pnpm storybook` | Documentação | Média | DS-046, DS-047 | Concluído |
| DS-064 | Páginas MDX do Storybook a 320px: blocos de código focáveis, focus visível nos botões "Copy", nomes próprios das regiões de tabela e `pnpm test:a11y:docs` | Documentação | Média | DS-040, DS-042, DS-043 | Concluído |
| DS-065 | Páginas `docs` dos componentes (autodocs) a 320px e 1280px: auditoria axe e reflow | Documentação | Média | DS-064 | Concluído |
| DS-066 | CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote | Publicação | Baixa | DS-041 | Concluído |
| DS-067 | `pnpm test:pages`: seguir a ligação "Live example" a partir de "Getting started" | Documentação | Média | DS-048 | Concluído |
| DS-068 | `pnpm check:reference`: verificação automática da referência técnica (cobertura, `path:line` e estrutura) | Documentação | Média | DS-049 | Concluído |
| DS-069 | Referência técnica: descrições próprias dos seletores CSS | Documentação | Baixa | DS-068 | Concluído |
| DS-070 | DialogBody: área de scroll focável por teclado quando o conteúdo transborda | Overlays e feedback | Média | DS-025, DS-057 | Proposta |
| DS-071 | Select e DropdownMenu: indicador visível (≥ 3:1) no item realçado | Overlays e feedback | Média | DS-018, DS-026 | Proposta |
| DS-072 | JSDoc `@example` em cercas de código em `packages/ui` e remoção de `fenceJsxExamples` | Documentação | Baixa | DS-065 | Proposta |
| DS-073 | Páginas `docs` do Storybook no tema escuro e focus de "Show code" ≥ 3:1 | Documentação | Média | DS-065 | Proposta |

## Decisões aplicadas

Linhas de `aprovacoes.md` já tratadas pelo planeador (evita aplicar a mesma decisão duas vezes).

| Data da decisão | Decisão | IDs | Aplicada em |
| --- | --- | --- | --- |
| 2026-10-11 | Aprovar | DS-011, DS-014, DS-015, DS-020 | 2026-10-12 |
| 2026-10-11 | Aprovar | DS-012, DS-013, DS-016 a DS-019 | 2026-10-12 |
| 2026-10-12 | Responder | DS-003 | 2026-10-12 |
| 2026-10-16 | Aprovar | DS-021 a DS-035 | 2026-10-19 |
| 2026-10-16 | Aprovar | DS-050 | 2026-10-19 |
| 2026-11-04 | Aprovar | DS-036, DS-037, DS-039, DS-041 a DS-049 | 2026-11-05 |
| 2026-11-04 | Aprovar | DS-051 a DS-057 | 2026-11-05 |
| 2026-11-04 | Alterar | DS-038, DS-040 | 2026-11-05 |
| 2026-11-13 | Aprovar | DS-038, DS-040 | 2026-11-13 |
| 2026-11-13 | Aprovar | DS-058 | 2026-11-13 |
| 2026-11-13 | Responder | DS-036 | 2026-11-13 |
| 2026-11-13 | Responder | DS-044, DS-045 | 2026-11-13 |
| 2026-11-13 | Responder | DS-035 | 2026-11-13 |
| 2026-11-13 | Responder | DS-009 | 2026-11-13 |
| 2026-11-13 | Alterar | DS-042 | 2026-11-13 |
| 2026-11-13 | Alterar | DS-047 | 2026-11-13 |
| 2026-11-20 | Aprovar | DS-060 | 2026-11-20 |
| 2026-11-20 | Alterar | DS-038 | 2026-11-20 |
| 2026-11-20 | Aprovar | DS-059, DS-061 | 2026-11-20 |
| 2026-11-20 | Responder | DS-039 | 2026-11-20 |
| 2026-11-20 | Desbloquear | DS-040, DS-042 | 2026-11-20 |
| 2026-11-26 | Desbloquear | DS-038 | 2026-11-26 |
| 2026-11-26 | Aprovar | DS-062 | 2026-11-26 |
| 2026-11-26 | Desbloquear | DS-040, DS-042 | 2026-11-26 |
| 2026-11-26 | Responder | DS-038 | 2026-11-26 |
| 2026-11-26 | Responder | DS-040 | 2026-11-26 |
| 2026-11-26 | Responder | DS-039 | 2026-11-26 |
| 2026-12-14 | Desbloquear | DS-040, DS-042 | 2026-12-15 |
| 2026-12-14 | Responder | DS-041, DS-043, DS-046 a DS-049, DS-061 | 2026-12-15 |
| 2026-12-25 | Aprovar | DS-063 a DS-069 | 2026-12-25 |

## Decisões técnicas

Decisões do João que condicionam as especificações. Não são linhas de `aprovacoes.md`; ficam aqui para que qualquer agente (ou leitor) saiba porque é que as tarefas estão escritas assim.

| Data | Origem | Tema | Decisão |
| --- | --- | --- | --- |
| 2026-10-09 | conversa | Primitivos de comportamento | **Radix UI**, um pacote `@radix-ui/react-*` por primitivo. Componentes simples (Button, Input, Badge, Stack, etc.) não usam Radix, exceto `@radix-ui/react-slot` para `asChild`. |
| 2026-10-09 | conversa | Estilos | **CSS simples + CSS variables**. Um `.css` por componente, classes com prefixo `ds-` (ex.: `ds-button`), variantes/tamanhos/estados por atributos `data-*`, sem valores escritos à mão (só tokens). O pacote `ui` publica um `styles.css` agregado; zero runtime de CSS-in-JS. |
| 2026-10-09 | conversa | Tokens | **Style Dictionary** (JSON → CSS variables + exportação TypeScript). Temas claro e escuro via `[data-theme]`, com fallback para `prefers-color-scheme`. |
| 2026-10-09 | conversa | Ícones | **Subconjunto do Lucide** (20–30 SVG, licença ISC, com atribuição), convertidos em componentes React com SVGR em `packages/icons`, com API própria (`size`, `title`, `aria-hidden` por omissão). |
| 2026-10-09 | conversa | Língua | **Inglês** no código, nos textos por omissão dos componentes (sempre substituíveis por prop), no Storybook, nos README (títulos de secção incluídos), nos nomes de exemplo em testes e stories nas mensagens de commit e nos documentos em `docs/` fora de `docs/workflow/` (ex.: `docs/publishing.md`, `docs/github-pages.md`). **Português** em tudo o que está em `docs/workflow/`. |
| 2026-10-09 | conversa | Licença | **MIT** para os três pacotes publicados e para o repositório. |
| 2026-10-09 | conversa | Scope npm | **`@up201905892`**. Os pacotes publicados são `@up201905892/ui`, `@up201905892/icons` e `@up201905892/tokens`. Até à DS-036 os pacotes mantêm os nomes internos `@ds/*` e `"private": true`; a DS-036 faz a mudança de nome. |
| 2026-10-09 | conversa | Storybook online | O Storybook é publicado no **GitHub Pages**. Os agentes preparam o build e propõem o workflow (DS-047); o ficheiro em `.github/` é acrescentado pelo João. |

Decisões ainda pendentes: nenhuma.

### Critérios comuns

Para não repetir o mesmo texto em todas as tarefas, cada tarefa refere estes critérios pelo código. Valem como critérios de aceitação da tarefa que os cita.

**Gerais (todas as tarefas):**

- **G1 · Verificações verdes.** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:a11y` e `pnpm build` saem com código 0. Um script que ainda não foi criado (os scripts nascem nas tarefas DS-001 a DS-003) conta como "não aplicável" nessa tarefa, não como falha.
- **G2 · Dependências controladas.** A tarefa só acrescenta as dependências que a especificação nomeia; `pnpm-lock.yaml` fica atualizado e commitado, e `pnpm install --frozen-lockfile` passa.
- **G3 · Commits.** Conventional Commits com o ID da tarefa e mensagem em inglês (ex.: `feat(ui): DS-010 Button with variants and sizes`). Nenhum ficheiro do João é alterado (`CLAUDE.md`, `.claude/`, `.github/`, `docs/workflow/aprovacoes.md`).

**Componentes (tarefas que criam ou alteram um componente em `packages/ui`):**

- **C1 · Estrutura.** Pasta `packages/ui/src/<Componente>/` com `<Componente>.tsx`, `<Componente>.test.tsx`, `<Componente>.stories.tsx`, `<Componente>.css` e `index.ts`; o componente e os seus tipos de props são exportados em `packages/ui/src/index.ts`; o `.css` entra no `styles.css` agregado. O teste de convenções (DS-009) passa.
- **C2 · API base.** `forwardRef` para o elemento DOM raiz, `displayName` definido, `className` do consumidor acrescentada à classe base (nunca a substitui) e as restantes props nativas passam para o elemento raiz.
- **C3 · Estilos.** O `.css` usa só classes `ds-*` e `var(--ds-*)`; variantes, tamanhos e estados são atributos `data-*`; não há cores, espaçamentos, raios nem sombras escritos à mão (o Stylelint da DS-007 passa); não há estilos inline nem CSS-in-JS.
- **C4 · Acessibilidade.** Teste unitário com axe sem violações; todas as stories passam `pnpm test:a11y`, incluindo a story `DarkTheme` (tema escuro); texto com contraste ≥ 4,5:1 e limites de controlos e indicador de focus ≥ 3:1 nos dois temas; focus visível com `:focus-visible` e os tokens de focus; os padrões de teclado seguem o WAI-ARIA Authoring Practices Guide (APG).
- **C5 · Stories.** Uma story por variante e estado listados na tarefa, mais a story `DarkTheme`, com `tags: ['autodocs']` e descrição das props via JSDoc.

## Especificações

<!--
Modelo de tarefa (copiar para cada nova tarefa):

### DS-000 · Título curto

- **Fase do MVP:** Fundações | Formulários | Overlays e feedback | Layout e dados | Publicação | Documentação
- **Prioridade:** Alta | Média | Baixa
- **Depende de:** DS-00X, DS-00Y (ou —)
- **Estimativa:** S (≤ 2h) | M (≤ 1 dia) | L (≤ 3 dias); tarefas maiores dividem-se

**Objetivo:** uma ou duas frases sobre o que fica feito e porquê.

**Critérios de aceitação:**
- [ ] critério verificável 1
- [ ] critério verificável 2

**Testes exigidos:**
- Unitários: o que testar (renderização, props, eventos)
- Acessibilidade: axe sem violações; navegação por teclado (que teclas, que resultado)
- Visual/Storybook: stories obrigatórias (variantes, estados, tema escuro)

**Fora de âmbito:** o que não faz parte desta tarefa.

**Histórico:**
- AAAA-MM-DD · planeador · criada como Proposta
-->

### DS-001 · Monorepo pnpm, TypeScript strict, ESLint e Prettier

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** —
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** criar o esqueleto do monorepo com os quatro workspaces e as verificações estáticas, para que todas as tarefas seguintes tenham onde pôr código e o CI tenha o que correr.

**Critérios de aceitação:**
- [ ] `package.json` na raiz com `"private": true`, `"packageManager": "pnpm@10.x"` (versão exata) e `"engines": { "node": ">=22" }`.
- [ ] `pnpm-workspace.yaml` declara `packages/*` e `apps/*`; existem `packages/tokens`, `packages/ui`, `packages/icons` e `apps/docs`, cada um com `package.json` (`"private": true`, nomes provisórios `@ds/tokens`, `@ds/ui`, `@ds/icons` e `docs`) e um `src/index.ts` mínimo.
- [ ] `tsconfig.base.json` na raiz com `"strict": true`, `"noUncheckedIndexedAccess": true`, `"jsx": "react-jsx"` e `"moduleResolution": "bundler"`; cada workspace tem um `tsconfig.json` que o estende.
- [ ] `pnpm typecheck` corre `tsc --noEmit` em todos os workspaces e sai com 0; um erro de tipos introduzido de propósito num pacote faz o comando sair com código ≠ 0.
- [ ] ESLint 9 em flat config (`eslint.config.js`) com `typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks` e `eslint-plugin-jsx-a11y`; Prettier com `.prettierrc` e `"endOfLine": "lf"`.
- [ ] `pnpm lint` corre `eslint .` e `prettier --check .` e sai com 0; `pnpm format` corre `prettier --write .`.
- [ ] `.prettierignore` exclui `pnpm-lock.yaml`, `dist/`, `storybook-static/`, `docs/workflow/`, `.claude/`, `.github/` e `CLAUDE.md` (os registos e os ficheiros do João não são reformatados).
- [ ] `.gitignore` cobre `node_modules/`, `dist/`, `storybook-static/`, `coverage/`, `*.tsbuildinfo`, `*.tgz` e `.DS_Store`.
- [ ] `pnpm-lock.yaml` está commitado e `pnpm install --frozen-lockfile` sai com 0 num clone limpo.
- [ ] Os scripts funcionam em Windows e em Linux (sem `rm -rf`, `cp` ou variáveis de ambiente em sintaxe de shell nos scripts do `package.json`).
- [ ] G1 (só `lint` e `typecheck` existem nesta tarefa), G2, G3.

**Testes exigidos:**
- Unitários: não aplicável (ainda não há test runner; chega na DS-002).
- Acessibilidade: não aplicável; confirmar apenas que `eslint-plugin-jsx-a11y` está ativo (um `<img>` sem `alt` num ficheiro `.tsx` temporário faz `pnpm lint` falhar; o ficheiro não é commitado).
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm install --frozen-lockfile && pnpm lint && pnpm typecheck` com código 0.

**Fora de âmbito:** Vitest e tsup (DS-002), Storybook (DS-003), qualquer componente ou token, hooks de git (husky/lint-staged), alterações ao CI.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-09 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-09 · programador · Em desenvolvimento → Pronto para teste · commit d42f1ce
- 2026-10-09 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-09 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todos os critérios verificados
- 2026-10-09 · finalizador · Aprovado → Concluído · relatório 1 aprovado (d42f1ce); tarefa de infraestrutura, changeset não aplicável

### DS-002 · Vitest + Testing Library e build com tsup

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-001
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** ter testes unitários e build a funcionar de ponta a ponta com um exemplo mínimo, para que as tarefas de componentes só tenham de escrever código e testes.

**Critérios de aceitação:**
- [ ] Vitest configurado com ambiente `jsdom`, `@testing-library/react`, `@testing-library/user-event` e `@testing-library/jest-dom` (matchers carregados num ficheiro de setup partilhado, com tipos reconhecidos pelo `tsc`).
- [ ] `pnpm test` corre o Vitest uma vez (sem modo watch) em todos os pacotes e sai com 0; `pnpm test:watch` existe para uso local.
- [ ] `react` e `react-dom` são `peerDependencies` de `packages/ui` e `packages/icons` (`^18.0.0 || ^19.0.0`) e `devDependencies` para desenvolvimento.
- [ ] `packages/ui` e `packages/icons` têm `tsup.config.ts` com formatos `esm` e `cjs`, `dts: true`, `sourcemap: true`, `clean: true` e `react`/`react-dom` externos.
- [ ] `pnpm build` corre o build de todos os pacotes por ordem topológica e sai com 0; depois do build existem `packages/ui/dist/index.js` (ESM), `packages/ui/dist/index.cjs` (CJS) e `packages/ui/dist/index.d.ts`, e o mesmo em `packages/icons/dist/`.
- [ ] `packages/ui/src/index.ts` tem uma exportação mínima (ex.: `VisuallyHidden`, um `<span>` com `forwardRef`) e existe um teste que a renderiza e usa um matcher do jest-dom, para provar que React + jsdom + Testing Library funcionam.
- [ ] `node -e "require('./packages/ui/dist/index.cjs')"` e `node --input-type=module -e "import('./packages/ui/dist/index.js')"` terminam sem erro.
- [ ] Os scripts de build de dependências necessários ao pnpm 10 (ex.: `esbuild`) estão autorizados em `onlyBuiltDependencies`, para que `pnpm install --frozen-lockfile` não deixe avisos de scripts ignorados que partam o build.
- [ ] G1 (existem `lint`, `typecheck`, `test` e `build`), G2, G3.

**Testes exigidos:**
- Unitários: um teste de renderização da exportação mínima (elemento presente no documento, `ref` encaminhada); um teste que falha de propósito faz `pnpm test` sair com código ≠ 0 (verificação temporária, não commitada).
- Acessibilidade: não aplicável nesta tarefa.
- Visual/Storybook: não aplicável (chega na DS-003).

**Fora de âmbito:** Storybook, tokens, estilos CSS, cobertura mínima de testes, campos `exports`/`files` finais do `package.json` (DS-036).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-09 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-09 · programador · Em desenvolvimento → Pronto para teste · commit b305745
- 2026-10-09 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-09 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todos os critérios verificados
- 2026-10-09 · finalizador · Aprovado → Concluído · relatório 1 aprovado (b305745); tarefa de infraestrutura, changeset não aplicável

### DS-003 · Storybook 8 com addon-a11y e `pnpm test:a11y`

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-002
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** montar a documentação viva em `apps/docs` e o teste automático de acessibilidade das stories, que passa a ser a rede de segurança de todos os componentes.

**Critérios de aceitação:**
- [ ] `apps/docs` tem Storybook 8 com `@storybook/react-vite`, `@storybook/addon-essentials` e `@storybook/addon-a11y`; o glob de stories apanha `packages/*/src/**/*.stories.tsx` e `apps/docs/src/**/*.mdx`.
- [ ] `pnpm storybook` na raiz arranca o Storybook em `http://localhost:6006` sem erros na consola do terminal.
- [ ] `pnpm build:docs` gera `apps/docs/storybook-static/` e sai com 0 (o `pnpm build` continua a construir só os pacotes).
- [ ] `pnpm test:a11y` constrói o Storybook estático, serve-o e corre o `@storybook/test-runner` com `axe-playwright` (`injectAxe` + `checkA11y` em cada story, configurado em `apps/docs/.storybook/test-runner.ts`), termina sozinho e sai com 0.
- [ ] `pnpm test:a11y` sai com código ≠ 0 quando uma story tem uma violação do axe (ver testes exigidos).
- [ ] As regras do axe correm com as tags `wcag2a`, `wcag2aa`, `wcag21a` e `wcag21aa`.
- [ ] Existe o script `pnpm test:a11y:setup` que instala o browser necessário (`playwright install chromium`), e a necessidade de o correr uma vez fica documentada em `apps/docs/README.md`.
- [ ] Existe uma story de exemplo para a exportação mínima da DS-002, com `tags: ['autodocs']`, que aparece no Storybook e passa o teste.
- [ ] G1 (todos os scripts do `CLAUDE.md` existem a partir desta tarefa), G2, G3.

**Testes exigidos:**
- Unitários: não aplicável.
- Acessibilidade: `pnpm test:a11y` passa com a story de exemplo; prova negativa: acrescentar temporariamente uma story com `<button></button>` sem nome acessível e confirmar que o comando falha e identifica a regra `button-name` (a story temporária não é commitada).
- Visual/Storybook: a story de exemplo abre com o painel "Accessibility" visível e sem violações.

**Fora de âmbito:** toggle de tema e páginas de tokens (DS-006), página "Getting started" (DS-042), publicação do Storybook online, testes de regressão visual, alterações aos workflows (se o ciclo diário precisar de um passo para instalar o Chromium, regista-se em "Decisões para o João").

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-11 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-11 · programador · Em desenvolvimento → Pronto para teste · commit 3f25ff9
- 2026-10-11 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-11 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-11 · finalizador · Aprovado → Concluído · relatório 1 aprovado (3f25ff9); infraestrutura, changeset não aplicável
- 2026-10-12 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-10-12): passo `pnpm test:a11y:setup` acrescentado ao ci.yml e ao diario.yml em 2026-10-11, antes de `pnpm test:a11y`; pedido de instalar o Chromium no CI resolvido, não repetir

### DS-004 · Tokens primitivos com Style Dictionary

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-002
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** definir os valores de base do sistema (cor, espaço, tipografia, raios, sombras) numa única fonte JSON e gerá-los como CSS variables e TypeScript.

**Critérios de aceitação:**
- [ ] Fontes em `packages/tokens/src/primitives/*.json`, no formato do Style Dictionary 4 (`value` + `type`), com um ficheiro por categoria.
- [ ] Cor: paletas `neutral`, `primary`, `success`, `warning`, `danger` e `info`, cada uma com exatamente os 10 passos `50, 100, 200, 300, 400, 500, 600, 700, 800, 900`, mais `white` e `black`.
- [ ] Espaçamento: escala de 4px expressa em `rem` (`0`, `1` = 0.25rem, `2` = 0.5rem, `3`, `4`, `5`, `6`, `8`, `10`, `12`, `16`); todos os valores são múltiplos de 4px.
- [ ] Tipografia: famílias (`sans`, `mono`, com pilha de fontes do sistema), tamanhos (`xs` a `3xl`), pesos (`regular`, `medium`, `semibold`, `bold`) e alturas de linha (`tight`, `normal`, `relaxed`).
- [ ] Raios (`none`, `sm`, `md`, `lg`, `full`), sombras (`sm`, `md`, `lg`), durações de transição (`fast`, `normal`) e camadas `z-index` (`dropdown`, `overlay`, `modal`, `toast`, `tooltip`).
- [ ] O build do pacote corre o Style Dictionary e gera `packages/tokens/dist/tokens.css` (variáveis em `:root`, todas com prefixo `--ds-`, ex.: `--ds-color-primary-500`, `--ds-space-4`) e `packages/tokens/dist/index.js` + `index.cjs` + `index.d.ts` (objeto `tokens` tipado com os mesmos nomes e valores).
- [ ] `pnpm build` constrói `tokens` antes de `ui` (o `ui` declara `@ds/tokens` como dependência `workspace:*`).
- [ ] Nenhum valor é repetido à mão fora dos JSON: o CSS e o TypeScript são sempre gerados.
- [ ] G1, G2 (dependência nova: `style-dictionary`), G3.

**Testes exigidos:**
- Unitários (Vitest, sobre o resultado do build ou os JSON): cada paleta tem os 10 passos; todos os espaçamentos são múltiplos de 4px; todas as variáveis de `tokens.css` começam por `--ds-`; o número de variáveis no CSS é igual ao número de folhas do objeto TypeScript; não há valores vazios nem referências por resolver (`{...}`).
- Acessibilidade: não aplicável (o contraste é verificado na DS-005, sobre os pares semânticos).
- Visual/Storybook: não aplicável (as páginas de tokens são da DS-006).

**Fora de âmbito:** tokens semânticos e temas (DS-005), tokens por componente, exportação para Figma/JSON de design, fontes web carregadas por ficheiro.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-11 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-11 · programador · Em desenvolvimento → Pronto para teste · commit 7598497
- 2026-10-11 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-11 · testador · Em teste → Aprovado · relatório 1 aprovado (7598497)
- 2026-10-11 · finalizador · Aprovado → Concluído · relatório 1 verificado; sem changeset (pacotes privados)

### DS-005 · Tokens semânticos e temas claro/escuro

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-004
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** dar significado aos tokens primitivos (fundo, texto, borda, destaque, estados) e resolvê-los de forma diferente em cada tema, com contraste AA garantido por teste automático.

**Critérios de aceitação:**
- [ ] Fontes em `packages/tokens/src/semantic/light.json` e `dark.json`, que só referenciam tokens primitivos (nenhum valor de cor literal).
- [ ] Existem, no mínimo: `color-bg-canvas`, `color-bg-surface`, `color-bg-subtle`, `color-bg-inverse`, `color-text-default`, `color-text-muted`, `color-text-disabled`, `color-text-on-accent`, `color-border-default`, `color-border-strong`, `color-accent-default|hover|active|subtle`, e para cada estado `success`, `warning`, `danger` e `info`: `-default`, `-subtle` e `-text`; mais `color-focus-ring` e `color-overlay`.
- [ ] O build gera `packages/tokens/dist/themes.css` com três blocos: `:root, [data-theme="light"]` (tema claro), `[data-theme="dark"]` (tema escuro) e `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }` (fallback para a preferência do sistema).
- [ ] Cada bloco de tema define também `color-scheme` (`light` ou `dark`).
- [ ] Os nomes semânticos são os mesmos nos dois temas (mesmo conjunto de variáveis) e são exportados no objeto TypeScript do pacote.
- [ ] Pares de contraste documentados em `packages/tokens/src/contrast-pairs.ts` e verificados por teste: texto sobre fundo ≥ 4,5:1; bordas de controlos (`border-strong`) e `focus-ring` sobre os fundos ≥ 3:1; nos dois temas.
- [ ] G1, G2, G3.

**Testes exigidos:**
- Unitários: os dois temas têm exatamente o mesmo conjunto de chaves; nenhuma referência por resolver; `themes.css` contém os três seletores acima.
- Acessibilidade: teste Vitest que calcula o rácio de contraste WCAG para cada par de `contrast-pairs.ts` nos dois temas e falha abaixo do limite (4,5:1 texto, 3:1 elementos não textuais); inclui, no mínimo, `text-default`, `text-muted` e os quatro `*-text` sobre `bg-canvas`, `bg-surface` e o respetivo `*-subtle`, e `text-on-accent` sobre `accent-default|hover|active`.
- Visual/Storybook: não aplicável (DS-006).

**Fora de âmbito:** toggle de tema no Storybook (DS-006), temas adicionais (alto contraste, marcas), componente `ThemeProvider` em React.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-12 · programador · Em desenvolvimento → Pronto para teste · commit 36fa7b6
- 2026-10-12 · testador · Pronto para teste → Em teste · início dos testes (commit 36fa7b6)
- 2026-10-12 · testador · Em teste → Aprovado · relatório 1; todos os critérios verificados, zero falhas
- 2026-10-12 · finalizador · Aprovado → Concluído · relatório 1 verificado; sem changeset (pacotes privados)

### DS-006 · Tema no Storybook: toggle e páginas de tokens

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-003, DS-005
- **Estimativa:** S (≤ 2h)

**Objetivo:** ver e testar qualquer story nos dois temas e documentar visualmente os tokens, fixando a convenção da story de tema escuro que todos os componentes vão seguir.

**Critérios de aceitação:**
- [ ] `apps/docs/.storybook/preview.ts` importa `tokens.css` e `themes.css` do pacote de tokens.
- [ ] A barra de ferramentas do Storybook tem um seletor "Theme" com `light` e `dark` (global `theme`); um decorator aplica o valor como `data-theme` no elemento `<html>` do iframe e o fundo da story usa `--ds-color-bg-canvas`.
- [ ] Uma story pode forçar o tema com `parameters: { theme: 'dark' }` (ou `globals` da story), e esse valor tem prioridade sobre a barra de ferramentas; assim as stories `DarkTheme` são testadas em tema escuro pelo `pnpm test:a11y`.
- [ ] A convenção fica escrita em `apps/docs/README.md`: cada componente tem uma story exportada como `DarkTheme` que mostra as variantes principais em tema escuro.
- [ ] Existem páginas de documentação em "Foundations": cores (todas as paletas e os tokens semânticos nos dois temas), espaçamento, tipografia, raios e sombras, geradas a partir do objeto `tokens` (sem listas escritas à mão).
- [ ] G1, G2, G3.

**Testes exigidos:**
- Unitários: não aplicável.
- Acessibilidade: `pnpm test:a11y` passa em todas as páginas de tokens, incluindo uma story `DarkTheme` de exemplo; prova negativa temporária: uma story com `parameters.theme = 'dark'` e texto `--ds-color-neutral-700` sobre o fundo escuro falha por `color-contrast` (não commitada).
- Visual/Storybook: stories `Colors`, `Spacing`, `Typography`, `Radii`, `Shadows` e a de exemplo em `DarkTheme`; mudar o seletor de tema altera o fundo e o texto sem recarregar a página.

**Fora de âmbito:** componente `ThemeProvider`/`useTheme` para as aplicações consumidoras (o guia de temas é da DS-043), persistência do tema, tema "system" no seletor.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-12 · programador · Em desenvolvimento → Pronto para teste · commit 5ffc6f1
- 2026-10-12 · testador · Pronto para teste → Em teste · início dos testes (commit 5ffc6f1)
- 2026-10-12 · testador · Em teste → Aprovado · relatório 1; todos os critérios verificados, zero falhas
- 2026-10-12 · finalizador · Aprovado → Concluído · relatório 1 verificado; sem changeset (apps/docs privado)

### DS-007 · CSS base, focus visível, `styles.css` agregado e Stylelint

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-006
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** fixar a arquitetura de CSS da biblioteca antes do primeiro componente: estilos base, anel de focus comum, um único `styles.css` publicado e uma regra automática que impede valores escritos à mão.

**Critérios de aceitação:**
- [ ] `packages/ui/src/styles/base.css` define o mínimo necessário sem reset global agressivo: `box-sizing: border-box` e família tipográfica aplicados apenas a elementos `[class^="ds-"], [class*=" ds-"]`.
- [ ] `packages/ui/src/styles/focus.css` define o anel de focus comum com `:focus-visible` (`outline` de 2px com `--ds-color-focus-ring` e `outline-offset`), reutilizável pelos componentes, e nunca remove o `outline` sem alternativa.
- [ ] `packages/ui/src/styles/motion.css` reduz transições e animações a zero dentro de `@media (prefers-reduced-motion: reduce)` para elementos `ds-*`.
- [ ] `packages/ui/src/styles.css` é a entrada que importa, por esta ordem, tokens, temas, base, focus, motion e depois o `.css` de cada componente.
- [ ] `pnpm build` gera `packages/ui/dist/styles.css` como ficheiro único, sem `@import` por resolver, que inclui as variáveis dos tokens e dos temas; os ficheiros `.tsx` não importam `.css` (o consumidor importa `styles.css` uma vez).
- [ ] O Storybook carrega `packages/ui/src/styles.css` no `preview.ts` (substitui as importações diretas da DS-006).
- [ ] Stylelint configurado e incluído em `pnpm lint`: em `packages/ui/src/**/*.css` proíbe cores literais (hex, `rgb()`, `hsl()`, nomes), unidades `px`/`rem`/`em` em `margin`, `padding`, `gap`, `border-radius`, `font-size` e `box-shadow` (obriga a `var(--ds-*)`), e classes que não comecem por `ds-`. Exceções permitidas e documentadas: `0`, `1px`/`2px` em `border`/`outline`, `currentColor`, `transparent`, `inherit`, percentagens.
- [ ] Um ficheiro CSS temporário com `color: #ff0000` ou `.button {}` faz `pnpm lint` falhar (não commitado).
- [ ] G1, G2 (dependências novas: `stylelint` e configuração base), G3.

**Testes exigidos:**
- Unitários: teste Vitest sobre `dist/styles.css` (ou sobre o resultado do passo de build): contém `--ds-color-bg-canvas`, `[data-theme="dark"]` e `:focus-visible`, e não contém `@import`.
- Acessibilidade: story `FocusRing` com um botão e uma ligação nativos com a classe de focus; com Tab o anel fica visível nos dois temas; `pnpm test:a11y` passa.
- Visual/Storybook: stories `FocusRing` e `FocusRing/DarkTheme`.

**Fora de âmbito:** estilos de qualquer componente, reset global opcional (`reset.css`), ficheiros CSS por componente publicados em separado, CSS Modules, PostCSS com plugins de transformação.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-12 · programador · Em desenvolvimento → Pronto para teste · commit fdb215a
- 2026-10-12 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-12 · testador · Em teste → Aprovado · relatório 1, commit fdb215a, zero falhas
- 2026-10-12 · finalizador · Aprovado → Concluído · relatório 1 verificado; sem changeset (pacote ui privado)

### DS-008 · Pacote de ícones (subconjunto do Lucide com SVGR)

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-003
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** disponibilizar em `packages/icons` os ícones de que os componentes precisam, como componentes React acessíveis por omissão e com uma API própria e estável.

**Critérios de aceitação:**
- [ ] Os SVG vêm do pacote `lucide-static` (devDependency com versão exata) e ficam copiados em `packages/icons/svg/`; a lista é: `check`, `x`, `minus`, `plus`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `chevrons-up-down`, `arrow-up`, `arrow-down`, `arrow-up-down`, `info`, `circle-check`, `circle-alert`, `triangle-alert`, `circle-x`, `search`, `ellipsis`, `eye`, `eye-off`, `sun`, `moon`, `loader-circle`, `external-link`, `menu`, `trash-2`, `pencil`, `settings`, `user` (30 ícones).
- [ ] `pnpm --filter @ds/icons generate` converte os SVG com SVGR em componentes `packages/icons/src/generated/<Nome>Icon.tsx` (ex.: `CheckIcon`, `ChevronDownIcon`) e regenera `src/index.ts`; os ficheiros gerados ficam commitados e correr o comando outra vez não produz diferenças (`git diff` vazio).
- [ ] API de cada ícone: `size?: number | string` (por omissão `"1em"`, aplicado a `width` e `height`), `title?: string`, `className`, restantes props de `<svg>`, `forwardRef<SVGSVGElement>`; `stroke="currentColor"`.
- [ ] Sem `title`: o `<svg>` tem `aria-hidden="true"` e `focusable="false"`. Com `title`: tem `role="img"`, um elemento `<title>` com esse texto, e não tem `aria-hidden`.
- [ ] Atribuição: `packages/icons/LICENSE-LUCIDE` com o texto da licença ISC do Lucide e uma secção "Credits" em `packages/icons/README.md`.
- [ ] `pnpm build` gera `packages/icons/dist` (ESM + CJS + `.d.ts`) e cada ícone é importável pelo nome (`import { CheckIcon } from '@ds/icons'`); `"sideEffects": false` no `package.json`.
- [ ] G1, G2 (dependências novas: `lucide-static`, `@svgr/core` ou `@svgr/cli` e plugins), G3.

**Testes exigidos:**
- Unitários: há um componente exportado por cada ficheiro em `svg/` (teste que compara as duas listas); `size={24}` define `width` e `height` a 24; `ref` aponta para o `<svg>`; `className` é aplicada.
- Acessibilidade: sem `title` → `aria-hidden="true"` e o ícone não aparece em `getByRole('img')`; com `title="Close"` → `getByRole('img', { name: 'Close' })` encontra-o; axe sem violações nos dois casos.
- Visual/Storybook: story `Gallery` com todos os ícones e o respetivo nome, story `Sizes` (16, 20, 24), story `WithTitle` e story `DarkTheme` (os ícones herdam a cor do texto).

**Fora de âmbito:** ícones fora da lista (acrescentam-se por tarefa nova), ícones preenchidos ou a duas cores, sprite SVG, componente `<Icon name="…">` com carregamento dinâmico.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): regra de língua, secção do README passa a "Credits" e o nome de exemplo do teste passa a 'Close'; estado mantém-se Planeado
- 2026-10-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-12 · programador · Em desenvolvimento → Pronto para teste · commit 7e74ced
- 2026-10-12 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-12 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-12 · finalizador · Aprovado → Concluído · changeset não aplicável (pacote privado)

### DS-009 · Utilitários partilhados, helper de axe e teste de convenções

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** DS-007
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** preparar as peças comuns que todos os componentes vão usar e automatizar a verificação da estrutura de pastas, para que os critérios C1 a C4 sejam testáveis sem inspeção manual.

**Critérios de aceitação:**
- [ ] `packages/ui/src/utils/cx.ts`: função `cx(...valores)` que junta nomes de classes e ignora `false`, `null`, `undefined` e strings vazias (sem dependências externas).
- [ ] `@radix-ui/react-slot` instalado em `packages/ui` e reexportado internamente em `packages/ui/src/utils/Slot.ts` para uso do `asChild`.
- [ ] `VisuallyHidden` (da DS-002) passa a seguir os critérios de componente: pasta própria, classe `ds-visually-hidden` em CSS (técnica de `clip`, sem `display: none`), suporte a `asChild`.
- [ ] `packages/ui/test/a11y.ts` exporta `expectNoA11yViolations(container)` baseado em `vitest-axe` (ou `jest-axe`), usável em qualquer `*.test.tsx`.
- [ ] O setup de testes inclui os polyfills de jsdom de que os primitivos Radix precisam: `ResizeObserver`, `Element.prototype.hasPointerCapture`/`setPointerCapture`/`releasePointerCapture`, `Element.prototype.scrollIntoView` e `window.matchMedia`.
- [ ] `packages/ui/src/conventions.test.ts` percorre as pastas de componente em `packages/ui/src/` (as que começam por maiúscula) e falha se alguma: não tiver os cinco ficheiros de C1; não estiver exportada em `src/index.ts`; não tiver o `.css` importado em `src/styles.css`; não tiver uma story exportada como `DarkTheme`.
- [ ] `packages/ui/README.md` tem uma secção "How to create a component" que resume C1 a C5 e aponta para o `VisuallyHidden` como exemplo.
- [ ] G1, G2 (dependências novas: `@radix-ui/react-slot`, `vitest-axe` ou `jest-axe`), G3; C1 a C5 para o `VisuallyHidden`.

**Testes exigidos:**
- Unitários: `cx('a', false, undefined, 'b')` devolve `'a b'`; `VisuallyHidden` renderiza o texto, aceita `className` e `ref`, e com `asChild` aplica a classe ao filho sem criar um `<span>` extra; o teste de convenções falha quando se remove temporariamente um dos cinco ficheiros (prova negativa, não commitada).
- Acessibilidade: o texto dentro de `VisuallyHidden` é encontrado por `getByText` e conta para o nome acessível de um botão só com ícone; `expectNoA11yViolations` falha para um `<img>` sem `alt` (teste do próprio helper).
- Visual/Storybook: stories `VisuallyHidden/Default` e `VisuallyHidden/DarkTheme`.

**Fora de âmbito:** gerador de componentes por linha de comando, hooks utilitários que nenhum componente ainda usa, `ThemeProvider`.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa)
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): regra de língua, secção do README passa a "How to create a component"; estado mantém-se Planeado
- 2026-10-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-13 · programador · Em desenvolvimento → Pronto para teste · commit d729d7e
- 2026-10-13 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-13 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-13 · finalizador · Aprovado → Concluído · changeset não aplicável (pacotes privados)
- 2026-11-13 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-13): propor uma tarefa para o teste intermitente "fails for an img without alt" do helper de axe (encontrar a causa e estabilizar); proposta criada como DS-059

### DS-010 · Button

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-009
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** criar o primeiro componente da biblioteca, que serve de referência de API, estilos e testes para todos os seguintes.

**Critérios de aceitação:**
- [ ] `Button` renderiza um `<button>` com `type="button"` por omissão (o consumidor pode passar `type="submit"`).
- [ ] Props: `variant: 'primary' | 'secondary' | 'ghost' | 'danger'` (omissão `primary`), `size: 'sm' | 'md' | 'lg'` (omissão `md`), `fullWidth?: boolean`, `leadingIcon?` e `trailingIcon?` (`ReactNode`), `asChild?: boolean`, `disabled`.
- [ ] `variant` e `size` aparecem no DOM como `data-variant` e `data-size`; a classe base é `ds-button`.
- [ ] Com `asChild`, o `Button` não cria um `<button>`: aplica classes, `data-*` e `ref` ao filho (ex.: `<a href>`), e não lhe passa `type`.
- [ ] `disabled` sem `asChild` usa o atributo nativo `disabled` do `<button>`: o botão não recebe focus com Tab e `onClick` não dispara.
- [ ] `disabled` com `asChild` (o filho, ex.: `<a>`, não tem `disabled` nativo): o filho recebe `aria-disabled="true"` e `tabIndex={-1}` e não recebe o atributo `disabled`; o clique é bloqueado na fase de captura (`preventDefault` + `stopPropagation`), de modo que nem o `onClick` passado ao `Button` nem o do próprio filho disparam e a navegação da ligação não acontece.
- [ ] Nos dois casos de `disabled` o elemento raiz tem `data-disabled`, e é esse o seletor usado no CSS para o estado desativado (o mesmo aspeto com e sem `asChild`).
- [ ] Estados `:hover`, `:active`, `:focus-visible` e desativado (`[data-disabled]`) estilizados para as quatro variantes.
- [ ] Alturas mínimas por tokens da escala de espaçamento (DS-004): `Button.css` declara `min-height: var(--ds-space-8)` para `data-size="sm"` (2rem = 32px), `var(--ds-space-10)` para `md` (2.5rem = 40px) e `var(--ds-space-12)` para `lg` (3rem = 48px); com o tamanho de letra de base de 16px, a altura renderizada é ≥ 32px, ≥ 40px e ≥ 48px, respetivamente.
- [ ] Os ícones passados em `leadingIcon`/`trailingIcon` ficam dentro de um `<span aria-hidden="true">` e não alteram o nome acessível.
- [ ] Com `asChild`, os ícones são renderizados dentro do filho, nos mesmos `<span aria-hidden="true">`, antes e depois do conteúdo do filho, usando `Slottable` de `@radix-ui/react-slot` (acrescentado à reexportação de `packages/ui/src/utils/Slot.ts`); não é criado nenhum elemento à volta do filho.
- [ ] As stories e os testes usam um `<svg>` de exemplo definido no próprio ficheiro: a DS-010 não depende do pacote de ícones (DS-008).
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: renderiza o texto filho; valores por omissão de `variant`/`size` nos `data-*`; cada variante e tamanho; `className` acrescentada a `ds-button`; `ref` aponta para o `<button>`; `onClick` chamado uma vez ao clicar; `asChild` com `<a href="/x">` renderiza uma ligação com a classe `ds-button` e sem atributo `type`; `type="submit"` dentro de um `<form>` submete.
- Unitários (`disabled`): sem `asChild`, o `<button>` tem o atributo `disabled` e `data-disabled`, e clicar não chama `onClick`; com `asChild` e `<a href="/x">`, a ligação tem `aria-disabled="true"`, `data-disabled` e `tabindex="-1"`, não tem o atributo `disabled`, e clicar não chama o `onClick` do `Button` nem o do `<a>`, com o evento de clique cancelado (`defaultPrevented`).
- Unitários (ícones com `asChild`): `asChild` com `<a href="/x">Docs</a>` e `leadingIcon` → o `<span aria-hidden="true">` do ícone está dentro do `<a>` e antes do texto; com `trailingIcon`, está dentro do `<a>` e depois do texto; o `<a>` é o elemento raiz (não há elemento à volta); `getByRole('link', { name: 'Docs' })` encontra a ligação (o nome acessível é só o texto).
- Acessibilidade: axe sem violações (incluindo `asChild` com ícones e `asChild` desativado); Tab foca o botão; Enter e Espaço chamam `onClick` uma vez cada; com `disabled`, Tab salta o botão e Enter/Espaço não chamam `onClick`; com `asChild` + `disabled`, Tab salta a ligação (o focus passa do elemento anterior para o seguinte); `getByRole('button', { name })` devolve o texto mesmo com ícones.
- Visual/Storybook: `Primary`, `Secondary`, `Ghost`, `Danger`, `Sizes` (com `play` que mede a altura de cada botão: ≥ 32px em `sm`, ≥ 40px em `md`, ≥ 48px em `lg`), `WithIcons`, `FullWidth`, `Disabled`, `AsLink` (`asChild` com `<a>`, com `leadingIcon` e `trailingIcon`), `AsLinkDisabled` (`asChild` + `disabled`), `DarkTheme` (as quatro variantes, o estado disabled e uma ligação com `asChild`).

**Fora de âmbito:** estado `loading` (DS-021), botão só com ícone (DS-011), grupo de botões, variante "link".

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): critério de língua removido; disabled com asChild; alturas mínimas 32/40/48px por tokens; ícones com asChild via Slottable
- 2026-10-09 · planeador · Proposta → Planeado · aprovada pelo João (conversa), após revisão
- 2026-10-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-13 · programador · Em desenvolvimento → Pronto para teste · commit dcf7d57
- 2026-10-13 · testador · Pronto para teste → Em teste · início do teste
- 2026-10-13 · testador · Em teste → Aprovado · relatório 1, zero falhas
- 2026-10-13 · finalizador · Aprovado → Concluído · JSDoc com exemplo e notas de acessibilidade; changeset não aplicável (pacote privado)

### DS-011 · IconButton

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-008, DS-010
- **Estimativa:** S (≤ 2h)

**Objetivo:** ter um botão só com ícone que nunca fica sem nome acessível, reutilizado por Alert, Dialog, Toast, Popover e Pagination.

**Critérios de aceitação:**
- [ ] `IconButton` é implementado sobre o `Button` da DS-010 (o `icon` é passado como `leadingIcon`, sem texto) e reutiliza os seus estilos e variantes (`variant`, `size`, `disabled`, `asChild`) com formato quadrado (`data-icon-only`), sem duplicar as regras de cor nem a lógica de `disabled`.
- [ ] A prop `aria-label` é obrigatória no tipo TypeScript (omiti-la é erro de compilação), exceto quando é passada `aria-labelledby`.
- [ ] A prop `icon: ReactNode` é obrigatória; o ícone é renderizado dentro de um `<span aria-hidden="true">`.
- [ ] Dimensões pelos mesmos tokens do `Button`: com `data-icon-only`, a largura e a altura são `var(--ds-space-8)` em `sm` (32×32px), `var(--ds-space-10)` em `md` (40×40px) e `var(--ds-space-12)` em `lg` (48×48px), com o tamanho de letra de base de 16px; o botão é sempre quadrado e tem a mesma altura de um `Button` do mesmo `size`.
- [ ] `disabled` sem `asChild` usa o atributo nativo `disabled`; `disabled` com `asChild` comporta-se como no `Button`: o filho recebe `aria-disabled="true"`, `data-disabled` e `tabIndex={-1}`, não recebe o atributo `disabled`, e o clique é bloqueado na fase de captura (nem o `onClick` do `IconButton` nem o do filho disparam, e a navegação não acontece).
- [ ] Com `asChild`, o `<span aria-hidden="true">` do ícone é renderizado dentro do filho (via `Slottable`, como na DS-010), e o `aria-label` é aplicado ao filho; não é criado nenhum elemento à volta do filho.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: renderiza um `<button>` com o ícone; `variant` e `size` nos `data-*`; `ref` e `className`; `onClick`; teste de tipos (`// @ts-expect-error`) que prova que falta de `aria-label` não compila.
- Unitários (`asChild`): com `<a href="/x" />` como filho, o `<a>` é o elemento raiz, tem a classe `ds-button`, `data-icon-only` e o `<span aria-hidden="true">` do ícone lá dentro, e `getByRole('link', { name: 'Settings' })` encontra-o; com `asChild` + `disabled`, a ligação tem `aria-disabled="true"`, `data-disabled` e `tabindex="-1"`, não tem o atributo `disabled`, e clicar não chama nenhum `onClick`, com o evento cancelado (`defaultPrevented`).
- Acessibilidade: axe sem violações (incluindo `asChild` e `asChild` desativado); `getByRole('button', { name: 'Close' })` encontra o botão; Tab foca; Enter e Espaço ativam; `disabled` não recebe focus; com `asChild` + `disabled`, Tab salta a ligação.
- Visual/Storybook: `Default`, `Variants`, `Sizes` (com `play` que mede cada botão: largura igual à altura, ≥ 32px em `sm`, ≥ 40px em `md`, ≥ 48px em `lg`), `Disabled`, `AsLink` (`asChild` com `<a>`), `AsLinkDisabled`, `NextToButton` (com `play`: um `IconButton` e um `Button` do mesmo `size` têm a mesma altura), `DarkTheme`.

**Fora de âmbito:** tooltip automático com o texto do `aria-label` (compõe-se com a DS-023), botão de alternância (`aria-pressed`).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): dimensões 32/40/48px pelos tokens do Button; disabled com asChild igual ao Button; ícone com asChild via Slottable; nomes de exemplo em inglês
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-13 · programador · Em desenvolvimento → Pronto para teste · commit 53148f3
- 2026-10-13 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-13 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todos os critérios verificados
- 2026-10-13 · finalizador · Aprovado → Concluído · JSDoc com exemplo e notas de acessibilidade já presentes; changeset não aplicável (pacote privado)

### DS-012 · Field (label, descrição e mensagem de erro)

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-009
- **Estimativa:** S (≤ 2h)

**Objetivo:** resolver uma vez a ligação acessível entre um controlo de formulário, a sua etiqueta, o texto de ajuda e o erro, para que Input, Textarea, Select, Checkbox, RadioGroup e Switch a reutilizem.

**Critérios de aceitação:**
- [ ] Exporta `Field`, `FieldLabel`, `FieldDescription` e `FieldError`, mais o hook `useFieldControl()` que devolve `{ id, 'aria-describedby', 'aria-invalid', 'aria-required', disabled }` para o controlo filho.
- [ ] `Field` aceita `id?` (gerado com `useId` se faltar), `invalid?`, `required?` e `disabled?`, e expõe-nos por contexto e como `data-invalid`/`data-disabled` no elemento raiz.
- [ ] `FieldLabel` renderiza um `<label>` com `htmlFor` igual ao `id` do controlo; quando `required`, mostra um indicador visual com `aria-hidden="true"` (a obrigatoriedade é comunicada pelo `aria-required` do controlo).
- [ ] `aria-describedby` do controlo inclui o `id` de `FieldDescription` quando existe e o de `FieldError` só quando `invalid` é verdadeiro.
- [ ] `FieldError` só é renderizado quando `invalid` é verdadeiro e usa o token `color-danger-text`; o erro nunca é comunicado só pela cor (inclui texto).
- [ ] Um controlo usado fora de um `Field` continua a funcionar (o hook devolve valores vazios).
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: com um `<input>` nativo ligado pelo hook: `getByLabelText('Name')` devolve o input; `aria-describedby` contém os ids certos com e sem `invalid`; `FieldError` não existe no DOM quando `invalid` é falso; `disabled` do `Field` chega ao controlo; ids diferentes para dois `Field` na mesma página.
- Acessibilidade: axe sem violações nos estados normal, inválido e desativado; clicar na etiqueta foca o controlo; `toHaveAccessibleDescription` devolve descrição + erro quando inválido.
- Visual/Storybook: `Default`, `WithDescription`, `Required`, `Invalid`, `Disabled`, `DarkTheme` (usando um `<input>` nativo até existir a DS-013).

**Fora de âmbito:** validação de formulários, integração com bibliotecas de formulários, `Fieldset`/`legend` (o agrupamento de rádios é tratado na DS-016), layout horizontal.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): nome de exemplo do teste em inglês ('Name')
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-13 · programador · Em desenvolvimento → Pronto para teste · commit 4363736
- 2026-10-13 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-13 · testador · Em teste → Aprovado · relatório 1 (03-testing.md)
- 2026-10-13 · finalizador · Aprovado → Concluído · registada em 04-concluded.md

### DS-013 · Input

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-010, DS-012
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** campo de texto de uma linha, integrado com o `Field`, com tamanhos, estado inválido e elementos decorativos à esquerda e à direita.

**Critérios de aceitação:**
- [ ] `Input` renderiza um `<input>` nativo (`type` por omissão `text`; aceita `email`, `password`, `search`, `number`, `tel`, `url`) e o `ref` aponta para esse `<input>`.
- [ ] Props: `size: 'sm' | 'md' | 'lg'` (o atributo HTML `size` é omitido do tipo), `invalid?`, `leadingAddon?` e `trailingAddon?` (`ReactNode`, ex.: ícone de pesquisa).
- [ ] Dentro de um `Field`, recebe automaticamente `id`, `aria-describedby`, `aria-invalid`, `aria-required` e `disabled`; props passadas diretamente ao `Input` têm prioridade.
- [ ] Suporta modo controlado (`value` + `onChange`) e não controlado (`defaultValue`), sem avisos do React na consola em nenhum dos dois.
- [ ] Estados estilizados: `:hover`, `:focus-visible`, `disabled`, `readOnly`, inválido (`data-invalid`, borda `color-danger-default` com contraste ≥ 3:1) e placeholder com contraste ≥ 4,5:1.
- [ ] Os addons são decorativos (`aria-hidden="true"`), ficam dentro do contorno do campo e clicar neles foca o input.
- [ ] Alturas pelos mesmos tokens do `Button` (DS-010): `Input.css` declara `min-height: var(--ds-space-8)` para `data-size="sm"` (32px), `var(--ds-space-10)` para `md` (40px) e `var(--ds-space-12)` para `lg` (48px), aplicado ao contorno do campo (o elemento que inclui os addons); com o tamanho de letra de base de 16px, a altura renderizada é ≥ 32px, ≥ 40px e ≥ 48px, e é igual à de um `Button` do mesmo `size`.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: escrever "abc" com `userEvent.type` altera o valor (não controlado) e chama `onChange` três vezes (controlado); `defaultValue`; `disabled` impede a escrita; `readOnly` não altera o valor; `size` em `data-size`; `ref.current` é um `HTMLInputElement`; `className` aplicada; dentro de `Field invalid` tem `aria-invalid="true"` e `aria-describedby` com o id do erro.
- Acessibilidade: axe sem violações (com etiqueta via `Field` e via `aria-label`); Tab foca o input; `getByLabelText` encontra-o; com `disabled`, Tab salta-o.
- Visual/Storybook: `Default`, `Sizes` (com `play` que mede a altura do campo: ≥ 32px em `sm`, ≥ 40px em `md`, ≥ 48px em `lg`), `WithButton` (um `Input` e um `Button` lado a lado em cada `size`, com `play` que confirma que têm a mesma altura), `WithField`, `WithAddons`, `Invalid`, `Disabled`, `ReadOnly`, `Password`, `DarkTheme`.

**Fora de âmbito:** máscaras de formatação, botão de limpar, alternância de visibilidade da palavra-passe, input numérico com botões de incremento.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): alturas 32/40/48px pelos tokens do Button, medidas nas stories Sizes e WithButton; DS-010 acrescentada às dependências
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-13 · programador · Em desenvolvimento → Pronto para teste · commit 97b7644
- 2026-10-13 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-13 · testador · Em teste → Aprovado · relatório 1 (03-testing.md)
- 2026-10-13 · finalizador · Aprovado → Concluído · registada em 04-concluded.md

### DS-014 · Textarea

- **Fase do MVP:** Formulários
- **Prioridade:** Média
- **Depende de:** DS-013
- **Estimativa:** S (≤ 2h)

**Objetivo:** campo de texto de várias linhas com a mesma aparência e a mesma integração com o `Field` do `Input`.

**Critérios de aceitação:**
- [ ] `Textarea` renderiza um `<textarea>` nativo; props `size: 'sm' | 'md' | 'lg'`, `invalid?`, `rows` (omissão 3) e `resize: 'none' | 'vertical' | 'both'` (omissão `vertical`, exposto como `data-resize`).
- [ ] Reutiliza os tokens e os estados visuais do `Input` (mesma borda, raio, focus, inválido, desativado) sem copiar valores literais; para cada `size`, o tamanho de letra e o padding horizontal são os do `Input`.
- [ ] Alturas: como o campo é multilinha, os 32/40/48px aplicam-se como altura **mínima** e não como altura fixa. `Textarea.css` declara `min-height: var(--ds-space-8)` para `data-size="sm"`, `var(--ds-space-10)` para `md` e `var(--ds-space-12)` para `lg`; a altura real resulta de `rows` × altura de linha + padding vertical, e nunca fica abaixo do mínimo, nem com `rows={1}` nem quando o utilizador redimensiona. Com `rows={1}`, a altura é igual à de um `Input` do mesmo `size`.
- [ ] Integra com o `Field` da mesma forma que o `Input` (id, `aria-describedby`, `aria-invalid`, `aria-required`, `disabled`).
- [ ] Suporta modo controlado e não controlado sem avisos do React.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: escrever texto com quebras de linha altera o valor; `onChange` em modo controlado; `defaultValue`; `rows` por omissão e personalizado; `data-resize`; `disabled` e `readOnly`; `ref.current` é um `HTMLTextAreaElement`; integração com `Field invalid`.
- Acessibilidade: axe sem violações; Tab foca; `getByLabelText` encontra-o; Enter insere uma nova linha (não submete o formulário).
- Visual/Storybook: `Default`, `Sizes` (com `play`: com `rows={1}`, a altura é ≥ 32px em `sm`, ≥ 40px em `md` e ≥ 48px em `lg`, e igual à de um `Input` do mesmo `size` ao lado; com `rows` por omissão, a altura é maior do que esse mínimo), `WithField`, `Invalid`, `Disabled`, `ResizeNone`, `DarkTheme`.

**Fora de âmbito:** altura automática conforme o conteúdo, contador de caracteres.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): 32/40/48px como altura mínima por tamanho (a altura real depende de rows), medida na story Sizes
- 2026-10-09 · planeador · interpretação da altura mínima confirmada pelo João (conversa)
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-15 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-15 · programador · Em desenvolvimento → Pronto para teste · commit 3ece050
- 2026-10-15 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-15 · testador · Em teste → Aprovado · relatório 1 (03-testing.md)
- 2026-10-15 · finalizador · Aprovado → Concluído · registada em 04-concluded.md

### DS-015 · Checkbox

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-008, DS-012
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** caixa de seleção acessível com três estados (marcada, desmarcada, indeterminada), baseada em `@radix-ui/react-checkbox`.

**Critérios de aceitação:**
- [ ] Usa `@radix-ui/react-checkbox`; o elemento raiz tem `role="checkbox"` e `aria-checked` com `true`, `false` ou `mixed`.
- [ ] Props: `checked?: boolean | 'indeterminate'`, `defaultChecked?`, `onCheckedChange?`, `disabled?`, `required?`, `name?`, `value?`, `size: 'sm' | 'md'`, e `children` como etiqueta opcional associada ao controlo.
- [ ] Modo controlado e não controlado; dentro de um `<form>` com `name`, o valor é incluído no `FormData` quando marcada.
- [ ] Indicador com `CheckIcon` (marcada) e `MinusIcon` (indeterminada) do pacote de ícones; estado exposto como `data-state`.
- [ ] Integra com o `Field` (id, `aria-describedby`, `aria-invalid`, `disabled`); a área clicável inclui a etiqueta e mede pelo menos 24×24px.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-checkbox`); C1 a C5.

**Testes exigidos:**
- Unitários: clicar alterna `aria-checked` (não controlado); em modo controlado `onCheckedChange` recebe o novo valor e o estado só muda quando a prop muda; `checked="indeterminate"` → `aria-checked="mixed"`; clicar na etiqueta alterna; `disabled` não alterna; valor presente no `FormData` de um formulário submetido.
- Acessibilidade: axe sem violações; Tab foca a checkbox; Espaço alterna o estado; Enter não alterna; `getByRole('checkbox', { name: 'I accept the terms' })` encontra-a; com `disabled`, Tab salta-a.
- Visual/Storybook: `Default`, `Checked`, `Indeterminate`, `Disabled`, `Sizes`, `WithField` (com descrição e erro), `Group` (lista com "Select all" em estado indeterminado), `DarkTheme`.

**Fora de âmbito:** componente `CheckboxGroup` com estado próprio, cartões selecionáveis.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): nomes de exemplo em inglês ('I accept the terms', "Select all")
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-14 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-14 · programador · Em desenvolvimento → Pronto para teste · commit 4467da0
- 2026-10-14 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-14 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-14 · finalizador · Aprovado → Concluído · DoD verificada; changeset não aplicável (@ds/ui privado)

### DS-016 · RadioGroup

- **Fase do MVP:** Formulários
- **Prioridade:** Média
- **Depende de:** DS-012
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** grupo de opções exclusivas com navegação por setas, baseado em `@radix-ui/react-radio-group` (cobre o componente "Radio" do âmbito do MVP).

**Critérios de aceitação:**
- [ ] Exporta `RadioGroup` (`role="radiogroup"`) e `Radio` (item com `role="radio"` e etiqueta via `children`).
- [ ] `RadioGroup`: `value?`, `defaultValue?`, `onValueChange?`, `name?`, `disabled?`, `required?`, `orientation: 'vertical' | 'horizontal'` (omissão `vertical`, com `aria-orientation`), e nome acessível por `aria-label` ou `aria-labelledby` (um dos dois obrigatório no tipo).
- [ ] `Radio`: `value` (obrigatório), `disabled?`, `size: 'sm' | 'md'`.
- [ ] Modo controlado e não controlado; com `name`, o valor selecionado entra no `FormData`.
- [ ] Tabindex itinerante: só um rádio do grupo está na ordem de tabulação (o selecionado, ou o primeiro ativo se nenhum estiver selecionado).
- [ ] Integra com o `Field` para descrição e erro do grupo (`aria-describedby`, `aria-invalid`).
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-radio-group`); C1 a C5.

**Testes exigidos:**
- Unitários: clicar num rádio seleciona-o e desmarca o anterior; `onValueChange` recebe o `value`; `defaultValue`; modo controlado; rádio `disabled` não é selecionável; grupo `disabled` desativa todos; valor no `FormData`.
- Acessibilidade: axe sem violações; Tab entra no grupo no rádio selecionado e o Tab seguinte sai do grupo; Seta para baixo e Seta para a direita movem o focus para o rádio seguinte e selecionam-no; Seta para cima e Seta para a esquerda fazem o inverso; as setas dão a volta do último para o primeiro; rádios desativados são saltados; Espaço seleciona o rádio focado.
- Visual/Storybook: `Default`, `Horizontal`, `WithDefaultValue`, `DisabledItem`, `DisabledGroup`, `WithField` (erro), `DarkTheme`.

**Fora de âmbito:** cartões de rádio, botões segmentados.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-15 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-15 · programador · Em desenvolvimento → Pronto para teste · commit 4aa0448
- 2026-10-15 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-15 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-15 · finalizador · Aprovado → Concluído · relatório 1 aprovado, documentação em ordem, changeset não aplicável

### DS-017 · Switch

- **Fase do MVP:** Formulários
- **Prioridade:** Média
- **Depende de:** DS-012
- **Estimativa:** S (≤ 2h)

**Objetivo:** interruptor ligado/desligado para definições com efeito imediato, baseado em `@radix-ui/react-switch`.

**Critérios de aceitação:**
- [ ] Usa `@radix-ui/react-switch`; o elemento raiz é um `<button role="switch">` com `aria-checked` `true`/`false` e `data-state`.
- [ ] Props: `checked?`, `defaultChecked?`, `onCheckedChange?`, `disabled?`, `required?`, `name?`, `value?`, `size: 'sm' | 'md'`, e `children` como etiqueta opcional associada.
- [ ] Modo controlado e não controlado; com `name`, o valor entra no `FormData` quando ligado.
- [ ] O estado ligado/desligado distingue-se pela posição do manípulo e não só pela cor (WCAG 1.4.1); pista e manípulo com contraste ≥ 3:1 face ao fundo nos dois temas.
- [ ] A transição do manípulo respeita `prefers-reduced-motion`.
- [ ] Integra com o `Field` (id, `aria-describedby`, `disabled`).
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-switch`); C1 a C5.

**Testes exigidos:**
- Unitários: clicar alterna `aria-checked`; `onCheckedChange` recebe o novo valor; modo controlado; `defaultChecked`; clicar na etiqueta alterna; `disabled` não alterna; valor no `FormData`.
- Acessibilidade: axe sem violações; Tab foca; Espaço alterna; Enter alterna; `getByRole('switch', { name: 'Notifications' })` encontra-o; com `disabled`, Tab salta-o.
- Visual/Storybook: `Default`, `Checked`, `Disabled`, `Sizes`, `WithField`, `DarkTheme`.

**Fora de âmbito:** texto "On/Off" dentro da pista, ícones no manípulo.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): nome de exemplo do teste em inglês ('Notifications')
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-16 · programador · Em desenvolvimento → Pronto para teste · commit 3fbd332
- 2026-10-16 · testador · Pronto para teste → Em teste · início da verificação
- 2026-10-16 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados
- 2026-10-16 · finalizador · Aprovado → Concluído · relatório 1 aprovado, documentação em ordem, changeset não aplicável

### DS-018 · Select

- **Fase do MVP:** Formulários
- **Prioridade:** Alta
- **Depende de:** DS-008, DS-013
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** lista de seleção única com aparência própria e teclado completo, baseada em `@radix-ui/react-select`.

**Critérios de aceitação:**
- [ ] Exporta `Select` (raiz + gatilho + lista numa API simples), `SelectItem`, `SelectGroup` e `SelectSeparator`.
- [ ] `Select`: `value?`, `defaultValue?`, `onValueChange?`, `open?`, `defaultOpen?`, `onOpenChange?`, `placeholder?`, `disabled?`, `required?`, `name?`, `size: 'sm' | 'md' | 'lg'`, `invalid?`; `ref` e `className` aplicam-se ao gatilho.
- [ ] `SelectItem`: `value` (obrigatório), `disabled?`, `children`; `SelectGroup`: `label` (obrigatório).
- [ ] O gatilho tem `role="combobox"`, `aria-expanded` e mostra o `ChevronDownIcon`; a lista tem `role="listbox"`, é renderizada num portal, usa o token `z-index-dropdown` e tem a mesma largura mínima do gatilho; o item selecionado mostra o `CheckIcon` e `aria-selected="true"`.
- [ ] Modo controlado e não controlado; com `name`, o valor entra no `FormData`.
- [ ] Integra com o `Field`: a etiqueta fica associada ao gatilho e `aria-describedby`/`aria-invalid` são aplicados.
- [ ] O gatilho tem a mesma borda, raio e estados do `Input` para cada `size`.
- [ ] Alturas do gatilho pelos mesmos tokens do `Button` e do `Input`: `Select.css` declara `min-height: var(--ds-space-8)` para `data-size="sm"` (32px), `var(--ds-space-10)` para `md` (40px) e `var(--ds-space-12)` para `lg` (48px); com o tamanho de letra de base de 16px, a altura renderizada do gatilho é ≥ 32px, ≥ 40px e ≥ 48px, e é igual à de um `Input` do mesmo `size`.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-select`); C1 a C5.

**Testes exigidos:**
- Unitários: mostra o `placeholder` sem valor; `defaultValue` mostra o texto do item; selecionar um item chama `onValueChange` e fecha a lista; modo controlado; item `disabled` não é selecionável; `disabled` no `Select` impede abrir; valor no `FormData`.
- Acessibilidade: axe sem violações com a lista fechada e aberta. Teclado (em teste unitário ou em `play` de uma story, executado pelo `pnpm test:a11y`): com o gatilho focado, Enter, Espaço, Seta para baixo e Seta para cima abrem a lista; Seta para baixo/cima movem o item ativo; Home e End vão ao primeiro e ao último; escrever uma letra salta para o item que começa por ela; Enter ou Espaço selecionam o item ativo, fecham e devolvem o focus ao gatilho; Esc fecha sem alterar o valor e devolve o focus ao gatilho; itens desativados são saltados.
- Visual/Storybook: `Default`, `WithDefaultValue`, `Sizes` (com `play` que mede a altura do gatilho: ≥ 32px em `sm`, ≥ 40px em `md`, ≥ 48px em `lg`, e igual à de um `Input` do mesmo `size` ao lado), `Groups`, `DisabledItem`, `Disabled`, `WithField` (inválido), `LongList` (30 itens com scroll), `KeyboardInteraction` (com `play`), `DarkTheme` (com a lista aberta).

**Fora de âmbito:** seleção múltipla, pesquisa/filtro dentro da lista (combobox com autocomplete), carregamento assíncrono de opções, virtualização.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): alturas do gatilho 32/40/48px pelos tokens do Button e do Input, medidas na story Sizes
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-14 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-14 · programador · Em desenvolvimento → Pronto para teste · commit 74464f5
- 2026-10-14 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-14 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-14 · finalizador · Aprovado → Concluído · verificação de entrada ok, changeset não aplicável

### DS-019 · Badge

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-009
- **Estimativa:** S (≤ 2h)

**Objetivo:** etiqueta curta para estados e contagens (ex.: "Active", "3"), usada em tabelas e cartões.

**Critérios de aceitação:**
- [ ] `Badge` renderiza um `<span>` com a classe `ds-badge`; props `variant: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'` (omissão `neutral`), `appearance: 'subtle' | 'solid'` (omissão `subtle`), `size: 'sm' | 'md'`, `asChild?`.
- [ ] `variant`, `appearance` e `size` são expostos como `data-*`.
- [ ] Texto com contraste ≥ 4,5:1 em todas as combinações de variante × aparência × tema (12 combinações por tema).
- [ ] Não tem `role` próprio: é texto estático; o significado está sempre no texto e não só na cor.
- [ ] Texto longo não parte a linha dentro do badge (`white-space: nowrap`) e não faz o badge ultrapassar o contentor (reticências a partir da largura máxima).
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: renderiza o texto; valores por omissão nos `data-*`; cada variante e aparência; `className`; `ref`; `asChild` com `<a>`.
- Acessibilidade: axe sem violações (incluindo `color-contrast`) para as 12 combinações; o texto é encontrado por `getByText`.
- Visual/Storybook: `Variants`, `Solid`, `Sizes`, `LongText`, `DarkTheme` (todas as variantes nas duas aparências).

**Fora de âmbito:** badge com ponto de notificação posicionado sobre outro elemento, badge removível (tag com botão de fechar).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): texto de exemplo em inglês ("Active")
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-16 · programador · Em desenvolvimento → Pronto para teste · commit 15b540c
- 2026-10-16 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-16 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-16 · finalizador · Aprovado → Concluído · changeset não aplicável (pacote privado), documentação e stories verificadas

### DS-020 · Spinner e Skeleton

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-009
- **Estimativa:** S (≤ 2h)

**Objetivo:** dois indicadores de carregamento: `Spinner` para ações em curso e `Skeleton` para conteúdo ainda não carregado.

**Critérios de aceitação:**
- [ ] `Spinner`: `size: 'sm' | 'md' | 'lg'`, `label?: string` (omissão `"Loading"`); renderiza um elemento com `role="status"` cujo nome acessível é o `label` (texto em `VisuallyHidden`); a parte gráfica tem `aria-hidden="true"` e usa `currentColor`.
- [ ] `Skeleton`: `variant: 'text' | 'rect' | 'circle'` (omissão `text`), `width?` e `height?` (`number | string`, aplicados por CSS custom properties `--ds-skeleton-width`/`--ds-skeleton-height`), `lines?: number` para a variante `text`; tem `aria-hidden="true"`.
- [ ] As duas animações param com `prefers-reduced-motion: reduce` (o Spinner mantém-se visível e estático; o Skeleton fica sem brilho).
- [ ] Cada componente tem a sua pasta e cumpre C1 separadamente.
- [ ] G1 a G3; C1 a C5 (para os dois).

**Testes exigidos:**
- Unitários: `Spinner` tem `role="status"` e nome por omissão; `label` personalizado; `data-size`; `Skeleton` com `lines={3}` renderiza três linhas; `width`/`height` chegam às custom properties; `ref` e `className` nos dois.
- Acessibilidade: axe sem violações; `getByRole('status', { name: 'Saving' })` encontra o Spinner; o Skeleton não aparece na árvore de acessibilidade (`aria-hidden`); nenhum dos dois recebe focus com Tab.
- Visual/Storybook: `Spinner/Sizes`, `Spinner/CustomLabel`, `Spinner/DarkTheme`, `Skeleton/Text`, `Skeleton/Rect`, `Skeleton/Circle`, `Skeleton/CardPlaceholder`, `Skeleton/DarkTheme`.

**Fora de âmbito:** barra de progresso, overlay de carregamento de página inteira, estado `loading` do Button (DS-021).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): nome de exemplo do teste em inglês ('Saving')
- 2026-10-12 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-11)
- 2026-10-20 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-20 · programador · Em desenvolvimento → Pronto para teste · commit 5374d91
- 2026-10-20 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-20 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-20 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem código de produção depois do commit testado; changeset não aplicável

### DS-021 · Button: estado `loading`

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-011, DS-020
- **Estimativa:** S (≤ 2h)

**Objetivo:** permitir que `Button` e `IconButton` mostrem que uma ação está em curso sem mudar de tamanho nem perder o focus.

**Critérios de aceitação:**
- [ ] Nova prop `loading?: boolean` em `Button` (herdada pelo `IconButton`) e `loadingLabel?: string` (omissão `"Loading"`).
- [ ] Com `loading`, o elemento raiz tem `aria-busy="true"`, `aria-disabled="true"` e `data-loading`, **não** recebe o atributo `disabled` nem `tabIndex={-1}`, e continua na ordem de Tab.
- [ ] Diferença intencional face a `disabled`: `disabled` tira o elemento da ordem de Tab (DS-010); `loading` mantém-no focável, para que quem usa teclado ou leitor de ecrã não perca o focus enquanto a ação decorre e possa continuar a partir do mesmo ponto quando ela termina. Esta diferença fica escrita no JSDoc das props `loading` e `disabled` (aparece no autodocs) e na descrição da story `Button/Loading`.
- [ ] Com `loading`, o clique é bloqueado na fase de captura (`preventDefault` + `stopPropagation`), como no `disabled` com `asChild` da DS-010: o `onClick` não dispara com rato, Enter ou Espaço, e um botão `type="submit"` não submete o formulário.
- [ ] Posição do `Spinner`: é renderizado no `<span aria-hidden="true">` do `leadingIcon`, substituindo o ícone enquanto `loading` for verdadeiro (o span é criado se não houver `leadingIcon`); no `IconButton`, substitui o `icon` no mesmo span, e o botão continua quadrado. O `trailingIcon` não muda.
- [ ] Com `asChild` + `loading`: o filho (ex.: `<a>`) continua focável, recebe `aria-disabled="true"`, `aria-busy="true"` e `data-loading`, o clique é bloqueado na fase de captura (nem o `onClick` do `Button` nem o do filho disparam, e a navegação não acontece), e o `Spinner` é renderizado dentro do filho, no mesmo span do `leadingIcon`, via `Slottable`; não é criado nenhum elemento à volta do filho.
- [ ] Nome e descrição acessíveis: o nome do botão não muda com `loading` (o `Spinner` está dentro de um span `aria-hidden`); o `loadingLabel` fica num elemento visualmente escondido dentro desse span, referenciado por `aria-describedby` do elemento raiz (acrescentado a um `aria-describedby` que o consumidor já tenha passado), de modo que a descrição acessível passa a incluir o `loadingLabel` enquanto `loading` for verdadeiro.
- [ ] O botão não anuncia o resultado da ação: o JSDoc da prop `loading` e a descrição da story `Button/Loading` dizem que o sucesso ou o erro é comunicado pelo consumidor, com um `Toast` (DS-027) ou outro feedback visível e anunciado, e não pelo botão.
- [ ] A largura do botão é igual com e sem `loading` quando há `leadingIcon`; sem `leadingIcon`, o texto mantém-se visível e o botão só cresce a largura do `Spinner` mais o espaçamento.
- [ ] Com `disabled` e `loading` em simultâneo, prevalece o comportamento de `disabled` (fora da ordem de Tab); o `Spinner` continua visível.
- [ ] G1 a G3; C1 a C5 (os testes e as stories acrescentam-se aos ficheiros existentes do `Button` e do `IconButton`).

**Testes exigidos:**
- Unitários: com `loading`, o `Spinner` está presente dentro do span do `leadingIcon` e substitui o ícone; o elemento raiz tem `aria-busy="true"`, `aria-disabled="true"` e `data-loading`, e não tem `disabled` nem `tabindex="-1"`; clicar não chama `onClick` e o evento fica cancelado (`defaultPrevented`); um botão `type="submit"` com `loading` dentro de um `<form>` não chama `onSubmit`; sem `loading`, nada muda face à DS-010 (os testes existentes continuam a passar sem alterações); `loadingLabel` personalizado; `disabled` + `loading` → atributo `disabled` presente.
- Unitários (`asChild` + `loading`): com `<a href="/x">Save</a>`, a ligação tem `aria-disabled="true"`, `aria-busy="true"` e `data-loading`, não tem `tabindex="-1"`, tem o `Spinner` dentro do `<a>` e antes do texto, e clicar não chama o `onClick` do `Button` nem o do `<a>`, com o evento cancelado.
- Unitários (`IconButton`): com `loading`, o `Spinner` substitui o ícone e o nome acessível continua a ser o `aria-label`.
- Acessibilidade: axe sem violações (incluindo `asChild` + `loading`); com `loading`, Tab ainda foca o botão; Enter e Espaço não chamam `onClick`; `getByRole('button', { name: 'Save' })` continua a encontrá-lo (o nome é exatamente "Save") e `toHaveAccessibleDescription('Loading')` passa; com `asChild` + `loading`, Tab foca a ligação e Enter não navega; comparação explícita num teste: o mesmo botão com `disabled` é saltado pelo Tab e com `loading` não é.
- Visual/Storybook: `Button/Loading` (as quatro variantes, com a nota sobre a diferença face a `disabled` na descrição), `Button/LoadingToggle` (com `play`: clicar ativa o loading, o focus mantém-se no botão e a largura não muda), `Button/AsLinkLoading` (`asChild` + `loading`), `IconButton/Loading`, e o estado loading acrescentado a `Button/DarkTheme`.

**Fora de âmbito:** texto alternativo durante o carregamento (ex.: "Saving…" a substituir o texto), barra de progresso dentro do botão, anúncio automático do fim da ação (fica a cargo do consumidor, por exemplo com um Toast).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): loading focável com aria-disabled documentado como diferença intencional face a disabled; clique bloqueado na captura; asChild + loading; posição do Spinner via Slottable; loadingLabel por aria-describedby em vez de role="status"; nomes de exemplo em inglês
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): loadingLabel por aria-describedby, bloqueio da submissão e largura sem leadingIcon confirmados; novo critério: a documentação diz que o resultado da ação é anunciado pelo Toast ou por outro feedback do consumidor, não pelo botão
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-21 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-21 · programador · Em desenvolvimento → Pronto para teste · commit f9ada3d
- 2026-10-21 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-21 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-21 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem código de produção depois do commit testado; changeset não aplicável

### DS-022 · Alert

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-011
- **Estimativa:** S (≤ 2h)

**Objetivo:** mensagem de feedback em linha (informação, sucesso, aviso, erro) com título, descrição, ícone e fecho opcional.

**Critérios de aceitação:**
- [ ] `Alert` com props `variant: 'info' | 'success' | 'warning' | 'danger'` (omissão `info`), `title?: ReactNode`, `children` (descrição), `icon?: ReactNode | false` (por omissão o ícone da variante: `InfoIcon`, `CircleCheckIcon`, `TriangleAlertIcon`, `CircleXIcon`), `onClose?`, `closeLabel?: string` (omissão `"Close"`).
- [ ] `role` por omissão: `"alert"` para `danger` e `warning`, `"status"` para `info` e `success`; o consumidor pode passar outro `role`.
- [ ] O botão de fechar (um `IconButton` com `XIcon`) só existe quando `onClose` é passado; o `Alert` não se esconde sozinho (quem controla a visibilidade é o consumidor).
- [ ] O ícone é decorativo (`aria-hidden`); a variante é comunicada por ícone + texto, não só pela cor.
- [ ] Texto e ícone com contraste AA sobre o fundo `*-subtle` de cada variante, nos dois temas.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: renderiza título e descrição; `role` certo por variante; `role` personalizado; ícone por omissão por variante; `icon={false}` remove-o; sem `onClose` não há botão; clicar no botão chama `onClose` uma vez; `closeLabel` personalizado.
- Acessibilidade: axe sem violações nas quatro variantes; `getByRole('alert')`/`getByRole('status')`; Tab foca o botão de fechar; Enter e Espaço chamam `onClose`.
- Visual/Storybook: `Info`, `Success`, `Warning`, `Danger`, `WithoutTitle`, `Dismissible`, `LongContent`, `DarkTheme` (as quatro variantes).

**Fora de âmbito:** ações dentro do alerta (botões), fecho automático por tempo (isso é o Toast, DS-027), banner de página inteira.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-21 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-21 · programador · Em desenvolvimento → Pronto para teste · commit 1d99eb1
- 2026-10-21 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-21 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-21 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem código de produção depois do commit testado; changeset não aplicável

### DS-023 · Tooltip

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-011
- **Estimativa:** S (≤ 2h)

**Objetivo:** texto de ajuda curto que aparece ao passar o rato ou ao focar um elemento, baseado em `@radix-ui/react-tooltip`.

**Critérios de aceitação:**
- [ ] Exporta `TooltipProvider` (atraso partilhado) e `Tooltip` com API simples: `content: ReactNode` (obrigatório), `children` (um único elemento gatilho), `side: 'top' | 'right' | 'bottom' | 'left'` (omissão `top`), `align?`, `delayDuration?` (omissão 400 ms), `open?`, `defaultOpen?`, `onOpenChange?`.
- [ ] O conteúdo tem `role="tooltip"`, é renderizado num portal com o token `z-index-tooltip`, e o gatilho recebe `aria-describedby` enquanto o tooltip está aberto.
- [ ] Cumpre WCAG 1.4.13: abre com hover e com focus de teclado; fecha com Esc sem mover o focus; mantém-se aberto enquanto o ponteiro está sobre o conteúdo; não fecha sozinho por tempo.
- [ ] `ref` e `className` aplicam-se ao conteúdo; largura máxima definida por token e texto longo quebra em várias linhas.
- [ ] A animação de entrada respeita `prefers-reduced-motion`.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-tooltip`); C1 a C5.

**Testes exigidos:**
- Unitários: fechado por omissão (o conteúdo não está no DOM); `defaultOpen` mostra-o; modo controlado com `open`/`onOpenChange`; `side` exposto em `data-side`.
- Acessibilidade: axe sem violações com o tooltip aberto; focar o gatilho com Tab abre o tooltip e o gatilho passa a ter descrição acessível igual ao `content`; Esc fecha e o focus continua no gatilho; Tab para fora fecha; hover abre depois do atraso (com timers falsos ou em `play`).
- Visual/Storybook: `Default`, `Sides`, `OnIconButton`, `LongContent`, `KeyboardInteraction` (com `play`), `DarkTheme` (com `defaultOpen`).

**Fora de âmbito:** conteúdo interativo dentro do tooltip (usar Popover, DS-024), tooltip em elementos desativados, seta personalizável.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-22 · programador · Planeado → Em desenvolvimento · início
- 2026-10-22 · programador · Em desenvolvimento → Pronto para teste · commit 76a9b0a
- 2026-10-22 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-22 · testador · Em teste → Aprovado · relatório 1 aprovado, sem falhas
- 2026-10-22 · finalizador · Aprovado → Concluído · relatório 1 aprovado; changeset não aplicável (pacote privado)

### DS-024 · Popover

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-011, DS-013
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** painel flutuante não modal, ancorado a um gatilho, para conteúdo interativo (filtros, formulários curtos), baseado em `@radix-ui/react-popover`.

**Critérios de aceitação:**
- [ ] Exporta `Popover`, `PopoverTrigger` (com `asChild`), `PopoverContent` e `PopoverClose`.
- [ ] `Popover`: `open?`, `defaultOpen?`, `onOpenChange?`; `PopoverContent`: `side` (omissão `bottom`), `align` (omissão `center`), `sideOffset` por token, `showClose?: boolean` com `closeLabel?` (omissão `"Close"`), `ref` e `className`.
- [ ] O gatilho tem `aria-haspopup="dialog"`, `aria-expanded` e `aria-controls`; o conteúdo tem `role="dialog"`, é renderizado num portal com o token `z-index-dropdown` e exige nome acessível (`aria-label` ou `aria-labelledby`).
- [ ] Ao abrir, o focus passa para o conteúdo; ao fechar (Esc, clique fora, `PopoverClose`), o focus volta ao gatilho.
- [ ] O conteúdo reposiciona-se quando não cabe no lado pedido (comportamento de colisão do Radix ativo) e não ultrapassa a largura do viewport.
- [ ] Gatilho desativado: com `<PopoverTrigger asChild>` à volta de um `Button disabled` (ou `IconButton disabled`), o popover não abre com clique, Enter nem Espaço, `onOpenChange` não é chamado, e o gatilho não recebe focus com Tab.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-popover`); C1 a C5.

**Testes exigidos:**
- Unitários: fechado por omissão; clicar no gatilho abre e volta a fechar; `defaultOpen`; modo controlado; `onOpenChange` chamado com `true`/`false`; clicar fora fecha; `PopoverClose` fecha; `showClose` renderiza o botão com o `closeLabel`; com um `Button disabled` como gatilho, clicar não abre o popover e `onOpenChange` não é chamado.
- Acessibilidade: axe sem violações com o popover aberto; Enter e Espaço no gatilho abrem; o focus fica dentro do conteúdo depois de abrir; Tab percorre os elementos focáveis do conteúdo; Esc fecha e devolve o focus ao gatilho; `aria-expanded` alterna entre `false` e `true`; com o gatilho desativado, Tab salta-o (o focus passa do elemento anterior para o seguinte) e o conteúdo nunca aparece no DOM.
- Visual/Storybook: `Default`, `Placement` (lados e alinhamentos), `WithForm` (Input + Button), `WithCloseButton`, `Controlled`, `DisabledTrigger`, `KeyboardInteraction` (com `play`), `DarkTheme` (aberto).

**Fora de âmbito:** popover modal com bloqueio de fundo (usar Dialog), seta decorativa, abertura por hover.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): gatilho com Button disabled não abre o popover nem recebe focus, com critério, testes e story DisabledTrigger
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-22 · programador · Planeado → Em desenvolvimento · início
- 2026-10-22 · programador · Em desenvolvimento → Pronto para teste · commit a09a0ff
- 2026-10-22 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-22 · testador · Em teste → Reprovado · relatório 1: sideOffset em pixéis (não por token) e clique fora não devolve o focus ao gatilho
- 2026-10-22 · programador · Reprovado → Em desenvolvimento · correção das duas falhas do relatório 1
- 2026-10-22 · programador · Em desenvolvimento → Pronto para teste · commit d2ca4f9
- 2026-10-22 · testador · Pronto para teste → Em teste · início do relatório 2
- 2026-10-22 · testador · Em teste → Aprovado · relatório 2 aprovado, as duas falhas do relatório 1 corrigidas, sem falhas novas
- 2026-10-22 · finalizador · Aprovado → Concluído · relatório 2 aprovado (d2ca4f9); changeset não aplicável (@ds/ui privado)

### DS-025 · Dialog (Modal)

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Alta
- **Depende de:** DS-011, DS-013
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** janela modal acessível com focus preso, baseada em `@radix-ui/react-dialog` (cobre "Modal/Dialog" do âmbito do MVP).

**Critérios de aceitação:**
- [ ] Exporta `Dialog`, `DialogTrigger` (com `asChild`), `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter` e `DialogClose`.
- [ ] `Dialog`: `open?`, `defaultOpen?`, `onOpenChange?`; `DialogContent`: `size: 'sm' | 'md' | 'lg'`, `closeLabel?` (omissão `"Close"`), `hideClose?`, `closeOnOverlayClick?` (omissão `true`), `ref` e `className`.
- [ ] O conteúdo tem `role="dialog"`, `aria-modal="true"`, `aria-labelledby` a apontar para o `DialogTitle` e `aria-describedby` para o `DialogDescription` quando existe; `DialogTitle` é obrigatório (em desenvolvimento, a falta dele gera o aviso do Radix na consola).
- [ ] Renderizado num portal com overlay (`color-overlay`) e token `z-index-modal`; enquanto está aberto, o scroll da página fica bloqueado e o conteúdo por trás fica inacessível a leitores de ecrã.
- [ ] Ao abrir, o focus vai para o primeiro elemento focável do diálogo; ao fechar, volta ao gatilho.
- [ ] Em ecrãs estreitos ocupa a largura disponível com margem definida por token; conteúdo longo faz scroll dentro do `DialogBody`, com cabeçalho e rodapé sempre visíveis.
- [ ] Animações de entrada e saída respeitam `prefers-reduced-motion`.
- [ ] Gatilho desativado: com `<DialogTrigger asChild>` à volta de um `Button disabled` (ou `IconButton disabled`), o diálogo não abre com clique, Enter nem Espaço, `onOpenChange` não é chamado, e o gatilho não recebe focus com Tab.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-dialog`); C1 a C5.

**Testes exigidos:**
- Unitários: fechado por omissão; clicar no gatilho abre; `defaultOpen`; modo controlado; `onOpenChange(false)` ao clicar no botão de fechar, em `DialogClose` e no overlay; com `closeOnOverlayClick={false}` o clique no overlay não fecha; `hideClose` remove o botão; `size` em `data-size`; com um `Button disabled` como gatilho, clicar não abre o diálogo e `onOpenChange` não é chamado.
- Acessibilidade: axe sem violações com o diálogo aberto; `getByRole('dialog', { name: <título> })`; ao abrir, o focus está dentro do diálogo; Tab no último elemento focável volta ao primeiro e Shift+Tab no primeiro vai para o último (focus preso); Esc fecha; depois de fechar, o gatilho tem o focus; com o gatilho desativado, Tab salta-o (o focus passa do elemento anterior para o seguinte) e não existe nenhum elemento com `role="dialog"`. A verificação do focus preso é feita também numa story com `play`, em browser real.
- Visual/Storybook: `Default`, `Sizes`, `WithForm`, `LongContent` (scroll interno), `Confirmation` (ação destrutiva com `Button variant="danger"`), `NoOverlayClose`, `DisabledTrigger`, `KeyboardInteraction` (com `play`), `DarkTheme` (aberto).

**Fora de âmbito:** `AlertDialog` separado (confirmação que não fecha com Esc/overlay), painel lateral (drawer), diálogos empilhados, ecrã inteiro.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): gatilho com Button disabled não abre o diálogo nem recebe focus, com critério, testes e story DisabledTrigger
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-19 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-19 · programador · Em desenvolvimento → Pronto para teste · commit e1c2909
- 2026-10-19 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-19 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todos os critérios verificados
- 2026-10-19 · finalizador · Aprovado → Concluído · definição de concluído verificada; changeset não aplicável (pacote privado)

### DS-026 · DropdownMenu

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Alta
- **Depende de:** DS-011
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** menu de ações aberto por um botão, com navegação completa por teclado, baseado em `@radix-ui/react-dropdown-menu`.

**Critérios de aceitação:**
- [ ] Exporta `DropdownMenu`, `DropdownMenuTrigger` (com `asChild`), `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuGroup` e `DropdownMenuSeparator`.
- [ ] `DropdownMenu`: `open?`, `defaultOpen?`, `onOpenChange?`; `DropdownMenuContent`: `side` (omissão `bottom`), `align` (omissão `start`), `ref`, `className`; `DropdownMenuItem`: `onSelect?`, `disabled?`, `variant: 'default' | 'danger'`, `leadingIcon?`.
- [ ] O gatilho tem `aria-haspopup="menu"` e `aria-expanded`; o conteúdo tem `role="menu"` e os itens `role="menuitem"`; renderizado num portal com o token `z-index-dropdown`.
- [ ] O item ativo é realçado por `data-highlighted` (o focus real está no item, não é simulado só por hover).
- [ ] Selecionar um item chama `onSelect`, fecha o menu e devolve o focus ao gatilho; itens desativados têm `aria-disabled="true"` e não chamam `onSelect`.
- [ ] O item `variant="danger"` distingue-se por cor com contraste AA e a distinção não depende só da cor quando tem ícone.
- [ ] Gatilho desativado: com `<DropdownMenuTrigger asChild>` à volta de um `Button disabled` (ou `IconButton disabled`), o menu não abre com clique, Enter, Espaço nem Seta para baixo, `onOpenChange` não é chamado, e o gatilho não recebe focus com Tab.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-dropdown-menu`); C1 a C5.

**Testes exigidos:**
- Unitários: fechado por omissão; abre ao clicar no gatilho; `onSelect` chamado ao clicar num item e o menu fecha; item `disabled` não chama `onSelect`; modo controlado; clicar fora fecha; `DropdownMenuLabel` e `DropdownMenuSeparator` renderizam com os papéis certos (`separator`); com um `Button disabled` como gatilho, clicar não abre o menu e `onOpenChange` não é chamado.
- Acessibilidade: axe sem violações com o menu aberto. Teclado (unitário ou `play`): no gatilho, Enter, Espaço e Seta para baixo abrem o menu com o primeiro item focado; Seta para baixo/cima movem o focus entre itens e saltam os desativados; Home e End vão ao primeiro e ao último; escrever uma letra foca o item que começa por ela; Enter e Espaço ativam o item focado e fecham; Esc fecha e devolve o focus ao gatilho; Tab fecha o menu; com o gatilho desativado, Tab salta-o (o focus passa do elemento anterior para o seguinte) e não existe nenhum elemento com `role="menu"`.
- Visual/Storybook: `Default`, `WithIcons`, `WithGroupsAndLabels`, `DisabledItem`, `DangerItem`, `OnIconButton` (gatilho com `EllipsisIcon`), `DisabledTrigger`, `KeyboardInteraction` (com `play`), `DarkTheme` (aberto).

**Fora de âmbito:** submenus, itens de checkbox e de rádio, atalhos de teclado apresentados à direita, menu de contexto (botão direito).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): gatilho com Button disabled não abre o menu (clique, Enter, Espaço, Seta para baixo) nem recebe focus, com critério, testes e story DisabledTrigger
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-19 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-19 · programador · Em desenvolvimento → Pronto para teste · commit d1f8738
- 2026-10-19 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-19 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md
- 2026-10-19 · finalizador · Aprovado → Concluído · definição de concluído verificada; changeset não aplicável (pacote privado)

### DS-027 · Toast

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-011, DS-021
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** notificações temporárias não bloqueantes, disparadas por código, baseadas em `@radix-ui/react-toast`.

**Critérios de aceitação:**
- [ ] Exporta `ToastProvider` (inclui a região onde os toasts aparecem) e o hook `useToast()` que devolve `toast(opções)` e `dismiss(id?)`.
- [ ] `toast({ title, description?, variant?, duration?, action? })`: `variant: 'info' | 'success' | 'warning' | 'danger'` (omissão `info`), `duration` em ms (omissão 5000; `Infinity` não fecha sozinho), `action?: { label: string; onClick: () => void; altText: string }`; devolve o `id` do toast.
- [ ] `ToastProvider`: `position: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center'` (omissão `bottom-right`), `max?: number` (omissão 3; os mais antigos saem primeiro), `label?` (nome da região, omissão `"Notifications"`), `closeLabel?` (omissão `"Close"`).
- [ ] Cada toast é anunciado por leitores de ecrã sem roubar o focus: `danger` e `warning` com prioridade `assertive` (`type="foreground"` do Radix), `info` e `success` com `polite` (`type="background"`).
- [ ] A contagem do tempo pausa enquanto o ponteiro está sobre o toast ou o focus está dentro da região, e retoma ao sair (WCAG 2.2.1).
- [ ] Cada toast tem botão de fechar (`IconButton`); a região usa o token `z-index-toast`; em ecrãs estreitos os toasts ocupam a largura disponível.
- [ ] Usar `useToast` fora de um `ToastProvider` lança um erro com mensagem explícita.
- [ ] Animações de entrada/saída respeitam `prefers-reduced-motion`.
- [ ] Padrão "botão em loading → Toast com o resultado" documentado: a story `AfterLoading` mostra um `Button` que fica `loading` durante uma espera simulada e, no fim, dispara um toast de sucesso (ou de erro); a descrição da story explica que é o toast que anuncia o resultado e que o focus fica no botão (complementa a nota da DS-021).
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-toast`); C1 a C5.

**Testes exigidos:**
- Unitários (com timers falsos): `toast()` mostra título e descrição; fecha sozinho ao fim de `duration`; `duration: Infinity` não fecha; `dismiss(id)` fecha um e `dismiss()` fecha todos; com `max={3}`, o quarto toast remove o mais antigo; clicar na ação chama `onClick` e fecha; o botão de fechar fecha; erro fora do provider; variante em `data-variant`.
- Acessibilidade: axe sem violações com um toast visível; a região tem o nome do `label`; abrir um toast não altera `document.activeElement`; F8 move o focus para a região; com o focus num toast, Tab chega à ação e ao botão de fechar e Esc fecha esse toast; o temporizador pausa com o focus na região (o toast continua presente depois de `duration`).
- Visual/Storybook: `Default` (botão que dispara um toast), `Variants`, `WithAction`, `Persistent`, `Stacked` (vários seguidos), `Positions`, `AfterLoading` (com `play`: clicar no botão põe-no em `loading`; quando a espera termina, o toast de sucesso aparece, o botão deixa de ter `aria-busy` e `document.activeElement` continua a ser o botão), `DarkTheme` (com um toast de cada variante aberto).

**Fora de âmbito:** toasts de promessa na API do `toast()` (ex.: `toast.promise`, com o próprio toast a passar de loading a sucesso/erro), barra de progresso do tempo restante, API imperativa fora do React (`toast()` global sem hook).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): story AfterLoading com o padrão "botão em loading → Toast com o resultado"; DS-021 acrescentada às dependências
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-23 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-23 · programador · Em desenvolvimento → Pronto para teste · commit 93c3cbb
- 2026-10-23 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-23 · testador · Em teste → Reprovado · relatório 1 em 03-testing.md (falha de contraste axe na story DarkTheme)
- 2026-10-23 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 1
- 2026-10-23 · programador · Em desenvolvimento → Pronto para teste · commit 0679d4b
- 2026-10-23 · testador · Pronto para teste → Em teste · início do relatório 2
- 2026-10-23 · testador · Em teste → Aprovado · relatório 2 em 03-testing.md (test:a11y estável em 5 execuções)
- 2026-10-23 · finalizador · Aprovado → Concluído · registo em 04-concluded.md; changeset não aplicável (`@ds/ui` privado)

### DS-028 · Stack e Grid

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-009
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** dois primitivos de layout que aplicam o espaçamento dos tokens, para que as aplicações não precisem de escrever CSS de margens e grelhas.

**Critérios de aceitação:**
- [ ] `Stack` (flexbox): `direction: 'vertical' | 'horizontal'` (omissão `vertical`), `gap` (chave da escala de espaçamento: `0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16`, omissão `4`), `align: 'start' | 'center' | 'end' | 'stretch' | 'baseline'`, `justify: 'start' | 'center' | 'end' | 'between'`, `wrap?: boolean`, `asChild?`.
- [ ] `Grid` (CSS grid): `columns: 1 | 2 | 3 | 4 | 6 | 12` ou `minColumnWidth: string` (grelha responsiva com `auto-fit` + `minmax`, sem media queries), `gap` (mesma escala), `asChild?`; `GridItem` com `colSpan?: number`.
- [ ] O `gap` é resolvido sempre para `var(--ds-space-*)`; o tipo TypeScript só aceita chaves da escala (um valor como `gap={7}` não compila).
- [ ] As props são expostas como `data-*` ou como CSS custom properties locais (ex.: `--ds-grid-columns`); os valores passados em `minColumnWidth` são a única exceção permitida a "só tokens" e ficam documentados.
- [ ] Renderizam `<div>` por omissão e não têm `role`; com `asChild` aplicam-se a elementos semânticos (`<ul>`, `<section>`, `<nav>`).
- [ ] Cada componente tem a sua pasta e cumpre C1 separadamente.
- [ ] G1 a G3; C1 a C5 (para os dois).

**Testes exigidos:**
- Unitários: valores por omissão; cada prop refletida no `data-*` ou na custom property correspondente; `asChild` com `<ul>` mantém os `<li>` como filhos diretos; `GridItem colSpan={2}`; `className` e `ref`; teste de tipos com `// @ts-expect-error` para um `gap` fora da escala.
- Acessibilidade: axe sem violações; a ordem do DOM é igual à ordem visual (não se usa `order` nem `row-reverse`); nenhum dos dois é focável.
- Visual/Storybook: `Stack/Vertical`, `Stack/Horizontal`, `Stack/Gaps`, `Stack/AlignAndJustify`, `Stack/Wrap`, `Stack/DarkTheme`, `Grid/Columns`, `Grid/Responsive` (`minColumnWidth`), `Grid/Spans`, `Grid/DarkTheme`.

**Fora de âmbito:** props responsivas por breakpoint (ex.: `columns={{ sm: 1, md: 3 }}`), `Box` com props de estilo, `Container`, `Divider`.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-23 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-23 · programador · Em desenvolvimento → Pronto para teste · commit 03a4aa4
- 2026-10-23 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-10-23 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md
- 2026-10-23 · finalizador · Aprovado → Concluído · changeset não aplicável (@ds/ui privado)

### DS-029 · Card

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-010
- **Estimativa:** S (≤ 2h)

**Objetivo:** contentor de superfície para agrupar conteúdo relacionado, com cabeçalho, corpo e rodapé opcionais.

**Critérios de aceitação:**
- [ ] Exporta `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardBody` e `CardFooter`.
- [ ] `Card`: `variant: 'outlined' | 'elevated'` (omissão `outlined`), `padding: 'none' | 'sm' | 'md' | 'lg'` (omissão `md`), `asChild?` (ex.: `<article>`, `<section>`, `<li>`).
- [ ] `CardTitle` aceita `as: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'` (omissão `h3`), para o consumidor manter a hierarquia de títulos da página.
- [ ] Usa `color-bg-surface`, `color-border-default`, raio e sombra dos tokens; a borda da variante `outlined` é visível nos dois temas.
- [ ] O `Card` não é interativo por si (sem `role`, sem `tabIndex`); um cartão clicável constrói-se com `asChild` sobre um `<a>` e fica com focus visível.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: renderiza as subpartes; valores por omissão nos `data-*`; `CardTitle as="h2"` gera um `<h2>`; `asChild` com `<article>`; `className` e `ref` em cada subparte.
- Acessibilidade: axe sem violações; `getByRole('heading', { level: 3 })` encontra o título por omissão; na story `AsLink`, Tab foca o cartão e Enter segue a ligação.
- Visual/Storybook: `Outlined`, `Elevated`, `Paddings`, `WithHeaderAndFooter` (com `Button` no rodapé), `AsLink`, `InGrid` (três cartões num `Grid`, se a DS-028 já estiver concluída; caso contrário num contentor flex da própria story), `DarkTheme`.

**Fora de âmbito:** cartão com imagem de capa, cartão selecionável, cartão colapsável.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-26 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-26 · programador · Em desenvolvimento → Pronto para teste · commit 829c873
- 2026-10-26 · testador · Pronto para teste → Em teste · início do teste
- 2026-10-26 · testador · Em teste → Aprovado · relatório 1, zero falhas
- 2026-10-26 · finalizador · Aprovado → Concluído · changeset não aplicável (@ds/ui privado)

### DS-030 · Tabs

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-009
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** separadores para alternar entre painéis de conteúdo, com o padrão de teclado do APG, baseados em `@radix-ui/react-tabs`.

**Critérios de aceitação:**
- [ ] Exporta `Tabs`, `TabsList`, `TabsTrigger` e `TabsContent`.
- [ ] `Tabs`: `value?`, `defaultValue?`, `onValueChange?`, `orientation: 'horizontal' | 'vertical'` (omissão `horizontal`), `activationMode: 'automatic' | 'manual'` (omissão `automatic`); `TabsTrigger`: `value` (obrigatório), `disabled?`; `TabsContent`: `value` (obrigatório).
- [ ] Papéis: `tablist` (com `aria-orientation`), `tab` (com `aria-selected` e `aria-controls`) e `tabpanel` (com `aria-labelledby`); `TabsList` exige `aria-label` ou `aria-labelledby` no tipo.
- [ ] Só o separador ativo está na ordem de tabulação; o painel ativo é focável (`tabIndex=0`) para que o Tab a seguir à lista chegue ao conteúdo.
- [ ] O separador ativo distingue-se por um indicador (barra) além da cor; o indicador tem contraste ≥ 3:1.
- [ ] Quando os separadores não cabem na largura, a `TabsList` faz scroll horizontal sem partir o layout.
- [ ] Modo controlado e não controlado.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-tabs`); C1 a C5.

**Testes exigidos:**
- Unitários: `defaultValue` mostra o painel certo e os outros não estão visíveis; clicar num separador muda o painel e chama `onValueChange`; modo controlado; separador `disabled` não ativa.
- Acessibilidade: axe sem violações. Teclado: Tab foca o separador ativo e o Tab seguinte vai para o painel; Seta para a direita/esquerda movem o focus para o separador seguinte/anterior, dão a volta nas pontas e (em `automatic`) ativam-no; Home e End vão ao primeiro e ao último; separadores desativados são saltados; em `orientation="vertical"` as teclas são Seta para baixo/cima; em `activationMode="manual"` as setas só movem o focus e Enter ou Espaço ativam.
- Visual/Storybook: `Default`, `Vertical`, `ManualActivation`, `DisabledTab`, `ManyTabs` (scroll), `Controlled`, `DarkTheme`.

**Fora de âmbito:** separadores que se podem fechar ou reordenar, variante "pills", carregamento preguiçoso dos painéis, sincronização com o URL.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-26 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-26 · programador · Em desenvolvimento → Pronto para teste · commit 06f72e4
- 2026-10-26 · testador · Pronto para teste → Em teste · início do teste
- 2026-10-26 · testador · Em teste → Aprovado · relatório 1, zero falhas
- 2026-10-26 · finalizador · Aprovado → Concluído · relatório 1 aprovado, changeset não aplicável

### DS-031 · Accordion

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-008, DS-009
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** secções que se expandem e recolhem, com o padrão de teclado do APG, baseadas em `@radix-ui/react-accordion`.

**Critérios de aceitação:**
- [ ] Exporta `Accordion`, `AccordionItem`, `AccordionTrigger` e `AccordionContent`.
- [ ] `Accordion`: `type: 'single' | 'multiple'` (obrigatório), `collapsible?` (só em `single`), `value?`, `defaultValue?`, `onValueChange?` (string em `single`, array em `multiple`), `disabled?`, `headingLevel: 2 | 3 | 4 | 5 | 6` (omissão 3); `AccordionItem`: `value` (obrigatório), `disabled?`.
- [ ] Cada `AccordionTrigger` é um `<button>` dentro de um título do nível `headingLevel`, com `aria-expanded` e `aria-controls`; o painel tem `role="region"` e `aria-labelledby`.
- [ ] O gatilho mostra o `ChevronDownIcon`, que roda quando o item está aberto (`data-state="open"`); a rotação e a animação de altura respeitam `prefers-reduced-motion`.
- [ ] O conteúdo fechado não é focável nem lido por leitores de ecrã (fica `hidden`).
- [ ] Modo controlado e não controlado.
- [ ] G1 a G3 (dependência nova: `@radix-ui/react-accordion`); C1 a C5.

**Testes exigidos:**
- Unitários: em `single`, abrir um item fecha o anterior; com `collapsible`, clicar no item aberto fecha-o, sem `collapsible` mantém-se aberto; em `multiple`, vários itens ficam abertos e `onValueChange` recebe um array; `defaultValue`; modo controlado; item `disabled` não abre; `headingLevel={2}` gera `<h2>`.
- Acessibilidade: axe sem violações com itens abertos e fechados. Teclado: Tab percorre os gatilhos; Enter e Espaço alternam o item focado e atualizam `aria-expanded`; Seta para baixo/cima movem o focus para o gatilho seguinte/anterior e dão a volta nas pontas; Home e End vão ao primeiro e ao último gatilho; com um item aberto, Tab entra nos elementos focáveis do painel.
- Visual/Storybook: `Single`, `SingleCollapsible`, `Multiple`, `DisabledItem`, `LongContent`, `Controlled`, `DarkTheme`.

**Fora de âmbito:** acordeão aninhado, ícone personalizável por item, variante com bordas separadas (cartões).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-27 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-27 · programador · Em desenvolvimento → Pronto para teste · commit 9e7c233
- 2026-10-27 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-27 · testador · Em teste → Aprovado · relatório 1, zero falhas
- 2026-10-27 · finalizador · Aprovado → Concluído · changeset não aplicável (pacote privado), sem TODO, stories com DarkTheme

### DS-032 · Table: estrutura base

- **Fase do MVP:** Layout e dados
- **Prioridade:** Alta
- **Depende de:** DS-019
- **Estimativa:** S (≤ 2h)

**Objetivo:** tabela de dados semântica e estilizada, por composição de elementos HTML nativos; é a base da ordenação (DS-033) e da `DataTable` (DS-035).

**Critérios de aceitação:**
- [ ] Exporta `Table`, `TableCaption`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell` e `TableCell`, que renderizam respetivamente `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th>` e `<td>`.
- [ ] `Table`: `size: 'sm' | 'md'` (densidade, omissão `md`), `striped?: boolean`, `stickyHeader?: boolean`; fica dentro de um contentor `ds-table-container` com `overflow-x: auto`, `role="region"`, `tabIndex=0` e nome acessível (prop `aria-label` ou `aria-labelledby`, obrigatória no tipo) para que o scroll horizontal funcione com teclado.
- [ ] `TableHeaderCell`: `scope` por omissão `"col"` (aceita `"row"`), `align: 'start' | 'center' | 'end'`; `TableCell`: `align` e `numeric?: boolean` (alinha à direita e usa algarismos tabulares).
- [ ] `TableCaption` aceita `visuallyHidden?: boolean` para dar nome à tabela sem a mostrar.
- [ ] `TableRow` aceita `selected?: boolean` (exposto como `aria-selected` e `data-selected`).
- [ ] Linhas com `striped` e com hover mantêm contraste de texto AA nos dois temas.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: a composição gera a estrutura HTML correta (`table > thead > tr > th`, `tbody > tr > td`); `scope` por omissão e personalizado; `align` e `numeric` nos `data-*`; `size`, `striped`, `stickyHeader` nos `data-*`; `ref` e `className` em cada subparte.
- Acessibilidade: axe sem violações; `getByRole('table', { name: <legenda> })`; `getAllByRole('columnheader')` e `getAllByRole('row')` devolvem as contagens esperadas; Tab foca o contentor com scroll e as setas esquerda/direita fazem scroll horizontal quando a tabela é mais larga do que o contentor.
- Visual/Storybook: `Default`, `Striped`, `Dense` (`size="sm"`), `WithCaption`, `NumericColumns`, `StickyHeader`, `HorizontalScroll` (contentor estreito), `WithBadges` (coluna de estado), `DarkTheme`.

**Fora de âmbito:** ordenação (DS-033), paginação (DS-034 e DS-035), seleção de linhas com checkbox, colunas redimensionáveis, virtualização, estado vazio.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-19 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-19 · programador · Em desenvolvimento → Pronto para teste · commit 6d8452a
- 2026-10-19 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-19 · testador · Em teste → Reprovado · relatório 1: falta o teste exigido das setas a fazer scroll horizontal (ver 03-testing.md)
- 2026-10-19 · programador · Reprovado → Em desenvolvimento · correção da falha do relatório 1
- 2026-10-19 · programador · Em desenvolvimento → Pronto para teste · commit f83f5cf
- 2026-10-19 · testador · Pronto para teste → Em teste · início do reteste (iteração 2)
- 2026-10-19 · testador · Em teste → Aprovado · relatório 2: todas as verificações verdes, scroll por setas coberto no test-runner
- 2026-10-19 · finalizador · Aprovado → Concluído · relatório 2 aprovado; sem changeset (pacote privado); documentação e stories verificadas

### DS-033 · Table: ordenação

- **Fase do MVP:** Layout e dados
- **Prioridade:** Alta
- **Depende de:** DS-008, DS-032
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** permitir ordenar a tabela por coluna com um cabeçalho acessível e um hook que gere o estado e ordena os dados.

**Critérios de aceitação:**
- [ ] `TableHeaderCell` ganha as props `sortable?: boolean`, `sortDirection?: 'asc' | 'desc' | 'none'` e `onSort?: () => void`; quando `sortable`, o conteúdo fica dentro de um `<button>` e o `<th>` tem `aria-sort` com `ascending`, `descending` ou `none`.
- [ ] O botão mostra `ArrowUpIcon` (asc), `ArrowDownIcon` (desc) ou `ArrowUpDownIcon` (sem ordenação); os ícones são decorativos e o estado é comunicado por `aria-sort`.
- [ ] Hook `useTableSort<T>({ data, columns, sort?, defaultSort?, onSortChange? })` exportado de `packages/ui`: devolve `{ sortedData, sort, getSortProps(columnId) }`; o estado `sort` é `{ columnId, direction } | null`; suporta modo controlado (`sort` + `onSortChange`) e não controlado (`defaultSort`).
- [ ] Ativar um cabeçalho segue o ciclo `asc → desc → sem ordenação`; ativar outra coluna começa em `asc` e limpa a anterior (uma coluna ordenada de cada vez).
- [ ] Ordenação por omissão: números por valor, strings com `localeCompare` (com `numeric: true` e insensível a maiúsculas), datas por tempo, `null`/`undefined` sempre no fim; cada coluna pode fornecer `compare(a, b)` próprio.
- [ ] A ordenação é estável e não altera o array `data` original.
- [ ] G1 a G3; C1 a C5 (testes e stories acrescentam-se à pasta `Table`).

**Testes exigidos:**
- Unitários (hook, com `renderHook`): ciclo asc → desc → nenhum; mudar de coluna; números, strings com acentos, datas e nulos ordenados como especificado; `compare` personalizado; estabilidade (elementos iguais mantêm a ordem original); `data` não é mutado; modo controlado chama `onSortChange` e não altera o estado interno.
- Unitários (componente): clicar num cabeçalho `sortable` chama `onSort`; `aria-sort` reflete `sortDirection`; cabeçalhos não ordenáveis não têm botão nem `aria-sort`.
- Acessibilidade: axe sem violações; Tab percorre os botões dos cabeçalhos ordenáveis pela ordem das colunas; Enter e Espaço ativam a ordenação; depois de ativar, o focus continua no mesmo botão e `aria-sort` muda; a ordem das linhas no DOM corresponde à ordenação.
- Visual/Storybook: `Table/Sortable` (não controlado), `Table/SortableControlled`, `Table/DefaultSort`, `Table/CustomCompare`, `Table/SortKeyboardInteraction` (com `play`), e uma tabela ordenável acrescentada a `Table/DarkTheme`.

**Fora de âmbito:** ordenação por várias colunas, ordenação no servidor com estado de carregamento, filtros por coluna.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-20 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-20 · programador · Em desenvolvimento → Pronto para teste · commit 754b37b
- 2026-10-20 · testador · Pronto para teste → Em teste · início do teste (relatório 1)
- 2026-10-20 · testador · Em teste → Aprovado · relatório 1: todas as verificações verdes, critérios verificados, zero falhas
- 2026-10-20 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem commits de produção posteriores; changeset não aplicável (pacotes privados)

### DS-034 · Pagination

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-011
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** navegação entre páginas acessível e independente da tabela, mais o hook que calcula o intervalo de páginas e de itens.

**Critérios de aceitação:**
- [ ] `Pagination`: `page?`, `defaultPage?` (omissão 1), `onPageChange?`, `pageCount` (obrigatório), `siblingCount?` (omissão 1), `size: 'sm' | 'md'`, e etiquetas configuráveis com valores por omissão em inglês: `label` (`"Pagination"`), `previousLabel` (`"Previous page"`), `nextLabel` (`"Next page"`), `getPageLabel(page)` (`"Page 3"`).
- [ ] Renderiza `<nav aria-label={label}>` com uma lista (`<ul>`/`<li>`) de botões; a página atual tem `aria-current="page"`; os botões anterior/seguinte usam `ChevronLeftIcon`/`ChevronRightIcon` com nome acessível.
- [ ] Na primeira página o botão "anterior" está desativado, e na última o "seguinte"; a desativação usa `aria-disabled="true"` e `data-disabled`, sem o atributo `disabled` e sem `tabIndex={-1}`: o botão continua focável e o clique é bloqueado (não chama `onPageChange`).
- [ ] Exceção intencional face ao `disabled` do `Button` (DS-010), que tira o elemento da ordem de Tab: aqui, quem navega com teclado carrega em "seguinte" até à última página e o botão que tem o focus passa a desativado; se saísse da ordem de Tab, o focus perdia-se. Por isso a `Pagination` não usa a prop `disabled` do `IconButton` nestes botões. A exceção e o motivo ficam escritos no JSDoc do componente (aparece no autodocs) e na descrição das stories `FirstPage` e `LastPage`.
- [ ] Com muitas páginas mostra reticências: primeira, última, atual e `siblingCount` de cada lado (ex.: `1 … 4 5 6 … 20`); as reticências são `aria-hidden` e não são focáveis.
- [ ] Hook `usePagination({ totalItems, pageSize, page?, defaultPage?, onPageChange? })` exportado: devolve `{ page, pageCount, startIndex, endIndex, setPage, next, previous, canNext, canPrevious }`; `page` é limitado ao intervalo `[1, pageCount]`, e quando `totalItems` diminui a página atual é corrigida.
- [ ] `pageCount <= 1` renderiza a navegação com uma única página e os dois botões desativados (não desaparece, para o layout não saltar).
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários (componente): clicar numa página chama `onPageChange` com o número; anterior/seguinte; limites desativados não chamam `onPageChange`; intervalos com reticências para `pageCount=20` nas páginas 1, 5 e 20; `siblingCount={2}`; modo controlado e não controlado.
- Unitários (hook): `startIndex`/`endIndex` para `totalItems=95`, `pageSize=10` nas páginas 1 e 10 (última página com 5 itens); `page` fora do intervalo é corrigida; `totalItems=0` devolve `pageCount=1` e intervalo vazio.
- Acessibilidade: axe sem violações; `getByRole('navigation', { name: 'Pagination' })`; a página atual é encontrada por `aria-current="page"`; Tab percorre anterior, páginas e seguinte por ordem; Enter e Espaço mudam de página e o focus fica no botão ativado; na primeira página, Tab ainda foca o botão "anterior" (que tem `aria-disabled="true"` e não tem `disabled`) e Enter/Espaço não chamam `onPageChange`; estando na penúltima página com o focus em "seguinte", Enter leva à última página e `document.activeElement` continua a ser o botão "seguinte".
- Visual/Storybook: `Default`, `ManyPages`, `FirstPage`, `LastPage`, `SinglePage`, `Sizes`, `Controlled`, `KeyboardInteraction` (com `play`: avançar até à última página só com Enter e confirmar que o focus nunca sai do botão "seguinte"), `DarkTheme`.

**Fora de âmbito:** seletor de itens por página, campo "ir para a página", paginação por cursor ou "carregar mais", páginas como ligações com `href`.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): botões anterior/seguinte focáveis com aria-disabled nos limites documentados como exceção intencional face ao disabled do Button, com teste e story de teclado
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-27 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-27 · programador · Em desenvolvimento → Pronto para teste · commit a00a754
- 2026-10-27 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-27 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, zero falhas
- 2026-10-27 · finalizador · Aprovado → Concluído · relatório 1 aprovado, só 05e5ae1 (teste) depois do commit testado; changeset não aplicável

### DS-035 · DataTable: Table com ordenação e paginação integradas

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-033, DS-034
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** componente de conveniência que junta `Table`, `useTableSort`, `usePagination` e `Pagination` a partir de uma definição de colunas; fecha o requisito "Table com ordenação e paginação" do MVP.

**Critérios de aceitação:**
- [ ] `DataTable<T>`: `data: T[]`, `columns: Array<{ id: string; header: ReactNode; accessor: keyof T | ((row: T) => unknown); cell?: (row: T) => ReactNode; sortable?: boolean; compare?; align?; numeric? }>`, `getRowId: (row: T) => string`, `caption` (obrigatório; `captionHidden?`), `pageSize?` (omissão 10; `pageSize={0}` desliga a paginação), `defaultSort?`, `sort?`/`onSortChange?`, `page?`/`onPageChange?`, `emptyMessage?: ReactNode` (omissão `"No results"`), `size?`, `striped?`.
- [ ] É implementado só por composição das peças das DS-032 a DS-034 (não duplica a lógica de ordenação nem a de paginação).
- [ ] A ordenação aplica-se a todos os dados antes da paginação; mudar a ordenação volta à página 1.
- [ ] Por baixo da tabela mostra o resumo "`<início>`–`<fim>` of `<total>`" (texto configurável por `getRangeLabel`), dentro de um elemento com `aria-live="polite"`, e a `Pagination`.
- [ ] Com `data` vazio mostra uma única linha com `emptyMessage` a ocupar todas as colunas (`colSpan`) e não mostra a paginação.
- [ ] Os tipos são genéricos: `accessor` só aceita chaves existentes em `T`, e `cell` recebe a linha tipada.
- [ ] G1 a G3; C1 a C5.

**Testes exigidos:**
- Unitários: com 25 linhas e `pageSize=10` mostra 10 linhas e 3 páginas; ir para a página 3 mostra 5 linhas; ordenar por uma coluna numérica em `desc` põe o maior valor de todos os dados na primeira linha da página 1; ordenar estando na página 2 volta à página 1; `pageSize={0}` mostra todas as linhas sem `Pagination`; `data=[]` mostra `emptyMessage`; `cell` personalizado; modo controlado de `sort` e de `page`; teste de tipos (`// @ts-expect-error`) para um `accessor` inexistente.
- Acessibilidade: axe sem violações (com dados e vazia); a tabela tem o nome da `caption`; depois de mudar de página o resumo anunciado é atualizado e o focus mantém-se no botão da paginação; a ordem de tabulação é cabeçalhos ordenáveis → células interativas → paginação.
- Visual/Storybook: `Default` (50 linhas de dados de exemplo), `WithCustomCells` (Badge e IconButton nas células), `Empty`, `NoPagination`, `Controlled`, `KeyboardInteraction` (com `play`: ordenar e mudar de página só com teclado), `DarkTheme`.

**Fora de âmbito:** dados do servidor (ordenação e paginação remotas com loading), filtros e pesquisa, seleção de linhas, linhas expansíveis, exportação.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-28 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-28 · programador · Em desenvolvimento → Pronto para teste · commit 21f4e4f
- 2026-10-28 · testador · Pronto para teste → Em teste · início dos testes
- 2026-10-28 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, zero falhas
- 2026-10-28 · finalizador · Aprovado → Concluído · entrada em 04-concluded.md; changeset não aplicável (pacote privado); marco Layout e dados atingido
- 2026-11-13 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-13): `pageSize={0}` sem resumo fica como está; a revisão visual do DataTable no Storybook passa para a auditoria da DS-040 (critério acrescentado à DS-040); pedido fechado

### DS-036 · Metadados dos pacotes: `exports`, `sideEffects`, `files` e licença

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-008, DS-010
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** deixar os `package.json` de `tokens`, `icons` e `ui` prontos para serem consumidos fora do monorepo, com nomes finais, pontos de entrada corretos e só os ficheiros necessários.

**Decisões do João (2026-10-09, conversa; ver "Decisões técnicas"):** scope npm `@up201905892` e licença MIT.

**Critérios de aceitação:**
- [ ] Os pacotes passam a chamar-se `@up201905892/tokens`, `@up201905892/icons` e `@up201905892/ui`; todas as referências a `@ds/*` no repositório são atualizadas (`grep -r "@ds/"` fora de `docs/workflow/` não devolve resultados) e o `pnpm-lock.yaml` é regenerado.
- [ ] Os três pacotes deixam de ter `"private": true` e têm `version`, `description`, `"license": "MIT"`, `author`, `repository` (com `directory`), `homepage`, `keywords` e `"publishConfig": { "access": "public" }`; `apps/docs` continua `"private": true`.
- [ ] `ui`: `"type": "module"`, `exports` com `"."` (`types` + `import` + `require`, com declarações separadas para ESM e CJS), `"./styles.css"` e `"./package.json"`; `main`, `module` e `types` como fallback; `"sideEffects": ["**/*.css"]`; `"files": ["dist"]`.
- [ ] `ui`: `react` e `react-dom` em `peerDependencies`; os pacotes `@radix-ui/react-*` e `@up201905892/icons` (`workspace:^`) em `dependencies`; nada que só serve para desenvolvimento em `dependencies`; nenhuma dependência é incluída no bundle do `dist` (ficam externas).
- [ ] `icons`: `exports` com `"."` e `"./package.json"`, `"sideEffects": false`, `"files": ["dist", "LICENSE-LUCIDE"]`.
- [ ] `tokens`: `exports` com `"."`, `"./tokens.css"`, `"./themes.css"` e `"./package.json"`; `"sideEffects": ["**/*.css"]`; `"files": ["dist"]`.
- [ ] Ficheiro `LICENSE` com o texto da licença MIT na raiz e em cada pacote publicado, e um `README.md` mínimo em cada pacote (nome, instalação, exemplo de três linhas); a versão completa é da DS-046.
- [ ] `import { Button } from '@up201905892/ui'` e `import '@up201905892/ui/styles.css'` resolvem a partir de `apps/docs` usando o campo `exports` (sem aliases para `src`).
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários: teste Vitest que lê cada `package.json` publicado e verifica que todos os caminhos referidos em `exports`, `main`, `module` e `types` existem depois de `pnpm build`, e que `files` não inclui `src`.
- Acessibilidade: não aplicável (sem alterações de interface); `pnpm test:a11y` continua a passar.
- Visual/Storybook: o Storybook arranca e todas as stories existentes continuam a funcionar depois da mudança de nome.
- Verificação manual no terminal: `node -e "require('@up201905892/ui')"` e o `import()` equivalente em ESM, executados a partir de `apps/docs`, terminam sem erro.

**Fora de âmbito:** Changesets (DS-037), limite de tamanho (DS-038), verificação do tarball (DS-039), entradas por componente (`@up201905892/ui/button`), publicação.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): scope npm `@up201905892` e licença MIT decididos; marcas de decisão pendente removidas e placeholder substituído
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-05 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-05 · programador · Em desenvolvimento → Pronto para teste · commit 3abe004
- 2026-11-05 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-05 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, zero falhas
- 2026-11-05 · finalizador · Aprovado → Concluído · relatório 1 aprovado (3abe004, 0eaa8b4); changeset não aplicável (sem .changeset/, configuração na DS-037; pacotes em 0.0.0)
- 2026-11-13 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-13): manter `up201905892` como autor, no `repository` e no copyright dos `LICENSE`; pedido fechado, não voltar a perguntar

### DS-037 · Changesets: versionamento e changelog

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-036
- **Estimativa:** S (≤ 2h)

**Objetivo:** configurar o Changesets para gerir versões e changelogs dos três pacotes, sem dar a nenhum agente a capacidade de publicar.

**Critérios de aceitação:**
- [ ] `@changesets/cli` instalado na raiz; `.changeset/config.json` com `"access": "public"`, `"baseBranch": "main"`, os três pacotes num grupo `fixed` (partilham sempre a mesma versão) e `apps/*` em `ignore`.
- [ ] Scripts na raiz: `pnpm changeset` (criar um changeset) e `pnpm version-packages` (`changeset version`).
- [ ] Não existe nenhum script que chame `changeset publish`, `pnpm publish` ou `npm publish`; a publicação é um passo manual do João, descrito na DS-041.
- [ ] `.changeset/README.md` explica, em poucas linhas, quando criar um changeset e que tipo usar (patch, minor, major).
- [ ] Existe um primeiro changeset de exemplo válido (tipo `minor`, com a descrição dos componentes já entregues) e `pnpm changeset status` sai com 0 e lista os três pacotes.
- [ ] A regra fica escrita em `packages/ui/README.md` (secção "How to create a component"): a partir desta tarefa, qualquer tarefa que altere o comportamento de um pacote publicado inclui um ficheiro em `.changeset/`.
- [ ] G1 a G3 (dependência nova: `@changesets/cli`).

**Testes exigidos:**
- Unitários: não aplicável.
- Acessibilidade: não aplicável.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm changeset status` com código 0; `grep -rE "(changeset|pnpm|npm) publish" package.json packages/*/package.json` não devolve resultados. Não correr `pnpm version-packages` nesta tarefa (a alteração de versões é da DS-041).

**Fora de âmbito:** ação do GitHub para releases automáticas (ficheiro do João), pré-lançamentos (`alpha`/`beta`), geração de notas de release no GitHub.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): a secção do README de `ui` passa a chamar-se "How to create a component" (regra de língua)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-06 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-09 · programador · Em desenvolvimento → Pronto para teste · commit de fecho `git log --grep DS-037`; suite completa verde (incidente intermitente de 2026-11-06 não reproduzido, ver 02-desenvolvimento.md)
- 2026-11-09 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-09 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, zero falhas
- 2026-11-09 · finalizador · Aprovado → Concluído · relatório 1 aprovado; sem commits de código de produção depois do testado; changeset não aplicável (tarefa de infraestrutura, o seu resultado é o primeiro changeset)

### DS-038 · Limite de tamanho de bundle (< 5 kB gzip por componente)

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-036, DS-010 a DS-035, DS-051 a DS-057 (as correções aos componentes entram antes da medição, para os tamanhos medidos serem os do código final da 1.0), DS-060 (build tree-shakeable; sem ela a medição por componente e o critério de tree-shaking não podem passar)
- **Estimativa:** S (≤ 2h)

**Objetivo:** provar com um comando que importar um componente custa menos de 5 kB gzip e que o tree-shaking funciona, para o requisito de tamanho do MVP não depender de promessas.

**Critérios de aceitação:**
- [ ] `size-limit` com `@size-limit/preset-small-lib` configurado em `packages/ui`, e script `pnpm size` na raiz que corre depois do build e sai com código ≠ 0 se algum limite for ultrapassado.
- [ ] Há uma entrada por componente exportado (ex.: `import { Button } from './dist/index.js'`), cada uma com limite de **5 kB** gzip, medindo o código da biblioteca com `react`, `react-dom`, `react/jsx-runtime`, `@radix-ui/*` e `@up201905892/icons` como externos (são dependências instaladas pelo consumidor; o método de medição fica explicado no README do pacote).
- [ ] A lista de entradas é gerada a partir das exportações de `packages/ui/src/index.ts` (ou validada por um teste), para que um componente novo não fique sem limite.
- [ ] Há uma entrada adicional para `dist/styles.css` com limite de 15 kB gzip e uma entrada informativa (sem limite) para a biblioteca inteira.
- [ ] Tree-shaking verificado: o bundle gerado para `import { Button }` não contém referências a `@radix-ui/react-dialog` nem a classes `ds-dialog`.
- [ ] A medição é feita depois de DS-051 a DS-057 estarem `Concluído`: a tabela de tamanhos colada no registo de desenvolvimento indica o commit medido, que contém os commits dessas sete tarefas (`git log --oneline | grep -E "DS-05[1-7]"` devolve pelo menos um commit por tarefa).
- [ ] A medição final é feita depois de a DS-060 estar `Concluído`: o commit medido contém o commit da DS-060 (`git log --oneline | grep DS-060` devolve pelo menos um commit) e o teste de tree-shaking de `size-limit.test.ts` está com `it` (não `it.fails`) e passa. As medições anteriores (commit 317140f) ficam no registo como histórico, não contam para este critério.
- [ ] Se algum componente ultrapassar os 5 kB, o limite não é aumentado: a tarefa regista o componente e o valor medido em "Decisões para o João" e fica por aprovar até haver decisão.
- [ ] G1 a G3 (dependências novas: `size-limit`, `@size-limit/preset-small-lib`).

**Testes exigidos:**
- Unitários: teste Vitest que compara a lista de componentes exportados com as entradas do `size-limit` e falha se faltar alguma; teste do tree-shaking descrito acima (bundle com esbuild em memória e verificação por texto).
- Acessibilidade: não aplicável.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm build && pnpm size` com código 0; baixar temporariamente um limite para `100 B` faz o comando falhar (não commitado). A tabela de tamanhos obtida é colada no registo de desenvolvimento.

**Fora de âmbito:** acrescentar o passo `pnpm size` ao CI (ficheiro do João; fica como pedido em "Decisões para o João"), análise visual do bundle, otimizações que mudem a API pública.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`
- 2026-11-05 · planeador · Proposta (sem mudança de estado) · especificação revista a pedido do João (aprovacoes.md, 2026-11-04, Alterar): passa a depender também de DS-051 a DS-057, para a medição do bundle correr sobre o código final dos componentes; novo critério que regista o commit medido
- 2026-11-13 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-13)
- 2026-11-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-16 · programador · Em desenvolvimento (sem mudança de estado) · commit 317140f; BLOQUEADA: todos os exports medem ≥ 8,05 kB gzip (tree-shaking não funciona), à espera de decisão do João; ver 02-desenvolvimento.md
- 2026-11-16 · planeador · Em desenvolvimento (sem mudança de estado) · proposta a DS-060 (build tree-shakeable), que remove a causa do bloqueio; dependências desta tarefa não alteradas. Sugestão ao João: `Alterar` a DS-038 para depender também da DS-060 (a medição final e o critério de tree-shaking só podem passar depois dela; a DS-060 não depende da DS-038, logo não há ciclo) e, quando a DS-060 estiver `Concluído`, `Desbloquear` a DS-038 para o programador repetir `pnpm build && pnpm size` sobre o novo build. Enquanto bloqueada, a DS-038 ocupa uma das 2 vagas de `Em desenvolvimento`
- 2026-11-20 · planeador · Em desenvolvimento (sem mudança de estado) · especificação revista a pedido do João (aprovacoes.md, 2026-11-20, Alterar): passa a depender também da DS-060; novo critério que exige a medição final sobre um commit com a DS-060 e o teste de tree-shaking com `it`. A tarefa já estava `Em desenvolvimento` (bloqueada), por isso não volta a `Proposta`; continua parada até a DS-060 estar `Concluído` e o João a `Desbloquear` em `aprovacoes.md`
- 2026-11-26 · planeador · Em desenvolvimento (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-11-26, Desbloquear): a DS-060 está `Concluído`; o programador repete `pnpm build` e `pnpm size` sobre um commit que contém a DS-060, passa o teste de tree-shaking a `it` e segue com a tarefa (critérios de medição final). Continua a ocupar uma das 2 vagas de `Em desenvolvimento`
- 2026-11-26 · planeador · Em desenvolvimento (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-26, Responder): o passo `pnpm size` foi acrescentado ao `ci.yml`; pedido fechado, não repetir
- 2026-11-26 · programador · Em desenvolvimento → Pronto para teste · medição final sobre 7fb6f17 (contém DS-060): `pnpm build && pnpm size` com código 0, maior export 3,38 kB (DataTable); teste de tree-shaking com `it` e verde; sem alteração de código nesta iteração, ver 02-desenvolvimento.md
- 2026-11-26 · testador · Pronto para teste → Em teste · início dos testes sobre 70719b2 (código de 7fb6f17)
- 2026-11-26 · testador · Em teste → Aprovado · relatório 1 aprovado: lint, typecheck, test, test:a11y, build e `pnpm size` verdes (maior export DataTable 3,38 kB); prova negativa de 100 B falha com código 1; tree-shaking com `it`
- 2026-11-26 · finalizador · Aprovado → Concluído · relatório 1 aprovado, todos os critérios marcados e sem falhas; sem commits de código de produção depois do testado; changeset não aplicável (infraestrutura, o código publicado não muda); README com secção "Bundle size"; sem `TODO`

### DS-039 · Verificação do pacote: `pnpm pack`, publint e projeto consumidor

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-037, DS-038
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** garantir, antes de qualquer publicação, que os ficheiros `.tgz` que iriam para o npm instalam e funcionam num projeto exterior ao monorepo, em ESM, CJS, TypeScript e renderização no servidor.

**Critérios de aceitação:**
- [ ] Script `pnpm verify:package` na raiz que: faz o build; corre `pnpm pack` nos três pacotes para uma pasta temporária ignorada pelo git; corre `publint` e `@arethetypeswrong/cli` sobre cada tarball; instala os tarballs no projeto consumidor e corre as verificações dele; sai com 0 só se tudo passar.
- [ ] `publint` sem erros e `attw` sem problemas de resolução de tipos para `node16` (ESM e CJS) e `bundler`, nos três pacotes.
- [ ] Cada tarball contém só `dist/`, `package.json`, `README.md` e licenças: não contém `src/`, testes, stories nem ficheiros de configuração; nas dependências não resta nenhum `workspace:` (o pnpm substitui pela versão).
- [ ] Projeto consumidor em `tests/consumer/` (fora do workspace do pnpm, com o seu próprio `package.json`), que instala os três tarballs e verifica: (a) `import` em ESM e `require` em CJS de `@up201905892/ui` em Node 22; (b) `tsc --noEmit` com `strict` sobre um ficheiro que usa `Button`, `DataTable` tipada, um ícone e o objeto `tokens`; (c) `renderToString(<Button>OK</Button>)` devolve HTML com a classe `ds-button`, o que prova que importar a biblioteca não acede a `window`/`document`; (d) o ficheiro `@up201905892/ui/styles.css` resolve e contém `--ds-color-bg-canvas`.
- [ ] Nenhum agente corre `pnpm publish`, nem com `--dry-run` (as permissões bloqueiam-no); o dry-run de publicação é um passo manual do João, descrito na DS-041.
- [ ] G1 a G3 (dependências novas: `publint`, `@arethetypeswrong/cli`).

**Testes exigidos:**
- Unitários: as verificações (a) a (d) do projeto consumidor são testes automatizados dentro de `tests/consumer/`, corridos pelo `pnpm verify:package`.
- Acessibilidade: não aplicável.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm verify:package` com código 0; listar o conteúdo de um tarball (`tar -tf`) e confirmar a ausência de `src/`; prova negativa temporária: remover `"./styles.css"` de `exports` faz a verificação (d) falhar (não commitado).

**Fora de âmbito:** publicação, registo npm local (Verdaccio), testes do consumidor com Next.js ou outros frameworks, acrescentar `verify:package` ao CI (pedido para "Decisões para o João").

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-20 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-20, Responder): o `ci.yml` já corre `pnpm build` antes de lint/typecheck/test; pedido fechado, não repetir
- 2026-11-26 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-26, Responder): a condição `source` do `exports["."]` de `@up201905892/icons` (aponta para `src`, não publicado) não é pedido para `.github/`; avalia-se dentro desta tarefa, na verificação do tarball (`publint`, `attw`, conteúdo do `.tgz`). Não voltar a pôr na lista de pedidos para `.github/`
- 2026-11-26 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-26 · programador · Em desenvolvimento → Pronto para teste · commit f223b83
- 2026-11-26 · testador · Pronto para teste → Em teste · início dos testes sobre 2dbde8c (código de f223b83)
- 2026-11-26 · testador · Em teste → Aprovado · relatório 1 aprovado: lint, typecheck, test, test:a11y, build e `pnpm verify:package` verdes (código 0; publint, attw e 9 testes do consumidor); prova negativa (sem `./styles.css` em `exports`) falha com código 1
- 2026-11-26 · finalizador · Aprovado → Concluído · changeset patch (tokens, icons) já no commit f223b83; entrada em 04-concluded.md

### DS-040 · Auditoria final de acessibilidade (WCAG 2.1 AA)

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-010 a DS-035, DS-051 a DS-057 (a auditoria corre sobre o código final dos componentes, já com as correções de tokens, sombras, `focusableWhenDisabled`, palavras longas e `play` com `@storybook/test`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** rever todos os componentes em conjunto antes da versão 1.0, fechar lacunas de acessibilidade e publicar no Storybook uma declaração de conformidade honesta, componente a componente.

**Critérios de aceitação:**
- [ ] Página "Accessibility/Conformance" no Storybook (`apps/docs/src/accessibility.mdx`) com uma tabela por componente: papéis e atributos ARIA usados, padrão do APG seguido, teclas suportadas, critérios WCAG 2.1 AA relevantes e como foram verificados (teste unitário, story com `play`, axe, verificação manual).
- [ ] Todos os componentes interativos têm testes de teclado que cobrem as teclas listadas na respetiva especificação; as lacunas encontradas são colmatadas com testes novos.
- [ ] `pnpm test:a11y` passa com todas as stories, e todos os componentes têm story `DarkTheme` (teste de convenções a passar).
- [ ] Reflow (WCAG 1.4.10): script `pnpm test:a11y:reflow` que corre o test runner com viewport de 320px de largura e falha se alguma story tiver scroll horizontal na página; as exceções (ex.: `Table/HorizontalScroll`, que faz scroll dentro do seu contentor) ficam listadas e justificadas na página.
- [ ] Movimento (WCAG 2.3.3): `grep` de `animation` e `transition` em `packages/ui/src/**/*.css` confirma que todas as ocorrências estão cobertas pela regra de `prefers-reduced-motion` da DS-007.
- [ ] Alturas do projeto: script `pnpm test:a11y:sizes` (ou verificação equivalente no test runner) que mede, em browser real e com tamanho de letra de base de 16px, a altura renderizada de `Button`, `IconButton` (também a largura), `Input`, gatilho do `Select` e `Textarea` com `rows={1}` em cada `size`, e falha se alguma for inferior a 32px em `sm`, 40px em `md` ou 48px em `lg`.
- [ ] Alvos de toque (WCAG 2.5.8): 24×24px é o mínimo absoluto para qualquer alvo interativo da biblioteca (inclui Checkbox, Radio, Switch, separadores, gatilhos do Accordion, botões da Pagination, cabeçalhos ordenáveis, botões de fechar e itens de menu); a mesma verificação mede cada um nas respetivas stories e falha se algum tiver menos de 24px de largura ou de altura. As exceções permitidas pela WCAG (ex.: ligações dentro de uma frase) ficam listadas e justificadas na página de conformidade.
- [ ] A página de conformidade reflete o código depois de DS-051 a DS-057: a linha do `Button`, do `IconButton` e da `Pagination` descreve `focusableWhenDisabled` (DS-056); as stories `LongWord` do `Card`, do `Accordion` e do `Dialog` (DS-053, DS-057) passam no `pnpm test:a11y:reflow` sem constarem das exceções; a coluna "como foi verificado" das stories `KeyboardInteraction` refere os `play` com `userEvent` da DS-054.
- [ ] Revisão visual do DataTable no Storybook (transferida da DS-035 por decisão do João, 2026-11-13): em browser real (Chromium), nos dois temas e com viewport de 320px e de 1280px, nas stories `DataTable/Default`, `Empty`, `NoPagination`, `KeyboardInteraction` e `DarkTheme`, verifica-se e regista-se no relatório de testes, com o resultado de cada ponto: (a) o rodapé (resumo "`<início>`–`<fim>` of `<total>`" e `Pagination`) não se sobrepõe nem sai do contentor; (b) ao mudar de página, o texto do elemento com `aria-live="polite"` é atualizado (verificado por `play` com `userEvent` que lê o texto antes e depois); (c) o focus é visível nos cabeçalhos ordenáveis e nos botões da paginação; (d) o cabeçalho e as linhas (incluindo `striped`) cumprem o contraste de C4. Com `pageSize={0}` o resumo não aparece: é o comportamento aceite pelo João e não conta como defeito. A linha do `DataTable` na página de conformidade refere esta revisão na coluna "como foi verificado".
- [ ] Defeitos encontrados: os que se corrigem em menos de 30 minutos cada são corrigidos nesta tarefa (com teste que os cobre); os restantes ficam listados na página como "limitações conhecidas" e em "Decisões para o João", para o planeador propor tarefas novas.
- [ ] G1 a G3; alterações a componentes incluem um changeset `patch`.

**Testes exigidos:**
- Unitários: os testes de teclado em falta, por componente.
- Acessibilidade: `pnpm test:a11y`, `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` com código 0; prova negativa temporária da verificação de tamanhos: reduzir o `min-height` de um `size` do `Button` faz `pnpm test:a11y:sizes` falhar e identificar o componente e o tamanho (não commitado); verificação manual só com teclado das stories `KeyboardInteraction` de Select, Dialog, DropdownMenu, Popover, Tooltip e DataTable, nos dois temas, com o resultado registado no relatório de testes.
- Visual/Storybook (DataTable): a revisão visual descrita nos critérios, a 320px e 1280px, nos dois temas; o `play` de `DataTable/KeyboardInteraction` (ou uma story nova `DataTable/LiveSummary`) verifica a atualização do resumo `aria-live` depois de mudar de página.
- Visual/Storybook: a página "Accessibility/Conformance" abre sem erros e tem uma linha por cada componente exportado (verificado por um teste que compara com as exportações de `packages/ui/src/index.ts`).

**Fora de âmbito:** testes com leitores de ecrã reais (NVDA, VoiceOver) feitos por agentes (ficam como verificação manual recomendada ao João), modo de alto contraste do Windows (`forced-colors`), WCAG 2.2 e nível AAA, certificação externa.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): a auditoria verifica as alturas do projeto (32/40/48px em Button, IconButton, Input, Select e Textarea mínima) e mantém 24×24px como mínimo absoluto para qualquer alvo interativo, com script que falha abaixo desses valores
- 2026-11-05 · planeador · Proposta (sem mudança de estado) · especificação revista a pedido do João (aprovacoes.md, 2026-11-04, Alterar): passa a depender também de DS-051 a DS-057, para a auditoria correr sobre o código final dos componentes; novo critério que liga a página de conformidade às alterações dessas tarefas
- 2026-11-13 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-13)
- 2026-11-13 · planeador · Planeado (sem mudança de estado) · especificação revista segundo a resposta do João à DS-035 (aprovacoes.md, 2026-11-13, Responder): a revisão visual do DataTable no Storybook passa para esta auditoria (critério e teste novos); `pageSize={0}` sem resumo é comportamento aceite
- 2026-11-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-16 · programador · Em desenvolvimento → Pronto para teste · commit 674e068
- 2026-11-16 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-16 · testador · Em teste (sem mudança de estado) · relatório 1 em 03-testing.md, incompleto: verificações automáticas verdes, mas a revisão visual do DataTable e a verificação manual por teclado ficaram bloqueadas (servir `storybook-static` em segundo plano recusado pelas permissões)
- 2026-11-20 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-11-20, Desbloquear): o testador serve o `storybook-static` com `run_in_background` (ver `.claude/agents/testador.md`) e repete só a verificação em browser que ficou por fazer no relatório 1 (revisão visual do DataTable e verificação manual só com teclado); as verificações automáticas já verdes não são repetidas
- 2026-11-20 · testador · Em teste (sem mudança de estado) · relatório 2 em 03-testing.md, incompleto: build do Storybook ✔, mas a ferramenta Bash não tem o parâmetro `run_in_background` (`InputValidationError`), por isso a revisão visual do DataTable e a verificação manual por teclado continuam por fazer
- 2026-11-26 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-11-26, Desbloquear): a verificação em browser (revisão visual do DataTable e verificação manual só com teclado) faz-se com um script node que serve o `storybook-static` no próprio processo (sem servidor em segundo plano); só se repete o que ficou por fazer nos relatórios 1 e 2
- 2026-11-26 · planeador · Em teste (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-26, Responder): os passos `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` foram acrescentados ao `ci.yml`; pedido fechado, não repetir
- 2026-11-26 · testador · Em teste (sem mudança de estado) · relatório 3 em 03-testing.md, incompleto: build e build do Storybook ✔, mas a sessão só permite escrever na raiz do repositório (Write e `mkdir` em `/tmp` recusados), por isso o script de browser não pôde ser criado fora do repositório e a revisão visual do DataTable e a verificação por teclado continuam por fazer
- 2026-12-15 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-12-14, Desbloquear): o testador está autorizado a escrever o script node (que serve o `storybook-static` no próprio processo) e as capturas em `apps/docs/coverage/qa/`, dentro do repositório e já ignorada pelo git, em vez de uma pasta temporária externa; repete só a verificação em browser que ficou por fazer nos relatórios 1 a 3 (revisão visual do DataTable e verificação manual só com teclado); se não for possível apagar a pasta no fim, pode ficar; nunca fazer commit dela
- 2026-12-15 · testador · Em teste → Reprovado · relatório 4 em 03-testing.md: revisão visual do DataTable (a) a (d) e teclado manual (Select, Dialog, DropdownMenu, Popover, Tooltip, DataTable, dois temas) verificados sem defeitos; falha 1: as tabelas da página "Accessibility/Conformance" não renderizam como `<table>` no Storybook (aparecem como texto com `|`; falta `remark-gfm` no MDX)
- 2026-12-15 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 4
- 2026-12-15 · programador · Em desenvolvimento → Pronto para teste · commit da36756
- 2026-12-15 · testador · Pronto para teste → Em teste · início dos testes (relatório 5) sobre da36756
- 2026-12-15 · testador · Em teste → Aprovado · relatório 5 em 03-testing.md: tabelas da página "Accessibility/Conformance" renderizam (26 linhas, axe sem violações, sem scroll horizontal da página a 320px, região com scroll focável e navegável por teclado); lint, typecheck, test, test:a11y, reflow, sizes, build, build-storybook e `pnpm size` verdes; sem regressões nas fundações; notas ao planeador sobre blocos de código a 320px
- 2026-12-15 · finalizador · Aprovado → Concluído · changeset patch já no commit 674e068 (`.changeset/ds-040-sort-button-target.md`); entrada em 04-concluded.md; sugestões do testador (relatório 5, notas 1, 2 e 4) registadas em 04-concluded.md para o planeador

### DS-041 · Preparação da versão 1.0.0 e guia de publicação manual

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-039, DS-040
- **Estimativa:** S (≤ 2h)

**Objetivo:** deixar o repositório no estado exato em que a publicação da 1.0.0 é um conjunto curto de comandos que só o João executa, com um guia passo a passo.

**Critérios de aceitação:**
- [ ] Existe um changeset `major` que descreve a versão 1.0.0, e `pnpm version-packages` foi corrido: os três pacotes ficam com `"version": "1.0.0"` e cada um tem `CHANGELOG.md` gerado; não restam changesets pendentes (`pnpm changeset status` indica que não há alterações por lançar).
- [ ] `pnpm build`, `pnpm size` e `pnpm verify:package` passam com as versões 1.0.0.
- [ ] `docs/publishing.md`, escrito em inglês (regra de língua em "Decisões técnicas"), descreve o **passo manual do João**, por esta ordem: (1) pré-requisitos: conta npm, scope criado, autenticação de dois fatores, `npm login`; (2) confirmar que o `main` tem o merge do `develop` e que o CI está verde; (3) `pnpm install --frozen-lockfile && pnpm build && pnpm verify:package`; (4) dry-run: `pnpm -r publish --dry-run --access public` e o que conferir na saída; (5) publicação: `pnpm changeset publish`; (6) `git push --follow-tags`; (7) confirmar com `npm view @up201905892/ui version` e instalar num projeto vazio; (8) criar a release no GitHub com o conteúdo do `CHANGELOG.md`; (9) o que fazer se correr mal (versão já publicada, `npm deprecate`, lançar um `patch`).
- [ ] O guia recomenda publicar só depois de a fase Documentação (DS-042 a DS-048) estar `Concluído`, para que os README e o campo `homepage` incluídos nos pacotes sejam os finais, e explica como lançar versões seguintes (changeset → `version-packages` → publicar).
- [ ] O guia afirma explicitamente que nenhum agente publica nem faz push e que os comandos dos passos 4 a 6 estão bloqueados nas permissões.
- [ ] Nenhum comando de publicação foi executado nesta tarefa (`npm view @up201905892/ui` continua a não encontrar a versão 1.0.0, salvo se o João já a tiver publicado).
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários: teste que verifica que os três `package.json` publicados têm a mesma versão e que essa versão é a primeira entrada de cada `CHANGELOG.md`.
- Acessibilidade: não aplicável; `pnpm test:a11y` continua a passar.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm changeset status`; `pnpm verify:package` com código 0; leitura do guia confirmando os nove passos e que os nomes dos pacotes coincidem com os dos `package.json`.

**Fora de âmbito:** a publicação efetiva no npm, tags e releases no GitHub (passos do João), publicação do Storybook online (DS-047), automação de releases por GitHub Actions.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`; a publicação do Storybook online passa a remeter para a DS-047
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): o guia recomenda publicar só depois de DS-042 a DS-047 (inclui a DS-047, que altera o campo `homepage` dos pacotes)
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): o guia passa a `docs/publishing.md`, em inglês; a lista de tarefas a concluir antes de publicar passa a DS-042 a DS-048
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-16 · programador · Em desenvolvimento → Pronto para teste · commit ec53184
- 2026-12-16 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-12-16 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md: lint, typecheck, test, test:a11y, build, size e verify:package verdes; versões 1.0.0 e changelogs corretos; guia com os nove passos; `changeset status` com código 1 só por comparar com `main`; zero falhas
- 2026-12-16 · finalizador · Aprovado → Concluído · relatório 1 aprovado (ec53184), sem código de produção posterior; changeset major já consumido por `version-packages` (não aplicável de novo); entrada em 04-concluded.md; marco "Publicação concluída" registado; sugestões do testador (notas 2 e 3) registadas em 04-concluded.md

### DS-042 · Página "Getting started" no Storybook

- **Fase do MVP:** Documentação
- **Prioridade:** Alta
- **Depende de:** DS-036 (não espera pela auditoria de acessibilidade, DS-040; se a DS-040 mudar alguma coisa que a página descreve, a página atualiza-se depois)
- **Estimativa:** S (≤ 2h)

**Objetivo:** primeira página que um programador lê: como instalar, importar os estilos e usar o primeiro componente em menos de cinco minutos.

**Critérios de aceitação:**
- [ ] A página está escrita em inglês (regra de língua em "Decisões técnicas"), incluindo títulos, texto, comentários dos exemplos e nomes na barra lateral.
- [ ] `apps/docs/src/getting-started.mdx` é a página de entrada do Storybook (primeira na barra lateral, com a ordem definida em `storySort`).
- [ ] Secções, por esta ordem: o que é a biblioteca (duas frases); requisitos (versões de React e de Node); instalação com pnpm, npm e yarn; importar `@up201905892/ui/styles.css` uma vez; primeiro exemplo com `Button`; ativar o tema escuro com `data-theme="dark"` no `<html>`; usar ícones; utilização com TypeScript; ligações para as páginas de tokens (DS-006) e para o repositório (as ligações para os guias são acrescentadas pela DS-043).
- [ ] Ligação para a página "Accessibility/Conformance" (DS-040): só entra se `apps/docs/src/accessibility.mdx` já existir quando a tarefa for desenvolvida. Se não existir, a página não tem nenhuma ligação para ela (nem texto provisório) e o programador regista em `02-desenvolvimento.md` e em "Decisões para o João" que a ligação fica por acrescentar depois da DS-040.
- [ ] Os nomes dos pacotes na página são os reais dos `package.json` (sem placeholder).
- [ ] Os exemplos de código não se podem desatualizar: vivem em `apps/docs/src/snippets/*.tsx`, são verificados pelo `pnpm typecheck` e importados para a página como texto (`?raw`), e o primeiro exemplo aparece também renderizado.
- [ ] Texto sem erros ortográficos e sem conteúdo provisório ("TODO", "lorem ipsum").
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários: os snippets compilam (`pnpm typecheck`); teste que verifica que todos os ficheiros de `snippets/` são referenciados na página.
- Acessibilidade: `pnpm test:a11y` passa na página (hierarquia de títulos sem saltos, ligações com texto descritivo, contraste dos blocos de código nos dois temas).
- Visual/Storybook: a página abre como página inicial; o exemplo renderizado funciona; os blocos de código são legíveis em tema claro e escuro.

**Fora de âmbito:** guias de temas e de personalização (DS-043), tutoriais para frameworks específicos (Next.js, Remix), documentação de cada componente (gerada por autodocs nas respetivas tarefas), tradução para outras línguas.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação alinhada com a regra de língua decidida pelo João (conversa): marca de decisão pendente removida; a página é escrita em inglês
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-13 · planeador · Planeado (sem mudança de estado) · especificação revista a pedido do João (aprovacoes.md, 2026-11-13, Alterar): passa a depender só de DS-036 (deixa de depender da DS-040); a ligação para a página de acessibilidade só entra se a página já existir, senão fica registada para depois da DS-040
- 2026-11-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-13 · programador · Em desenvolvimento → Pronto para teste · commit b920cc7
- 2026-11-13 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-16 · testador · Em teste (sem mudança de estado) · relatório 1 incompleto: G1 verde, falta a verificação em browser da página MDX (servidor em segundo plano bloqueado pelas permissões; ver 03-testing.md)
- 2026-11-20 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-11-20, Desbloquear): o testador serve o `storybook-static` com `run_in_background` (ver `.claude/agents/testador.md`) e repete só a verificação em browser da página MDX que ficou por fazer no relatório 1; as verificações já verdes não são repetidas
- 2026-11-26 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-11-26, Desbloquear): a verificação em browser da página MDX faz-se com um script node que serve o `storybook-static` no próprio processo (sem servidor em segundo plano); as verificações já verdes não são repetidas
- 2026-12-15 · planeador · Em teste (sem mudança de estado) · desbloqueada pelo João (aprovacoes.md, 2026-12-14, Desbloquear): o testador está autorizado a escrever o script node (que serve o `storybook-static` no próprio processo) e as capturas em `apps/docs/coverage/qa/`, dentro do repositório e já ignorada pelo git, em vez de uma pasta temporária externa; repete só a verificação em browser da página MDX que ficou por fazer; se não for possível apagar a pasta no fim, pode ficar; nunca fazer commit dela
- 2026-12-15 · testador · Em teste → Reprovado · relatório 2: verificação em browser feita; falha de contraste (4,09:1 < 4,5:1) nos comentários dos blocos de código, nos dois temas (ver 03-testing.md)
- 2026-12-15 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 2
- 2026-12-15 · programador · Em desenvolvimento → Pronto para teste · commit 4aab936
- 2026-12-15 · testador · Pronto para teste → Em teste · início dos testes da iteração 2
- 2026-12-15 · testador · Em teste → Reprovado · relatório 3: comentários dos blocos de código corrigidos (falha 1 do relatório 2), mas o axe `color-contrast` falha nas ligações da página (2,92:1) nos dois temas (ver 03-testing.md)
- 2026-12-15 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 3 (contraste das ligações da página)
- 2026-12-15 · programador · Em desenvolvimento → Pronto para teste · commit 424e254
- 2026-12-15 · testador · Pronto para teste → Em teste · início dos testes da iteração 3
- 2026-12-15 · testador · Em teste → Aprovado · relatório 4: todas as verificações verdes; axe sobre a página inteira sem violações nos dois temas, ligações a 6,7:1 e sublinhadas (ver 03-testing.md)
- 2026-12-15 · finalizador · Aprovado → Concluído · relatório 4 aprovado; changeset não aplicável (só `apps/docs`, privado); entrada em 04-concluded.md

### DS-043 · Guias de temas e de personalização de estilos

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-042
- **Estimativa:** S (≤ 2h)

**Objetivo:** explicar a quem usa a biblioteca como funcionam os temas e como adaptar os estilos sem sair do sistema de tokens.

**Critérios de aceitação:**
- [ ] Página "Guides/Theming" (`apps/docs/src/guides/theming.mdx`): como os temas são resolvidos (`[data-theme]` e fallback para `prefers-color-scheme`); exemplo de botão de alternância de tema com persistência em `localStorage`; como evitar o "flash" de tema errado no carregamento (script em linha no `<head>`); como criar um tema próprio redefinindo os tokens semânticos; como aplicar um tema só a uma parte da página.
- [ ] Página "Guides/Styling" (`apps/docs/src/guides/styling.mdx`): a convenção de classes `ds-*` e atributos `data-*`; como personalizar um componente com `className` e CSS variables; como usar os tokens em CSS e em TypeScript; o que é API pública (props, classes base, tokens) e o que pode mudar sem aviso (estrutura interna do DOM).
- [ ] Os exemplos seguem a regra da DS-042: ficheiros em `snippets/` verificados pelo `pnpm typecheck` (os de CSS passam o Stylelint), e pelo menos um exemplo por página aparece renderizado.
- [ ] O exemplo de tema próprio cumpre contraste AA (passa `pnpm test:a11y`).
- [ ] As duas páginas estão ligadas a partir de "Getting started" e entre si.
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários: os snippets compilam; o exemplo de alternância de tema tem um teste: clicar muda `data-theme` no elemento raiz e grava a escolha em `localStorage`.
- Acessibilidade: `pnpm test:a11y` passa nas duas páginas; o botão de alternância de tema do exemplo tem nome acessível e funciona com Enter e Espaço.
- Visual/Storybook: páginas `Guides/Theming` e `Guides/Styling`; o exemplo de tema próprio renderizado; o exemplo de tema aplicado só a uma secção.

**Fora de âmbito:** componente `ThemeProvider` publicado na biblioteca (pode ser proposto para a v1.1), guia de contribuição, guia de migração entre versões.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-16 · programador · Em desenvolvimento → Pronto para teste · commit 16b3d0f
- 2026-12-16 · testador · Pronto para teste → Em teste · início do teste
- 2026-12-16 · testador · Em teste → Aprovado · relatório 1 aprovado, zero falhas
- 2026-12-16 · finalizador · Aprovado → Concluído · relatório 1 aprovado; changeset não aplicável (só `apps/docs`, privado); entrada em 04-concluded.md

### DS-044 · App de exemplo: estrutura, layout e tema

- **Fase do MVP:** Documentação
- **Prioridade:** Alta
- **Depende de:** DS-036, DS-010 a DS-035
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** criar a aplicação de demonstração (um gestor de tarefas de equipa fictício) que consome a biblioteca como um projeto real, com a estrutura, a navegação e a alternância de tema.

**Critérios de aceitação:**
- [ ] Novo workspace `apps/example` (Vite + React + TypeScript `strict`, `"private": true`) que depende de `@up201905892/ui` e `@up201905892/icons` por `workspace:*` e importa `@up201905892/ui/styles.css` (pelo campo `exports`, sem aliases para `src`).
- [ ] Scripts: `pnpm example` na raiz arranca o servidor de desenvolvimento; `apps/example` tem scripts `build`, `typecheck` e `test`, incluídos nos comandos da raiz (`pnpm build` constrói a app e sai com 0).
- [ ] "Feita só com a biblioteca": em `apps/example/src` uma regra do ESLint (`no-restricted-syntax`) proíbe os elementos JSX `button`, `input`, `textarea`, `select`, `table` e `dialog`; não há atributos `style` com cores ou espaçamentos; o CSS próprio da app limita-se a um ficheiro de layout que passa o Stylelint da DS-007 (só tokens).
- [ ] Estrutura da app: cabeçalho com o nome, navegação entre as vistas "Overview" e "Tasks" com `Tabs`, menu de utilizador com `DropdownMenu`, e alternância de tema (`IconButton` com `SunIcon`/`MoonIcon`) que muda `data-theme`, persiste em `localStorage` e respeita `prefers-color-scheme` na primeira visita.
- [ ] Vista "Overview": `Grid` de `Card` com indicadores e `Badge`, um `Alert` informativo, estado de carregamento simulado com `Skeleton` e `Spinner`, e uma secção de perguntas frequentes com `Accordion`.
- [ ] Os dados são fictícios e locais (ficheiro `src/data.ts`); não há chamadas de rede nem dependências além de React, Vite e os pacotes da biblioteca.
- [ ] O layout funciona a 320px de largura sem scroll horizontal e tem um link "Skip to content" como primeiro elemento focável.
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários (Vitest + Testing Library em `apps/example`): a app renderiza a vista "Overview"; mudar de separador mostra a vista "Tasks" (pode ser um marcador até à DS-045); clicar na alternância de tema muda `data-theme` e grava em `localStorage`; a preferência guardada é aplicada ao recarregar.
- Acessibilidade: axe sem violações nas duas vistas (helper da DS-009); marcos `banner`, `navigation` e `main` presentes; um único `<h1>` por vista; percurso só com teclado: Tab chega ao "Skip to content", à navegação, à alternância de tema e ao menu de utilizador, por esta ordem.
- Visual/Storybook: não aplicável (a app não tem stories); verificação manual com `pnpm example` nos dois temas, registada no relatório de testes.
- Verificação manual no terminal: um `<button>` nativo acrescentado temporariamente a `apps/example/src` faz `pnpm lint` falhar (não commitado).

**Fora de âmbito:** vista "Tasks" completa (DS-045), router com URLs, autenticação, backend, publicação online da app (precisa de um workflow, que é do João), testes ponta a ponta com Playwright.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-09 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-09 · programador · Em desenvolvimento → Pronto para teste · commit bc714d0
- 2026-11-09 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-09 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados (incl. 320px e dois temas em Chromium)
- 2026-11-09 · finalizador · Aprovado → Concluído · registo em 04-concluded.md; changeset não aplicável (app privada)
- 2026-11-13 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-13): não se acrescenta dependência das DS-051 a DS-057 (já concluídas); pedido fechado

### DS-045 · App de exemplo: formulário e tabela de dados

- **Fase do MVP:** Documentação
- **Prioridade:** Alta
- **Depende de:** DS-044
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** completar a app de exemplo com um fluxo real de criar, editar e apagar tarefas, que usa todos os componentes de formulário e de overlay e mostra a biblioteca a funcionar em conjunto.

**Critérios de aceitação:**
- [ ] Vista "Tasks": `DataTable` com pelo menos 30 tarefas fictícias, colunas ordenáveis (título, responsável, prioridade, data limite), estado em `Badge`, paginação de 10 em 10, e um `DropdownMenu` de ações por linha ("Edit", "Delete") aberto por um `IconButton`.
- [ ] Botão "New task" abre um `Dialog` com um formulário feito com `Field`: `Input` (título, obrigatório), `Textarea` (descrição), `Select` (responsável), `RadioGroup` (prioridade), `Checkbox` (marcar como urgente) e `Switch` (notificar a equipa); "Edit" abre o mesmo formulário preenchido.
- [ ] Validação ao submeter: título vazio mostra o `FieldError`, marca o campo com `aria-invalid` e move o focus para o primeiro campo inválido; o diálogo não fecha enquanto houver erros.
- [ ] Submeter com sucesso fecha o diálogo, atualiza a tabela, mostra um `Toast` de sucesso e devolve o focus ao elemento que abriu o diálogo; o botão de submeter mostra `loading` durante uma espera simulada.
- [ ] "Delete" abre um `Dialog` de confirmação com `Button variant="danger"`; confirmar remove a linha e mostra um `Toast` com a ação "Undo", que repõe a tarefa.
- [ ] Um `Popover` de filtros (por estado) junto à tabela, e `Tooltip` nos botões só com ícone.
- [ ] Cobertura da biblioteca: um teste percorre as exportações de componentes de `@up201905892/ui` e falha se alguma não for importada em `apps/example/src` (exceções justificadas numa lista no próprio teste).
- [ ] A regra "só com a biblioteca" da DS-044 continua a passar.
- [ ] G1 a G3.

**Testes exigidos:**
- Unitários (testes de integração com `userEvent`): criar uma tarefa válida acrescenta-a à tabela e mostra o toast; submeter sem título mostra o erro e mantém o diálogo aberto; editar altera a linha; apagar remove a linha e "Undo" repõe-na; ordenar por data limite e mudar de página funciona; o filtro por estado reduz as linhas.
- Acessibilidade: axe sem violações na vista, com o diálogo aberto e com o formulário em erro; fluxo completo só com teclado, automatizado num teste: Tab até "New task", Enter, preencher o título, escolher o responsável no `Select` com as setas e Enter, escolher a prioridade com as setas, Espaço na checkbox, Enter para submeter, e confirmar que o focus volta ao botão "New task"; Esc fecha o diálogo sem guardar.
- Visual/Storybook: não aplicável; verificação manual com `pnpm example` nos dois temas e a 320px de largura, registada no relatório de testes.

**Fora de âmbito:** persistência das tarefas (o estado perde-se ao recarregar), pesquisa por texto, arrastar e largar, datas com seletor de calendário (não existe DatePicker no MVP; usa-se `Input type="date"`), internacionalização.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): placeholder do scope substituído por `@up201905892`
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-10 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-10 · programador · Em desenvolvimento → Pronto para teste · commit c7ad0b7
- 2026-11-10 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-10 · testador · Em teste → Aprovado · relatório 1, todas as verificações e critérios verdes
- 2026-11-10 · finalizador · Aprovado → Concluído · relatório 1 aprovado; sem commits de produção após o commit testado; changeset não aplicável (app privada)
- 2026-11-13 · planeador · Concluído (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-11-13): não se acrescenta dependência das DS-051 a DS-057 (já concluídas); pedido fechado

### DS-046 · README do repositório e dos pacotes

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-039, DS-042, DS-045
- **Estimativa:** S (≤ 2h)

**Objetivo:** dar ao repositório e a cada pacote uma página de entrada profissional, que explica o produto a quem o vai usar e o método de trabalho a quem o vai avaliar numa entrevista.

**Critérios de aceitação:**
- [ ] `README.md` da raiz, em inglês (regra de língua em "Decisões técnicas"), com: descrição numa frase; lista do que inclui (componentes, tokens, temas, ícones); instalação e exemplo mínimo (iguais aos de "Getting started"); tabela dos pacotes com nome e descrição; tabela dos componentes por fase; comandos de desenvolvimento (os do `CLAUDE.md`); secção "Accessibility" com ligação à página de conformidade; secção "How this project is built" que explica o fluxo de quatro fases e aponta para `docs/workflow/`; secções "License" (MIT) e "Credits" (Lucide, Radix UI).
- [ ] O conteúdo atual do `README.md` sobre o fluxo de trabalho não se perde: é integrado na secção "How this project is built" ou movido para `docs/` com ligação.
- [ ] `README.md` de `packages/ui`, `packages/tokens` e `packages/icons` (são os que aparecem na página do npm), em inglês e com títulos de secção em inglês: instalação, utilização, API principal ou ligação para a documentação, licença (MIT); o de `icons` mantém a secção "Credits" com os créditos do Lucide; o de `ui` mantém a secção "How to create a component".
- [ ] Os nomes dos pacotes (`@up201905892/ui`, `@up201905892/icons`, `@up201905892/tokens`) e os comandos são os reais; não há placeholders, "TODO" nem ligações para recursos que não existem (a ligação para o Storybook publicado é acrescentada pela DS-047; as ligações para o npm só entram se o João confirmar que os pacotes já estão publicados; caso contrário ficam omitidas e registadas em "Decisões para o João").
- [ ] Todas as ligações relativas apontam para ficheiros que existem (verificado por teste).
- [ ] G1 a G3 (o Prettier passa nos ficheiros Markdown alterados).

**Testes exigidos:**
- Unitários: teste Vitest que extrai as ligações relativas dos quatro README e verifica que os ficheiros existem; teste que verifica que o nome de cada pacote aparece no respetivo README.
- Acessibilidade: imagens (se houver) com texto alternativo; títulos sem saltos de nível; texto das ligações descritivo (sem "clica aqui").
- Visual/Storybook: não aplicável; `pnpm verify:package` continua a passar e os tarballs incluem os README atualizados.

**Fora de âmbito:** capturas de ecrã e GIF animados, badges de CI e de versão do npm (dependem da publicação e podem ser acrescentados pelo João depois), `CONTRIBUTING.md` e código de conduta, site de documentação separado.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação alinhada com a regra de língua decidida pelo João (conversa): o README da raiz é escrito em inglês, sem remeter para uma decisão pendente
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): títulos de secção em inglês ("Credits", "How to create a component", "License"); licença MIT; nomes reais dos pacotes com o scope `@up201905892`; a ligação para o Storybook publicado passa para a DS-047
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-16 · programador · Em desenvolvimento → Pronto para teste · commit 0c7cead
- 2026-12-16 · testador · Pronto para teste → Em teste · início dos testes
- 2026-12-16 · testador · Em teste → Aprovado · relatório 1, zero falhas; testes acrescentados em 85115a9
- 2026-12-16 · finalizador · Aprovado → Concluído · relatório 1 aprovado; changeset patch acrescentado (READMEs dos três pacotes publicados)

### DS-047 · Storybook no GitHub Pages: build estático e proposta de workflow

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-042 (não precisa do README da DS-046)
- **Estimativa:** S (≤ 2h)

**Objetivo:** deixar o Storybook pronto a ser publicado no GitHub Pages, com um build que funciona debaixo do caminho base do repositório e um workflow proposto que o João só tem de copiar para `.github/`.

**Critérios de aceitação:**
- [ ] Script `pnpm build:pages` na raiz: constrói os pacotes, gera o Storybook estático e deixa o site completo em `apps/docs/storybook-static/` (a pasta de saída já usada pelo `pnpm build:docs`, ignorada pelo git), incluindo um ficheiro `.nojekyll` na raiz dessa pasta.
- [ ] O build funciona debaixo de um caminho base: todos os recursos (JS, CSS, iframe das stories, tipos de letra, imagens) são referenciados por caminhos relativos, de modo que o site abre tanto em `/` como em `/<nome-do-repositório>/`; não há caminhos absolutos começados por `/` no `index.html` nem no `iframe.html` gerados.
- [ ] Script `pnpm preview:pages` que serve a pasta de saída em `http://localhost:<porta>/<nome-do-repositório>/`, com o nome do repositório lido do campo `repository` do `package.json` da raiz (não fica escrito à mão nos scripts).
- [ ] Verificação automática `pnpm test:pages`: com o site servido debaixo do caminho base, abre a página inicial num browser (Playwright, já instalado pela DS-003), confirma que a página "Getting started" aparece, que uma story de componente (ex.: `Button/Primary`) renderiza dentro do iframe, e que nenhum pedido de rede termina em 404; sai com código ≠ 0 se algo falhar.
- [ ] `docs/github-pages.md`, em inglês, com: (1) o conteúdo completo proposto para `.github/workflows/pages.yml` (disparo em `push` para `main` e `workflow_dispatch`; pnpm 10 e Node 22; `pnpm install --frozen-lockfile`; `pnpm build:pages`; `actions/configure-pages`, `actions/upload-pages-artifact` com `apps/docs/storybook-static` e `actions/deploy-pages`; permissões `contents: read`, `pages: write` e `id-token: write`; grupo de `concurrency`); (2) os passos manuais do João: copiar o ficheiro para `.github/workflows/`, ativar Pages em Settings → Pages com a origem "GitHub Actions", e confirmar o URL; (3) como testar localmente com `pnpm preview:pages`; (4) o URL esperado, `https://<dono>.github.io/<nome-do-repositório>/`, calculado a partir do campo `repository`.
- [ ] Nenhum ficheiro em `.github/` é criado ou alterado por esta tarefa; o pedido para o João acrescentar o workflow e ativar o Pages fica registado em "Decisões para o João" no registo diário, com ligação para `docs/github-pages.md`.
- [ ] O `README.md` da raiz ganha, numa secção "Documentation", a ligação para o URL esperado do Storybook, e o campo `homepage` dos `package.json` publicados aponta para o mesmo URL; o registo em "Decisões para o João" avisa que a ligação só funciona depois de o João ativar o Pages. Se a DS-046 ainda não estiver `Concluído`, a secção "Documentation" é acrescentada ao `README.md` atual sem reescrever o resto; o teste que compara o URL do README com o calculado a partir de `repository` fica no repositório e garante que a ligação se mantém quando a DS-046 reescrever o README.
- [ ] G1 a G3 (sem dependências novas além de um servidor estático de desenvolvimento, se o já usado pelo `pnpm test:a11y` não servir).

**Testes exigidos:**
- Unitários: teste Vitest que, depois de `pnpm build:pages`, verifica que `apps/docs/storybook-static/index.html`, `iframe.html` e `.nojekyll` existem e que os dois HTML não contêm `src="/` nem `href="/`; teste que confirma que o URL escrito no README e em `homepage` coincide com o calculado a partir de `repository`.
- Acessibilidade: não aplicável a esta tarefa (o conteúdo é o mesmo já testado); `pnpm test:a11y` continua a passar.
- Visual/Storybook: `pnpm test:pages` com código 0; verificação manual com `pnpm preview:pages`: a página inicial abre debaixo do caminho base, o seletor de tema funciona e a navegação entre stories não dá erros na consola.
- Verificação manual no terminal: `pnpm build:pages && pnpm test:pages` com código 0; `git status` confirma que nada mudou em `.github/`; prova negativa temporária: servir a pasta na raiz e pedir um recurso por `/<nome-do-repositório>/…` inexistente faz `pnpm test:pages` falhar (não commitado).

**Fora de âmbito:** criar ou alterar ficheiros em `.github/` e ativar o Pages (passos do João), publicar a app de exemplo (`apps/example`) no mesmo site (DS-048), domínio próprio, pré-visualizações por pull request, publicação em serviços externos (Chromatic, Netlify, Vercel).

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-10-09 · planeador · especificação revista a pedido do João (conversa): a publicação da app de exemplo no mesmo site passa a remeter para a DS-048
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-13 · planeador · Planeado (sem mudança de estado) · especificação revista a pedido do João (aprovacoes.md, 2026-11-13, Alterar): passa a depender só de DS-042 (deixa de depender da DS-046); se o README ainda não tiver sido reescrito pela DS-046, a secção "Documentation" é acrescentada ao README atual
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-16 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-16 · programador · Em desenvolvimento → Pronto para teste · commit 22e0720
- 2026-12-16 · testador · Pronto para teste → Em teste · início dos testes
- 2026-12-16 · testador · Em teste → Aprovado · relatório 1 aprovado, zero falhas
- 2026-12-16 · finalizador · Aprovado → Concluído · relatório 1 aprovado; changeset patch já existente (homepage dos três pacotes publicados)

### DS-048 · App de exemplo no GitHub Pages (subpasta `example/`)

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-045, DS-047
- **Estimativa:** S (≤ 2h)

**Objetivo:** publicar a app de exemplo no mesmo site do Storybook, numa subpasta, para que o portfólio tenha uma demonstração ao vivo da biblioteca sem precisar de outro workflow.

**Critérios de aceitação:**
- [ ] O build de `apps/example` usa caminho base relativo (`base: './'` na configuração do Vite): o `index.html` gerado não tem caminhos absolutos começados por `/` e a app abre a partir de qualquer subpasta.
- [ ] `pnpm build:pages` (DS-047) passa também a construir a app de exemplo e a copiar o resultado para `apps/docs/storybook-static/example/`; o Storybook continua na raiz do site e nenhum ficheiro dele é substituído. A cópia é feita por um script Node que funciona em Windows e em Linux.
- [ ] Com `pnpm preview:pages`, a app abre em `http://localhost:<porta>/<nome-do-repositório>/example/` e o Storybook continua a abrir em `/<nome-do-repositório>/`.
- [ ] `pnpm test:pages` (DS-047) passa também a abrir `/<nome-do-repositório>/example/` e confirma que a vista "Overview" renderiza, que mudar para "Tasks" mostra a tabela, que a alternância de tema muda `data-theme`, e que nenhum pedido de rede termina em 404.
- [ ] Ligações: o `README.md` da raiz ganha, na secção "Documentation", a ligação "Live example" para `https://<dono>.github.io/<nome-do-repositório>/example/` (calculada a partir do campo `repository`); a página "Getting started" do Storybook ganha uma ligação relativa para `example/`; `docs/github-pages.md` é atualizado com o URL da app e com a nota de que o workflow proposto não muda (o mesmo artefacto passa a incluir a subpasta).
- [ ] Nenhum ficheiro em `.github/` é criado ou alterado; se o João já tiver copiado o workflow da DS-047, não precisa de fazer mais nada, e isso fica dito no registo diário.
- [ ] `pnpm example` (servidor de desenvolvimento) e os testes da app (DS-044 e DS-045) continuam a funcionar com o caminho base relativo.
- [ ] G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários: teste Vitest que, depois de `pnpm build:pages`, verifica que `apps/docs/storybook-static/example/index.html` existe, que não contém `src="/` nem `href="/`, e que `apps/docs/storybook-static/index.html` (Storybook) continua a existir; teste que confirma que o URL "Live example" do README coincide com o calculado a partir de `repository`.
- Acessibilidade: não aplicável a esta tarefa (a app é a mesma já testada nas DS-044 e DS-045); `pnpm test:a11y` e os testes de `apps/example` continuam a passar.
- Visual/Storybook: `pnpm test:pages` com código 0, cobrindo o Storybook e a app; verificação manual com `pnpm preview:pages`: a app abre na subpasta nos dois temas e a ligação a partir de "Getting started" funciona.
- Verificação manual no terminal: `pnpm build:pages && pnpm test:pages` com código 0; `git status` confirma que nada mudou em `.github/`; prova negativa temporária: repor `base: '/'` no Vite faz `pnpm test:pages` falhar com pedidos 404 na subpasta (não commitado).

**Fora de âmbito:** router com URLs e tratamento de 404 para rotas (a app não tem router), dados persistentes ou backend, alterar o workflow proposto na DS-047, publicar a app num site ou domínio separado, incorporar a app dentro de uma story do Storybook.

**Histórico:**
- 2026-10-09 · planeador · criada como Proposta
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-17 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-17 · programador · Em desenvolvimento → Pronto para teste · commit 29fa904
- 2026-12-17 · testador · Pronto para teste → Em teste · início dos testes
- 2026-12-17 · testador · Em teste → Reprovado · relatório 1: a ligação "Live example" de "Getting started" não abre a app (o gestor do Storybook navega para /example/)
- 2026-12-17 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 1
- 2026-12-17 · programador · Em desenvolvimento → Pronto para teste · commit febf881
- 2026-12-17 · testador · Pronto para teste → Em teste · início dos testes (iteração 2)
- 2026-12-17 · testador · Em teste → Aprovado · relatório 2 aprovado, zero falhas (ligação "Live example" corrigida)
- 2026-12-17 · finalizador · Aprovado → Concluído · relatório 2 aprovado; changeset não aplicável (apps privadas e documentação)

### DS-049 · Referência técnica e apresentação do projeto (versão inicial)

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-041, DS-048 (é a última tarefa do plano: corre depois de todas as outras tarefas do MVP; a DS-048 já depende, de forma transitiva, da maior parte delas)
- **Estimativa:** L (≤ 3 dias)

**Objetivo:** criar a primeira versão de dois documentos em inglês que descrevem tudo o que existe no repositório nesse momento (todo o trabalho das tarefas DS-001 a DS-048): uma referência técnica ficheiro a ficheiro para quem mantém o código e uma apresentação para leitores não técnicos. A partir daí, o `finalizador` mantém os dois documentos atualizados ao fechar cada tarefa, seguindo **exatamente o formato definido abaixo** (a regra é acrescentada pelo João a `.claude/agents/finalizador.md`; esta tarefa não altera esse ficheiro).

**Formato de `docs/technical-reference.md`** (é o formato que o finalizador vai seguir):
- Referência técnica de todos os ficheiros versionados do repositório, **exceto**: ficheiros gerados (`dist/`, `storybook-static/`, ficheiros produzidos pelo Style Dictionary ou pelo SVGR, incluindo `packages/icons/src/generated/` e o `packages/icons/src/index.ts` regenerado pelo script `generate`), `pnpm-lock.yaml` e `docs/workflow/`.
- Agrupada por pacote, com um `##` por grupo, por esta ordem: `packages/tokens`, `packages/ui`, `packages/icons`, `apps/docs`, `apps/example` (criada pela DS-044), raiz (a raiz inclui os ficheiros de configuração, `.claude/`, `.github/`, `docs/` fora de `docs/workflow/` e os próprios dois documentos desta tarefa).
- Uma secção `###` por ficheiro, com o caminho relativo à raiz como título (ex.: `### packages/ui/src/Button/Button.tsx`).
- Para cada ficheiro:
  - **Purpose:** uma frase.
  - **Exports and functions:** cada função, componente, hook, tipo ou constante exportada, numa linha no formato `` `name` — `path:line` — what it does ``, em que `line` é a linha onde a declaração começa no commit atual.
  - **Patterns:** metodologias usadas (ex.: `forwardRef`, `Slot` do Radix / `asChild`, variantes por atributos `data-*`, controlado/não controlado).
  - **Tools:** bibliotecas e ferramentas de que o ficheiro depende.
  - **Tasks:** IDs das tarefas que o criaram ou alteraram.
- Ficheiros de teste (`*.test.ts(x)`) e stories (`*.stories.tsx`): uma linha só, a dizer o que cobrem, sem lista de funções.
- Os ícones gerados não têm secção própria: a secção do script de geração lista os nomes dos componentes que ele produz.

**Formato de `docs/project-overview.md`** (é o formato que o finalizador vai seguir):
- Apresentação para um leitor não técnico (cliente, recrutador, gestor): sem código, sem nomes de ficheiros nem caminhos, sem jargão por explicar (cada termo técnico inevitável, ex.: "design tokens", "componente", é explicado na primeira vez que aparece).
- Secções: o que é o projeto e para que serve; o que está pronto (tabela de componentes com o estado `Ready`, `In progress` ou `Planned` e uma frase por componente); como se garante a qualidade (acessibilidade WCAG 2.1 AA, testes automáticos, temas claro e escuro), em linguagem simples; próximos passos por fase do MVP (Fundações, Formulários, Overlays e feedback, Layout e dados, Publicação, Documentação, com os nomes das fases em inglês); data da última atualização.
- Correspondência entre os estados da tabela-índice e os da apresentação: `Concluído` → `Ready`; `Em desenvolvimento`, `Pronto para teste`, `Em teste`, `Aprovado` e `Reprovado` → `In progress`; `Proposta` e `Planeado` → `Planned`.

**Critérios de aceitação:**
- [ ] `docs/technical-reference.md` e `docs/project-overview.md` existem e estão escritos em inglês (regra de língua em "Decisões técnicas").
- [ ] Cobertura: cada ficheiro de `git ls-files` que não esteja nas exclusões acima tem uma secção `###` em `technical-reference.md` com o caminho exato como título; não há secções para ficheiros que não existem nem para ficheiros excluídos. O programador regista no `02-desenvolvimento.md` o comando usado para fazer esta comparação, para o testador o repetir.
- [ ] Cada secção de ficheiro que não seja teste nem story tem as cinco entradas **Purpose**, **Exports and functions**, **Patterns**, **Tools** e **Tasks** (com "None" quando não se aplica); cada secção de teste ou story tem uma só linha a dizer o que cobre.
- [ ] Todos os símbolos exportados pelos `packages/*/src/**/index.ts` não gerados (incluindo `packages/ui/src/index.ts`, os `index.ts` de cada componente e `packages/tokens/src/index.ts`) aparecem em `technical-reference.md` com uma referência `path:line` no formato definido.
- [ ] As referências `path:line` apontam para a linha onde a declaração começa (linha do `export`, `function`, `const`, `type` ou `interface`) no commit registado em `02-desenvolvimento.md`.
- [ ] A coluna **Tasks** de cada ficheiro é coerente com o histórico (`git log --follow` do ficheiro mostra commits com esses IDs).
- [ ] `project-overview.md` não contém caminhos de ficheiros (nenhum texto com `/` seguido de nome de ficheiro, nem extensões como `.ts`, `.tsx`, `.css`, `.json`, `.md`) nem blocos de código (nenhuma linha com ` ``` `), e não tem código inline.
- [ ] `project-overview.md` lista na tabela todos os componentes do âmbito do MVP (Button, IconButton, Field, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Alert, Toast, Spinner, Skeleton, Badge, Dialog, Popover, Tooltip, DropdownMenu, Stack, Grid, Card, Tabs, Accordion, Table e Pagination), cada um com um estado coerente com a tabela-índice à data do commit, segundo a correspondência acima; tem as secções de qualidade, próximos passos por fase e a data da última atualização (formato `YYYY-MM-DD`).
- [ ] `pnpm lint` continua a passar (o Prettier verifica os ficheiros Markdown em `docs/` fora de `docs/workflow/`).
- [ ] Nenhum outro ficheiro do repositório é alterado além dos dois documentos (e dos registos do fluxo); `.claude/agents/finalizador.md` não é tocado.
- [ ] G1 a G3 (sem dependências novas; changeset não aplicável).

**Testes exigidos:**
- Unitários: não aplicável (tarefa só de documentação; não se acrescentam testes Vitest).
- Verificação do testador (cobertura): repetir a comparação entre `git ls-files` (menos as exclusões) e os títulos `###` de `technical-reference.md`, e entre os símbolos exportados dos `index.ts` não gerados e as referências do documento; zero ficheiros e zero símbolos em falta.
- Verificação do testador (amostra de referências): escolher pelo menos 10 referências `path:line`, de pelo menos três grupos diferentes (ex.: `packages/ui`, `packages/tokens`, `apps/docs`), e confirmar que cada uma aponta para a linha onde a declaração começa; uma referência errada reprova a tarefa.
- Verificação do testador (apresentação): procurar em `project-overview.md` blocos de código, código inline e caminhos/extensões de ficheiros (zero resultados); comparar a tabela de componentes com a tabela-índice do Planeamento.
- Acessibilidade: títulos dos dois documentos sem saltos de nível; tabelas com linha de cabeçalho.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: `pnpm lint` com código 0.

**Fora de âmbito:** a regra de manutenção no `finalizador` (acrescentada pelo João em `.claude/agents/finalizador.md`), documentar ficheiros de tarefas que ainda não estejam `Concluído`, gerar os documentos automaticamente por script, documentação da API em Storybook (DS-042, DS-043), README do repositório e dos pacotes (DS-046), traduções.

**Histórico:**
- 2026-10-16 · planeador · — → Proposta · pedida pelo João na conversa
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-17 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-17 · programador · Em desenvolvimento → Pronto para teste · commit 34e39e4
- 2026-12-17 · testador · Pronto para teste → Em teste · início do teste
- 2026-12-17 · testador · Em teste → Aprovado · relatório 1 aprovado; cobertura 379/379, 801 referências corretas, zero falhas
- 2026-12-17 · finalizador · Aprovado → Concluído · relatório 1 aprovado; changeset não aplicável (só documentação)

### DS-050 · Pacotes do workspace resolvidos a partir do código-fonte (typecheck e testes sem build prévio)

- **Fase do MVP:** Fundações
- **Prioridade:** Alta
- **Depende de:** — (DS-008 e DS-015 já estão `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** fazer com que os comandos do `CLAUDE.md` funcionem num clone limpo, sem `pnpm build` prévio. Em desenvolvimento (typecheck, Vitest, Storybook), os pacotes `@ds/*` do workspace passam a ser resolvidos a partir do código-fonte (`src/index.ts`); o resultado construído e publicado continua a resolver para `dist/`.

**Contexto (verificado pelo João num clone limpo de `develop` em 2026-10-16):** `packages/icons/package.json` só expõe tipos a partir de `./dist/index.d.ts` (campo `types` e `exports["."].types`). Desde a DS-015 (Checkbox) e a DS-018 (Select), o `@ds/ui` importa `@ds/icons`. Por isso, num clone limpo, `pnpm typecheck` falha com `TS2307: Cannot find module '@ds/icons'` em `src/Checkbox/Checkbox.tsx` e `src/Select/Select.tsx`, e só passa depois de `pnpm build`. O CI do GitHub corre os passos de tipos e de testes antes do build, e por isso está vermelho desde 2026-10-14. O João vai reordenar o `ci.yml` como solução provisória, mas essa mudança não substitui esta tarefa.

**Abordagem sugerida (não obrigatória):** `paths` no `tsconfig.base.json`, ou uma condição de exportação própria (ex.: `"source"` em `exports`, a apontar para `./src/index.ts`) com `customConditions` no TypeScript; nos dois casos, acompanhada de `resolve.alias` ou `resolve.conditions` equivalentes nas configurações do Vitest e na configuração Vite do Storybook. O programador escolhe o mecanismo e regista a escolha e o motivo em `02-desenvolvimento.md`. Os `.d.ts` construídos e os `exports` para `dist/` ficam iguais para quem consome os pacotes.

**Nota sobre `@ds/tokens`:** o `src/index.ts` deste pacote está vazio (`export {}`). O objeto `tokens`/`themes` e os ficheiros `tokens.css`/`themes.css` são produzidos pelo Style Dictionary e só existem em `dist/`. Hoje, os scripts de `apps/docs` (`storybook`, `build-storybook`, `typecheck`, `test:a11y`) e o `test` do próprio pacote correm `pnpm --filter @ds/tokens build` antes. Para este pacote há duas soluções aceites: (a) manter a geração automática como passo prévio dentro de cada comando que precisa dela, ou (b) expor uma fonte TypeScript sem geração. Em qualquer dos casos, a solução tem de cobrir todos os consumidores e fica registada.

**Critérios de aceitação:**
- [ ] Inventário: `02-desenvolvimento.md` lista todas as dependências `@ds/*` entre workspaces, no mínimo `ui → icons`, `ui → tokens`, `docs → ui`, `docs → icons` e `docs → tokens` (incluindo importações diretas nas stories, mesmo sem dependência declarada). Para cada uma, indica o tipo de importação (TS/JS ou CSS) e como passa a ser resolvida em desenvolvimento.
- [ ] Clone limpo: depois de `git clone` + `pnpm install --frozen-lockfile`, sem nenhuma pasta `dist/` nem `storybook-static/` no repositório, `pnpm typecheck`, `pnpm test` e `pnpm lint` saem com código 0, cada um corrido isoladamente e sem `pnpm build` antes.
- [ ] Num clone limpo, `pnpm build:docs` sai com código 0, e `pnpm storybook` arranca sem erros de resolução de módulos; as stories do Checkbox e do Select mostram os ícones.
- [ ] `pnpm build` continua a sair com código 0 e gera os mesmos ficheiros em `packages/*/dist/` que antes da tarefa (mesma lista de ficheiros).
- [ ] Os `dist/*.d.ts` do `@ds/ui` importam `@ds/icons` pelo nome do pacote: não contêm caminhos para o código-fonte de outros pacotes (nem `../icons/src`, nem `packages/icons`, nem `src/index`), e não copiam as declarações dos ícones para dentro (`grep` sem resultados).
- [ ] Os campos `main`, `module`, `types` e as entradas `import`/`require`/`types` de `exports` dos três pacotes continuam a apontar para `dist/`. Se for acrescentada uma condição de desenvolvimento (ex.: `"source"`), ela é a única entrada nova e não é usada pelo `tsup` nem por um consumidor normal: `node -e "require('@ds/ui')"`, a partir de `apps/docs`, depois do build, resolve para `dist/`.
- [ ] `pnpm test:a11y` continua a passar.
- [ ] Verificação de regressão registada em `02-desenvolvimento.md` com os comandos exatos usados, incluindo a forma de remover `dist/` (clone novo, ou `git clean -xdf` seguido de `pnpm install --frozen-lockfile`), e o código de saída de cada comando.
- [ ] Nenhum ficheiro em `.github/` é alterado. Se o CI precisar de alguma mudança (ex.: deixar de depender da ordem dos passos), o pedido fica em "Decisões para o João" no registo diário.
- [ ] G1 a G3 (sem dependências novas de runtime; uma devDependency só entra se o mecanismo a exigir e se ficar justificada no registo).

**Testes exigidos:**
- Unitários: não são precisos testes novos, salvo se o mecanismo escolhido precisar de um (ex.: um teste que confirma que `@ds/icons` resolve para `src/` no Vitest). Os testes existentes continuam a passar sem build prévio.
- Verificação do testador: repetir a verificação de clone limpo (clone novo ou `git clean -xdf`, depois `pnpm install --frozen-lockfile`, depois `pnpm typecheck`, `pnpm test` e `pnpm lint`, cada um com código 0); depois `pnpm build`, inspeção com `grep` dos `packages/ui/dist/*.d.ts` (sem caminhos de código-fonte de outros pacotes) e `pnpm build:docs` com código 0.
- Prova negativa (temporária, não commitada): num clone limpo, introduzir um erro de tipos em `packages/icons/src`, por exemplo mudando o tipo de `size` de um ícone usado pelo Checkbox, e confirmar que `pnpm typecheck` no `@ds/ui` falha. Isto prova que os tipos vêm do código-fonte e não de um `dist/` antigo.
- Acessibilidade: não aplicável (sem alterações a componentes); `pnpm test:a11y` continua a passar.
- Visual/Storybook: verificação manual de que as stories do Checkbox e do Select mostram os ícones com `pnpm storybook` num clone limpo.

**Fora de âmbito:** alterar a ordem dos passos em `ci.yml` ou `diario.yml` (é do João), metadados de publicação e mudança de nome dos pacotes (DS-036), project references do TypeScript (`tsc -b`) com build incremental, alterar o Style Dictionary ou os tokens.

**Histórico:**
- 2026-10-16 · planeador · — → Proposta · pedida pelo João na conversa
- 2026-10-19 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-10-16)
- 2026-10-19 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-10-19 · programador · Em desenvolvimento → Pronto para teste · commit fd42d21
- 2026-10-19 · testador · Pronto para teste → Em teste · início do teste (commits fd42d21, 82b593f)
- 2026-10-19 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-10-19 · finalizador · Aprovado → Concluído · changeset não aplicável (infraestrutura, pacotes privados); verificação visual dos ícones em browser não feita, coberta por build:docs e test:a11y (ver 04-concluded.md)

### DS-051 · Afastamentos dos overlays pelos tokens de espaçamento (Tooltip, DropdownMenu, Select)

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-018, DS-023, DS-024, DS-026 (todas `Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** acabar com os afastamentos em pixéis escritos à mão nos overlays posicionados pelo Radix, aplicando o `readSpaceToken` criado na DS-024 (hoje só o Popover o usa), para cumprir a regra "sem valores escritos à mão" e manter os quatro overlays coerentes.

**Contexto (verificado no código em 2026-10-26):** `Tooltip.tsx` usa `sideOffset ?? 6` e `collisionPadding={8}`; `DropdownMenu.tsx` usa `sideOffset = 4` como omissão de `DropdownMenuContent`; `Select.tsx` usa `sideOffset={4}` fixo em `RadixSelect.Content`. O `Popover` já usa `sideOffset?: SpaceStep` (omissão `'2'`) e `collisionPadding={readSpaceToken('2')}`.

**Critérios de aceitação:**
- [ ] `Tooltip`: a prop `sideOffset` passa a ser do tipo `SpaceStep` (de `packages/ui/src/utils/spaceToken.ts`), com omissão `'2'`, convertida com `readSpaceToken`; `collisionPadding` é `readSpaceToken('2')`.
- [ ] `DropdownMenuContent`: `sideOffset?: SpaceStep` com omissão `'1'`, convertida com `readSpaceToken`; `collisionPadding` é `readSpaceToken('2')`.
- [ ] `Select`: o conteúdo usa `sideOffset={readSpaceToken('1')}` e `collisionPadding={readSpaceToken('2')}` (o `Select` não ganha props novas).
- [ ] Passar um número a `sideOffset` no `Tooltip` ou no `DropdownMenuContent` é erro de compilação (o tipo herdado do Radix é omitido e substituído por `SpaceStep`, como no `Popover`).
- [ ] Nos ficheiros `.tsx` de `packages/ui/src` (sem contar testes e stories), `grep -nE "(sideOffset|collisionPadding)(=\{| \?\? | = )[0-9]"` não devolve resultados.
- [ ] O JSDoc de `sideOffset` no `Tooltip` e no `DropdownMenuContent` diz que o valor é um passo da escala `--ds-space-*`, como no `Popover`.
- [ ] Os testes e as stories existentes das DS-018, DS-023 e DS-026 continuam a passar sem alterar o que verificam (só se ajustam se usarem `sideOffset` numérico).
- [ ] G1 a G3 (sem dependências novas); C1 a C5 (testes e stories acrescentam-se às pastas existentes).

**Testes exigidos:**
- Unitários: para `Tooltip` (aberto com `defaultOpen`), `DropdownMenu` (aberto ao clicar) e `Select` (aberto ao clicar), um teste como o da DS-024 (`vi.spyOn(CSSStyleDeclaration.prototype, 'getPropertyValue')`) confirma que são lidos `--ds-space-<passo do sideOffset>` e `--ds-space-2`; com `sideOffset="4"` no `Tooltip` e no `DropdownMenuContent`, é lido `--ds-space-4`; teste de tipos com `// @ts-expect-error` para `sideOffset={6}` no `Tooltip` e no `DropdownMenuContent`.
- Acessibilidade: axe sem violações com cada overlay aberto (os testes existentes continuam a cobrir o teclado; nada muda no comportamento).
- Visual/Storybook: nova story `Offset` no `Tooltip`, no `DropdownMenu` e no `Select`, com o overlay aberto do lado `bottom` e `play` que mede, em browser real, a distância entre o fundo do gatilho e o topo do conteúdo (`getBoundingClientRect`) e falha se diferir em mais de 1px do valor de `--ds-space-<passo>` em pixéis; as stories `DarkTheme` continuam a passar.

**Fora de âmbito:** mudar o `Popover` (já cumpre), reagir a mudanças do tamanho de letra da raiz depois de o overlay abrir, setas decorativas, outros valores numéricos que não sejam afastamentos (ex.: `delayDuration`).

**Histórico:**
- 2026-10-26 · planeador · — → Proposta · sugestão repetida do programador e do testador (DS-024, DS-027; registo diário)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-05 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-05 · programador · Em desenvolvimento → Pronto para teste · commit 1983c2a
- 2026-11-05 · testador · Pronto para teste → Em teste · início do teste (commit 1983c2a)
- 2026-11-05 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-11-05 · finalizador · Aprovado → Concluído · relatório 1 aprovado; sem commits de código depois do testado; changeset não aplicável (DS-037 ainda não configurou o Changesets)

### DS-052 · Tokens de largura de borda e de anel de focus, e Stylelint sem exceção de `1px`/`2px`

- **Fase do MVP:** Fundações
- **Prioridade:** Média
- **Depende de:** DS-007, DS-029, DS-030 (todas `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** dar às larguras de borda, ao indicador dos separadores e ao anel de focus tokens próprios, em vez dos `1px`/`2px` hoje permitidos como exceção no Stylelint, para que uma mudança de espessura se faça num só sítio e a regra "só tokens" fique sem exceções nas bordas.

**Contexto (verificado no código em 2026-10-26):** há `1px`/`2px` escritos à mão em `border*`, `outline` e `outline-offset` em `styles/focus.css` e nos `.css` de Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Badge, Alert, Toast, Popover, DropdownMenu, Dialog, Card, Table e Tabs (indicador do separador ativo com `2px`, `outline-offset: -2px` e `2px solid Highlight` em `forced-colors`).

**Critérios de aceitação:**
- [ ] Novo ficheiro `packages/tokens/src/primitives/border.json` com `border.width.1` (`1px`) e `border.width.2` (`2px`), e tokens do anel de focus `focus.ring.width` (referência a `border.width.2`) e `focus.ring.offset` (`2px`); o build gera `--ds-border-width-1`, `--ds-border-width-2`, `--ds-focus-ring-width` e `--ds-focus-ring-offset` em `tokens.css` e as chaves correspondentes no objeto `tokens`.
- [ ] Os testes de tokens da DS-004 continuam a passar (prefixo `--ds-`, número de variáveis CSS igual ao de folhas do objeto TypeScript, sem referências por resolver).
- [ ] Em `packages/ui/src/**/*.css`, todas as larguras em `border`, `border-*`, `outline`, `outline-width` e `outline-offset` usam esses tokens; o indicador dos `Tabs` usa `--ds-border-width-2`; o `outline-offset` negativo dos `Tabs` usa `calc(-1 * var(--ds-focus-ring-offset))`; a regra de `forced-colors` dos `Tabs` usa o token de largura.
- [ ] Os separadores de 1px de altura (`DropdownMenuSeparator`, `SelectSeparator`) usam `--ds-border-width-1`. As dimensões `1px` da técnica de `clip` (`VisuallyHidden` e legenda escondida da `Table`) não são bordas e ficam como estão.
- [ ] O Stylelint (DS-007) deixa de aceitar comprimentos literais (`px`, `rem`, `em`) em `border`, `border-*` (exceto `border-radius`, já coberto), `outline`, `outline-width` e `outline-offset`; o comentário no topo de `stylelint.config.js` e o README de `packages/ui` deixam de listar a exceção `1px`/`2px`.
- [ ] Um `.css` temporário com `border: 1px solid var(--ds-color-border-default)` ou `outline-offset: 2px` faz `pnpm lint` falhar (não commitado).
- [ ] Nada muda visualmente: os valores resolvidos são os mesmos de antes (1px nas bordas, 2px no indicador e no anel de focus, offset de 2px).
- [ ] A página "Foundations" do Storybook (DS-006) ganha a secção ou story `Borders`, gerada a partir do objeto `tokens` (sem lista escrita à mão).
- [ ] Tarefas de componentes desenvolvidas depois desta (ex.: DS-031, DS-034, DS-035) já ficam obrigadas aos tokens pelo Stylelint; se uma delas estiver `Em desenvolvimento` ao mesmo tempo, o programador regista em `02-desenvolvimento.md` como resolveu a sobreposição.
- [ ] G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários: teste de tokens que confirma `--ds-border-width-1: 1px`, `--ds-border-width-2: 2px`, `--ds-focus-ring-width` e `--ds-focus-ring-offset` em `dist/tokens.css`; teste Vitest que percorre `packages/ui/src/**/*.css` e falha se alguma declaração `border*` (exceto `border-radius`) ou `outline*` tiver um número seguido de `px`, `rem` ou `em`; o teste de `styles.css` da DS-007 continua a passar.
- Acessibilidade: `pnpm test:a11y` passa sem alterações nas stories existentes, incluindo `FocusRing` e `FocusRing/DarkTheme`; com Tab, o anel de focus continua visível com 2px nos dois temas (story `FocusRing`, `play` que lê `getComputedStyle(el).outlineWidth === '2px'` depois de focar o botão com teclado).
- Visual/Storybook: story `Foundations/Borders`; a story `Tabs/Default` ganha `play` que confirma, em browser real, que o separador ativo tem `border-bottom-width` de `2px`.

**Fora de âmbito:** mudar espessuras ou o aspeto de algum componente, tokens de estilo de borda (`solid`/`dashed`), tokens de largura por componente, `forced-colors` noutros componentes além do que já existe.

**Histórico:**
- 2026-10-26 · planeador · — → Proposta · sugestão do programador e do testador (DS-029, DS-030)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-10 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-10 · programador · Em desenvolvimento → Pronto para teste · commit d00a7dc
- 2026-11-10 · testador · Pronto para teste → Em teste · início do teste (commit d00a7dc)
- 2026-11-10 · testador · Em teste → Aprovado · relatório 1, sem falhas
- 2026-11-10 · finalizador · Aprovado → Concluído · relatório 1; sem commits de código depois de d00a7dc; changeset coberto pelo first-release-components.md

### DS-053 · Sombras semânticas por tema e Card: elevação no tema escuro e palavras longas

- **Fase do MVP:** Layout e dados
- **Prioridade:** Média
- **Depende de:** DS-005, DS-029, DS-052 (a DS-052 altera também `Card.css`; esta tarefa vem a seguir para não haver alterações cruzadas)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** tornar a elevação visível no tema escuro (onde as sombras pretas de baixa opacidade quase não se veem) com tokens de sombra que mudam por tema, e impedir que uma palavra longa sem espaços transborde do `Card`.

**Contexto (verificado no código em 2026-10-26):** as sombras primitivas (`shadow.sm|md|lg`) usam preto com opacidade 0,05–0,1 e são as mesmas nos dois temas; o `Card elevated` tem borda transparente e `--ds-shadow-md`; Tooltip, Popover, DropdownMenu e Select usam `--ds-shadow-md`, Dialog e Toast usam `--ds-shadow-lg`; `Card.css` não define `overflow-wrap`.

**Critérios de aceitação:**
- [ ] Novas sombras primitivas para fundos escuros, `shadow.strong.md` e `shadow.strong.lg`, com a mesma geometria de `md` e `lg` e preto com opacidade ≥ 0,5.
- [ ] Novos tokens semânticos em `light.json` e `dark.json` (mesmas chaves nos dois, como exige a DS-005): `shadow-raised` (cartões), `shadow-floating` (Tooltip, Popover, DropdownMenu, Select) e `shadow-modal` (Dialog, Toast). No tema claro referenciam as sombras atuais (`md`, `md`, `lg`), de modo que o tema claro não muda; no tema escuro referenciam `strong.md`, `strong.md` e `strong.lg`.
- [ ] Novo token semântico `color-border-raised`: no tema claro referencia o mesmo primitivo de `color-bg-surface` (a borda fica invisível sobre o próprio cartão, como hoje); no tema escuro referencia o mesmo primitivo de `color-border-default`. Só referencia primitivos (sem valores literais).
- [ ] `Card elevated` usa `box-shadow: var(--ds-shadow-raised)` e `border-color: var(--ds-color-border-raised)`; os seis overlays passam a usar `--ds-shadow-floating` ou `--ds-shadow-modal`; em `packages/ui/src/**/*.css` deixa de haver referências diretas a `--ds-shadow-sm|md|lg`.
- [ ] `Card` (e as subpartes de texto) com `overflow-wrap: anywhere` e `min-width: 0`, para que uma palavra longa quebre dentro do cartão também quando o cartão está dentro de um `Grid` ou de um `Stack`.
- [ ] Os testes de temas da DS-005 continuam a passar (mesmas chaves nos dois temas, sem referências por resolver) e os pares de contraste existentes não mudam.
- [ ] G1 a G3 (sem dependências novas); C1 a C5 (testes e stories acrescentam-se à pasta `Card` e às dos overlays apenas onde indicado).

**Testes exigidos:**
- Unitários: teste de tokens que confirma que `shadow-raised`, `shadow-floating`, `shadow-modal` e `color-border-raised` existem nos dois temas e que, no tema escuro, as sombras têm opacidade ≥ 0,5 (lida do valor gerado); teste Vitest que percorre `packages/ui/src/**/*.css` e falha se encontrar `--ds-shadow-sm`, `--ds-shadow-md` ou `--ds-shadow-lg`; os testes existentes do `Card` continuam a passar.
- Acessibilidade: axe sem violações; `pnpm test:a11y` passa em todas as stories `DarkTheme` dos componentes alterados.
- Visual/Storybook: nova story `Card/LongWord` (cartão com 240px de largura máxima, título e texto com uma palavra de 200 caracteres sem espaços) com `play` que falha se `scrollWidth > clientWidth` no cartão; a story `Card/InGrid` ganha o mesmo caso dentro de um `Grid` com `play` equivalente; a story `Card/DarkTheme` ganha `play` que confirma, em browser real, que o cartão `elevated` tem `border-top-color` diferente de `rgba(0, 0, 0, 0)` e `box-shadow` diferente de `none`.

**Fora de âmbito:** escala de elevação com mais níveis, superfícies mais claras por nível de elevação no tema escuro, contraste mínimo da borda do cartão (o cartão não é um controlo; a WCAG 1.4.11 não o exige), alterar a geometria das sombras do tema claro.

**Histórico:**
- 2026-10-26 · planeador · — → Proposta · sugestão do programador e do testador (DS-029)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-11 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-11 · programador · Em desenvolvimento → Pronto para teste · commit 9de2315
- 2026-11-11 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-11 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-11-11 · finalizador · Aprovado → Concluído · changeset acrescentado a first-release-components.md; registo em 04-concluded.md

### DS-054 · `@storybook/test` nos `play` de interação das stories

- **Fase do MVP:** Fundações
- **Prioridade:** Média
- **Depende de:** DS-003, DS-033, DS-034 (todas `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** fazer com que os `play` de interação das stories usem o teclado e o rato através do `userEvent` e as verificações através do `expect` do `@storybook/test`, em vez de `focus()`, `click()` e `KeyboardEvent` despachados à mão, para que as stories `KeyboardInteraction` provem de facto o teclado num browser real.

**Contexto (verificado no código em 2026-10-26):** o `@storybook/test` não está instalado (as tarefas anteriores não o podiam acrescentar, pela G2). O `play` de `Table/SortKeyboardInteraction` usa `focus()` + `click()`; os de `Select`, `Tooltip`, `Popover`, `DropdownMenu` e `Dialog` despacham `KeyboardEvent` ou chamam `click()`; os `play` verificam com `throw new Error`. Há 12 ocorrências de `new KeyboardEvent`, `dispatchEvent(` ou `.click()` em 8 ficheiros de stories (`Button`, `Toast`, `Tooltip`, `Popover`, `DropdownMenu`, `Select`, `Table`, `Dialog`). **Atualização de 2026-10-27:** a DS-034 acrescentou 2 ocorrências de `.click()` em `Pagination.stories.tsx` (story `KeyboardInteraction`, que a especificação da DS-034 pedia "só com Enter"); são hoje 14 linhas em 9 ficheiros. A `Accordion` (DS-031) não tem `play` de interação.

**Critérios de aceitação:**
- [ ] `@storybook/test` instalado com a mesma versão menor do Storybook já usado (8.6.x), como devDependency de `packages/ui` (onde as stories são verificadas pelo `pnpm typecheck`) e, se o Storybook o exigir para resolver, de `apps/docs`.
- [ ] Nas stories de `packages/ui/src`, `grep -nE "new KeyboardEvent|dispatchEvent\(|\.click\(\)"` não devolve resultados: todas as interações dos `play` usam `userEvent` (`click`, `tab`, `keyboard`, `hover`) e `within(canvasElement)` ou `screen` para encontrar os elementos.
- [ ] `Table/SortKeyboardInteraction`: chega ao primeiro cabeçalho ordenável com `userEvent.tab()`, ativa a ordenação com `{Enter}` (asc) e com espaço (desc), e verifica com `expect` o `aria-sort`, a primeira célula e que o focus continua no botão.
- [ ] As stories `KeyboardInteraction` de `Select`, `Tooltip`, `Popover`, `DropdownMenu` e `Dialog`, e as stories `Button/LoadingToggle` e `Toast/AfterLoading`, cobrem as mesmas teclas e verificações que cobrem hoje, agora com `userEvent` e `expect` (com `waitFor` ou `findBy*` onde há animações ou portais), sem `setTimeout` de duração fixa.
- [ ] `Pagination/KeyboardInteraction`: foca o botão "seguinte" com `userEvent.tab()` (não com `focus()`), avança até à última página só com `userEvent.keyboard('{Enter}')`, e verifica com `expect`, a cada passo, que `aria-current="page"` está na página esperada e que `document.activeElement` continua a ser o botão "seguinte"; na última página, mais um `{Enter}` não muda a página e o botão tem `aria-disabled="true"`.
- [ ] Se a DS-035 já estiver `Concluído` quando esta tarefa começar, `DataTable/KeyboardInteraction` também fica coberta pelo critério do `grep` acima e passa a usar `userEvent` e `expect`; se não estiver, a DS-035 segue a convenção registada em `apps/docs/README.md` quando for feita depois.
- [ ] Os restantes `play` que só medem dimensões (ex.: `Sizes`) podem manter-se; se forem tocados, passam a usar `expect`.
- [ ] O comportamento nativo que o `userEvent` não reproduz (ex.: scroll horizontal com as setas em `Table/HorizontalScroll`) continua no `postVisit` de `apps/docs/.storybook/test-runner.ts`, com teclas reais do Playwright; esta divisão fica escrita em `apps/docs/README.md`, junto com a convenção de que os `play` novos (ex.: DS-031, DS-034, DS-035) usam `@storybook/test`.
- [ ] `pnpm test:a11y` corre os `play` migrados e passa; o painel "Interactions" do Storybook mostra os passos dessas stories.
- [ ] G1 a G3 (dependência nova: `@storybook/test`); nenhuma alteração ao código dos componentes.

**Testes exigidos:**
- Unitários: não aplicável (os testes Vitest existentes não mudam e continuam a passar).
- Acessibilidade: `pnpm test:a11y` com código 0, cobrindo os `play` migrados; prova negativa temporária: mudar o `aria-sort` esperado em `Table/SortKeyboardInteraction` para um valor errado faz `pnpm test:a11y` falhar e identificar a story (não commitado); segunda prova negativa: acrescentar temporariamente `onKeyDown={(e) => e.preventDefault()}` ao botão de ordenação faz a mesma story falhar no passo do Enter (não commitado); terceira prova negativa: acrescentar temporariamente `tabIndex={-1}` ao botão "seguinte" da `Pagination` quando está desativado faz `Pagination/KeyboardInteraction` falhar (não commitado).
- Visual/Storybook: as stories migradas listadas acima (incluindo `Pagination/KeyboardInteraction`), abertas no Storybook, mostram os passos no painel "Interactions" sem erros.

**Fora de âmbito:** testes de componentes com Playwright fora do Storybook, `@storybook/experimental-addon-test`/Vitest em browser, migrar o `play` de stories que não têm interação, alterar o CI (ficheiro do João).

**Histórico:**
- 2026-10-26 · planeador · — → Proposta · sugestão repetida do programador e do testador (DS-010, DS-018, DS-021, DS-033; registo diário)
- 2026-10-27 · planeador · Proposta (sem mudança de estado) · especificação revista: absorve a migração de `Pagination/KeyboardInteraction` sugerida na conclusão da DS-034 (critério, prova negativa e dependência DS-034); a DS-035 fica abrangida se já estiver concluída
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-11 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-11 · programador · Em desenvolvimento → Pronto para teste · commit 05286f5
- 2026-11-11 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-11 · testador · Em teste → Aprovado · relatório 1 (03-testing.md), sem falhas
- 2026-11-11 · finalizador · Aprovado → Concluído · changeset não aplicável (só stories e devDependencies); registo em 04-concluded.md

### DS-055 · GridItem: validação de `colSpan` e limite ao número de colunas

- **Fase do MVP:** Layout e dados
- **Prioridade:** Baixa
- **Depende de:** DS-028 (`Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** impedir que um `colSpan` inválido gere CSS inválido em silêncio e que um `colSpan` maior do que o número de colunas crie colunas implícitas que partem a grelha.

**Contexto (verificado no código em 2026-10-26):** `GridItem` escreve qualquer número em `data-col-span` e em `--ds-grid-col-span`; `0`, negativos, decimais e `NaN` geram `grid-column: span 0` (ou equivalente), que o navegador ignora; o JSDoc diz que um span maior do que `columns` cria colunas implícitas.

**Critérios de aceitação:**
- [ ] Só são aceites inteiros ≥ 1. Um `colSpan` inválido (`0`, negativo, decimal, `NaN`, `Infinity`) é ignorado: o elemento não recebe `data-col-span` nem `--ds-grid-col-span` e ocupa uma coluna.
- [ ] Fora de produção, um `colSpan` inválido emite um único `console.warn` por elemento com o valor recebido (ex.: `GridItem: colSpan must be a whole number ≥ 1, received 1.5`); em produção não emite nada. O mecanismo para distinguir produção fica registado em `02-desenvolvimento.md` e não pode partir a renderização no servidor nem o build ESM/CJS.
- [ ] O `Grid` partilha por contexto o valor de `columns` quando é numérico; dentro dele, um `colSpan` maior do que `columns` é limitado a `columns` (e é esse o valor em `data-col-span`). Com `minColumnWidth` (número de colunas desconhecido) ou fora de um `Grid`, o valor válido mantém-se.
- [ ] O JSDoc de `colSpan` descreve as duas regras (valores aceites e limite) e substitui a nota sobre colunas implícitas.
- [ ] G1 a G3 (sem dependências novas); C1 a C5 (testes e stories acrescentam-se à pasta `Grid`).

**Testes exigidos:**
- Unitários: `colSpan` `0`, `-1`, `1.5` e `NaN` → sem `data-col-span`, sem custom property e `console.warn` chamado uma vez com o valor; `colSpan={2}` continua igual ao comportamento da DS-028; `colSpan={5}` dentro de `Grid columns={3}` → `data-col-span="3"`; `colSpan={5}` dentro de `Grid minColumnWidth="10rem"` → `data-col-span="5"`; nenhum aviso com valores válidos; os testes existentes continuam a passar.
- Acessibilidade: axe sem violações; nada muda na árvore de acessibilidade.
- Visual/Storybook: nova story `Grid/SpanClamped` (`columns={3}` com um item `colSpan={5}`) com `play` que confirma, em browser real, que a largura do item é igual à largura de conteúdo do `Grid` e que a grelha continua com 3 colunas (`getComputedStyle(grid).gridTemplateColumns` tem 3 valores).

**Fora de âmbito:** `rowSpan`, `colStart`, `colSpan` responsivo por breakpoint, validação das outras props do `Grid`.

**Histórico:**
- 2026-10-26 · planeador · — → Proposta · sugestão do testador (DS-028)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-12 · programador · Em desenvolvimento → Pronto para teste · commit b0e40b7
- 2026-11-12 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-12 · testador · Em teste → Aprovado · relatório 1 aprovado
- 2026-11-12 · finalizador · Aprovado → Concluído · changeset acrescentado ao first-release-components.md

### DS-056 · Button e IconButton: prop `focusableWhenDisabled` e Pagination a usá-la

- **Fase do MVP:** Formulários
- **Prioridade:** Média
- **Depende de:** DS-021, DS-034 (todas `Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** dar ao `Button` (e, por herança, ao `IconButton`) uma forma suportada de ficar desativado sem sair da ordem de Tab, para que o padrão `aria-disabled` focável deixe de ser escrito à mão em cada componente (hoje só na `Pagination`) e tenha o mesmo bloqueio de clique, de envio de formulário e de navegação que o `loading` já tem.

**Contexto (verificado no código em 2026-10-27):** em `Button.tsx`, `disabled` num `<button>` nativo usa o atributo `disabled`; com `asChild` põe `aria-disabled` e `tabIndex={-1}`. O `loading` já usa `aria-disabled` focável com `blockClick` em captura. `Pagination.tsx` repete à mão `aria-disabled`/`data-disabled` e o bloqueio do clique nos botões anterior e seguinte (linhas 113–114 e 147–148), sem passar `disabled` ao `IconButton`. Sugestão do programador e do finalizador na conclusão da DS-034.

**Critérios de aceitação:**
- [ ] `ButtonProps` ganha `focusableWhenDisabled?: boolean` (omissão `false`). Sem `disabled`, a prop não tem efeito nenhum (nem atributos nem `data-*`).
- [ ] Com `disabled` e `focusableWhenDisabled` num `<button>` nativo: sem atributo `disabled`, com `aria-disabled="true"` e `data-disabled`, sem `tabIndex={-1}`; o clique é bloqueado em captura como no `loading` (`onClick` não é chamado; com `type="submit"`, o formulário não é enviado, nem por clique nem por Enter num campo do mesmo formulário).
- [ ] Com `asChild` (ex.: `<a href>`): `aria-disabled="true"`, `data-disabled`, sem `tabIndex={-1}`, e o clique não navega (`defaultPrevented`).
- [ ] Com `loading` ao mesmo tempo, o botão continua focável (a prop prevalece sobre a regra "se `disabled` também estiver, `disabled` ganha" do JSDoc de `loading`, que é atualizado).
- [ ] O aspeto desativado é o mesmo de hoje (`[data-disabled]`); o `Button.css` não muda.
- [ ] `IconButton` aceita a mesma prop e passa-a ao `Button` (o nome acessível obrigatório mantém-se).
- [ ] O JSDoc de `focusableWhenDisabled` explica quando usar: quando o próprio controlo focado pode ficar desativado em consequência da sua ativação (ex.: "seguinte" na última página), para o focus não se perder; e que, por omissão, `disabled` continua a tirar o botão da ordem de Tab.
- [ ] `Pagination.tsx` passa a usar `disabled={!canPrevious}`/`disabled={!canNext}` com `focusableWhenDisabled` nos dois `IconButton`, sem `aria-disabled`, `data-disabled` nem bloqueio do clique escritos à mão; o JSDoc da `Pagination` deixa de descrever uma "exceção" implementada no componente e passa a referir a prop. O HTML gerado nos limites é o mesmo de antes (`aria-disabled="true"`, `data-disabled`, sem `disabled`, sem `tabindex`).
- [ ] Os testes existentes da DS-010, DS-011, DS-021 e DS-034 continuam a passar sem alterar o que verificam; as stories da `Pagination` não são alteradas (a DS-054 também as altera).
- [ ] G1 a G3 (sem dependências novas); C1 a C5 (testes e stories acrescentam-se às pastas `Button` e `IconButton`).

**Testes exigidos:**
- Unitários: sem `disabled`, `focusableWhenDisabled` não acrescenta atributos; com os dois, `<button>` sem `disabled`, com `aria-disabled="true"` e `data-disabled`; `onClick` não é chamado ao clicar; `type="submit"` dentro de um `<form>`: `onSubmit` não é chamado ao clicar no botão nem ao carregar Enter num `Input` do mesmo formulário; `asChild` com `<a href>`: sem `tabindex="-1"` e evento de clique com `defaultPrevented`; `loading` + `disabled` + `focusableWhenDisabled` continua focável; o mesmo conjunto essencial (atributos, clique bloqueado, focável) para o `IconButton`.
- Acessibilidade: axe sem violações; teclado: Tab chega ao botão desativado focável; Enter e Espaço não chamam `onClick`; um botão focado que passa a `disabled` com `focusableWhenDisabled` (rerender) mantém `document.activeElement`, e sem a prop o focus sai do botão (comportamento atual, documentado no teste).
- Visual/Storybook: novas stories `Button/FocusableWhenDisabled` (com a descrição de quando usar) e `IconButton/FocusableWhenDisabled`; as stories `DarkTheme` do `Button` e do `IconButton` ganham um exemplo com a prop; `Pagination/FirstPage`, `LastPage` e `KeyboardInteraction` continuam a passar `pnpm test:a11y` sem alterações.

**Fora de âmbito:** aplicar a prop a outros componentes (Checkbox, Switch, Select, itens de menu), anunciar o motivo da desativação (`aria-describedby` com explicação), mudar o aspeto visual do estado desativado.

**Histórico:**
- 2026-10-27 · planeador · — → Proposta · sugestão do programador e do finalizador (DS-034)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-12 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-12 · programador · Em desenvolvimento → Pronto para teste · commit dd8c6ce
- 2026-11-12 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-12 · testador · Em teste → Aprovado · relatório 1, todas as verificações e critérios verdes
- 2026-11-12 · finalizador · Aprovado → Concluído · changeset da primeira versão atualizado, registo em 04-concluded.md

### DS-057 · Palavras longas no Accordion e no Dialog (`overflow-wrap`)

- **Fase do MVP:** Layout e dados
- **Prioridade:** Baixa
- **Depende de:** DS-025, DS-031 (todas `Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** impedir que uma palavra longa sem espaços (URL, identificador, nome de ficheiro) transborde do gatilho ou do painel do `Accordion` e do título, descrição ou corpo do `Dialog`, como já acontece corretamente em `Alert`, `Toast`, `Tooltip` e `Popover` (que usam `overflow-wrap: anywhere`).

**Contexto (verificado no código em 2026-10-27):** `Accordion.css` e `Dialog.css` não definem `overflow-wrap`; o texto do gatilho do `Accordion` está em `.ds-accordion__trigger-label`, filho de um `flex` sem regra CSS própria (o `min-width: auto` impede-o de encolher, empurrando o `ChevronDownIcon` para fora); `.ds-dialog__body` tem `overflow-y: auto`, pelo que uma palavra longa gera scroll horizontal em vez de quebrar. O `Card` é tratado na DS-053 e fica fora desta tarefa. Nota do testador na DS-031.

**Critérios de aceitação:**
- [ ] `Accordion.css`: `.ds-accordion__trigger-label` com `min-width: 0`, `flex: 1 1 auto` e `overflow-wrap: anywhere`; `.ds-accordion__content-inner` com `overflow-wrap: anywhere`. O `ChevronDownIcon` mantém `flex-shrink: 0` e fica sempre visível dentro do gatilho.
- [ ] `Dialog.css`: `.ds-dialog__title`, `.ds-dialog__description` e `.ds-dialog__body` com `overflow-wrap: anywhere`; se o cabeçalho for `flex`, o título tem também `min-width: 0` para o botão de fechar não ser empurrado para fora.
- [ ] Texto normal (com espaços) não muda de aspeto: só quebra dentro de palavras quando uma palavra não cabe sozinha na linha.
- [ ] Sem valores escritos à mão (Stylelint verde); nenhuma alteração ao `.tsx` dos dois componentes nem à API.
- [ ] Se a DS-052 estiver `Em desenvolvimento` ao mesmo tempo (também altera estes `.css`), o programador regista em `02-desenvolvimento.md` como resolveu a sobreposição.
- [ ] G1 a G3 (sem dependências novas); C1 a C5 (testes e stories acrescentam-se às pastas `Accordion` e `Dialog`).

**Testes exigidos:**
- Unitários: em `Accordion.css.test.ts`, verificação de `overflow-wrap: anywhere` e `min-width: 0` nas regras indicadas; novo `Dialog.css.test.ts` (ou o existente, se houver) com `overflow-wrap: anywhere` no título, na descrição e no corpo; os testes existentes continuam a passar.
- Acessibilidade: axe sem violações; nada muda no teclado nem na árvore de acessibilidade (os testes existentes de teclado da DS-025 e da DS-031 continuam a passar).
- Visual/Storybook: nova story `Accordion/LongWord` (contentor com 240px de largura máxima; um gatilho e um painel aberto com uma palavra de 200 caracteres sem espaços) com `play` que falha se `scrollWidth > clientWidth` no gatilho ou no painel e se o `ChevronDownIcon` ficar fora do retângulo do gatilho (`getBoundingClientRect`); nova story `Dialog/LongWord` (aberto, `size="sm"`, título, descrição e corpo com uma palavra de 200 caracteres) com `play` que falha se `scrollWidth > clientWidth` no diálogo ou no corpo e se o botão de fechar ficar fora do retângulo do diálogo; as stories `DarkTheme` continuam a passar.

**Fora de âmbito:** `Card` (DS-053), `Tabs` (os separadores não quebram linha por desenho), itens de `Select` e `DropdownMenu`, células da `Table` (o contentor tem scroll horizontal por desenho), truncagem com reticências.

**Histórico:**
- 2026-10-27 · planeador · — → Proposta · sugestão do testador e do finalizador (DS-031)
- 2026-11-05 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-04)
- 2026-11-13 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-13 · programador · Em desenvolvimento → Pronto para teste · commit 07b77fd
- 2026-11-13 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-13 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todas as verificações e critérios verdes
- 2026-11-13 · finalizador · Aprovado → Concluído · changeset da primeira versão atualizado, registo em 04-concluded.md

### DS-058 · Páginas de fundações no Storybook: sombras semânticas e larguras de borda por token

- **Fase do MVP:** Fundações
- **Prioridade:** Baixa
- **Depende de:** DS-006, DS-052, DS-053 (todas `Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** alinhar as páginas de fundações do Storybook (`apps/docs/src/foundations`) com as regras que os componentes já seguem: a superfície de exemplo usa a sombra semântica do tema (e não a primitiva, quase invisível no tema escuro), as sombras semânticas `raised`, `floating` e `modal` ficam documentadas nos dois temas, e as larguras de borda deixam de estar escritas à mão.

**Contexto (verificado no código em 2026-11-12):** `apps/docs/src/foundations/Theme.stories.tsx` (linhas 21 e 23) usa `border: '1px solid …'` e `boxShadow: 'var(--ds-shadow-sm)'`; a DS-053 só proibiu `--ds-shadow-sm|md|lg` em `packages/ui/src/**/*.css` (teste `shadow-tokens.css.test.ts`), e a DS-052 só tratou os `.css`. A story `Foundations/Scales › Shadows` lista apenas `tokens.shadow` (primitivas `sm`, `md`, `lg`, `strong.md`, `strong.lg`); os tokens semânticos `shadow-raised|floating|modal` (exportados em `themes.light.shadow` e `themes.dark.shadow` de `@up201905892/tokens`) não aparecem em nenhuma página. Há ainda larguras literais em `Colors.stories.tsx` (linhas 30 e 98: `1px`) e em `Scales.stories.tsx` (linha 137: `2px`, story `Radii`). Apontado pelo programador, pelo testador e pelo finalizador da DS-053 e perguntado ao João no registo diário de 2026-11-11.

**Critérios de aceitação:**
- [ ] `Theme.stories.tsx`: a superfície usa `boxShadow: 'var(--ds-shadow-raised)'` e `border: 'var(--ds-border-width-1) solid var(--ds-color-border-default)'`.
- [ ] `Colors.stories.tsx` e `Scales.stories.tsx`: os `1px` e `2px` das bordas passam a `var(--ds-border-width-1)` e `var(--ds-border-width-2)`, sem mudança visual (os valores resolvidos são os mesmos).
- [ ] `grep -rnE "\-\-ds-shadow-(sm|md|lg)\b|'[0-9]+px solid|\"[0-9]+px solid" apps/docs/src` não devolve resultados (a story `Shadows` continua a mostrar as primitivas, mas lê os nomes a partir do objeto `tokens`, por isso não os escreve à mão).
- [ ] A story `Foundations/Scales › Shadows` ganha uma secção "Semantic shadows" com os tokens de `themes.light.shadow` e `themes.dark.shadow`, um painel por tema com o respetivo `data-theme` (mesmo padrão da secção de tokens semânticos de `Colors.stories.tsx`), cada linha com o nome da CSS variable, o valor e uma amostra com `box-shadow: var(<token>)` sobre `--ds-color-bg-surface`. A lista é gerada a partir do objeto `themes` (um token semântico novo aparece sem editar a story).
- [ ] A secção existente das primitivas indica, num parágrafo curto em inglês, que os componentes usam as sombras semânticas e que as primitivas não devem ser usadas diretamente.
- [ ] Nenhuma alteração em `packages/` nem nos tokens; nenhum componente muda.
- [ ] G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários: não aplicável (`apps/docs` não tem Vitest; os testes existentes continuam a passar).
- Acessibilidade: `pnpm test:a11y` passa em todas as stories de `Foundations/*`, incluindo `Foundations/Theme/DarkTheme` e a story `Shadows` com os dois painéis de tema (contraste do texto dos rótulos ≥ 4,5:1 em cada painel).
- Visual/Storybook: `Foundations/Theme/DarkTheme` ganha `play` que, em browser real, confirma que o `box-shadow` calculado da superfície é diferente de `none` e igual ao valor de `--ds-shadow-raised` lido com `getComputedStyle(document.documentElement)` no tema escuro (e, portanto, diferente do `--ds-shadow-sm`); `Foundations/Scales › Shadows` ganha `play` que confirma que existem 3 amostras semânticas por painel de tema e que, no painel `dark`, o `box-shadow` calculado da amostra `raised` é diferente do da mesma amostra no painel `light`. Prova negativa (não commitada): repor `var(--ds-shadow-sm)` na `Theme.stories.tsx` faz o `play` de `DarkTheme` falhar.

**Fora de âmbito:** mudar valores ou nomes de tokens; mover a story `Borders` para `Foundations/Borders` (pergunta ainda aberta ao João no registo diário); regra de ESLint ou teste automático para estilos inline em `apps/docs`; estilos inline de `apps/example` (a DS-052 já tratou o `layout.css`); páginas de "Getting started" e guias de temas (DS-042, DS-043).

**Histórico:**
- 2026-11-12 · planeador · — → Proposta · observação do programador, do testador e do finalizador da DS-053; pergunta ao João no registo diário de 2026-11-11
- 2026-11-13 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-13)
- 2026-11-17 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-17 · programador · Em desenvolvimento → Pronto para teste · commit 8bb9445
- 2026-11-17 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-17 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, todas as verificações e critérios verdes
- 2026-11-17 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem commits de produção depois de 8bb9445; changeset não aplicável (apps/docs é privado)

### DS-059 · Helper de axe: causa e estabilização do teste intermitente "fails for an img without alt"

- **Fase do MVP:** Fundações
- **Prioridade:** Média
- **Depende de:** DS-009 (`Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** encontrar a causa de o `expectNoA11yViolations` ter, uma vez, deixado passar um `<img>` sem `alt`, e tornar o helper e o seu teste deterministas. Um falhanço intermitente já parou o ciclo (DS-037, 2026-11-06); e, como o mesmo helper corre nos testes de axe de todos os componentes, um falso negativo intermitente pode esconder violações reais (falso verde).

**Contexto (verificado no código em 2026-11-13):** `packages/ui/test/a11y.ts` chama `axe(container)` do `vitest-axe` (`^0.1.0`) sem opções e lança erro se `violations` não estiver vazio. `packages/ui/test/a11y.test.tsx` renderiza `<img src="x.png" />` e espera `rejects.toThrow(/image-alt/)`. Em 2026-11-06 este teste falhou porque o helper resolveu sem violações (990/991; registo diário de 2026-11-06 e entrada da DS-037 em `02-desenvolvimento.md`); em 2026-11-09, sem alterações de código, passou em três execuções seguidas. A configuração do Vitest (`packages/ui/vitest.config.ts`) usa `jsdom`, `globals: true`, um `globalSetup` que gera o `dist` dos tokens e o setup partilhado `test/setup.ts` (polyfills dos primitivos Radix). Causa por identificar. Pedido do João (aprovacoes.md, 2026-11-13, Responder DS-009).

**Critérios de aceitação:**
- [ ] Reprodução medida: comando ou script documentado em `02-desenvolvimento.md` que corre `packages/ui/test/a11y.test.tsx` 100 vezes isolado e a suite completa do pacote (`pnpm --filter @up201905892/ui test`) 20 vezes, e conta as falhas desse teste; a contagem é registada antes e depois da correção. O script, se for um ficheiro, fica fora de `packages/*/src` e não entra em `pnpm test`; ficheiros temporários ficam fora do repositório.
- [ ] Causa registada em `02-desenvolvimento.md`, com prova (ex.: o resultado do axe para a regra `image-alt` em `violations`, `incomplete` ou `inapplicable`; ordem dos ficheiros de teste no worker; versões resolvidas no lockfile). São verificadas, e marcadas como confirmadas ou descartadas com o motivo, pelo menos estas hipóteses: (a) chamadas ao axe concorrentes ou sobrepostas no mesmo worker; (b) estado do `document` deixado por testes anteriores no mesmo worker (elementos fora do `container`, `aria-hidden` ou `inert` deixados no `body` por overlays Radix, limpeza do Testing Library); (c) a regra `image-alt` a sair em `incomplete` em vez de `violations` (visibilidade calculada no jsdom); (d) versões de `axe-core`, `vitest-axe` e `jsdom` resolvidas no `pnpm-lock.yaml`; (e) tempo limite do teste sob carga.
- [ ] Correção aplicada à causa: depois dela, 0 falhas nas 100 execuções isoladas e nas 20 da suite completa (contagem colada em `02-desenvolvimento.md`).
- [ ] Se a causa não for encontrada depois das cinco hipóteses, a tarefa aplica a mitigação mais restrita que deixe as execuções acima a verde (ex.: `runOnly` com as tags `wcag2a`, `wcag2aa`, `wcag21a` e `wcag21aa`, as mesmas do `pnpm test:a11y` da DS-003; serialização das chamadas ao axe), descreve-a no JSDoc do helper como mitigação e regista o caso em "Decisões para o João". Não são aceites: `retry` do teste, `skip`/`todo`, apagar o teste, nem aumentar tempos limite sem prova de que a causa é o tempo.
- [ ] O helper continua a apanhar violações reais: `a11y.test.tsx` ganha dois casos negativos, um `<button>` sem nome acessível (`button-name`) e um `<input>` sem rótulo (`label`), e cada caso negativo verifica o id da regra na mensagem de erro; o caso positivo existente mantém-se.
- [ ] A assinatura pública do helper não muda (`expectNoA11yViolations(container: Element): Promise<void>`); nenhum teste de componente é alterado, salvo se a causa estiver nele (nesse caso, cada ficheiro alterado e o motivo ficam listados em `02-desenvolvimento.md`).
- [ ] Nenhum ficheiro em `.github/` é alterado; se a correção precisar de mudar o CI, o pedido fica em "Decisões para o João".
- [ ] G1 a G3 (sem dependências novas; uma atualização de `axe-core` ou `vitest-axe` só é aceite se a causa for a versão, com a prova registada); sem changeset (código de teste, não publicado).

**Testes exigidos:**
- Unitários: os quatro casos de `a11y.test.tsx` (caso positivo, `image-alt`, `button-name`, `label`); se a causa for concorrência ou estado partilhado, um teste que a reproduz de forma determinista (ex.: duas chamadas ao helper em paralelo com `Promise.all`; ou um overlay Radix aberto e fechado antes da verificação) e que passa depois da correção.
- Acessibilidade: `pnpm test` (todos os testes de axe dos componentes) e `pnpm test:a11y` continuam verdes; nenhum teste de componente que passava passa a falhar.
- Visual/Storybook: não aplicável.
- Verificação manual no terminal: as 100 + 20 execuções descritas nos critérios, antes e depois da correção, com as contagens registadas; o testador repete pelo menos 30 execuções isoladas e 5 da suite completa e regista o resultado no relatório.

**Fora de âmbito:** o `test-runner.ts` do Storybook (`axe-playwright`), regras do axe novas ou desativadas, migração do `vitest-axe` para outra biblioteca sem que a causa o exija, testes de axe de `apps/example` (salvo se usarem este helper e a causa for a mesma).

**Histórico:**
- 2026-11-13 · planeador · — → Proposta · pedido do João (aprovacoes.md, 2026-11-13, Responder DS-009): encontrar a causa e estabilizar o teste intermitente do helper de axe
- 2026-11-20 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-20)
- 2026-11-20 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-20 · programador · Em desenvolvimento → Pronto para teste · commit 895d6ac
- 2026-11-20 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-20 · testador · Em teste → Aprovado · relatório 1 (03-testing.md): checks verdes, 30 isoladas e 5 da suite sem falhas; causa não encontrada, mitigação permitida pelo critério
- 2026-11-20 · finalizador · Aprovado → Concluído · relatório 1 aprovado (895d6ac), sem código de produção posterior; changeset não aplicável (só helper de teste, não publicado)

### DS-060 · Build tree-shakeable de `@up201905892/ui`

- **Fase do MVP:** Publicação
- **Prioridade:** Alta
- **Depende de:** DS-036, DS-010 a DS-035, DS-051 a DS-057 (todas `Concluído`). Não depende da DS-038: é a DS-038 que precisa desta tarefa (ver nota ao João no histórico da DS-038).
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** fazer com que `import { Button } from '@up201905892/ui'` leve só o código do `Button` e do que ele usa, e não a biblioteca inteira, para que a medição por componente da DS-038 (< 5 kB gzip) seja possível e o requisito de tamanho do MVP seja real.

**Contexto (verificado no código e no registo da DS-038 em 2026-11-16):** `packages/ui/tsup.config.ts` gera um único `dist/index.js` a partir de `src/index.ts` (`format: ['esm', 'cjs']`, externos só `react` e `react-dom`). O `package.json` já declara `"sideEffects": ["**/*.css"]`. Medido no commit 317140f: as 70 entradas por export ficam entre 8,05 e 8,66 kB gzip e a biblioteca inteira mede 9,44 kB; o bundle de `import { Button }` contém `@radix-ui/react-dialog` e `ds-dialog`. Causa apontada pelo programador: cada componente é seguido de `Nome.displayName = '…'` (atribuição que o esbuild mantém como efeito secundário) e as chamadas `forwardRef(...)`/`createContext(...)` não têm `/* @__PURE__ */`; anotar só as chamadas com um plugin do esbuild não bastou. O teste `packages/ui/src/size-limit.test.ts` › "keeps the unrelated code out of an `import { Button }` bundle" está marcado `it.fails` à espera desta tarefa.

**Critérios de aceitação:**
- [ ] A abordagem escolhida (ex.: `displayName` definido sem efeito secundário de topo, com `/* @__PURE__ */` nas chamadas de `forwardRef`/`createContext`/`Object.assign`; `treeshake` do tsup; vários pontos de entrada internos com `splitting`) fica descrita em `02-desenvolvimento.md` com o motivo, e as alternativas experimentadas e descartadas com o resultado medido.
- [ ] A API pública não muda: o `exports` do `package.json` mantém exatamente as entradas `"."`, `"./styles.css"` e `"./package.json"` (sem subcaminhos novos como `@up201905892/ui/button`); `Object.keys(await import('@up201905892/ui'))` é igual antes e depois (lista colada em `02-desenvolvimento.md` ou verificada por teste); `dist/index.js`, `dist/index.cjs`, `dist/index.d.ts` e `dist/index.d.cts` continuam a existir (chunks internos adicionais são permitidos).
- [ ] Todos os componentes continuam com `displayName` igual ao nome exportado (C2): um teste percorre os exports de `src/index.ts` que são componentes React e verifica o `displayName` de cada um.
- [ ] No teste `size-limit.test.ts`, o caso de tree-shaking passa de `it.fails` para `it` e passa: o bundle de `import { Button }` (esbuild, externos como na DS-038) não contém `@radix-ui/react-dialog` nem `ds-dialog`. O comentário "KNOWN FAILURE" é removido.
- [ ] O mesmo teste ganha mais dois casos com `it`: `import { Stack }` não contém `@radix-ui/` nem `ds-button`; `import { Badge }` não contém `@radix-ui/` nem `ds-dialog`.
- [ ] Os builds ESM e CJS continuam a carregar: `node -e "require('@up201905892/ui')"` e `node --input-type=module -e "import('@up201905892/ui')"`, a partir de `apps/docs`, terminam sem erro; o teste de metadados da DS-036 (`package-metadata.test.ts`) continua a passar.
- [ ] Medição informativa: a tabela de `pnpm build && pnpm size` depois da alteração (uma linha por entrada, em kB gzip) é colada em `02-desenvolvimento.md` com o commit medido. Esta tarefa não altera `.size-limit.mjs`, os limites nem as entradas (são da DS-038); se algum export continuar acima de 5 kB, o nome e o valor ficam em "Decisões para o João".
- [ ] Storybook, app de exemplo e testes continuam a funcionar sem alterações de código fora de `packages/ui` (o `pnpm test` de `apps/docs` e de `apps/example` passa).
- [ ] Changeset `patch` para `@up201905892/ui` (o artefacto publicado muda, a API não).
- [ ] G1 a G3 (sem dependências novas, salvo um plugin de build que a abordagem exija, nomeado e justificado em `02-desenvolvimento.md`).

**Testes exigidos:**
- Unitários: os três casos de tree-shaking em `size-limit.test.ts` (Button, Stack, Badge) com `it`; o teste de `displayName` de todos os componentes exportados; o teste de metadados da DS-036 e o teste de lista de entradas da DS-038 continuam verdes.
- Acessibilidade: não aplicável (sem alteração de comportamento); `pnpm test:a11y` continua a passar.
- Visual/Storybook: o Storybook arranca e as stories existentes funcionam; nenhuma story nova.
- Verificação manual no terminal: `pnpm build && pnpm size` (código de saída e tabela registados, mesmo que algum limite falhe); prova negativa temporária (não commitada): repor num componente um `Nome.displayName = '…'` como atribuição de topo do módulo, no estilo anterior, faz o caso de tree-shaking correspondente falhar.

**Fora de âmbito:** alterar limites, entradas ou externos do `size-limit` e fechar a DS-038 (a medição final é da DS-038); subcaminhos de importação por componente no `exports`; mudar dependências do Radix ou do pacote de ícones; `preserveModules` no pacote `icons` ou `tokens`; passo `pnpm size` no CI (`.github/`, ficheiro do João).

**Histórico:**
- 2026-11-16 · planeador · — → Proposta · bloqueio da DS-038 (02-desenvolvimento.md, iteração 1): `import { Button }` arrasta a biblioteca inteira; sugestão do programador
- 2026-11-20 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-20)
- 2026-11-20 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-20 · programador · Em desenvolvimento → Pronto para teste · commit 616f722
- 2026-11-20 · testador · Pronto para teste → Em teste · início dos testes
- 2026-11-20 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md; desvio Stack/Badge (Slot do Radix por causa de asChild) aceite
- 2026-11-20 · finalizador · Aprovado → Concluído · relatório 1 aprovado (commit testado 616f722); sem commits de código de produção depois dele; changeset patch já existente

### DS-061 · "Getting started": ligação para "Accessibility/Conformance"

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-040, DS-042
- **Estimativa:** S (≤ 2h)

**Objetivo:** depois de a página de conformidade existir (DS-040) e de a página de entrada estar fechada (DS-042), ligar uma à outra, para que quem começa pela página "Getting started" encontre a declaração de acessibilidade da biblioteca.

**Contexto (verificado no código em 2026-11-16):** `apps/docs/src/accessibility.mdx` existe com `<Meta title="Accessibility/Conformance" />`. `apps/docs/src/getting-started.mdx` tem na secção de ligações (linhas 70–72) ligações no formato `?path=/story/…` para Colors, Scales e Theme, e nenhuma para a acessibilidade (critério condicional da DS-042). `apps/docs/src/getting-started.test.ts` tem o caso "does not link to the accessibility page while it does not exist", que só verifica a ausência enquanto o ficheiro não existir. Sugestão do programador nos registos da DS-042 e da DS-040.

**Critérios de aceitação:**
- [ ] `getting-started.mdx` ganha, na secção de ligações, uma entrada em inglês para a página de conformidade, com texto descritivo (ex.: "Accessibility conformance: how each component meets WCAG 2.1 AA"), no mesmo formato das restantes, apontando para `?path=/docs/accessibility-conformance--docs`.
- [ ] A frase de apresentação da biblioteca (secção inicial) não é reescrita; só a secção de ligações muda.
- [ ] `getting-started.test.ts`: o caso condicional passa a "links to the accessibility conformance page" e verifica que `accessibility.mdx` existe, que o `Meta title` dessa página é `Accessibility/Conformance` e que a página "Getting started" contém uma ligação cujo destino é o id derivado desse título (`accessibility-conformance--docs`). O ramo "enquanto não existir" é removido.
- [ ] Ao seguir a ligação no Storybook construído (`pnpm build:docs`), abre a página "Accessibility/Conformance" (verificado pelo testador em browser, ou por um teste que confirma que o id existe no `index.json` do `storybook-static`).
- [ ] Texto sem erros ortográficos nem conteúdo provisório; o teste "sem conteúdo provisório" da DS-042 continua a passar.
- [ ] Nenhuma alteração em `packages/` nem em `accessibility.mdx`.
- [ ] G1 a G3 (sem dependências novas); sem changeset (`apps/docs` é privado).

**Testes exigidos:**
- Unitários: o caso novo de `getting-started.test.ts` descrito acima; os restantes testes da página continuam verdes. Prova negativa temporária (não commitada): mudar o destino da ligação para `accessibility-conformance--story` faz o teste falhar.
- Acessibilidade: a ligação tem texto descritivo (não "here" nem "click"); a hierarquia de títulos da página não muda; `pnpm test:a11y` continua a passar.
- Visual/Storybook: a página "Getting started" abre como página inicial e a ligação nova leva à página de conformidade nos dois temas.

**Fora de âmbito:** ligações para os guias de temas e estilos (DS-043); alterações ao conteúdo da página de conformidade; ligação no README (DS-046).

**Histórico:**
- 2026-11-16 · planeador · — → Proposta · sugestão do programador nos registos da DS-042 e da DS-040 (02-desenvolvimento.md)
- 2026-11-20 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-20); só pode ser desenvolvida quando DS-040 e DS-042 estiverem `Concluído`
- 2026-12-15 · planeador · Planeado (sem mudança de estado) · resposta do João (aprovacoes.md, 2026-12-14, Responder): scripts e capturas de verificação em browser desta tarefa escrevem-se em `apps/docs/coverage/qa/` (dentro do repositório, ignorada pelo git; nunca fazer commit dela); não voltar a perguntar
- 2026-12-18 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-18 · programador · Em desenvolvimento → Pronto para teste · sem commit (modo autónomo; o orquestrador faz o commit)
- 2026-12-18 · testador · Pronto para teste → Em teste · início do relatório 1 (commit c9fd742)
- 2026-12-18 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md: todas as verificações verdes, critérios verificados, zero falhas
- 2026-12-18 · finalizador · Aprovado → Concluído · relatório 1 aprovado (commit testado c9fd742); sem commits de código de produção depois dele; changeset não aplicável (`apps/docs` é privado)

### DS-062 · Helper de axe: falhar quando o alvo ou um ascendente está escondido (`aria-hidden`, `inert`, `hidden`, `display: none`)

- **Fase do MVP:** Fundações
- **Prioridade:** Média
- **Depende de:** DS-059 (`Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** impedir o falso verde medido na DS-059: quando o elemento passado a `expectNoA11yViolations` (ou um dos seus ascendentes) está fora da árvore de acessibilidade, o axe classifica as regras como `inapplicable` e o helper passa sem verificar nada. O helper passa a falhar nesse caso, com uma mensagem que diz porquê, e os testes que hoje caem nesta armadilha são corrigidos para verificar o que está realmente exposto.

**Contexto (verificado no código em 2026-11-20):** `packages/ui/test/a11y.ts` chama `axe(container)` (fila de promessas da DS-059) e só lança erro se `violations` não estiver vazio; o JSDoc já avisa do caso, mas nada o impede. Medido pelo programador da DS-059 (hipótese (b), `02-desenvolvimento.md`): um `<img>` sem `alt` dentro de um `container` com ascendente `aria-hidden="true"`, `inert` ou `display: none` dá `image-alt` em `inapplicable` e zero violações. Os overlays modais do Radix (Dialog, Select, DropdownMenu, Popover modal) põem `aria-hidden` nos irmãos do portal no `body`, que incluem o `container` do Testing Library. O helper é usado em 30 ficheiros de teste de `packages/ui/src`, em `packages/ui/test/a11y.test.tsx` e em `apps/example/src/App.test.tsx` e `Tasks.test.tsx` (importação relativa). Sugestão do programador (02-desenvolvimento.md), do testador (03-testing.md, relatório 1) e do finalizador (04-concluded.md) da DS-059.

**Critérios de aceitação:**
- [ ] Antes de chamar o axe, `expectNoA11yViolations` percorre o elemento recebido e todos os seus ascendentes até `document.documentElement` e lança um `Error` se algum tiver `aria-hidden="true"`, o atributo `inert`, o atributo `hidden`, ou `getComputedStyle(el).display === 'none'`. A mensagem começa por `expectNoA11yViolations: target is hidden from assistive technology` e indica o motivo (`aria-hidden="true"`, `inert`, `hidden` ou `display: none`) e o elemento onde foi encontrado (nome da tag e, se existirem, `id` e `class`), e se é o próprio alvo ou um ascendente.
- [ ] `aria-hidden="false"`, `aria-hidden` ausente e conteúdo escondido *dentro* do alvo (ex.: um `<span aria-hidden="true">` com um ícone dentro de um botão) não fazem o helper falhar.
- [ ] Passar `document.body` com um overlay modal do Radix aberto continua a funcionar (o `body` não fica escondido; os irmãos escondidos são ignorados pelo axe, como hoje).
- [ ] A verificação corre dentro da fila de serialização da DS-059 (a ordem das chamadas mantém-se) e a assinatura pública não muda (`expectNoA11yViolations(container: Element): Promise<void>`). O JSDoc deixa de ser só um aviso: descreve a verificação, os quatro motivos e o que fazer (passar o elemento exposto, ex.: `document.body` ou `screen.getByRole('dialog')`).
- [ ] Revisão dos testes existentes: `pnpm test` corre com o helper novo e todos os testes que passam a falhar por esta verificação ficam listados em `02-desenvolvimento.md` (ficheiro, nome do teste, motivo encontrado). Cada um é corrigido para verificar o conteúdo realmente exposto (ex.: `document.body` ou o elemento do overlay em vez do `container` escondido; ou separar a verificação do estado fechado e do estado aberto). Não são aceites: `skip`/`todo`, apagar a verificação de axe, envolver a chamada em `try/catch`, nem uma opção do helper para desligar a verificação.
- [ ] Se, ao passar a verificar o conteúdo exposto, o axe encontrar uma violação real num componente, a correção do componente fica fora desta tarefa: o caso (componente, regra, nó) fica em "Decisões para o João" e "Sugestões para o planeador" em `02-desenvolvimento.md` e a tarefa para em `Em desenvolvimento` até haver decisão; a violação não é escondida no teste.
- [ ] Nenhum ficheiro de `packages/ui/src` muda além de `*.test.tsx`; nenhum componente, story, `.css` ou API pública muda.
- [ ] Nenhum ficheiro em `.github/` é alterado.
- [ ] G1 a G3 (sem dependências novas); sem changeset (código de teste, não publicado).

**Testes exigidos:**
- Unitários (`packages/ui/test/a11y.test.tsx`; os cinco casos da DS-059 mantêm-se):
  - Falha, com o motivo verificado na mensagem, quando um `<img alt="ok">` válido é verificado num alvo: com `aria-hidden="true"` no próprio alvo; num ascendente `aria-hidden="true"`; num ascendente com `inert`; num ascendente com `hidden`; num ascendente com `style="display: none"`. Cada caso confirma também que a mensagem diz "target" ou "ancestor" conforme o caso.
  - Não falha: ascendente com `aria-hidden="false"`; botão com um ícone `aria-hidden="true"` dentro e nome acessível por texto.
  - Regressão do falso verde: um `<img>` sem `alt` dentro de um ascendente `aria-hidden="true"` faz o helper rejeitar (antes da DS-062 resolvia sem erro).
  - Overlay real: com um `Dialog` aberto (`open`), chamar o helper com o `container` do `render` rejeita com o motivo `aria-hidden="true"` (posto pelo Radix); chamar com `document.body` resolve.
  - Serialização: duas chamadas sobrepostas, uma com alvo escondido e outra com alvo válido, dão uma rejeição (a do alvo escondido) e uma resolução, sem "Axe is already running".
- Acessibilidade: `pnpm test` verde em `packages/ui`, `apps/docs` e `apps/example` com o helper novo; `pnpm test:a11y` continua verde (não usa o helper).
- Visual/Storybook: não aplicável.
- Prova negativa (não commitada): retirar a verificação do helper faz falhar o caso de regressão e os casos de overlay; registada em `02-desenvolvimento.md`.

**Fora de âmbito:** o `test-runner.ts` do Storybook (`axe-playwright`); `visibility: hidden`, `opacity: 0`, `content-visibility` e elementos fora do ecrã; regras do axe novas ou desativadas; corrigir violações reais em componentes (tarefa própria, se aparecerem); a causa do incidente de 2026-11-06 (em observação, DS-059).

**Histórico:**
- 2026-11-20 · planeador · — → Proposta · sugestão do programador, do testador e do finalizador da DS-059 (falso verde medido na hipótese (b), 02-desenvolvimento.md)
- 2026-11-26 · planeador · Proposta → Planeado · aprovada pelo João (aprovacoes.md, 2026-11-26)
- 2026-11-26 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-11-26 · programador · Em desenvolvimento → Pronto para teste · commit d015bf2
- 2026-11-26 · testador · Pronto para teste → Em teste · início do teste
- 2026-11-26 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md, zero falhas; 4 testes acrescentados (fd97595)
- 2026-11-26 · finalizador · Aprovado → Concluído · relatório 1 aprovado; só testes e docs depois do commit testado; changeset não aplicável

### DS-063 · READMEs dos pacotes: ligações para o Storybook publicado em vez de `pnpm storybook`

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-046, DS-047 (ambas `Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** os READMEs de `@up201905892/ui`, `@up201905892/tokens` e `@up201905892/icons` são o que aparece na página do npm; quem os lê não tem o repositório clonado, por isso "run `pnpm storybook` from the repository root" e caminhos como `apps/docs/src/accessibility.mdx` não lhe servem. Passam a apontar para as páginas do Storybook publicado no GitHub Pages (DS-047).

**Contexto (verificado no código em 2026-12-16):** `packages/ui/README.md` (secção "API", linha 24) remete para `pnpm storybook` e para `apps/docs/src/accessibility.mdx`; `packages/tokens/README.md` (secção "Documentation", linha 28) remete para `pnpm storybook` e para a secção "Foundations"; `packages/icons/README.md` não tem secção de documentação. O URL publicado, `https://up201905892.github.io/DesignSystem/`, é calculado a partir do campo `repository` por `apps/docs/scripts/pages-config.mjs` e já está no `README.md` da raiz e no `homepage` dos três `package.json`. `packages/ui/src/readme-content.test.ts` tem o caso "no README links to an npm URL, and only the root README to the Pages URL (DS-047)", que hoje proíbe o URL do Pages nos READMEs dos pacotes. Títulos e ids das páginas: `Getting started` (`getting-started--docs`), `Accessibility/Conformance` (`accessibility-conformance--docs`), `Foundations/Colors`, `Foundations/Scales`, `Foundations/Theme`, `Icons/Icons`. Sugestão do programador e do finalizador das DS-046 e DS-047.

**Critérios de aceitação:**
- [ ] `packages/ui/README.md`: a frase da secção "API" deixa de mandar correr `pnpm storybook` e passa a ligar para o Storybook publicado (página inicial ou "Getting started"); a referência a `apps/docs/src/accessibility.mdx` passa a ser uma ligação para a página "Accessibility/Conformance" publicada (`<URL base>?path=/docs/accessibility-conformance--docs`).
- [ ] `packages/tokens/README.md`: a secção "Documentation" liga para as páginas de fundações publicadas (pelo menos `Foundations/Colors` e `Foundations/Theme`), sem mencionar `pnpm storybook`.
- [ ] `packages/icons/README.md` ganha uma secção "Documentation" com a ligação para a galeria `Icons/Icons` publicada; "Credits" e "License" mantêm-se.
- [ ] Nenhum dos três READMEs dos pacotes contém `pnpm storybook`, `localhost` nem caminhos do repositório (`apps/`, `.mdx`). O `README.md` da raiz e o `apps/docs/README.md` não mudam (o `pnpm storybook` da raiz é a lista de comandos de desenvolvimento, verificada pelo teste da DS-046).
- [ ] Todas as ligações novas usam o URL base calculado a partir de `repository` (o mesmo do `homepage`); nenhuma fica escrita com outro dono ou outro nome de repositório.
- [ ] Os ids usados nas ligações (`?path=/docs/<id>` ou `?path=/story/<id>`) existem no `index.json` do Storybook construído (`pnpm build:docs`).
- [ ] Texto das ligações descritivo, em inglês (ex.: "Accessibility conformance", "Colour and theme pages"), sem "here" nem "click".
- [ ] Changeset `patch` para os três pacotes (o README publicado muda).
- [ ] `pnpm verify:package` continua a passar e os tarballs incluem os READMEs atualizados.
- [ ] G1 a G3 (sem dependências novas; Prettier passa nos Markdown alterados).

**Testes exigidos:**
- Unitários: `readme-content.test.ts` passa a permitir o URL do Pages nos READMEs dos pacotes e a exigi-lo: cada um dos três contém pelo menos uma ligação que começa pelo URL base calculado a partir de `repository`; nenhum contém `pnpm storybook`, `localhost`, `apps/` nem `.mdx`; continua a não haver URLs do npm. Teste novo (em `apps/docs/src/pages.test.ts` ou ficheiro próprio) que extrai os ids `?path=/docs/…` e `?path=/story/…` dos três READMEs e confirma que existem no `index.json` do `storybook-static` (ignorado, como os outros testes do site construído, se o build não existir; o testador corre-o depois de `pnpm build:pages`).
- Prova negativa (não commitada): mudar um id para `accessibility-conformance--story` faz o teste dos ids falhar; repor `pnpm storybook` num README faz o teste de conteúdo falhar.
- Acessibilidade: títulos sem saltos de nível e texto das ligações descritivo (os testes da DS-046 continuam verdes).
- Visual/Storybook: não aplicável; `pnpm build:pages && pnpm test:pages` continua com código 0.

**Fora de âmbito:** ativar o GitHub Pages e copiar o workflow (passos do João, DS-047); ligações para o npm (só quando o João confirmar a publicação); ligação "Live example" (DS-048); alterações ao `README.md` da raiz e ao `apps/docs/README.md`.

**Nota para o João:** as ligações só abrem depois de o Pages estar ativo (pedido da DS-047 em "Decisões para o João"). Se aprovares esta tarefa antes disso, o npm mostra ligações que dão 404 até à ativação; a primeira publicação manual (DS-041) deve acontecer depois de o Pages estar ativo.

**Histórico:**
- 2026-12-16 · planeador · — → Proposta · sugestão do programador e do finalizador das DS-046 e DS-047 (02-desenvolvimento.md, 04-concluded.md)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-25 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-25 · programador · Em desenvolvimento → Pronto para teste · sem commit (modo autónomo; o orquestrador faz o commit)
- 2026-12-25 · testador · Pronto para teste → Em teste · início do teste (commit f2b0711)
- 2026-12-25 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md: todos os critérios verificados, provas negativas feitas, zero falhas; `pnpm lint` falha só por tokens.test.ts (pré-existente, fora do âmbito)
- 2026-12-25 · finalizador · Aprovado → Concluído · relatório 1 aprovado; só registos de fluxo depois do commit testado (f2b0711); changeset patch já existente (ds-063-readme-links.md)

### DS-064 · Páginas MDX do Storybook a 320px: blocos de código focáveis, focus visível nos botões "Copy", nomes próprios das regiões de tabela e `pnpm test:a11y:docs`

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-040, DS-042, DS-043 (todas `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** as quatro páginas MDX do Storybook ("Getting started", "Guides/Theming", "Guides/Styling", "Accessibility/Conformance") passam no axe (WCAG 2.1 AA) a 320px e a 1280px, todos os controlos dessas páginas mostram focus visível, e há um comando que o verifica, porque o `pnpm test:a11y` só corre stories isoladas e não cobre páginas de docs.

**Contexto (verificado nos registos e no código em 2026-12-16):** relatório 5 da DS-040 em `03-testing.md` (notas 1 e 4) e relatório 2 da DS-042: (a) a 320px, "Getting started" tem 6 nós `scrollable-region-focusable` nas áreas de scroll dos blocos `<Source>` do Storybook (`.docblock-source … [data-radix-scroll-area-viewport]`), nos dois temas; (d) os botões "Copy" dos blocos de código têm `outline: none` com focus (o axe não o assinala); (c) `apps/docs/.storybook/ScrollableTable.tsx` dá a todas as regiões de tabela o nome genérico `aria-label="Table"`. `apps/docs/.storybook/docs.css` tem ainda `outline: 2px solid …` e `outline-offset: 2px` escritos à mão na regra `.docs-table-scroll:focus-visible`, quando existem os tokens de anel de focus da DS-052. A verificação em browser da DS-040 foi feita com um script não versionado em `apps/docs/coverage/qa/`; `apps/docs/scripts/test-pages.mjs` (DS-047) já serve o site e abre-o com Playwright. Sugestões (a), (c) e (d) do testador em `registo-diario.md` (2026-12-15).

**Critérios de aceitação:**
- [ ] Script `pnpm test:a11y:docs` (na raiz e em `apps/docs`): sobre o `storybook-static` já construído, serve o site no próprio processo (reutilizar o servidor de `preview-pages.mjs`/`test-pages.mjs`, sem dependências novas), abre cada página MDX em `iframe.html?id=<id>&viewMode=docs` com Playwright e, para cada página × largura (320px e 1280px): corre o axe com as tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` sobre a página inteira; confirma que `document.documentElement.scrollWidth` ≤ largura da janela; e verifica que cada elemento focável por Tab mostra um indicador de focus (`outline-style` ≠ `none` com largura > 0, ou `box-shadow` ≠ `none`) em `:focus-visible`. Sai com código ≠ 0 e lista página, largura, regra e seletor se algo falhar. A lista das páginas vem do `index.json` (entradas `type: "docs"` sem `stories` associadas, i.e. as páginas MDX independentes), não fica escrita à mão.
- [ ] (a) A 320px, nenhuma página MDX tem violações `scrollable-region-focusable`: cada bloco de código que faz scroll é focável por teclado e tem nome acessível, ou deixa de fazer scroll horizontal (ex.: quebra de linha), à escolha do programador, justificada em `02-desenvolvimento.md`. Se for focável, as setas fazem scroll horizontal com o focus no bloco e Tab sai dele (sem armadilha).
- [ ] (d) Os botões "Copy" dos blocos de código mostram, com `:focus-visible`, um anel com os tokens de focus (`--ds-focus-ring-width`, `--ds-focus-ring-offset` e a cor de focus usada no resto da documentação), com contraste ≥ 3:1 contra o fundo do bloco e contra a página.
- [ ] (c) Cada região criada por `ScrollableTable` tem um nome acessível próprio e descritivo: o nome deriva do título (`h2`/`h3`) que precede a tabela na página ou de uma `caption`/prop explícita; o nome "Table" deixa de existir; numa mesma página não há duas regiões com o mesmo nome. A região da página de conformidade tem um nome que diz o que lista (ex.: "Component conformance").
- [ ] `docs.css` deixa de ter comprimentos de `outline` escritos à mão: a regra `.docs-table-scroll:focus-visible` usa os tokens de anel de focus.
- [ ] O conteúdo das quatro páginas MDX não muda (só configuração e CSS em `apps/docs/.storybook/`, scripts e testes); se for preciso passar um nome explícito a uma tabela, a alteração ao MDX limita-se a isso.
- [ ] `pnpm test:a11y:docs` sai com código 0 depois de `pnpm build:docs`. O pedido para o João acrescentar o passo ao `ci.yml` fica em "Decisões para o João" no registo diário (esta tarefa não altera `.github/`).
- [ ] `apps/docs/README.md` documenta o comando novo numa linha.
- [ ] G1 a G3 (sem dependências novas); sem changeset (`apps/docs` é privado).

**Testes exigidos:**
- Unitários (Vitest, `apps/docs`): `ScrollableTable` com um título anterior dá à região o nome desse título; com nome explícito usa-o; duas tabelas na mesma página têm nomes diferentes; nenhuma tem o nome "Table"; axe (helper da DS-009) sem violações. Teste de configuração que confirma que `docs.css` tem regras `:focus-visible` para os botões dos blocos de código com `var(--ds-focus-ring-*)` e sem `px` em `outline`/`outline-offset`.
- Acessibilidade: `pnpm test:a11y:docs` com código 0 (4 páginas × 2 larguras); `pnpm test:a11y` e `pnpm test:a11y:reflow` continuam verdes. Teclado, verificado pelo testador em "Getting started" a 320px: Tab percorre os botões "Copy" e os blocos de código focáveis com anel visível; setas fazem scroll no bloco com focus; Shift+Tab volta atrás sem armadilha. Na página de conformidade, o leitor de ecrã (ou a árvore de acessibilidade do Chromium) anuncia a região com o nome novo.
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: repor `aria-label="Table"` faz o teste unitário falhar; retirar a correção de (a) faz `pnpm test:a11y:docs` falhar com `scrollable-region-focusable`; retirar a regra de focus dos botões "Copy" faz a verificação de focus do script falhar.
- Visual/Storybook: capturas (em `apps/docs/coverage/qa/`, nunca commitadas) de "Getting started" a 320px com focus num botão "Copy" e num bloco de código.

**Fora de âmbito:** páginas `docs` geradas dos componentes (autodocs) e os controlos `ArgTypes` (DS-065); tema escuro nas páginas de docs (a página de docs é branca nos dois temas, nota 3 do relatório 5 da DS-040); alterações de conteúdo das páginas MDX; ligação "Getting started" → "Accessibility/Conformance" (DS-061); alterar `.github/`.

**Histórico:**
- 2026-12-16 · planeador · — → Proposta · sugestões (a), (c) e (d) do testador (03-testing.md, relatório 5 da DS-040 e relatório 2 da DS-042; registo-diario.md, 2026-12-15), agrupadas por tocarem todas em `apps/docs/.storybook/` e nas mesmas quatro páginas
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-25 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-25 · programador · Em desenvolvimento → Pronto para teste · commit pendente (modo autónomo, o orquestrador faz o commit); ver 02-desenvolvimento.md
- 2026-12-25 · testador · Pronto para teste → Em teste · início do teste (commit ad5fef8)
- 2026-12-25 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md: todos os critérios verificados, provas negativas repetidas, zero falhas; `pnpm lint` falha só por tokens.test.ts (externo, fora do âmbito)
- 2026-12-25 · finalizador · Aprovado → Concluído · relatório 1 aprovado; só registo de fluxo (5d76d3a) depois do commit testado (ad5fef8); changeset não aplicável (apps/docs privado)

### DS-065 · Páginas `docs` dos componentes (autodocs) a 320px e 1280px: auditoria axe e reflow

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-064 (reutiliza `pnpm test:a11y:docs`)
- **Estimativa:** L (≤ 3 dias)

**Objetivo:** as páginas `docs` geradas para cada componente (autodocs, `tags: ['autodocs']`) são a documentação de referência que o Storybook publicado mostra; hoje têm scroll horizontal a 320px e violações axe que o `pnpm test:a11y` não vê (corre stories isoladas). A tarefa audita todas estas páginas, corrige o que é do repositório e configura o Storybook para evitar o que vem dele, deixando a verificação automática a cobri-las.

**Contexto (verificado nos registos em 2026-12-16):** relatório 5 da DS-040 em `03-testing.md`, nota 2: amostra `Button`, `Table`, `DataTable`, `Icons`; scroll horizontal a 320px; violações `aria-allowed-attr`, `button-name` e `nested-interactive` nos controlos da tabela de props (bloco `Controls`/`ArgTypes` do Storybook), presentes também a 1280px; contraste no tema escuro simulado em stories embebidas. Sugestão (b) do testador em `registo-diario.md` (2026-12-15).

**Critérios de aceitação:**
- [ ] `pnpm test:a11y:docs` (DS-064) passa a cobrir também todas as páginas `docs` de componentes e de fundações (entradas `type: "docs"` do `index.json` ligadas a stories), lidas do `index.json`, com as mesmas verificações (axe `wcag2a/2aa/21a/21aa`, `scrollWidth` da página a 320px e 1280px, focus visível).
- [ ] Antes de corrigir, o programador regista em `02-desenvolvimento.md` a tabela da auditoria: página × largura × regra × número de nós × origem (story do repositório, CSS do repositório, ou código do Storybook).
- [ ] Violações com origem no repositório (stories, componentes, CSS de `apps/docs`) são corrigidas. Se uma correção mudar um componente de `packages/ui`, a tarefa para em `Em desenvolvimento` e o caso vai para "Decisões para o João" e "Sugestões para o planeador" (tarefa própria); não se esconde no teste.
- [ ] Violações com origem nos controlos da tabela de props são resolvidas por configuração do Storybook (ex.: página de docs com o bloco `ArgTypes`, só de leitura, em vez de `Controls`, através de `parameters.docs.page` ou equivalente), sem perder a descrição das props por JSDoc (C5).
- [ ] Reflow: a 320px nenhuma página de docs tem scroll horizontal da página; tabelas largas (props, exemplos de `Table`/`DataTable`) fazem scroll dentro de uma região focável e com nome, como na DS-064.
- [ ] Exceções: só para violações que vêm de código do Storybook e não se resolvem por configuração. Ficam numa lista no próprio script (página, regra, seletor, justificação), mostrada na página "Accessibility/Conformance" numa secção "Known limitations of the documentation site", e registadas em "Decisões para o João". Uma exceção não cobre outros nós nem outras regras (o script falha se aparecer um nó novo).
- [ ] `pnpm test:a11y:docs` sai com código 0; `pnpm test:a11y`, `pnpm test:a11y:reflow` e `pnpm test:a11y:sizes` continuam verdes.
- [ ] Nenhuma alteração a componentes, `.css` ou API pública de `packages/ui` (salvo decisão do João, ver acima); nenhuma alteração em `.github/`.
- [ ] G1 a G3 (sem dependências novas); sem changeset (salvo se, por decisão do João, um pacote publicado mudar).

**Testes exigidos:**
- Unitários: teste de configuração em `apps/docs` que confirma a escolha feita para a tabela de props (ex.: `parameters.docs.page` definido em `preview.tsx`); teste que confirma que cada exceção da lista tem página, regra, seletor e justificação não vazios e que a secção de limitações da página de conformidade lista as mesmas exceções.
- Acessibilidade: `pnpm test:a11y:docs` com código 0 sobre todas as páginas `docs` (número de páginas registado no relatório); o testador repete a amostra `Button`, `Table`, `DataTable` e `Icons` a 320px e 1280px e confirma zero violações fora das exceções e zero scroll horizontal da página. Teclado em `Table` a 320px: Tab chega à região da tabela de props e das stories largas, setas fazem scroll, Shift+Tab volta sem armadilha.
- Prova negativa (não commitada): repor o bloco `Controls` faz `pnpm test:a11y:docs` falhar com as regras da auditoria; acrescentar à lista de exceções uma regra que não ocorre faz o teste da lista falhar (ou o script avisa de exceção não usada e sai com ≠ 0).
- Visual/Storybook: capturas (em `apps/docs/coverage/qa/`, nunca commitadas) das páginas `Button` e `DataTable` a 320px.

**Fora de âmbito:** páginas MDX independentes (DS-064); tema escuro nas páginas de docs; reescrever descrições de props; corrigir violações em componentes de `packages/ui` (tarefa própria, se aparecerem); atualizar o Storybook para outra versão principal.

**Histórico:**
- 2026-12-16 · planeador · — → Proposta · sugestão (b) do testador (03-testing.md, relatório 5 da DS-040, nota 2; registo-diario.md, 2026-12-15)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-28 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-28 · programador · Em desenvolvimento → Pronto para teste · commit 5926f17
- 2026-12-28 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-12-28 · testador · Em teste → Aprovado · relatório 1 em 03-testing.md: todos os critérios verificados, prova negativa (Controls) repetida, zero falhas; `pnpm lint` falha só por tokens.test.ts (externo, fora do âmbito)
- 2026-12-28 · finalizador · Aprovado → Concluído · changeset não aplicável; entrada em 04-concluded.md

### DS-066 · CHANGELOG 1.0.0 de `tokens` e `icons`: texto próprio de cada pacote

- **Fase do MVP:** Publicação
- **Prioridade:** Baixa
- **Depende de:** DS-041 (`Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** a entrada 1.0.0 do `CHANGELOG.md` de `@up201905892/tokens` e de `@up201905892/icons` repete o changeset "First release" escrito para o `ui` (lista de componentes, `sideOffset` do `Tooltip`, `focusableWhenDisabled`, `GridItem`…), o que confunde quem lê o changelog na página do npm. Antes da primeira publicação, cada pacote passa a ter um texto que descreve só o que ele contém.

**Contexto (verificado no código em 2026-12-16):** `packages/tokens/CHANGELOG.md`, secção "1.0.0 → Minor Changes", entrada `51a7049`, descreve componentes e mudanças de API de componentes; a nota aparece em "Decisões para o João" do registo diário de 2026-12-16 (ponto 3, notas cosméticas). Os pacotes ainda não foram publicados (DS-041 prepara a publicação manual).

**Critérios de aceitação:**
- [ ] Em `packages/tokens/CHANGELOG.md`, a entrada "First release" da 1.0.0 descreve só os tokens: temas claro e escuro, paleta, escalas, larguras de borda e anel de focus, sombras semânticas, exportação TypeScript. Não menciona nenhum componente nem props de componentes.
- [ ] Em `packages/icons/CHANGELOG.md`, a entrada equivalente descreve só os ícones (subconjunto do Lucide, componentes React, `size`, `title`, `aria-hidden` por omissão); a correção de tipos CommonJS e da condição `source` mantém-se em "Patch Changes".
- [ ] `packages/ui/CHANGELOG.md` não muda.
- [ ] Os títulos de versão, as secções "Major Changes"/"Minor Changes"/"Patch Changes" e os hashes de commit mantêm-se; não se acrescentam nem apagam versões.
- [ ] Nenhuma versão em `package.json` muda; `.changeset/` não ganha changeset novo para esta correção (é uma correção do texto já gerado); `pnpm changeset status` dá o mesmo resultado que antes da tarefa.
- [ ] `pnpm verify:package` continua a passar e os tarballs de `tokens` e `icons` incluem os CHANGELOG corrigidos.
- [ ] G1 a G3 (sem dependências novas; Prettier passa nos Markdown alterados).

**Testes exigidos:**
- Unitários: teste Vitest que lê a secção 1.0.0 dos CHANGELOG de `tokens` e `icons` e falha se encontrar o nome de algum componente exportado por `packages/ui/src/index.ts` (lista lida desse ficheiro, não escrita à mão) ou props de componentes (`sideOffset`, `focusableWhenDisabled`, `colSpan`); confirma que a versão 1.0.0 existe e que o `version` do `package.json` coincide.
- Prova negativa (não commitada): repor uma linha com "Accordion" no CHANGELOG de `tokens` faz o teste falhar.
- Acessibilidade: não aplicável (títulos dos CHANGELOG sem saltos de nível).
- Visual/Storybook: não aplicável.

**Fora de âmbito:** o `CHANGELOG.md` do `ui`; mudar a forma de escrever changesets daqui para a frente (regra para o João decidir); o passo `git checkout main` de `docs/publishing.md` (nota para o João, não para os agentes); publicar no npm.

**Histórico:**
- 2026-12-16 · planeador · — → Proposta · nota cosmética do registo diário de 2026-12-16 (Decisões para o João, ponto 3)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-29 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-29 · programador · Em desenvolvimento → Pronto para teste · commit 22bbf36
- 2026-12-29 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-12-29 · testador · Em teste → Reprovado · relatório 1 em 03-testing.md: os tarballs de tokens e icons não incluem CHANGELOG.md (critério 6)
- 2026-12-29 · programador · Reprovado → Em desenvolvimento · correção da falha 1 do relatório 1
- 2026-12-29 · programador · Em desenvolvimento → Pronto para teste · commit 5b87237
- 2026-12-29 · testador · Pronto para teste → Em teste · início do relatório 2
- 2026-12-29 · testador · Em teste → Reprovado · relatório 2 em 03-testing.md: `pnpm check:reference` falha (linhas de `leaves` e `main` em verify-package.mjs deslocadas, technical-reference.md desatualizado)
- 2026-12-29 · programador · Reprovado → Em desenvolvimento · correção da falha do relatório 2
- 2026-12-29 · programador · Em desenvolvimento → Pronto para teste · commit bd889f4
- 2026-12-29 · testador · Pronto para teste → Em teste · início do relatório 3
- 2026-12-29 · testador · Em teste → Aprovado · relatório 3 em 03-testing.md: todos os critérios verificados, zero falhas; `pnpm lint` falha só por tokens.test.ts (externo, fora do âmbito)
- 2026-12-29 · finalizador · Aprovado → Concluído · relatório 3 aprovado (bd889f4), sem código de produção posterior; changeset não aplicável (correção de texto de changelogs já gerados); entrada em 04-concluded.md; marco de Publicação já registado

### DS-067 · `pnpm test:pages`: seguir a ligação "Live example" a partir de "Getting started"

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-048 (`Concluído`)
- **Estimativa:** S (≤ 2h)

**Objetivo:** a falha 1 do relatório 1 da DS-048 (a ligação "Live example" parecia certa no código mas o gestor do Storybook intercetava o clique) só foi apanhada por um clique manual. A verificação automática do site publicado passa a fazer esse clique, para que uma regressão (ex.: voltar a um link Markdown) faça `pnpm test:pages` falhar.

**Contexto (verificado no código em 2026-12-17):** `apps/docs/scripts/test-pages.mjs` abre "Getting started" (passo 1), uma story (passos 2 e 3) e a app em `<base>example/` diretamente (passo 4); não clica em nenhuma ligação. `apps/docs/src/getting-started.mdx` (linha 75) tem `<a href="./example/" target="_top">Live example</a>`; `apps/docs/src/pages.test.ts` só verifica o texto (`href` e `target="_top"`). O clique foi verificado à mão pelo programador (iteração 2) e pelo testador (relatório 2, script não versionado `apps/docs/coverage/qa/link2.mjs`). Nota 1 dos relatórios 1 e 2: `preview-pages.mjs` serve `/<repo>/example` (sem barra final) com 200 e o `index.html` da app, onde os `./assets/` resolvem para `/<repo>/assets/` (404); o GitHub Pages responde com redirecionamento para a barra final. Sugestão do programador (02-desenvolvimento.md, DS-048 iteração 2), do testador (relatório 2, nota 2) e do finalizador (04-concluded.md).

**Critérios de aceitação:**
- [ ] `test-pages.mjs` ganha um passo novo: abre `<base>?path=/docs/getting-started--docs`, localiza dentro do iframe de pré-visualização a ligação com nome acessível "Live example" (`getByRole('link', { name: 'Live example' })`), clica nela e espera que a **janela de topo** chegue a `${origin}${base}example/` (comparação exata do URL, sem query) com o h1 "Overview" visível.
- [ ] O mesmo passo repete-se com teclado: focus na ligação e Enter levam ao mesmo URL e ao mesmo h1.
- [ ] Depois da navegação, `page.reload()` continua a mostrar "Overview" (prova de que houve navegação real e não um `pushState` do gestor do Storybook).
- [ ] Se a ligação não existir, se a janela de topo ficar noutro URL (ex.: `${origin}/example/`) ou se o h1 não aparecer, o script acrescenta a `failures` uma linha que diz qual das três condições falhou e o URL obtido, e sai com código ≠ 0. Os pedidos com estado ≥ 400 continuam a contar como falha.
- [ ] `preview-pages.mjs`: um pedido a um caminho dentro de `base` que corresponda a uma **pasta** e não termine em `/` (ex.: `/<repo>/example`) recebe `301` com `Location` igual ao mesmo caminho com `/` no fim (e a query preservada), como o GitHub Pages; a raiz sem barra (`/<repo>`) mantém o comportamento atual. Ficheiros continuam a ser servidos sem redirecionamento.
- [ ] O comentário de cabeçalho de `test-pages.mjs` passa a listar o passo novo.
- [ ] `pnpm build:pages && pnpm test:pages` sai com código 0.
- [ ] Nenhum ficheiro em `.github/`, `packages/` ou `apps/example/` muda; `getting-started.mdx` não muda.
- [ ] G1 a G3 (sem dependências novas); sem changeset (`apps/docs` é privado).

**Testes exigidos:**
- Unitários (`apps/docs/src/pages.test.ts`): `startServer` sobre uma pasta temporária com `sub/index.html`, numa porta livre: `GET <base>sub` responde `301` com `Location: <base>sub/`; `GET <base>sub?x=1` responde `301` com `Location: <base>sub/?x=1`; `GET <base>sub/` responde `200`; `GET <base>sub/index.html` responde `200` sem redirecionamento; `GET <base>` sem barra continua a responder `301` para `<base>`.
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: trocar a âncora de `getting-started.mdx` por `[Live example](./example/)`, correr `pnpm build:pages && pnpm test:pages` e confirmar código ≠ 0 com a mensagem do passo novo; repor a âncora e confirmar código 0.
- Acessibilidade: a ligação é encontrada pelo papel e nome acessível (não por seletor CSS); a navegação por teclado (focus + Enter) faz parte do passo.
- Visual/Storybook: não aplicável; `pnpm test:a11y` continua verde (lembrar que apaga `example/` de `storybook-static`; correr `pnpm build:pages` antes de `pnpm test:pages`).

**Fora de âmbito:** clicar nas restantes ligações de "Getting started" (incluindo a da DS-061); verificar ligações externas (GitHub, npm); alterar a ligação ou o texto de `getting-started.mdx`; alterar o workflow proposto em `docs/github-pages.md` ou `.github/`.

**Histórico:**
- 2026-12-17 · planeador · — → Proposta · sugestão do programador (02-desenvolvimento.md, DS-048 iteração 2), do testador (03-testing.md, DS-048 relatório 2, nota 2) e do finalizador (04-concluded.md, DS-048); inclui a nota 1 dos relatórios 1 e 2 da DS-048 (pasta sem barra final no `preview-pages.mjs`)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-28 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-28 · programador · Em desenvolvimento → Pronto para teste · commit 0c2676c
- 2026-12-28 · testador · Pronto para teste → Em teste · início do relatório 1
- 2026-12-28 · testador · Em teste → Aprovado · relatório 1, todos os critérios verificados, zero falhas
- 2026-12-28 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem alterações de código depois de 0c2676c, changeset não aplicável

### DS-068 · `pnpm check:reference`: verificação automática da referência técnica (cobertura, `path:line` e estrutura)

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-049 (`Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** `docs/technical-reference.md` desatualiza-se a cada ficheiro novo e a cada linha que muda. Hoje a única forma de o confirmar é um comando `comm` com substituição de processos (recusado pelas permissões do testador) ou scripts não versionados em `apps/docs/coverage/qa/`. Passa a haver um comando versionado, sem dependências novas, que diz exatamente o que está desatualizado, para o programador, o testador e o finalizador o correrem.

**Contexto (verificado no código em 2026-12-17):** formato do documento definido na DS-049 (secção "Formato de `docs/technical-reference.md`") e repetido no próprio documento (linhas 5–11). Exclusões: `dist/`, `storybook-static/`, saída do Style Dictionary, `packages/icons/src/generated/`, `packages/icons/src/index.ts`, `pnpm-lock.yaml` e `docs/workflow/`. Referências: em `.ts`/`.tsx`/`.mjs` a linha da declaração (ou do `export {`/`export type {` nas reexportações); nos `.css` a linha onde a classe aparece pela primeira vez; nos JSON de tokens a linha da chave de topo. Na DS-049 havia 379 secções e 801 referências. Existe precedente de script de verificação na raiz (`scripts/verify-package.mjs`, `pnpm verify:package`). Sugestão (1) do programador da DS-049 (02-desenvolvimento.md) e nota 1 do relatório 1 do testador (03-testing.md).

**Critérios de aceitação:**
- [ ] Script `scripts/check-reference.mjs` (Node puro, sem dependências novas; `git ls-files` via `node:child_process` sem shell) e script `pnpm check:reference` no `package.json` da raiz. As exclusões estão definidas numa só constante no script, iguais às da DS-049.
- [ ] Verifica e reporta, sem parar no primeiro erro:
  - (a) **Cobertura:** ficheiros de `git ls-files` (menos exclusões) sem secção `###`; secções `###` sem ficheiro correspondente ou para ficheiros excluídos; títulos `###` duplicados.
  - (b) **Referências:** cada linha no formato `` `name` — `path:line` — … ``: o ficheiro existe; a linha existe; a linha contém `name` (sem o `.` inicial nos seletores CSS) ou, para reexportações, começa por `export {` / `export type {`; nos JSON, é uma chave de topo. Cada referência que falha é listada com o valor no documento e, quando o nome aparecer uma única vez como declaração no ficheiro, a linha correta sugerida.
  - (c) **Estrutura:** cada secção que não é teste (`*.test.*`) nem story (`*.stories.tsx`) tem as cinco entradas **Purpose**, **Exports and functions**, **Patterns**, **Tools**, **Tasks**; cada secção de teste ou story tem uma só linha; grupos `##` pela ordem da DS-049.
- [ ] Saída: código 0 e uma linha de resumo (`n files, m references, 0 problems`) quando tudo está certo; código ≠ 0 e a lista de problemas agrupada por (a), (b), (c) caso contrário.
- [ ] As funções de verificação são exportadas como funções puras (recebem o texto do documento, a lista de ficheiros e uma função para ler ficheiros) e têm declaração de tipos (`scripts/check-reference.d.mts`), para serem testadas sem depender do estado real do repositório; `pnpm typecheck` passa.
- [ ] O comando **não** entra em `pnpm test` (senão qualquer tarefa que acrescente um ficheiro falharia G1 até o documento ser atualizado); os testes unitários usam só dados de exemplo.
- [ ] No commit da tarefa, `pnpm check:reference` sai com código 0 sobre o repositório real: o programador acrescenta as secções dos ficheiros novos desta tarefa e corrige as referências e secções que tenham ficado desatualizadas desde a DS-049 (lista registada em `02-desenvolvimento.md`), sem reescrever descrições que estejam certas.
- [ ] `docs/technical-reference.md` ganha, na introdução, uma linha a dizer que `pnpm check:reference` verifica o documento; `docs/workflow/` não é referido como fonte do formato (a referência é ao próprio documento).
- [ ] Nenhum ficheiro em `.claude/`, `.github/` ou `CLAUDE.md` muda. Os pedidos ao João (acrescentar `pnpm check:reference` à regra do `finalizador` e, se quiser, ao `ci.yml`) ficam em "Decisões para o João" no registo diário.
- [ ] G1 a G3 (sem dependências novas); sem changeset (nenhum pacote publicado muda).

**Testes exigidos:**
- Unitários (Vitest, em `apps/docs/src/check-reference.test.ts`, que importa as funções do script da raiz), com documentos e listas de ficheiros de exemplo:
  - Cobertura: ficheiro em falta é reportado; secção a mais é reportada; secção para `pnpm-lock.yaml`, `docs/workflow/x.md`, `packages/icons/src/generated/A.tsx` e `packages/icons/src/index.ts` é reportada como excluída; título duplicado é reportado; documento completo dá zero problemas.
  - Referências: linha certa passa; linha desviada uma posição falha e sugere a linha certa; ficheiro inexistente falha; linha além do fim do ficheiro falha; reexportação `export {` em várias linhas passa; seletor CSS `.ds-x` na linha certa passa; chave de topo JSON passa e chave aninhada falha.
  - Estrutura: secção sem **Tasks** falha; secção de teste com duas linhas falha; grupos `##` fora de ordem falham.
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: alterar uma referência real (ex.: `useTableSort` para a linha seguinte) e apagar uma secção `###` faz `pnpm check:reference` sair com ≠ 0 e listar as duas; repor e voltar a 0.
- Verificação do testador: correr `pnpm check:reference` (código 0) e compará-lo com uma verificação independente (os scripts do relatório 1 da DS-049, se ainda existirem em `apps/docs/coverage/qa/`, ou novos): mesmo número de ficheiros e de referências.
- Acessibilidade: não aplicável. Visual/Storybook: não aplicável.

**Fora de âmbito:** gerar ou reescrever o documento automaticamente; verificar a coluna **Tasks** contra `git log --follow` e o conteúdo de **Purpose**/**Patterns**/**Tools**; verificar `docs/project-overview.md`; enriquecer as descrições dos seletores CSS (DS-069); alterar a regra do `finalizador` ou o `ci.yml` (são do João).

**Nota para o João:** depois de concluída, faz sentido acrescentares `pnpm check:reference` à regra do `finalizador` que mantém a referência (ainda não está em `.claude/agents/finalizador.md`, segundo a lição da DS-049 em `04-concluded.md`). Sem essa regra, o documento continua a desatualizar-se; o comando só torna isso visível.

**Histórico:**
- 2026-12-17 · planeador · — → Proposta · sugestão (1) do programador da DS-049 (02-desenvolvimento.md) e nota 1 do relatório 1 do testador da DS-049 (03-testing.md)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-29 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-29 · programador · Em desenvolvimento → Pronto para teste · commit 7ff8edc
- 2026-12-29 · testador · Pronto para teste → Em teste · início do teste
- 2026-12-29 · testador · Em teste → Aprovado · relatório 1 aprovado, todos os critérios verificados
- 2026-12-29 · finalizador · Aprovado → Concluído · relatório 1 aprovado, sem alterações de código depois de 7ff8edc, changeset não aplicável

### DS-069 · Referência técnica: descrições próprias dos seletores CSS

- **Fase do MVP:** Documentação
- **Prioridade:** Baixa
- **Depende de:** DS-068 (usa `pnpm check:reference` para garantir que a cobertura e as linhas continuam certas)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** as 126 entradas de classes CSS em `docs/technical-reference.md` dizem só "CSS class selector.", o que não ajuda quem mantém o código a saber que parte do componente cada classe estiliza nem que estados trata. Cada entrada passa a ter uma descrição própria, e a verificação da DS-068 passa a impedir que volte a aparecer o texto genérico.

**Contexto (verificado no código em 2026-12-17):** 126 linhas `` `.ds-…` — `path:line` — CSS class selector. `` em `docs/technical-reference.md`: os 27 `.css` de componentes em `packages/ui/src/<Componente>/`, `packages/ui/src/styles/focus.css` (`.ds-focus-ring`), `apps/docs/src/snippets/guides/team-card.css` (`.ds-button`) e `apps/example/src/layout.css` (12 classes `.ds-example-*`). As entradas **Patterns** dos `.css` foram deduzidas por regras e nem sempre coincidem com o ficheiro (ex.: a secção de `apps/docs/.storybook/docs.css` diz "variants, sizes and states selected by `data-*` attribute selectors"). Sugestão (2) do programador da DS-049 (02-desenvolvimento.md) e nota 2 do relatório 1 do testador (03-testing.md).

**Critérios de aceitação:**
- [ ] Nenhuma linha de `docs/technical-reference.md` termina em `— CSS class selector.`; cada entrada de classe tem uma descrição em inglês, numa frase, que nomeia a parte do componente que a classe estiliza (ex.: "trigger button of each item", "content panel that expands and collapses") e, quando existam, os estados que essa classe trata.
- [ ] Para cada classe, todos os atributos `data-*` e pseudo-classes de estado (`:hover`, `:focus-visible`, `:disabled`, `[aria-*]`) que aparecem em seletores que começam por essa classe no respetivo `.css` estão nomeados na descrição (ex.: "states: `data-state=open`, `:focus-visible`").
- [ ] A entrada **Patterns** de cada secção `.css` só lista o que o ficheiro usa: "`data-*` attribute selectors" só se houver seletores `[data-…]`; "media queries …" só se houver `@media`; "design tokens" só se houver `var(--ds-`.
- [ ] Os caminhos, as linhas e os nomes das classes não mudam (salvo se `pnpm check:reference` mostrar que estão desatualizados, caso em que se corrigem e a lista fica em `02-desenvolvimento.md`); nenhuma secção é acrescentada nem removida além das que a verificação exigir.
- [ ] `scripts/check-reference.mjs` (DS-068) ganha uma verificação (d): falha se alguma entrada tiver a descrição exatamente igual a `CSS class selector.` ou vazia.
- [ ] `pnpm check:reference` sai com código 0; `pnpm lint` passa (Prettier nos Markdown).
- [ ] Nenhum `.css`, componente ou ficheiro de `packages/` muda; nenhum ficheiro em `.claude/`, `.github/` ou `CLAUDE.md` muda.
- [ ] G1 a G3 (sem dependências novas); sem changeset.

**Testes exigidos:**
- Unitários (`apps/docs/src/check-reference.test.ts`): a verificação (d) falha para uma entrada com `CSS class selector.` e para uma entrada com descrição vazia, e passa para uma descrição própria.
- Verificação do testador (cobertura dos estados): por script (em `apps/docs/coverage/qa/`, nunca commitado), extrair de cada `.css` os `data-*` e pseudo-classes de estado dos seletores de cada classe e confirmar que todos aparecem na descrição dessa classe; zero em falta. Amostra manual de 15 classes de pelo menos 6 componentes, mais 3 de `apps/example/src/layout.css`: a parte descrita corresponde ao elemento onde a classe é aplicada no `.tsx` correspondente.
- Verificação do testador (Patterns): para cada secção `.css`, os padrões listados coincidem com o conteúdo do ficheiro (critério acima); zero incoerências.
- Prova negativa (não commitada): repor `CSS class selector.` numa entrada faz `pnpm check:reference` sair com ≠ 0.
- Acessibilidade: não aplicável (títulos do documento sem saltos de nível, como na DS-049). Visual/Storybook: não aplicável.

**Fora de âmbito:** reescrever **Purpose**, **Tools** ou **Tasks**; descrever classes que não começam por `ds-` (ex.: `.docs-table-scroll`, que não é listada pelo formato da DS-049); alterar o formato do documento; `docs/project-overview.md`; mudar qualquer `.css`.

**Histórico:**
- 2026-12-17 · planeador · — → Proposta · sugestão (2) do programador da DS-049 (02-desenvolvimento.md) e nota 2 do relatório 1 do testador (03-testing.md)
- 2026-12-25 · planeador · Proposta → Planeado · aprovado pelo João em aprovacoes.md
- 2026-12-30 · programador · Planeado → Em desenvolvimento · início da implementação
- 2026-12-30 · programador · Em desenvolvimento → Pronto para teste · commit 54c45de
- 2026-12-30 · testador · Pronto para teste → Em teste · início do teste
- 2026-12-30 · testador · Em teste → Aprovado · relatório 1 aprovado, 0 falhas
- 2026-12-30 · finalizador · Aprovado → Concluído · changeset não aplicável, registado em 04-concluded.md

### DS-070 · DialogBody: área de scroll focável por teclado quando o conteúdo transborda

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-025, DS-057 (ambas `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** `.ds-dialog__body` tem `overflow-y: auto` mas não é focável, por isso quem só usa teclado não consegue fazer scroll de um corpo longo sem controlos (axe `scrollable-region-focusable`, WCAG 2.1.1). Hoje a story `LongContent` contorna-o com `tabIndex={0}` escrito à mão; o componente passa a tratá-lo sozinho.

**Contexto (verificado no código em 2026-12-28):** `packages/ui/src/Dialog/Dialog.tsx`, `DialogBody` (linhas 189–199) é um `div` sem `tabIndex`; `Dialog.css` (linhas 88–95) tem `overflow-y: auto`. `Dialog.stories.tsx`, story `LongContent` (linha 121): `<DialogBody tabIndex={0}>`. A falha apareceu em "Dialog > LongWord" numa frame de 320px na auditoria da DS-065. O Radix Dialog põe o focus inicial no primeiro elemento tabulável do conteúdo; a regra axe passa se a região tiver um descendente focável. Sugestão (2) do programador da DS-065 (02-desenvolvimento.md).

**Critérios de aceitação:**
- [ ] `DialogBody` passa a ter `tabIndex={0}` **só** quando o conteúdo transborda (`scrollHeight > clientHeight` ou `scrollWidth > clientWidth`) **e** não contém nenhum descendente tabulável; caso contrário não tem `tabIndex`. O estado é recalculado quando o tamanho do corpo ou do conteúdo muda (`ResizeObserver` sobre o corpo e o primeiro filho, ou equivalente; sem dependências novas) e quando os filhos mudam.
- [ ] Um `tabIndex` passado pelo consumidor tem sempre prioridade (incluindo `tabIndex={-1}`); `ref` continua a apontar para o `div` (o `ref` interno de medição combina-se com o do consumidor).
- [ ] Quando é focável, `DialogBody` tem `data-scrollable` (para o CSS) e o anel de focus com `:focus-visible` usa os tokens de focus (`--ds-focus-ring-width`, `--ds-focus-ring-offset` negativo ou inset para não ser cortado, `--ds-color-focus-ring`), sem valores escritos à mão.
- [ ] O focus inicial ao abrir não muda nos casos em que o corpo tem controlos (ex.: `WithForm` continua a pôr o focus no primeiro campo); num corpo longo só de texto o focus inicial pode ir para o corpo, e isso fica documentado no JSDoc.
- [ ] A story `LongContent` deixa de passar `tabIndex={0}`; a story `LongWord` e uma story nova `LongContentSmallViewport` (viewport de 320 × 480 via `parameters.viewport` ou caixa de altura fixa) passam `pnpm test:a11y`, `pnpm test:a11y:reflow` e `pnpm test:a11y:docs` sem `scrollable-region-focusable`.
- [ ] JSDoc de `DialogBody` explica o comportamento (focável só quando faz scroll e não tem controlos); linha do `Dialog` na página "Accessibility/Conformance" acrescenta "`DialogBody` focusable when it scrolls" à coluna de atributos.
- [ ] Changeset `patch` para `@up201905892/ui`.
- [ ] C1 a C5; G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários (`Dialog.test.tsx`, com `ResizeObserver` e `scrollHeight`/`clientHeight` simulados): corpo sem transbordo não tem `tabindex`; corpo com transbordo e só texto tem `tabindex="0"` e `data-scrollable`; corpo com transbordo e um `input` não tem `tabindex`; mudar o tamanho (callback do observer) de transbordo para sem transbordo retira o `tabindex`; `tabIndex={-1}` do consumidor é respeitado; `ref` do consumidor recebe o `div`; axe sem violações nos três casos.
- Acessibilidade e teclado (story `KeyboardInteraction` ou `LongContent` com `play`, `@storybook/test`): abrir o diálogo, Tab até ao corpo, ArrowDown e PageDown aumentam `scrollTop`, End leva ao fim; Tab sai do corpo para o botão seguinte e Shift+Tab volta (focus continua preso no diálogo); Escape fecha e devolve o focus ao gatilho. Contraste do anel ≥ 3:1 contra `--ds-color-bg-surface` nos dois temas (par já coberto pelos testes de contraste dos tokens; confirmar).
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: retirar o `tabIndex` automático faz `pnpm test:a11y` falhar em `LongContentSmallViewport` com `scrollable-region-focusable`.
- Visual/Storybook: `LongContent`, `LongContentSmallViewport`, `LongWord` e `DarkTheme` (com o corpo focado).

**Fora de âmbito:** dar papel `region` ou nome acessível ao corpo; scroll do `PopoverContent` e das listas do `Select`/`DropdownMenu` (já tratados pelo Radix); mudar tamanhos ou alturas máximas do diálogo.

**Histórico:**
- 2026-12-28 · planeador · — → Proposta · sugestão (2) do programador da DS-065 (02-desenvolvimento.md, iteração 1)

### DS-071 · Select e DropdownMenu: indicador visível (≥ 3:1) no item realçado

- **Fase do MVP:** Overlays e feedback
- **Prioridade:** Média
- **Depende de:** DS-018, DS-026 (ambas `Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** nos menus e listas o focus fica no item (`data-highlighted` do Radix), mas o único sinal é o fundo `--ds-color-bg-subtle` com `outline: none`. A diferença entre esse fundo e o do menu (`--ds-color-bg-surface`) fica muito abaixo de 3:1, o que põe em causa o 2.4.7 e a regra do projeto (C4: indicador de focus ≥ 3:1 nos dois temas). A tarefa mede o contraste e dá ao item realçado um indicador que cumpre a regra.

**Contexto (verificado no código em 2026-12-28):** `packages/ui/src/DropdownMenu/DropdownMenu.css` (linhas 27–40: `outline: none`, `[data-highlighted]` com `bg-subtle`, `danger` com `danger-subtle`) e `packages/ui/src/Select/Select.css` (linhas 114–119). `packages/tokens/src/contrast-pairs.ts` já garante `color-focus-ring` ≥ 3:1 sobre `bg-canvas`, `bg-surface` e `bg-subtle`, mas não sobre `danger-subtle`. A verificação de focus de `pnpm test:a11y:docs` ignora o conteúdo de overlays (desvio 2 da DS-065), por isso nenhum teste automático mede isto hoje. Sugestão (3) do programador da DS-065 (02-desenvolvimento.md).

**Critérios de aceitação:**
- [ ] Antes de mudar o CSS, o programador regista em `02-desenvolvimento.md` a razão de contraste entre o fundo do item realçado e o fundo do menu/lista (`bg-subtle` vs `bg-surface`; `danger-subtle` vs `bg-surface`) nos temas claro e escuro.
- [ ] `.ds-dropdown-menu__item[data-highlighted]` e `.ds-select__item[data-highlighted]` (incluindo a variante `danger` e itens `data-state='checked'`) mostram um indicador com contraste ≥ 3:1 contra o fundo adjacente nos dois temas: anel interior com `--ds-focus-ring-width` e `--ds-color-focus-ring` (ex.: `outline` com `outline-offset` negativo igual à largura, ou `box-shadow: inset`), só com tokens. O fundo atual mantém-se.
- [ ] O indicador aparece com teclado e com ponteiro (o Radix usa o mesmo `data-highlighted`); itens `data-disabled` nunca o mostram.
- [ ] O anel não é cortado pelo `overflow` do conteúdo do menu/lista nem pelo raio dos itens (verificado em captura).
- [ ] `contrast-pairs.ts` ganha o par não textual `color-focus-ring` sobre `color-danger-subtle`; se falhar num tema, a tarefa para e o caso vai para "Decisões para o João" (mudar tokens semânticos é decisão dele).
- [ ] Página "Accessibility/Conformance": as linhas `Select` e `DropdownMenu` passam a citar 1.4.11 e a dizer como se verifica o indicador.
- [ ] Changeset `patch` para `@up201905892/ui` (e para `@up201905892/tokens` se `contrast-pairs.ts` for publicado; caso contrário, nenhum para tokens).
- [ ] C3, C4 e C5 nos dois componentes; G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários: teste de CSS (como os de `Badge.css.test.ts`) que lê `DropdownMenu.css` e `Select.css` e confirma que cada regra `[data-highlighted]` define `outline`/`box-shadow` com `var(--ds-focus-ring-width)` e `var(--ds-color-focus-ring)` e que nenhuma tem `outline: none` sem substituto; teste de tokens com o par novo em claro e escuro.
- Acessibilidade e teclado (`play` com `@storybook/test` nas stories `KeyboardInteraction` de `Select` e `DropdownMenu`): abrir com Enter, ArrowDown move o realce, e o item realçado tem `getComputedStyle` com `outline-style` ≠ `none` e largura > 0 (ou `box-shadow` ≠ `none`); Home/End movem o realce e o indicador acompanha; o item desativado é saltado. Mesmo teste na story `DarkTheme` de cada componente.
- Prova negativa (não commitada): repor `outline: none` sem substituto faz o teste de CSS e o `play` falharem.
- Visual/Storybook: capturas (em `apps/docs/coverage/qa/`, não commitadas) de `KeyboardInteraction` e `DarkTheme` de `Select` e `DropdownMenu` com um item realçado, incluindo `DangerItem`.

**Fora de âmbito:** Tabs, RadioGroup e Accordion (têm `:focus-visible` próprio); mudar valores de tokens semânticos; alargar a verificação de focus de `pnpm test:a11y:docs` ao conteúdo de overlays.

**Histórico:**
- 2026-12-28 · planeador · — → Proposta · sugestão (3) do programador da DS-065 (02-desenvolvimento.md, iteração 1; desvio 2 nas notas para o testador)

### DS-072 · JSDoc `@example` em cercas de código em `packages/ui` e remoção de `fenceJsxExamples`

- **Fase do MVP:** Documentação
- **Prioridade:** Baixa
- **Depende de:** DS-065 (`Concluído`)
- **Estimativa:** M (≤ 1 dia)

**Objetivo:** o `@example` do JSDoc dos componentes tem JSX sem cerca de código. O Storybook mostra-o como HTML real (botões e campos vazios, sem nome) e a DS-065 contornou isso em `apps/docs` com `fenceJsxExamples`. A causa corrige-se na origem: os exemplos passam a estar em cercas `tsx`, o que também melhora o que os editores mostram a quem consome o pacote. O contorno sai do código.

**Contexto (verificado no código em 2026-12-28):** 31 ficheiros de `packages/ui/src` têm `@example` (componentes, `usePagination.ts`, `useTableSort.ts` e três `.stories.tsx`); por exemplo `Button.tsx` (linhas 78–84), onde o parágrafo "Accessibility: …" vem depois do exemplo e fica, para o TypeScript, dentro da tag `@example`. `apps/docs/.storybook/description.ts` (`fenceJsxExamples`) é usado em `DocsPage.tsx` (linha 11) e testado em `apps/docs/src/docs-pages.test.ts` (linhas 54–71). Sugestão (1) do programador da DS-065 (02-desenvolvimento.md).

**Critérios de aceitação:**
- [ ] Em todos os ficheiros de `packages/ui/src` com `@example`, o exemplo fica entre uma linha `` ```tsx `` e uma linha `` ``` ``, dentro do comentário; o código do exemplo não muda.
- [ ] Texto em prosa que hoje vem depois do exemplo (ex.: "Accessibility: …") passa para antes de `@example`, para não fazer parte da tag; a partir do fecho da cerca até ao fim do comentário só pode haver linhas vazias ou outra tag `@…`.
- [ ] O teste de convenções da DS-009 ganha uma regra: em `packages/ui/src/**/*.{ts,tsx}`, cada `@example` é seguido (ignorando linhas vazias do comentário) de `` ```tsx ``, as cercas estão equilibradas em cada bloco de comentário e não há prosa depois do fecho. A regra falha com ficheiro e linha.
- [ ] `apps/docs/.storybook/description.ts` é apagado; `DocsPage.tsx` passa a usar o `Description` do Storybook sem transformação (ou o bloco por defeito); os testes de `fenceJsxExamples` em `docs-pages.test.ts` são retirados e substituídos por um que confirma que `DocsPage.tsx` não transforma a descrição.
- [ ] Nas páginas `docs` de Button, IconButton, Field, Input, Textarea e Tooltip o exemplo aparece como bloco de código e não como elementos HTML; `pnpm build:docs && pnpm test:a11y:docs` sai com 0 (sem `button-name`, `nested-interactive`, `aria-prohibited-attr`, `label`, `link-name`, `list`).
- [ ] O `.d.ts` gerado por `pnpm build` mantém os comentários com as cercas (verificado em `packages/ui/dist` para `Button`).
- [ ] Se `pnpm check:reference` (DS-068) já existir, sai com 0 (secção de `description.ts` retirada de `docs/technical-reference.md`, referências de `DocsPage.tsx` atualizadas).
- [ ] Changeset `patch` para `@up201905892/ui` (texto: documentação dos tipos, sem mudança de API).
- [ ] Nenhuma mudança de comportamento, CSS ou API; G1 a G3 (sem dependências novas).

**Testes exigidos:**
- Unitários: regra nova do teste de convenções, com casos de exemplo (texto em memória): `@example` com cerca passa; sem cerca falha; cerca por fechar falha; prosa depois do fecho falha; e a regra aplicada ao código real passa.
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: tirar a cerca do `@example` de `Button.tsx` faz o teste de convenções falhar e, depois de `pnpm build:docs`, `pnpm test:a11y:docs` falhar com `button-name` na página de Button.
- Acessibilidade: `pnpm test:a11y:docs` com código 0 (32 páginas × 2 larguras); `pnpm test:a11y` verde.
- Visual/Storybook: captura (não commitada) da página `docs` de Button com o exemplo em bloco de código.

**Fora de âmbito:** reescrever o conteúdo dos exemplos ou da prosa; `@example` em `packages/icons` e `packages/tokens`; gerar documentação a partir do JSDoc fora do Storybook.

**Histórico:**
- 2026-12-28 · planeador · — → Proposta · sugestão (1) do programador da DS-065 (02-desenvolvimento.md, iteração 1)

### DS-073 · Páginas `docs` do Storybook no tema escuro e focus de "Show code" ≥ 3:1

- **Fase do MVP:** Documentação
- **Prioridade:** Média
- **Depende de:** DS-065 (`Concluído`)
- **Estimativa:** L (≤ 3 dias)

**Objetivo:** com o tema escuro escolhido na barra do Storybook, a página `docs` continua branca e as stories embebidas usam os tokens escuros, o que dá falhas de contraste (Button `Ghost` 1,04:1; resumo de paginação do DataTable 1,48:1). A página passa a seguir o tema da barra, e a verificação automática corre nos dois temas. Junta-se a correção do indicador de focus do botão "Show code" (~2,9:1), que está nas mesmas páginas e no mesmo `docs.css`.

**Contexto (verificado nos registos e no código em 2026-12-28):** relatório 1 da DS-065 em `03-testing.md`, notas 2 e 4. `apps/docs/.storybook/preview.tsx`: em `viewMode === 'docs'`, `DocsThemeFrame` só muda `data-theme` do `html` e não pinta o fundo nem o texto da página. `apps/docs/.storybook/docs.css` já trata blocos de código, ligações e botões "Copy" (regra `.docblock-source button:focus-visible`), mas não o botão "Show code" das stories (barra interior de 3px `#029cfd` do Storybook, sem `outline`). `pnpm test:a11y:docs` (`apps/docs/scripts/test-a11y-docs.mjs`) corre só no tema por defeito. `@storybook/theming` não é dependência direta de `apps/docs`.

**Critérios de aceitação:**
- [ ] Com `globals=theme:dark` (barra ou URL), a página `docs` inteira (fundo, títulos, texto, ligações, tabela de props `ArgTypes`, regiões de scroll, blocos "Show code") usa os tokens do tema escuro; com `theme:light` fica como hoje. A mudança faz-se em `apps/docs/.storybook/` (CSS com `var(--ds-*)` sob `[data-theme='dark']` e/ou contentor de docs próprio), sem dependências novas. Se só for possível com uma dependência nova (ex.: `@storybook/theming` direta), a tarefa para e o pedido vai para "Decisões para o João".
- [ ] As stories com `parameters.theme` próprio continuam desenhadas na sua caixa (DS-065), em qualquer tema da página.
- [ ] Trocar o tema na barra com a página aberta atualiza a página sem recarregar.
- [ ] O botão "Show code" mostra com `:focus-visible` um anel com os tokens de focus (`--ds-focus-ring-width`, `--ds-focus-ring-offset`, cor de focus da documentação) com contraste ≥ 3:1 contra a página e contra o fundo da story, nos dois temas. O seletor usado e a razão medida ficam registados em `02-desenvolvimento.md`.
- [ ] `pnpm test:a11y:docs` passa a correr cada página nos dois temas (32 páginas × 2 larguras × 2 temas, via `globals=theme:dark` no URL do iframe), com as mesmas verificações. A verificação de focus exige `outline` (não só `box-shadow`) também no botão "Show code", como já faz nos botões "Copy". A saída indica o tema em cada falha.
- [ ] `pnpm test:a11y:docs` sai com 0 depois de `pnpm build && pnpm build:docs`; `pnpm test:a11y`, `:reflow` e `:sizes` continuam verdes.
- [ ] O guia "Guides/Theming" ganha uma frase a dizer que as páginas de docs seguem o tema da barra (única alteração ao conteúdo MDX).
- [ ] Nenhuma alteração a `packages/` nem a `.github/`; G1 a G3 (sem dependências novas); sem changeset (`apps/docs` é privado).

**Testes exigidos:**
- Unitários (`apps/docs/src/docs-pages.test.ts`): o decorador/contentor em modo docs aplica o tema da barra à página; `docs.css` tem regra `:focus-visible` para o botão "Show code" com `var(--ds-focus-ring-*)` e sem `px`; o script de `test:a11y:docs` percorre os dois temas.
- Acessibilidade: `pnpm test:a11y:docs` com código 0 nos dois temas (número de páginas × larguras × temas no relatório). O testador repete Button e DataTable a 320px e 1280px no tema escuro (zero `color-contrast`) e confirma em captura o fundo escuro da página. Teclado em Button, tema escuro: Tab chega a "Show code" com anel visível; Enter abre o código; Shift+Tab volta sem armadilha.
- Prova negativa (não commitada), registada em `02-desenvolvimento.md`: desligar a pintura da página no tema escuro faz `pnpm test:a11y:docs` falhar com `color-contrast` em Button e DataTable (tema `dark`); retirar a regra de focus de "Show code" faz a verificação de focus falhar.
- Visual/Storybook: capturas (em `apps/docs/coverage/qa/`, não commitadas) das páginas Button e DataTable a 320px nos dois temas e de "Show code" com focus.

**Fora de âmbito:** tema escuro na interface do gestor do Storybook (barra lateral, toolbar); páginas MDX além da frase em "Guides/Theming"; componentes de `packages/ui`; atualizar o Storybook de versão principal.

**Histórico:**
- 2026-12-28 · planeador · — → Proposta · notas 2 e 4 do relatório 1 da DS-065 (03-testing.md), agrupadas por tocarem nas mesmas páginas `docs` e em `apps/docs/.storybook/`
