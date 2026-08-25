# AstraAuto

Russian-language documentation site. Astro with fumadocs, built as a container.

The repo is a mise monorepo with a single config root, `apps/docs`. Everything else at the
root is toolchain: pinned tools, git hooks, linters and CI.

## Tasks

```bash
mise install                    # tools + hk hooks
mise run //apps/docs:dev        # dev server on :3000
mise run //apps/docs:build      # build into apps/docs/dist
mise run //apps/docs:preview    # serve the build
mise run //apps/docs:check      # lint, typecheck, test, build
mise run //apps/docs:sync-search  # push the search index to Typesense

mise run lint                   # flint across the whole tree
mise run fmt                    # apply what flint can fix
mise run check                  # everything that gates a push
```

From inside `apps/docs/` the `//apps/docs` prefix collapses to `:` — `mise run :dev`.

## Toolchain

Tools are pinned in `mise.toml` and locked in `mise.lock` for linux-x64, linux-arm64 and
macos-arm64, so CI installs the same binaries by checksum without hitting any registry API.

`hk.pkl` is the git gate. `pre-commit` runs hygiene, the Infisical secret scan and the fast
linters through flint; `pre-push` runs the docs `check` task, which needs `node_modules`.
`hk check` is the manual and CI entrypoint. Bypass one command with `HK=0 git commit …`.

`flint.toml` scopes the linters. Vendored UI components and the generated OpenAPI spec are
excluded — flint hands each path to its linter explicitly, and a run whose every path was
ignored is an error rather than a no-op.

## Search

`astro build` writes `dist/client/search-index.json` from the fumadocs page structure.
`mise run //apps/docs:sync-search` pushes that index into Typesense, which is how the search
box is fed — there is no crawler. The sync creates `<collection>_<timestamp>`, imports into
it, repoints the collection alias and drops the previous one. It needs
`TYPESENSE_ADMIN_API_KEY`.

Queries never leave the server: the browser calls `/api/search`, which runs the Typesense
query with a search-only key.

## API reference

The site renders an API reference from `apps/docs/public/openapi.json` through
`fumadocs-openapi`. The generator is wired up and waiting for its spec source — replace that
file and the pages under `apps/docs/content/docs/api/` follow.

## License

MIT
