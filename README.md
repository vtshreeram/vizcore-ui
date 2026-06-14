# VizCore UI

Shared component library for the Vizfleet v4 platform. Built with React, TypeScript, Vite, and Tailwind CSS.

## Quick Start

### Installation

```bash
npm install @vizcore/ui
# or
bun install @vizcore/ui
```

### Usage

```tsx
import { Button, Card, Dialog } from '@vizcore/ui'
import '@vizcore/ui/styles.css'

export function MyComponent() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  )
}
```

## Development

### Setup

```bash
bun install
bun run dev
```

### Build

```bash
bun run build
```

### Linting

```bash
bun run lint
```

## Components

### UI Components

- **Button** - Primary action component
- **Card** - Container for content
- **Dialog** - Modal dialog component
- **Checkbox** - Checkbox input
- **Radio** - Radio button input
- **Select** - Dropdown selection
- **Tabs** - Tab navigation
- **Alert** - Alert/notification
- **Badge** - Status badge
- **Input** - Text input field
- **Label** - Form label
- **ScrollArea** - Scrollable area
- **And more...** - See `src/components/ui/` directory

## Design System

This library implements the **Vizcore Design System**, inspired by IBM Carbon.

### Typography

- Headings: `type-heading-01`, `type-heading-02`, `type-heading-03`
- Body: `type-body-01`, `type-body-compact-01`
- Labels: `type-label-01`, `type-caption-01`

### Colors

- Primary: `#ea2224` (Vizfleet Red)
- Success: `#24a148`
- Warning: `#f1c21b`
- Error: `#da1e28`

See `DESIGN_SYSTEM.md` in root for complete design tokens.

## Architecture

### Exports

The library exports all components and utilities via `src/index.ts`:

```tsx
export * from './components/ui/button'
export * from './components/ui/card'
// ... more exports
```

### Styling

- Built with **Tailwind CSS** for utility styling
- Uses **Radix UI** primitives for accessibility
- Custom CSS variables for design tokens
- Imported via `@vizcore/ui/styles.css`

## Publishing

### Local Development

For local development, install from the workspace:

```json
{
  "dependencies": {
    "@vizcore/ui": "workspace:*"
  }
}
```

### Publishing to Registry

```bash
npm run build
npm publish
```

The built files in `dist/` are published to npm.

## Contributing

1. Add new component to `src/components/ui/`
2. Export from `src/index.ts`
3. Add corresponding types
4. Run `npm run build`
5. Test in consuming modules

## Performance

- Tree-shakeable exports
- Type declarations included (`dist/index.d.ts`)
- CSS is separate (`dist/styles.css`)
- Components use React.forwardRef for ref forwarding

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright Vizfleet. All rights reserved.
