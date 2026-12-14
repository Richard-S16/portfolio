<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Frontend design

Load `impeccable`, `design-taste-frontend`, and `emil-design-eng` before designing, changing, or reviewing the portfolio UI. Use `PRODUCT.md` and `DESIGN.md` to preserve the portfolio’s visual direction unless a redesign is requested.

Colocate components and their styles in named folders, for example `src/components/About/About.tsx` and `src/components/About/About.module.css`. Use CSS Modules for component styles and reserve global CSS for document-wide defaults.
