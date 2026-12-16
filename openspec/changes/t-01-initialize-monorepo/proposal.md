# Proposal

## Why

Tutorial Creation Studio has no repository structure yet. D1 (web), D2 (API/data) and D3 (extension/media) all start from T-02 onward and need a shared, predictable layout so their branches do not collide and every later issue can say "run `<script>`" without inventing it. T-01 is the foundation issue with no prerequisites; everything else depends on it.

## What Changes

- Create an npm-workspaces monorepo with `apps/web`, `apps/api`, `apps/extension`, `packages/shared`, `docs` and `openspec`.
- Give each app/package a minimal, buildable, type-checked entry point that contains **no product logic**.
- Add root scripts (`build`, `typecheck`, `lint`, `format:check`, `test`) that fan out to every workspace.
- Add one workspace smoke test that guards the layout rules (members present, `@tuttori/shared` resolvable, no app-to-app imports).
- Add lint/format configuration, `.gitignore`, `.env.example` and a README covering clean-clone setup.
- Record repository structure, package boundaries and ownership in `docs/repository-structure.md` and `design.md`.

**Out of scope (non-goals):** framework choice for web/api, database, API contracts, domain types, extension manifest and capture logic, CI pipeline, Docker/dev services, root contributor-instructions file. Those belong to T-02 onward and to the owners of those lanes.

## Capabilities

### New Capabilities
- `workspace-layout`: directory structure, package naming, buildable entry points, allowed dependency direction, and what must stay out of version control.
- `workspace-commands`: the root-level commands every developer and later CI job rely on, and their pass/fail behavior.
- `developer-onboarding`: README setup instructions and documented environment variables so a clean clone works without tribal knowledge.

### Modified Capabilities
<!-- None: openspec/specs/ is empty. -->

## Impact

- **Code:** new top-level files and directories only; nothing to modify or migrate.
- **Dependencies (dev only):** `typescript`, `eslint` (+ `typescript-eslint`), `prettier`. Tests use Node's built-in `node:test`, so no test framework is added yet. Rationale and alternatives in `design.md`.
- **Teams:** D1/D2/D3 branch from the result. Package manager and `@tuttori` scope are recorded as assumptions (see `design.md`); changing them later is cheap now and expensive after T-02.
- **Risks:** the package-manager assumption may differ from what the team selected; mitigated by a single decision point in `design.md` and by keeping scripts manager-agnostic where possible.
