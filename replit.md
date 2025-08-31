# Overview

AED Tutor is a personalized learning platform for Algorithms and Data Structures that guides students through a structured 3-stage learning journey. The application provides diagnostic assessment to determine skill level, Socratic tutoring for conceptual understanding, and hands-on coding practice with scaffolded templates. Built as a full-stack web application with React frontend and Express backend, it uses PostgreSQL for data persistence and implements an intelligent tutoring system that adapts to individual learning needs.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query for server state and local state hooks
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with custom styling for accessibility

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript throughout the stack for consistency
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints with structured error handling
- **Session Management**: In-memory storage for development with database persistence
- **Middleware**: CORS, JSON parsing, and request logging

## Data Storage Architecture
- **Primary Database**: PostgreSQL via Neon Database service
- **ORM Layer**: Drizzle ORM with PostgreSQL dialect for schema management
- **Schema Design**: Relational model with users, progress tracking, diagnostic responses, tutor sessions, and code submissions
- **Local Storage**: Browser localStorage for user state persistence
- **Migration Strategy**: Drizzle Kit for database schema versioning

## Learning System Architecture
- **Diagnostic Engine**: Multi-category assessment with automatic scoring and level classification (Basic/Intermediate/Advanced)
- **Socratic Tutor**: State-machine based dialogue system with predefined conversation flows (understanding → strategy → walkthrough → complexity → readiness)
- **Code Practice**: Scaffolded coding exercises with step-by-step guidance and blank-filling approach
- **Progress Tracking**: Topic-based progress with completion states and performance metrics

## Development Architecture
- **Monorepo Structure**: Client, server, and shared code in unified repository
- **Shared Types**: Common TypeScript interfaces and Zod schemas in `/shared` directory
- **Development Server**: Vite dev server with Express backend in development mode
- **Build Process**: Separate builds for client (Vite) and server (esbuild) with production optimization

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **@neondatabase/serverless**: WebSocket-based database driver for serverless environments

## UI Framework
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library built on Radix and Tailwind

## Development Tools
- **Drizzle Kit**: Database migration and introspection tool
- **TypeScript**: Static type checking across the entire stack
- **Vite**: Fast build tool with HMR for development
- **esbuild**: JavaScript bundler for server-side builds

## Runtime Libraries
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Minimalist client-side routing library
- **Zod**: Schema validation for runtime type checking
- **date-fns**: Date manipulation utilities

## Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code navigation and project structure visualization