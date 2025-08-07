# Overview

Aiplonex is a comprehensive AI-powered ERP system designed for modern agencies. The application provides a complete business management solution with features for project management, client relationship management, invoicing, employee management, and dashboard analytics. Built as a full-stack web application, it serves as a centralized platform for agencies to streamline their operations and manage their business processes efficiently.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React 18 using TypeScript and follows a modern component-based architecture. The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized builds. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, ensuring accessibility and consistent design patterns.

**Key architectural decisions:**
- **Routing**: Uses Wouter for client-side routing, providing a lightweight alternative to React Router
- **State Management**: Leverages TanStack Query (React Query) for server state management, eliminating the need for complex global state solutions
- **Styling**: Implements Tailwind CSS with CSS variables for theming, allowing for consistent design tokens and dark mode support
- **Component Structure**: Follows a modular component architecture with reusable UI components in the `components/ui` directory

## Backend Architecture
The backend follows a traditional Express.js architecture with modern TypeScript support. It implements a RESTful API design pattern with organized route handlers and middleware for authentication and request processing.

**Key architectural decisions:**
- **Server Framework**: Express.js for handling HTTP requests and middleware
- **Authentication**: Integrated Replit authentication system using OpenID Connect for seamless user management
- **Session Management**: PostgreSQL-based session storage for scalable session handling
- **API Design**: RESTful endpoints organized by resource type (clients, projects, invoices, etc.)
- **Error Handling**: Centralized error handling middleware for consistent error responses

## Data Storage Architecture
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations and schema management.

**Key architectural decisions:**
- **Database**: PostgreSQL for ACID compliance and complex query support
- **ORM**: Drizzle ORM for type-safe database operations and automatic TypeScript type generation
- **Connection Pooling**: Neon serverless PostgreSQL with connection pooling for scalability
- **Schema Management**: Code-first schema approach with migration support through Drizzle Kit
- **Data Validation**: Zod schemas for runtime type validation and form handling

## Authentication & Authorization
The application implements Replit's built-in authentication system, providing secure user management without custom authentication logic.

**Key architectural decisions:**
- **Identity Provider**: Replit OpenID Connect for user authentication
- **Session Storage**: PostgreSQL-backed sessions for persistence across server restarts
- **Authorization**: Role-based access control with user roles (admin, employee)
- **Security**: HTTP-only cookies for session management and CSRF protection

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database for primary data storage
- **Connection Pooling**: Built-in connection pooling through Neon's serverless architecture

## Authentication Services
- **Replit Authentication**: OpenID Connect provider for user authentication and identity management
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple

## Development & Build Tools
- **Vite**: Frontend build tool and development server for fast builds and HMR
- **TypeScript**: Static typing for both frontend and backend code
- **Drizzle Kit**: Database migration and schema management tool
- **ESBuild**: Backend bundling for production builds

## UI Component Libraries
- **Radix UI**: Headless UI components for accessibility and functionality
- **shadcn/ui**: Pre-styled components built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide Icons**: Icon library for consistent iconography

## Runtime & Hosting
- **Node.js**: Server runtime environment
- **Replit**: Development and hosting platform with integrated services
- **Express.js**: Web application framework for the backend API