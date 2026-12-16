# Design

## Context

Empty repository: no commits, no `package.json`, no root contributor-instructions file or README. Node v24 and npm 11 are available locally; pnpm is not installed. OpenSpec CLI 2.4.1 (`spec-driven` schema) was initialised with `openspec init`. Motivation and scope: see `proposal.md`.

## Goals / Non-Goals

**Goals:**
- One install, one build, one verification entry point for all four members.
- Boundaries between lanes enforced by a test, not only by convention.
- Smallest possible toolchain, so T-02+ can add frameworks without removing anything.

**Non-Goals:**
- Choosing web/API frameworks, bundlers or test frameworks (owned by later issues and their lanes).
- CI configuration, Docker, git hooks, release tooling.
- Any runtime behavior beyond a placeholder export.

## Decisions

### D1. npm workspaces as the package manager (ASSUMPTION - confirm with team)
The issue says "the package manager selected by the team" but nothing in the repo records it. npm ships with Node, is already installed here, and needs no extra install step for contributors.
- *Alternative: pnpm* — better disk use and strict hoisting, but needs Corepack/extra install and is not present. Switching later means replacing the lockfile and the workspace declaration (`pnpm-workspace.yaml`) and touching README and scripts only.
- *Alternative: Yarn/Turborepo/Nx* — task orchestration is not needed for four tiny members.

Mitigation: all manager-specific syntax lives in the root `package.json` scripts and README; members only define plain `build`/`typecheck`/`lint` scripts.

### D2. Package scope `@tuttori/*`, private packages
Names: `@tuttori/web`, `@tuttori/api`, `@tuttori/extension`, `@tuttori/shared`; all `"private": true` so nothing can be published by accident. Scope follows the repository name; the product name "Tutorial Creation Studio" is not used because it makes poor import paths. *Assumption — rename is a mechanical find/replace now, costly after T-02.*

### D3. TypeScript with plain `tsc` for every member
The product is a browser extension plus web UI plus API sharing domain contracts (T-02+), so a shared typed language is the only way for `packages/shared` to be a real contract package. Each member builds with `tsc` into its own `dist/`; shared emits `.js` + `.d.ts` so apps consume it as a normal package. No framework or bundler is introduced; each owning lane swaps its member's build script when it picks one.
- *Alternative: JavaScript + JSDoc* — weaker contracts, defeats the purpose of `packages/shared`.
- *Alternative: tsconfig project references* — better incremental builds, extra config; revisit if build time becomes a problem.

Shared root `tsconfig.base.json` holds strict compiler options; members extend it.

### D4. Build order via workspace order
`npm run build --workspaces --if-present` runs members in the order of the `workspaces` array, so `packages/shared` is listed first. Apps import `@tuttori/shared` through its `exports` pointing at `dist/`, so a build of shared must precede typecheck/build of apps. The root `typecheck` script therefore builds shared first (`npm run build -w @tuttori/shared && npm run typecheck --workspaces --if-present`).
- *Alternative: TS `paths` aliasing to `src/`* — avoids the ordering rule but lets apps compile against sources the real consumers never see; rejected.

### D5. Tooling: ESLint + Prettier, `node:test`
Only devDependencies added at the root: `typescript`, `eslint`, `typescript-eslint`, and `prettier`. All are MIT/Apache-licensed and widely maintained. Tests use Node's built-in `node:test` runner (no Jest/Vitest) because the only test is a layout smoke test; the web and API lanes choose their own test runners in the issues that need them.

### D6. Smoke test enforces the boundaries
`tests/workspace.test.mjs` at the root reads each member's `package.json` and asserts: the four members exist with `@tuttori/` names; `shared` has no workspace dependency on an app; no app depends on another app. It also resolves `@tuttori/shared` from an app via `import.meta.resolve`/`require.resolve`. This turns the dependency-direction requirement into a failing test.

### D7. Environment variables
The scaffold reads none. `.env.example` exists to establish the convention and says so; `.env`/`.env.*` (except `.env.example`) are git-ignored. Later issues append variables there in the same change that introduces them.

### D8. Repository structure doc
`docs/repository-structure.md` is the human-readable record of member purposes, owning lane (web=D1, api=D2, extension=D3, shared=D2 with D1/D2 review for API/domain contracts and D2/D3 review for the capture schema) and allowed dependency direction. The spec requires its existence; the table is the single place to update when a member is added.

### D9. Minimum Node version
`engines.node` is set to `>=20` (active LTS floor at planning time; local is v24) and `.npmrc` sets `engine-strict=true` so the "unsupported Node" scenario produces an install-time error. *Assumption — adjust if the team standardises on a newer LTS.*

## Risks / Trade-offs

- **Package manager or scope differs from the team's choice** → Both are isolated (D1, D2); the decision is surfaced in the PR description for explicit confirmation before merge.
- **`dist/`-based consumption forces build-before-typecheck** → Encoded in the root `typecheck` script and README; the smoke test fails with a clear message if shared is not built.
- **Placeholder entry points may be mistaken for contracts** → They export a single clearly named constant and carry a comment; the spec forbids product logic here.
- **Toolchain choices may conflict with later framework choices (e.g. ESLint configs for React)** → Root config is minimal and per-member overrides are allowed; lanes extend rather than replace.
- **No CI yet** → Verification is local-only until a separate issue adds it; the PR must record command output as evidence.
- **Windows path/shell differences** (repo is developed on Windows; `core.autocrlf=true` would give CRLF checkouts that fail `format:check`) → `.gitattributes` forces `eol=lf`; Scripts avoid shell-specific syntax (no `rm -rf`, `&&` only between npm invocations); tests use `node:path`.
