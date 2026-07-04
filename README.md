# Via Roma

> Journey through the rise & fall of the Roman Empire.

An interactive narrative game built with Next.js, React, and Tailwind CSS. Pick a persona, make choices across five eras of Roman history, and watch your fate — and the empire's — unfold on an interactive map.

## Stack

- **Next.js 14** (static export)
- **React 18** + TypeScript
- **Tailwind CSS**
- **react-simple-maps** + d3-geo for the empire map

## Getting Started

```bash
bun install
bun run dev
```

Then open http://localhost:3000.

## Build (static export)

```bash
bun run build
```

Output is written to `out/` — deploy it via GitHub Pages.

## Project Structure

```
src/
├── app/                # Next.js app router (layout, page, globals)
├── components/
│   ├── game/           # Game screens (Title, HUD, EventCard, EmpireMap, ...)
│   └── ui/             # Reusable UI primitives (Button, Icon, StatBar)
├── data/geo/           # TopoJSON + Roman geographic data
└── game/
    ├── content/        # Personas, cities, eras, and event decks (5 eras)
    ├── state/          # GameContext, reducer, persistence
    ├── engine.ts
    └── types.ts
```

## License

MIT
