# Manager UI

The portfolio content editor dashboard for the platform.

[![React Version](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## Overview

The manager UI acts as the visual headless CMS interface for the platform. It interacts securely with the `manager` gRPC backend via the API gateway to let you visually edit portfolios, add showcase projects, tag technologies, map out work experiences, and review contact messages.

## Architecture

This section explains the technologies and physical layout of the manager UI.

- **Framework**: Built with React 19 and compiled using Vite for hot-module replacement
- **Package manager**: Managed and executed using `bun`
- **Styling**: Styled with Tailwind CSS v4, utilizing `shadcn` tooling and `@base-ui/react` primitives
- **State**: Uses `@tanstack/react-query` for asynchronous state management and `@tanstack/react-form` for complex form handling
- **Routing**: Client-side navigation handled by TanStack Router (file-based routes in `src/routes`)

### Project structure

- `public/`: Static assets
- `src/`: React component source code
- `index.html`: Application entrypoint template
- `package.json`: Dependencies and scripts
- `vite.config.ts`: Vite configuration; fails the build when a required variable is missing or invalid
- `env.config.ts`: Required environment variables and their check, shared by `vite.config.ts` and `src/lib/env.ts`

## Features

This section outlines the capabilities of the manager UI.

- **Performance**: Bootstrapped with Vite and React 19 Compiler plugins for rendering performance.
- **Design**: Built using `@base-ui/react` and Tailwind CSS, with a dark-only theme.
- **App links**: The sidebar's Apps section, above Logout, links to Console and every other app you can open. The list comes from the same Auth `/projects` call as Console's Apps page, so a new service appears without a code change. Non-admins see only active apps, and project icons are lucide icons loaded on demand.
- **Reactive data**: Uses TanStack Query to provide caching, background data synchronization, and invalidation after mutations.
- **Type-safe validation**: Forms validate on the client with `zod`; API responses are typed but not runtime-validated.
- **Search**: Client-side search on the Technologies and Projects lists.
- **Technology category and visibility**: Each technology has a category (Language, Frontend, Backend, Data & Messaging, APIs & Protocols, Cloud & Hosting, DevOps & Tooling or Other) and a visibility. **Shown** lists it under its category in the Portfolio's Technology section, **Academic** shows it only in the Academics card, and **Hidden** keeps it off the Technology section while it stays selectable on projects and experiences.
- **Chatbot model**: A dropdown on the About page picks which AI Gateway model the Portfolio chat uses, or turns the chat off.

## Platform routing

The manager dashboard is structured around the core entities of a portfolio:

- `/about`: Update the core profile, cover images, and chatbot model
- `/technologies`: Manage the taxonomy of the tech stack, with each technology's category and visibility
- `/projects`: Add and edit showcase projects
- `/experiences`: Visually map the timeline of companies and nested job positions
- `/messages`: Review contact form submissions

## Getting started

This section explains how to run the manager UI locally.

### Prerequisites

- [Bun](https://bun.sh/) to manage dependencies and run scripts

### Configuration

Copy `.env.sample` to `.env` and fill in these variables. The build fails when a required one is missing or invalid.

| Variable               | Description                                | Required |
| :--------------------- | :----------------------------------------- | :------: |
| `VITE_AUTH_API_URL`    | Endpoint for the public auth API routes    | **Yes**  |
| `VITE_MANAGER_API_URL` | Endpoint for the public manager API routes | **Yes**  |
| `VITE_CONSOLE_URL`     | Base URL of the deployed console UI        | **Yes**  |

### Running locally

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

### Lint and type-check

```bash
bun run lint
bunx --bun tsc -b
```

### Build for production

Compile the application into static HTML, CSS, and JS assets for deployment:

```bash
bun run build
```
