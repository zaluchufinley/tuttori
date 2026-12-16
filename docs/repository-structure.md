# Repository structure

Tutorial Creation Studio is an npm-workspaces monorepo. Packages are private and scoped `@tuttori/*`.

| Path              | Package              | Purpose                                                | Default owner |
| ----------------- | -------------------- | ------------------------------------------------------ | ------------- |
| `apps/web`        | `@tuttori/web`       | Web shell, dashboard, editors, timeline, preview       | D1            |
| `apps/api`        | `@tuttori/api`       | API, persistence, jobs, export orchestration           | D2            |
| `apps/extension`  | `@tuttori/extension` | Browser extension: interaction capture and screenshots | D3            |
| `packages/shared` | `@tuttori/shared`    | Shared domain types and contracts                      | D2            |
| `docs`            | -                    | Developer documentation                                | all           |
| `openspec`        | -                    | Specs and change proposals (see OpenSpec CLI)          | all           |

At T-01 every member is a placeholder entry point with no product logic.

## Dependency direction

- Apps may depend on `@tuttori/shared`.
- `@tuttori/shared` must not depend on any app.
- An app must not depend on another app.

`tests/workspace.test.mjs` enforces this and fails naming the offending package.

## Review rules for shared contracts

- API/domain contract changes (`packages/shared`): D1 and D2 review.
- Capture event schema changes: D2 and D3 review.
- Rendering input/output changes: D2 and D3 review, D1 consulted for UI configuration.

Ownership is the default, not permission to change another lane's contract without coordination.

## Build order

Apps consume `@tuttori/shared` from its `dist/` output, so it must be built first. The root
`build` lists it first, and `typecheck` and `test` build it before running.
