# Spec Delta

## Purpose

Defines the repository layout, package boundaries and buildable entry points that every later issue builds on, so the three developer lanes can work in parallel without structural conflicts.

## ADDED Requirements

### Requirement: Workspace members exist at fixed paths
The repository SHALL contain the workspace members `apps/web`, `apps/api`, `apps/extension` and `packages/shared`, each with its own `package.json`, plus top-level `docs/` and `openspec/` directories.

#### Scenario: Members are discoverable
- **WHEN** a developer lists the workspaces from the repository root
- **THEN** exactly `apps/web`, `apps/api`, `apps/extension` and `packages/shared` are reported, each under the `@tuttori/` package scope

#### Scenario: Unapplicable directory is not created
- **WHEN** a directory has no content owned by this issue
- **THEN** it is not added as an empty placeholder, except where it is a workspace member listed above

### Requirement: Each member has a minimal buildable entry point
Each workspace member SHALL expose a source entry point that compiles and type-checks without errors and contains no product feature logic.

#### Scenario: Member builds
- **WHEN** the build is run for any single workspace member
- **THEN** it completes with exit code 0 and writes output only inside that member's own build output directory

#### Scenario: No product logic leaks in
- **WHEN** a reviewer inspects the entry points
- **THEN** they contain only placeholder exports needed to prove the build and workspace resolution, with no endpoints, UI, capture, persistence or provider code

### Requirement: Dependency direction between members
Applications MAY depend on `packages/shared`; `packages/shared` SHALL NOT depend on any application; one application SHALL NOT depend on another application.

#### Scenario: App consumes shared package
- **WHEN** an application imports from `@tuttori/shared`
- **THEN** the import resolves through the workspace without publishing or manual linking

#### Scenario: Forbidden dependency is detected
- **WHEN** a member's `package.json` declares a dependency that violates the allowed direction
- **THEN** the workspace smoke test fails and names the offending member and dependency

### Requirement: Generated and sensitive files stay out of version control
Build output, installed dependencies, local environment files and editor/OS artifacts SHALL be ignored by version control, and no secrets or real personal data SHALL be committed.

#### Scenario: Build output is ignored
- **WHEN** a full build has been run on a clean clone
- **THEN** the working tree reports no untracked build artifacts

#### Scenario: Local env file is ignored
- **WHEN** a developer creates `.env` from `.env.example`
- **THEN** `.env` does not appear as a change in version control
