# AGENTS.md: instructions for AI agents

## Overview

Portfolio and journal of Sygix. Three visual worlds (Code, IA, Web3) share the same URL and the same pages, but each has its own home text.

One codebase, two builds:

- the Next.js server with Payload CMS and PostgreSQL;
- a static export for IPFS, which must work with no server once built.

Owner: Sygix, who chooses the technologies.

Guides, to read before touching their subject and to update with it:

- [docs/theme.md](docs/theme.md): worlds, colors, typography, components, layout;
- [docs/development.md](docs/development.md): environment, Payload, IPFS export, SEO, checks.

The documentation of the installed Next.js version is in `node_modules/next/dist/docs/`. Read the relevant page before using an API: it may differ from what you know.

## Code conventions (non-negotiable)

- **Server first:**
  - `"use client"` only for interaction, as low as possible in the tree;
  - nothing visible depends on hydration: no flash, no layout shift;
  - every component exported by an `index.ts` can be imported from a server page.
- **Worlds in CSS:** what changes between worlds uses the `code:`, `ia:` and `web3:` variants. The Zustand store changes the world and feeds accessible states; it never picks a class or a visible text.
- **Content in Payload, theme in the repository:**
  - editorial text, articles and their images come from Payload, never from a component or an image file;
  - colors, engravings, emblems and icons stay in the repository;
  - until the Payload collections exist, editorial text lives in data modules and reaches components as props.
- **Links:** always `UnstyledLink` or `ButtonLink`, which choose between `next/link` and a native link from the URL. Never `<a>` or `next/link` directly.
- **Styling:** Tailwind CSS classes only, a single `theme.css`, native scales before arbitrary values.
- **TypeScript strict** everywhere, scripts and configuration included. No `.mjs`.
- **Biome** is the only formatter and linter.
- **Imports:** the alias of the folder (`@assets/`, `@components/`, `@config/`, `@lib/`, `@stores/`) across folders, `./` inside the same folder. `src/app/` only holds routes.
- **Versions:** Node.js and Bun by major version in `mise.toml`, dependencies with `^` ranges, `bun.lock` committed.
- **Comments:** none in code, scripts or styles. Explanations go in `docs/`, lint exceptions in `biome.json`.

## Writing

- Documentation and interface in French; code (names, ids and files included), commits, pull requests and this file in English.
- Never use an em dash (U+2014), anywhere: interface, metadata, documentation, commits, pull requests.

## Git

- **Commits:** Conventional Commits in English, imperative, one line, signed.
- **Branches:** `feat/`, `fix/`, `refactor/`, `docs/`, `chore/`. No direct commit on `main`.
- **One pull request, one subject.** Stack the ones that depend on each other with `gh stack`. A change to an open pull request is a fixup of the commit it corrects.
- **Pull request description:** a sentence of context, then short bullets on what changes and why.
- **History:** linear, no merge commit.
- **Version:** every released change to the site, content excluded, raises `version` in `package.json` (patch, minor or major).

## Public repository

Everything pushed stays readable in the history: code, commits, pull requests, logs.

- Never a secret, a hosting detail or a detail of the local environment (paths, names, addresses, accounts).
- `docs/references/` holds the design kit and stays local.
- The site is under a [proprietary license](LICENSE). Third-party items keep theirs, fonts included ([public/licenses/](public/licenses/)).
