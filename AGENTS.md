# AGENTS.md - Coding Agent Instructions

This document provides guidelines for AI coding agents working in this codebase.

## Project Overview

A React veterinary patient tracking application built with Vite. Allows users to register, view, and edit patient information. UI is in Spanish.

**Tech Stack:**
- React 18.2.0 (functional components only)
- Vite 5.1.4 (build tool)
- Tailwind CSS 3.4.1 (styling)
- JavaScript (ES Modules, JSX)
- ESLint 8.56.0

## Build/Lint/Test Commands

### Development
```bash
npm run dev          # Start Vite dev server with HMR
```

### Build
```bash
npm run build        # Production build (outputs to dist/)
npm run preview      # Preview production build locally
```

### Linting
```bash
npm run lint         # Run ESLint on all .js and .jsx files
```
ESLint is configured with zero warnings tolerance (`--max-warnings 0`).

### Testing
**No test framework is currently configured.** If tests need to be added, Vitest is recommended for Vite projects:
```bash
# After installing vitest:
npm run test              # Run all tests (if configured)
npx vitest run path/file  # Run a single test file
npx vitest -t "test name" # Run tests matching name pattern
```

## Project Structure

```
dates/
├── src/
│   ├── main.jsx            # Application entry point
│   ├── App.jsx             # Root component, state management
│   ├── index.css           # Tailwind CSS imports
│   └── components/
│       ├── Form.jsx        # Patient registration form
│       ├── Patient.jsx     # Individual patient card
│       ├── PatientList.jsx # List of patients
│       ├── Header.jsx      # Page header
│       └── Error.jsx       # Error message component
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── .eslintrc.cjs           # ESLint configuration
```

## Code Style Guidelines

### File and Component Naming
- **Components:** PascalCase (`Form.jsx`, `PatientList.jsx`)
- **Component files:** Match component name exactly
- **Variables/functions:** camelCase (`handleSubmit`, `setPatients`)
- **State variables:** camelCase (`patients`, `error`)

### Component Structure
- Use **functional components** exclusively (no class components)
- Use **arrow functions** for components: `const Component = ({ props }) => { }`
- Exception: App component uses function declaration: `function App() { }`
- **Default export** at end of file: `export default ComponentName`

### Imports
Order imports as follows:
1. React hooks (`useState`, `useEffect`)
2. Component imports

```jsx
import { useState, useEffect } from "react";
import Error from "./Error";
```

### Props
- **Destructure props** in function parameters
- Use state lifting pattern (parent manages state, passes via props)

```jsx
const Form = ({ patients, setPatients, patient }) => {
    // component body
}
```

### JSX Patterns
- Use Tailwind CSS classes directly in `className`
- Conditional rendering with `&&` operator or ternary
- Self-closing tags for childless components: `<Component />`

```jsx
{error && <Error>Error message</Error>}
```

### State Management
- Use React `useState` for local state
- Use `useEffect` for syncing props to local state
- No external state management library (no Redux, Zustand, etc.)

```jsx
const [patients, setPatients] = useState([])

useEffect(() => {
    if (Object.keys(patient).length > 0) {
        // sync props to local state
    }
}, [patient])
```

### Error Handling
- Use boolean state for form validation: `const [error, setError] = useState(false)`
- Validate required fields before submission
- Display errors using the `<Error>` component

```jsx
if ([field1, field2].includes('')) {
    setError(true)
    return
}
setError(false)
```

### ID Generation
Use custom ID generation for unique identifiers:
```jsx
const generateId = () => {
    const random = Math.random().toString(36).substr(2)
    const date = Date.now().toString(36)
    return random + date
}
```

## ESLint Configuration

The project uses these ESLint configurations:
- `eslint:recommended`
- `plugin:react/recommended`
- `plugin:react/jsx-runtime` (no need to import React in every file)
- `plugin:react-hooks/recommended`

Key rules:
- `react/jsx-no-target-blank`: off
- `react-refresh/only-export-components`: warn

## Styling Guidelines

### Tailwind CSS
- All styling is done with Tailwind utility classes
- No custom CSS (except Tailwind directives in `index.css`)
- Common patterns used:
  - Container: `container mx-auto`
  - Cards: `bg-white shadow-md rounded-lg/rounded-md`
  - Buttons: `bg-indigo-600 hover:bg-indigo-700 text-white uppercase font-bold`
  - Inputs: `border-2 w-full p-2 rounded-md`
  - Responsive: `md:flex`, `md:w-1/2`, `lg:w-2/5`

## Known Issues and TODOs

1. **Delete functionality not implemented** - Delete button in `Patient.jsx` has no onClick handler
2. **Edit creates new patient** - Form always creates new patient instead of updating existing
3. **No form for empty state handling** - UI doesn't handle empty patient list gracefully
4. **Missing prop types** - No PropTypes or TypeScript for prop validation

## Conventions Summary

| Aspect | Convention |
|--------|------------|
| Components | Functional, arrow functions, PascalCase |
| Files | PascalCase, match component name |
| Exports | Default export at file end |
| Props | Destructured in parameters |
| State | useState hooks, state lifting |
| Styling | Tailwind CSS only |
| Quotes | Double quotes for imports/JSX |
| Semicolons | Optional (inconsistent in codebase) |
