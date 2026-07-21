# Fable 5 micro apps

A fleet of small, local-first web apps built from the Fable 5 concept specs. Each app is a
standalone React + TypeScript + Vite build; everything a user enters stays in their browser's
`localStorage` — no accounts, no servers.

## Apps

| App | Working title | One-liner |
|---|---|---|
| [`apps/nightmare-reprocessing`](apps/nightmare-reprocessing) | **Facing** | Image Rehearsal Therapy for recurring nightmares: rewrite the ending awake, rehearse it, carry one brave move into the dream, and watch frequency/intensity fall. |
| [`apps/co-dreaming`](apps/co-dreaming) | **Overlap** | A private dream journal for two that surfaces the eerie overlaps — shared symbols, moods, and timing — and turns them into conversation. |

## Shared packages

| Package | What it holds |
|---|---|
| `packages/ui` | The design system: dark calm theme (`styles.css`), `AppShell` (screen + bottom tab nav), `Scale`, `YesNo`, `TagInput`, `SafetyStrip`. |
| `packages/store` | `createLocalStore` (versioned localStorage hook factory), `uid`, `todayKey`. |
| `packages/charts` | Hand-rolled SVG charts on a CVD-validated palette: `BarChart`, `LineChart`, `GroupedBarChart`, all with hover tooltips. |

## Develop

```bash
npm install                 # once, at the root — installs every workspace
npm run build               # typecheck + build every app
npm run dev:nightmares      # dev server for Facing
npm run dev:co-dreaming     # dev server for Overlap
```

Each app builds to its own `apps/<name>/dist` and can be deployed as an independent static
site (they're designed to live at sibling paths or separate subdomains).

## Adding the next micro app

1. Copy an existing app folder under `apps/` (package.json, tsconfig, vite config, `index.html`).
2. Keep `@fable/ui`, `@fable/store`, `@fable/charts` as dependencies; override theme accents in
   the app's own `styles.css`.
3. Screens go in `src/screens/`, domain logic in `src/lib/`, types in `src/types.ts`.
