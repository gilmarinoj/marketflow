# MarketFlow Frontend

AI agent documentation for the MarketFlow frontend application.

## Project Overview

MarketFlow Frontend is a React-based single-page application (SPA) built with modern frontend tooling. It appears to be positioned as a financial/market data dashboard application (based on project naming), though currently in early scaffolding phase with default Vite template content.

**Current Status**: Initial development phase with boilerplate Vite React template.

## Technology Stack

### Core Framework
- **React**: 19.2.4 (Latest stable with StrictMode enabled)
- **TypeScript**: 5.9.3 (Strict mode enabled)
- **Vite**: 8.0.1 (Build tool and dev server)

### Styling & UI
- **Tailwind CSS**: 4.2.2 (Utility-first CSS framework)
- **Tailwind Vite Plugin**: Integrated via `@tailwindcss/vite`
- **Lucide React**: 0.577.0 (Icon library)
- **class-variance-authority**: 0.7.1 (Component variant management)
- **clsx**: 2.1.1 (Conditional className utility)
- **tailwind-merge**: 3.5.0 (Tailwind class deduplication)

### State Management & Forms
- **Zustand**: 5.0.12 (Lightweight state management)
- **React Hook Form**: 7.71.2 (Form handling)
- **Zod**: 4.3.6 (Schema validation)
- **@hookform/resolvers**: 5.2.2 (Form validation resolver)

### Routing & Data
- **React Router DOM**: 7.13.1 (Client-side routing)
- **Axios**: 1.13.6 (HTTP client for API requests)
- **Recharts**: 3.8.0 (Charting library for data visualization)
- **date-fns**: 4.1.0 (Date utility library)

### UI Components
- **Radix UI Slot**: 1.2.4 (Primitive component composition)
- Ready for shadcn/ui integration (see Available Skills)

### Development Tools
- **ESLint**: 9.39.4 with TypeScript support
- **typescript-eslint**: 8.57.0
- **eslint-plugin-react-hooks**: 7.0.1
- **eslint-plugin-react-refresh**: 0.5.2

## Project Structure

```
marketflow-frontend/
├── public/                  # Static assets
│   ├── favicon.svg
│   └── icons.svg           # SVG sprite for icons
├── src/                    # Source code
│   ├── assets/             # Imported assets
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── App.css             # App component styles
│   ├── App.tsx             # Root application component
│   ├── index.css           # Global styles (Tailwind import)
│   └── main.tsx            # Application entry point
├── .agents/skills/         # Available AI skills
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript project references
├── tsconfig.app.json       # App TypeScript config
├── tsconfig.node.json      # Node/Build TypeScript config
└── eslint.config.js        # ESLint configuration
```

## Build & Development Commands

All commands use npm:

```bash
# Install dependencies
npm install

# Start development server (Vite HMR)
npm run dev

# Type check and build for production
npm run build

# Run ESLint
npm run lint

# Preview production build locally
npm run preview
```

### Development Server
- Default Vite dev server runs on `http://localhost:5173`
- Hot Module Replacement (HMR) enabled
- React Fast Refresh for component updates

### Build Output
- Production build outputs to `dist/` directory
- Static assets are optimized and hashed
- TypeScript compilation runs before Vite build

## Code Style Guidelines

### TypeScript Configuration
- **Strict mode**: Enabled (all strict flags on)
- **Target**: ES2023
- **Module**: ESNext with bundler resolution
- **JSX**: react-jsx transform (no need to import React)

### Linting Rules
- ESLint runs on all `**/*.{ts,tsx}` files
- Recommended TypeScript rules enabled
- React Hooks rules enforced
- React Refresh rules for HMR compatibility
- `dist/` directory ignored

### Code Conventions
- Use ES modules (`"type": "module"` in package.json)
- Import TypeScript extensions explicitly (`.ts`, `.tsx`)
- No unused locals or parameters allowed (enforced by TS)
- Erasable syntax only (no TypeScript-specific runtime features)

## Available Skills

The project has pre-installed AI skills in `.agents/skills/`:

| Skill | Purpose |
|-------|---------|
| `frontend-design` | Create distinctive, production-grade frontend interfaces |
| `shadcn` | Manage shadcn/ui components and styling |
| `tailwind-design-system` | Build scalable Tailwind CSS design systems |
| `ui-ux-pro-max` | UI/UX design intelligence (styles, colors, fonts, guidelines) |
| `vercel-react-best-practices` | React performance optimization guidelines |

Reference these skills when working on UI components, styling, or performance optimization.

## Key Dependencies Notes

### React 19
- Uses React 19.2.4 (latest major version)
- React Compiler is NOT enabled (performance considerations)
- StrictMode wraps the application in `main.tsx`

### Tailwind CSS 4
- Uses Tailwind v4 with new Vite plugin (`@tailwindcss/vite`)
- Global styles imported via `@import "tailwindcss"` in `index.css`
- No traditional `tailwind.config.js` (v4 uses CSS-based configuration)

### Form Handling Pattern
The stack includes a complete form solution:
- React Hook Form for form state
- Zod for schema validation
- @hookform/resolvers to connect them

## Testing

**No testing framework is currently configured.**

Consider adding:
- Vitest (aligns with Vite ecosystem)
- React Testing Library
- Playwright or Cypress for E2E tests

## Deployment

The project builds to static files suitable for:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting (CDN, S3, etc.)

Build output is in `dist/` directory after running `npm run build`.

## Security Considerations

- TypeScript strict mode helps catch potential runtime issues
- ESLint rules prevent common React mistakes
- No sensitive configuration in repository
- Standard `.gitignore` excludes node_modules and build outputs

## Future Architecture Recommendations

As the project grows beyond the scaffold phase:

1. **Folder Structure**: Consider organizing by feature:
   ```
   src/
   ├── components/      # Shared UI components
   ├── features/        # Feature-based modules
   ├── hooks/           # Custom React hooks
   ├── lib/             # Utility functions
   ├── stores/          # Zustand stores
   ├── types/           # Shared TypeScript types
   └── api/             # API client and endpoints
   ```

2. **Route Structure**: Define routes with React Router v7

3. **State Management**: Use Zustand for global state, React Query (not yet installed) for server state

4. **API Layer**: Organize Axios instances and API endpoints in dedicated modules

5. **Component Library**: Leverage shadcn/ui skill to build accessible component library

---

*Last updated: Auto-generated by AI agent during project exploration*
