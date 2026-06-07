# Elegant Educator Site

A modern educator landing page built with React, Vite, and Tailwind CSS.

## Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

Build the application for production:

```bash
npm run build
```

## Type Checking

Run TypeScript type checking:

```bash
npm run typecheck
```

## Project Structure

This is a monorepo using npm workspaces with the following structure:

- `artifacts/` - Main applications
  - `teacher-landing/` - The main educator landing page
  - `api-server/` - Backend API server
  - `mockup-sandbox/` - Mockup sandbox for testing
- `lib/` - Shared libraries
  - `api-client-react/` - React API client
  - `api-spec/` - API specifications
  - `api-zod/` - Zod schemas
  - `db/` - Database utilities
- `scripts/` - Build and utility scripts

## Deployment

### Vercel

1. Connect your GitHub repository to Vercel
2. Set the root directory to the project root
3. Set the build command to: `npm run build`
4. Set the output directory to: `artifacts/teacher-landing/dist/public`
5. Click Deploy

### Environment Variables

For production deployment, you may need to set:

- `PORT` - Server port (default: 3000)
- `BASE_PATH` - Base path for the application (default: /)
- `NODE_ENV` - Environment (development/production)

## Tech Stack

- React 19
- Vite 7
- TypeScript 5
- Tailwind CSS 4
- Radix UI components
- Framer Motion
- React Router (Wouter)
