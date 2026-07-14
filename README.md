# DartRelay

DartRelay is a polyglot monorepo for Flutter delivery tooling and its web console.

## Workspace

```text
apps/
  web/                 Next.js web app
packages/
  dartrelay/           Flutter package
```

The JavaScript workspace uses pnpm. The Dart packages use Pub workspaces.

## Requirements

- Node.js 20.9 or newer
- pnpm 11.12
- Flutter 3.41 / Dart 3.11 or newer

## Web

```bash
pnpm install
pnpm dev
```

The web app is available at `http://localhost:3000`.

Routes:

- `/` — product overview and live health status
- `/docs` — monorepo and local integration documentation
- `/pricing` — current preview and planned pricing states

Validation commands:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Flutter package

```bash
flutter pub get
flutter analyze packages/dartrelay
```

The Flutter package is still the public API foundation; patch installation is not implemented yet.
