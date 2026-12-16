# Tutorial Creation Studio

Capture once. Create everywhere. A local-first workflow-to-content application: capture a software
workflow, edit it as a tutorial, then produce documentation, narration and video.

## Prerequisites

- Node.js 20 or newer (older versions are rejected at install time)
- npm 10 or newer (ships with Node.js)

## Setup

```sh
npm install
```

## Commands

Run from the repository root; each applies to every workspace member.

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run build`        | Build `packages/shared`, then all apps                   |
| `npm run typecheck`    | Build shared, then type-check every member               |
| `npm run lint`         | ESLint over the whole repository                         |
| `npm run format:check` | Prettier check (read-only); `npm run format` fixes files |
| `npm test`             | Build shared, then run the workspace smoke tests         |

Single member: `npm run build -w @tuttori/web`.

## Layout

See [docs/repository-structure.md](docs/repository-structure.md) for members, owners and the
allowed dependency direction.

## Environment and secrets

No environment variables are required yet. Copy `.env.example` to `.env` for local values; `.env`
is git-ignored. Never commit API keys, passwords, tokens or real personal data. If a credential is
committed by mistake, rotate it, then remove it.

## Specs

Behavior is specified with [OpenSpec](https://github.com/Fission-AI/OpenSpec) under `openspec/`.
Validate with `npx @fission-ai/openspec validate <change> --strict`.
