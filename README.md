# timegp-next-gp

Collection of auto-registered native Web Components, ready to use in any web application. No frameworks or additional setup required.

## Installation

```bash
npm install timegp-next-gp
```

## Usage

Simply import the library in your project, and the web components will be automatically registered:

```javascript
import 'timegp-next-gp';
```

Then use the components in your HTML:

```html
<next-gp-card>
  <span slot="title">Monaco Grand Prix</span>
  <p>Date: May 26, 2024</p>
  <p>Location: Monte Carlo, Monaco</p>
  <span slot="footer">Circuit de Monaco</span>
</next-gp-card>
```

## Available Components

### NextGpCard

A card component for displaying Grand Prix information.

**Slots:**
- `title` - The title of the card (default: "Next Grand Prix")
- Default slot - Main content area
- `footer` - Footer content

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Watch mode for development
npm run dev

# Run tests
npm test

# Clean build artifacts
npm run clean
```

## Project Structure

```
timegp-next-gp/
├── src/
│   ├── components/
│   │   ├── NextGpCard.ts
│   │   └── NextGpCard.template.html
│   └── index.ts
├── dist/           # Build output
├── package.json
├── tsconfig.json
└── README.md
```

## License

ISC
