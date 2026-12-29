# Testing Laboratory

A scalable Next.js App Router foundation using TypeScript and Tailwind CSS.

## Project structure

```text
.
├── public/                    # Static assets
├── src/
│   ├── app/                   # Routes and Next.js file conventions
│   │   ├── layout.tsx         # Root layout and metadata
│   │   ├── page.tsx           # Home route
│   │   ├── loading.tsx        # Route loading UI
│   │   ├── error.tsx          # Route error boundary
│   │   ├── not-found.tsx      # 404 UI
│   │   └── globals.css        # Global styles
│   ├── components/            # Shared, reusable UI components
│   │   └── layout/            # Site-wide layout components
│   ├── config/                # Application configuration
│   ├── hooks/                 # Shared React hooks (add as needed)
│   ├── lib/                   # Utilities and service integrations
│   ├── types/                 # Shared TypeScript types
│   └── features/              # Domain-specific feature modules (add as needed)
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript configuration and @/* alias
└── package.json
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run build
```

Keep route-specific components and data close to their route. Put reusable UI in `src/components`, cross-cutting utilities in `src/lib`, and domain code in `src/features`.
