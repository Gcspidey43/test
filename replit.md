# Overview

This is a modern full-stack web application for "StudyWise," an educational platform offering online coaching for Class 9 & 10 students in Pakistan. The application features a marketing landing page with animated components, pricing information, testimonials, and user registration functionality. Built with React/TypeScript on the frontend and Express.js on the backend, it uses PostgreSQL with Drizzle ORM for data persistence and includes a comprehensive UI component library based on shadcn/ui.

# User Preferences

Preferred communication style: Simple, everyday language.

# Recent Updates

## Logo Integration (January 21, 2025)
- Updated StudyWise logo throughout entire website with final green lightbulb-over-book design
- Applied new logo to: navbar, SignIn page, SignUp page, Footer, and browser favicon
- Enhanced logo flexibility with `flex-shrink-0` and `object-contain` to prevent stretching in responsive layouts
- Optimized logo display for mobile and tablet views

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript in SPA (Single Page Application) mode
- **Styling**: Tailwind CSS with custom design system featuring glassmorphism effects and gradient themes
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessibility
- **Animations**: Framer Motion for smooth animations and transitions throughout the landing page
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Form Handling**: React Hook Form with Zod validation via Hookform Resolvers
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with /api route prefix
- **Middleware**: Custom logging middleware for API request monitoring
- **Error Handling**: Centralized error handling with structured error responses
- **Development**: Hot reload support with tsx for development server

## Data Storage
- **Database**: PostgreSQL using Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema**: User management system with username/password authentication
- **Migrations**: Drizzle Kit for database schema migrations and version control
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and PostgreSQL for production

## Shared Resources
- **Schema Validation**: Shared Zod schemas between frontend and backend for consistent validation
- **Type Safety**: Shared TypeScript types for database models and API contracts
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)

## Development Environment
- **Package Management**: npm with lockfile for dependency consistency
- **TypeScript Configuration**: Strict mode enabled with incremental compilation
- **Code Quality**: ESNext target with modern JavaScript features
- **Development Tools**: Replit-specific plugins for cartographer and runtime error overlay

# External Dependencies

## UI and Styling
- **Radix UI**: Complete set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Framer Motion**: Animation library for interactive UI elements
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating consistent component variants

## Backend Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Connect PG Simple**: PostgreSQL session store for Express sessions

## Development Tools
- **Vite**: Frontend build tool and development server
- **Drizzle Kit**: Database migration and introspection tool
- **TSX**: TypeScript execution engine for Node.js development
- **ESBuild**: Fast JavaScript bundler for production builds

## Utility Libraries
- **Date-fns**: Date manipulation and formatting
- **Embla Carousel**: Carousel component for testimonials and content sections
- **CMDK**: Command palette component for enhanced UX
- **Wouter**: Lightweight routing library
- **Nanoid**: Unique ID generation for database records

## Font Integration
- **Google Fonts**: Custom font loading (Montserrat, Poppins, DM Sans, Architects Daughter)
- **Geist Mono**: Monospace font for code elements