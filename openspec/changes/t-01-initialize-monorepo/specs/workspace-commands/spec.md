# Spec Delta

## Purpose

Defines the single set of root-level commands used by developers and later CI to install, build and verify every workspace member consistently.

## ADDED Requirements

### Requirement: Clean clone installs from the root
A clean clone SHALL install all workspace dependencies with one command run from the repository root.

#### Scenario: Fresh install succeeds
- **WHEN** a developer runs the documented install command in a fresh clone on a supported Node.js version
- **THEN** it exits 0 and every workspace member resolves its dependencies

#### Scenario: Unsupported Node.js version
- **WHEN** a developer installs with a Node.js version older than the documented minimum
- **THEN** the package manager reports an engine mismatch instead of failing later with an obscure error

### Requirement: Root scripts fan out to every member
The root SHALL provide `build`, `typecheck`, `lint`, `format:check` and `test` scripts, each of which runs against all workspace members.

#### Scenario: Build all
- **WHEN** the root `build` script is run on a clean clone
- **THEN** `packages/shared` is built before any application and all four members build with exit code 0

#### Scenario: Typecheck, lint, format and test all pass on the scaffold
- **WHEN** `typecheck`, `lint`, `format:check` and `test` are each run from the root on the delivered scaffold
- **THEN** each exits 0

#### Scenario: Script resolves for a member that lacks it
- **WHEN** a root script runs and a member does not define that script
- **THEN** the member is skipped without error

### Requirement: Failures are not masked
Root scripts SHALL exit non-zero when any member fails.

#### Scenario: Type error in one member
- **WHEN** a type error is introduced in one member and `typecheck` is run from the root
- **THEN** the command exits non-zero and the output identifies the failing member

#### Scenario: Formatting violation
- **WHEN** a tracked file is not formatted per the repository configuration and `format:check` is run
- **THEN** the command exits non-zero and lists the file without modifying it

### Requirement: Workspace smoke test guards the layout
The `test` script SHALL include a smoke test that verifies the layout requirements.

#### Scenario: Missing member
- **WHEN** a required workspace member is removed or renamed
- **THEN** the smoke test fails and names the missing member

#### Scenario: Shared package unresolvable
- **WHEN** `@tuttori/shared` cannot be resolved from an application
- **THEN** the smoke test fails
