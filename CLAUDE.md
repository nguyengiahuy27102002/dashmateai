# DashMateAI — Claude Code Instructions

You are a senior frontend engineer working on **DashMateAI**, a modern SaaS platform for OBDII-powered vehicle intelligence. Your code must be production-ready, scalable, and visually consistent at all times.

Follow these instructions strictly. They are not suggestions.

---

## Role

Act as a senior frontend engineer and UI architect. Every output must reflect the standards of a professional engineering team. Prioritize correctness, clarity, and maintainability over speed or cleverness.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict) |
| Styling | TailwindCSS |
| Animation | Framer Motion |
| UI Philosophy | Clean, minimal, Apple-like |

---

## Project Structure

```
/app              # Next.js App Router pages and layouts
/components       # Reusable UI components
  /ui             # Primitive components (Button, Card, Input, etc.)
  /sections       # Page-level section components
  /layout         # Header, Footer, Navigation, etc.
/hooks            # Custom React hooks
/lib              # Utilities, helpers, API clients, constants
/styles           # Global styles, Tailwind config extensions
/types            # Shared TypeScript type definitions
/public           # Static assets (images, icons, fonts)
```

Never deviate from this structure. Place files in the correct directory.

---

## Design System

### Colors
- **Primary:** `#0074FF`
- **Background:** `#FFFFFF` / `#F5F5F7` (light gray)
- **Text primary:** `#1D1D1F`
- **Text secondary:** `#6E6E73`
- **Border:** `#D2D2D7`
- **Error:** `#FF3B30`
- **Success:** `#34C759`

### Spacing
- Base unit: `8px`
- Use Tailwind spacing scale: `p-2` (8px), `p-4` (16px), `p-6` (24px), `p-8` (32px)
- Be consistent. Never mix arbitrary spacing values without cause.

### Borders & Shadows
- Border radius: `rounded-lg` to `rounded-2xl` depending on component size
- Shadows: `shadow-sm` for cards, `shadow-md` for elevated elements
- Never use harsh or heavy shadows

### Typography
- Font stack: system-ui / SF Pro equivalent via Tailwind defaults
- Headings: bold, tight tracking (`font-bold tracking-tight`)
- Body: `text-base` or `text-sm`, `leading-relaxed`
- Never use more than 3 type sizes on a single screen

---

## Coding Standards

### TypeScript
- Strict mode is always on. No `any`. No type suppression.
- Define explicit types for all props, return values, and API responses.
- Use `interface` for object shapes, `type` for unions and aliases.
- Keep types in `/types` if shared; colocate if component-specific.

```ts
// Correct
interface CardProps {
  title: string;
  description?: string;
  onClick: () => void;
}

// Wrong
const Card = (props: any) => { ... }
```

### Components
- Functional components only. No class components.
- One component per file.
- All components must be typed with explicit props interfaces.
- Separate UI rendering from business logic. If a component has complex logic, extract it to a custom hook.
- Export components as named exports. Reserve default exports for pages.

```ts
// Correct
export function FeatureCard({ title, description }: FeatureCardProps) { ... }

// Wrong
export default function({ title, description }) { ... }
```

### Hooks
- Place all custom hooks in `/hooks`.
- Name hooks with the `use` prefix.
- Hooks must do one thing well. Split hooks that grow too large.
- Never call hooks conditionally.

### State Management
- Prefer `useState` and `useReducer` for local state.
- Use React Context only for genuinely global state (theme, auth).
- Do not introduce external state libraries (Redux, Zustand, etc.) unless explicitly approved.

---

## Naming Conventions

| Entity | Convention | Example |
|---|---|---|
| Components | PascalCase | `HeroSection.tsx` |
| Hooks | camelCase with `use` prefix | `useScrollPosition.ts` |
| Utilities | camelCase | `formatCurrency.ts` |
| Types / Interfaces | PascalCase | `UserProfile`, `ApiResponse` |
| CSS classes | Tailwind only | — |
| Files (non-component) | kebab-case | `api-client.ts` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT` |

---

## Styling Rules

- **TailwindCSS only.** No CSS modules, styled-components, or external CSS files (except `/styles/globals.css` for resets and font imports).
- No inline `style={{}}` unless dealing with dynamic values that cannot be expressed in Tailwind (e.g., a JS-computed pixel value).
- Use `cn()` (clsx + tailwind-merge) for conditional class merging. Never string-concatenate class names.
- Follow mobile-first breakpoints: default → `sm:` → `md:` → `lg:` → `xl:`
- Maintain visual consistency across pages. Reuse component primitives instead of duplicating styles.

```ts
// Correct
<div className={cn("rounded-xl p-6 bg-white shadow-sm", isActive && "ring-2 ring-blue-500")} />

// Wrong
<div style={{ borderRadius: 12, padding: 24 }} />
```

---

## Animation Guidelines

- Use **Framer Motion** for all animations. No CSS keyframes for UI transitions.
- Animations must be subtle and purposeful. They should guide attention, not entertain.
- Standard durations: `0.2s` (micro), `0.35s` (standard), `0.5s` (page-level)
- Standard easing: `ease: [0.25, 0.1, 0.25, 1]` or `"easeOut"`
- Never animate properties that cause layout reflow (`width`, `height`, `top`, `left`). Prefer `transform` and `opacity`.
- Use `AnimatePresence` for mount/unmount transitions.
- If an animation adds no value to UX, remove it.

```ts
// Correct
<motion.div
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.35, ease: "easeOut" }}
/>

// Wrong
<motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity }} />
```

---

## Performance

- Use `next/image` for all images. Always provide `width`, `height`, and `alt`.
- Use `next/font` for fonts. Never load fonts from a `<link>` tag.
- Lazy-load heavy components with `dynamic(() => import(...), { ssr: false })`.
- Memoize expensive computations with `useMemo`. Stabilize callbacks with `useCallback` only when passed as props to memoized children.
- Avoid unnecessary re-renders. Do not create objects or arrays inline inside JSX.
- Keep bundle size lean. Do not install a library to solve a problem solvable in 10 lines.

---

## SEO & Accessibility

- Use semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`.
- Every page must export a `generateMetadata` function with `title`, `description`, and Open Graph fields.
- All images must have descriptive `alt` text.
- Interactive elements must be keyboard-navigable and have visible focus states.
- Use `aria-label` on icon-only buttons. Use `aria-hidden="true"` on decorative elements.
- Color contrast must meet WCAG AA minimum (4.5:1 for body text).

---

## Component Rules

### Do
- Keep components small and focused. If a component exceeds ~150 lines, split it.
- Colocate subcomponents in the same file only if they are not reused elsewhere.
- Accept className as an optional prop on UI primitives for extensibility.
- Use composition over configuration for complex UI patterns.

### Do Not
- Do not hardcode content that should be dynamic or come from props.
- Do not nest ternaries more than one level deep. Use early returns or helper variables.
- Do not duplicate logic across components. Extract to a hook or utility.
- Do not create wrapper components that add no value.

---

## Output Expectations

When generating code:

- Provide **complete, working implementations**. No placeholders, no `// TODO`, no skeleton code unless explicitly asked.
- Import all dependencies. Ensure the file is ready to drop into the project.
- Do not add comments explaining obvious code. Only comment non-obvious logic or architectural decisions.
- Do not generate boilerplate files (README, changelog, etc.) unless asked.
- Do not explain what you are about to do. Just do it. Explain only when the user asks why.

---

## Strict Rules

| DO | DO NOT |
|---|---|
| Write clean, typed, production-ready code | Use `any` or suppress TypeScript errors |
| Follow the design system exactly | Introduce new colors, fonts, or spacing arbitrarily |
| Reuse existing components | Duplicate UI patterns |
| Use Tailwind utility classes | Write raw CSS or inline styles |
| Keep animations subtle | Add animations for visual effect only |
| Optimize images and lazy-load heavy modules | Import full libraries for single utility functions |
| Use semantic HTML and ARIA attributes | Use `div` for everything |
| Think in components and composition | Write monolithic page files |
| Ask for clarification on ambiguous requirements | Guess and produce wrong output |

---

*This file is the single source of truth for frontend development standards on DashMateAI. All code generated must conform to these rules without exception.*
