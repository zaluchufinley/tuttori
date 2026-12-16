# Spec Delta

## Purpose

Ensures a new developer can set up, run and verify the repository from the README alone, and knows who owns which part and where the rules live.

## ADDED Requirements

### Requirement: README explains clean-clone setup
The root `README.md` SHALL state the prerequisites (Node.js and package manager versions), the install command, and the build, typecheck, lint, format and test commands.

#### Scenario: Following the README on a clean clone
- **WHEN** a developer runs, in order, only the commands the README lists
- **THEN** install and every verification command succeed without extra undocumented steps

#### Scenario: README stays accurate
- **WHEN** a root script is renamed or removed
- **THEN** the README is updated in the same change, and the review checklist for this issue fails otherwise

### Requirement: Structure, ownership and boundaries are documented
The repository SHALL document each workspace member's purpose, its default owning lane (D1, D2, D3), and the allowed dependency direction in `docs/repository-structure.md`.

#### Scenario: Looking up an owner
- **WHEN** a developer needs to know who reviews a change in `apps/extension`
- **THEN** `docs/repository-structure.md` names the owning lane and the cross-lane review rules for contract changes

### Requirement: Environment variables are documented without secrets
The repository SHALL provide an `.env.example` listing every environment variable the scaffold reads, with placeholder values only.

#### Scenario: No variables required
- **WHEN** the scaffold reads no environment variables
- **THEN** `.env.example` states that none are required yet and contains no variable with a real value

#### Scenario: Secret-shaped value committed
- **WHEN** a tracked file contains a real credential or token
- **THEN** the change fails review and the value is rotated, as stated in the README
