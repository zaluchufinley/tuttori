# Tasks

## 1. Pre-flight

- [ ] 1.1 Confirm with the team the package manager (assumed npm workspaces), `@tuttori` scope and minimum Node version (assumed >=20); record the answer in `design.md` D1/D2/D9 and verify `openspec validate t-01-initialize-monorepo --strict` still passes
- [x] 1.2 Create branch `feat/t-01-initialize-monorepo-and-project-str` from `main` and verify `git branch --show-current` prints it

## 2. Root workspace and failing smoke test (test first)

- [x] 2.1 Add root `package.json` (private, `workspaces`, `engines`, scripts), `.npmrc`, `.gitignore`, `.env.example`; verify `npm ls --workspaces` runs without error
- [x] 2.2 Write `tests/workspace.test.mjs` covering the four members, `@tuttori/` names, allowed dependency direction and `@tuttori/shared` resolvability; verify `npm test` fails because the members do not exist yet
- [x] 2.3 Add `tsconfig.base.json` (strict) and root devDependencies (`typescript`, `eslint`, `typescript-eslint`, `prettier`); verify `npm install` succeeds and a lockfile is generated

## 3. Workspace members

- [x] 3.1 Create `packages/shared` (`package.json` with `exports`/`types`, `tsconfig.json`, `src/index.ts` placeholder export); verify `npm run build -w @tuttori/shared` emits `dist/index.js` and `dist/index.d.ts`
- [x] 3.2 Create `apps/api`, `apps/web`, `apps/extension` (each with `package.json`, `tsconfig.json`, `src/index.ts` importing `@tuttori/shared`); verify each `npm run build -w @tuttori/<name>` exits 0
- [x] 3.3 Verify `npm test` now passes, then temporarily add an app-to-app dependency and verify the smoke test fails naming it (revert afterwards)

## 4. Lint, format, typecheck wiring

- [x] 4.1 Add `eslint.config.mjs` and `.prettierrc`/`.prettierignore`; verify `npm run lint` and `npm run format:check` exit 0 on the scaffold
- [x] 4.2 Add root `build`, `typecheck`, `lint`, `format:check`, `test` scripts with shared-first ordering; verify each exits 0 from a clean state (`git clean -xdf -e node_modules` then install and run all)
- [x] 4.3 Verify failure propagation: introduce a type error in one member, a misformatted file, then confirm `typecheck` and `format:check` exit non-zero and name the culprit; revert both

## 5. Documentation

- [x] 5.1 Write `docs/repository-structure.md` (member purposes, owning lanes, dependency direction, cross-lane review rules); verify it names all four members and the three lanes
- [x] 5.2 Write root `README.md` (prerequisites, install, build, typecheck, lint, format, test, link to structure doc, secrets policy); verify by following it literally in a fresh clone in a scratch directory
- [x] 5.3 Verify `git status --short --ignored` shows `node_modules/`, `dist/` and `.env` as ignored and no build artifacts as untracked after a full build

## 6. Verification and hand-off

- [x] 6.1 Run `openspec validate t-01-initialize-monorepo --strict`, then tick off every task and verify the specs still describe the delivered behavior (update specs and re-validate if discovery changed anything)
- [x] 6.2 Run `npm run build && npm run typecheck && npm run lint && npm run format:check && npm test` once end-to-end and verify all exit 0
- [ ] 6.3 Open PR `[T-01] Initialize Monorepo and Project Structure` with issue link, command output, assumptions (D1, D2, D9), limitations and follow-ups, and verify D1/D3 are requested as reviewers

## Workflow follow-up

- Do not archive this change until the PR is merged and the repository's OpenSpec workflow says it is ready (`openspec archive t-01-initialize-monorepo`).
- Follow-up issue proposals (not part of T-01): CI workflow, root contributor-instructions file, framework selection for `apps/web` and `apps/api`, extension manifest.
