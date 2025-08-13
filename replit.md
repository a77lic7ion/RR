# Recruit Raptor - AI Recruitment Dashboard

## Overview

Recruit Raptor is a modern, AI-powered recruitment dashboard built as a single-page application. It helps recruiters manage candidates, schedule interviews, and visualize recruitment data through a clean, intuitive interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite for development and building

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **API**: RESTful API with Express routes
- **Schema Validation**: Zod for runtime type checking

### Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon
- **Schema Management**: Drizzle migrations in `/migrations` directory
- **Database Schema**: Defined in `/shared/schema.ts` with tables for:
  - Users (authentication)
  - Candidates (recruitment profiles)
  - Jobs (open positions)
  - Interviews (scheduled meetings)
  - Companies (external organizations)
  - Settings (application configuration)

## Key Components

### Layout System
- **Sidebar Navigation**: Fixed left sidebar with app logo and navigation menu
- **Main Content Area**: Dynamic content area that renders based on active route
- **Responsive Design**: Mobile-first approach with collapsible navigation

### View Components
- **Dashboard**: Overview with metrics cards and recent activity
- **Candidates**: Grid view of candidate cards with filtering and search
- **Find Candidates**: Company browsing with candidate discovery
- **Jobs**: Job postings management
- **Interviews**: Calendar view with scheduling functionality
- **Reports**: Data visualization with charts and analytics
- **Settings**: Application configuration

### Form Management
- **React Hook Form**: Form handling with Zod validation
- **Modal Forms**: Pop-up forms for creating/editing entities
- **File Uploads**: Resume and photo upload simulation

## Data Flow

### Client-Server Communication
1. **API Layer**: Centralized API functions in `/client/src/lib/api.ts`
2. **Query Management**: TanStack Query for caching and synchronization
3. **Error Handling**: Centralized error handling with toast notifications
4. **Loading States**: Built-in loading indicators for async operations

### State Management
- **Server State**: Managed by TanStack Query with automatic caching
- **Client State**: React hooks for local component state
- **Theme State**: Context-based theme management (light/dark mode)

## External Dependencies

### Frontend Dependencies
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **TailwindCSS**: Utility-first CSS framework
- **Date-fns**: Date manipulation library
- **React Hook Form**: Form management
- **Wouter**: Lightweight routing

### Backend Dependencies
- **Drizzle ORM**: Type-safe database operations
- **Neon Database**: Serverless PostgreSQL
- **Express.js**: Web framework
- **Zod**: Schema validation
- **ESBuild**: Backend bundling

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite development server with HMR
- **TypeScript**: Full type checking across frontend and backend
- **Path Aliases**: Configured for clean imports (@/, @shared/)

### Production Build
- **Frontend**: Vite builds to `/dist/public`
- **Backend**: ESBuild bundles server to `/dist/index.js`
- **Database**: Drizzle migrations for schema deployment
- **Environment**: DATABASE_URL required for database connection

### Replit Integration
- **Development Banner**: Replit dev environment detection
- **Runtime Error Overlay**: Development error handling
- **Cartographer Plugin**: Replit-specific development tools

The application follows a modern full-stack architecture with clear separation between frontend and backend concerns, type safety throughout the stack, and a focus on developer experience and maintainability.