# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Claude Code Architecture Academy is an interactive W3School-style educational website that teaches Claude Code's source code architecture. Built with Next.js 14 App Router, it features annotated code examples, SVG architecture diagrams, and a modular lesson system.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

**Requirements**: Node.js 20.9+ (Next.js 16 requires it)

## Architecture

### Page Structure (App Router)

```
src/app/
├── page.tsx                           # Home page (module grid)
├── learning/
│   ├── page.tsx                       # Module list page
│   ├── [moduleSlug]/page.tsx         # Module detail (dynamic route)
│   └── 01-architecture-overview/
│       └── 01-introduction/page.tsx   # Individual lesson
├── reference/
│   ├── page.tsx                       # Reference index
│   ├── tools/page.tsx                 # Tool registry
│   ├── hooks/page.tsx                 # Hook reference
│   └── state/page.tsx                 # State reference
└── playground/page.tsx                # Interactive exercises
```

### Component Organization

- `components/layout/` - TopNav, Footer (persistent layout)
- `components/content/` - CodeBlock (with annotations), DiagramBox (SVG diagrams)
- `components/ui/` - Reusable UI primitives (Button, ProgressBar)

### Key Patterns

**CodeBlock with Annotations**: Accepts `annotations` prop with `{line, text}` objects. Hover over lines with dots to see explanations. Used extensively in lessons for teaching.

**DiagramBox**: Wrapper for SVG architecture diagrams. Contains custom SVG components like `ArchitectureLayersDiagram` and `ToolExecutionFlowDiagram`.

**Dynamic Routes**: Module and lesson pages use Next.js dynamic routes `[moduleSlug]` and `[lessonSlug]` for parameterized routing.

## Styling

- Tailwind CSS v4 (CSS-first config via `@theme inline`)
- Custom CSS variables in `globals.css` for design tokens
- Prism.js for syntax highlighting with custom theme
- Fonts: Inter (UI), JetBrains Mono (code)

## Adding Content

### New Module
1. Create `src/app/learning/[slug]/` directory
2. Add `page.tsx` with module metadata and lesson links
3. Use `generateStaticParams()` for static generation

### New Lesson
1. Create `src/app/learning/[moduleSlug]/[lessonSlug]/page.tsx`
2. Import `CodeBlock` and `DiagramBox` components
3. Use `annotations` prop on `CodeBlock` for line-level explanations

### New Reference Page
1. Add page under `src/app/reference/[topic]/page.tsx`
2. Reference pages are documentation-style with code examples

## Dependencies

- `prismjs` - Syntax highlighting (import languages individually to reduce bundle)
- `lucide-react` - Icon library
- `@next/mdx` - MDX support for future lesson content
- `flexsearch` - Search functionality (planned)
