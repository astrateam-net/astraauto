# CLAUDE.md — astraauto

## Project

Russian-language website built on Astro 7 + fumadocs. Forked from the hindclaw docs site:
same machinery, Russian shell, different content.

## Repository Structure

```
astraauto/
├── apps/docs/              # The site (Astro 7 + fumadocs, node adapter, container image)
│   ├── content/docs/       # MDX pages + meta.json navigation
│   ├── content/blog/       # Blog posts
│   ├── public/openapi.json # Spec the API reference renders from
│   ├── src/                # Components, layouts, pages, libs
│   └── scripts/            # Typesense index sync
├── .github/workflows/      # CI + docs deploy webhook
├── .mise/tasks/scan/       # Infisical secret scans used by the hooks
├── mise.toml               # Monorepo root: tools, task DAG
├── mise.lock               # Pinned tools, linux-x64/arm64 + macos-arm64
├── hk.pkl                  # Git-lifecycle gate
├── flint.toml              # Linter scope
└── biome.jsonc             # JS/TS/JSON formatter + linter
```

## Stack

- **Site**: Astro 7 + fumadocs (`@fumadocs/base-ui`), Tailwind 4, React 19, node adapter
- **Search**: Typesense, fed by a build-time index — no crawler
- **Ask AI**: assistant-ui against a LangGraph agent, proxied through `/api/chat/`
- **Toolchain**: mise (monorepo tasks), hk (git hooks), flint (linters), biome

## Tasks

```bash
mise run //apps/docs:dev      # dev server on :3000
mise run //apps/docs:check    # lint, typecheck, test, build
mise run lint                 # flint across the whole tree
mise run check                # everything that gates a push
```

Never run `astro build` while the dev server is up — both write `.astro/` and collide.

## Language

The site is Russian. `<html lang="ru">` in both layouts, fumadocs UI strings come from
`src/lib/i18n/ru.ts` (fumadocs ships translation keys only, no Russian bundle), and the
Typesense collection is created with `locale: 'ru'` so Cyrillic tokenizes correctly.

New UI strings go into `src/lib/i18n/ru.ts` when they are fumadocs keys, and are written in
Russian inline otherwise. Content — MDX, `meta.json` titles, `src/data/*.json` — is Russian.

## API reference

`fumadocs-openapi` renders `apps/docs/public/openapi.json` into the pages under
`content/docs/api/`. The spec currently in the tree is a placeholder inherited from the
fork; the real source will replace it.

## Commit Style

Conventional commits: `feat(docs):`, `fix(docs):`, `chore:`, `docs:`

- Short description: lowercase, no period, under 72 chars
- Bullets: concrete, file/function level
- No AI writing patterns: never use "enhance", "leverage", "streamline", "robust",
  "comprehensive", "utilize", "facilitate"
