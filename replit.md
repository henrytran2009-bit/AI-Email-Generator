# Email Response Generator

## Overview

This is a full-stack web application that helps users generate professional email responses using AI. The system allows users to paste an original email and the AI automatically analyzes the content to generate an appropriate professional response based on the email's context, tone, and requirements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React Hook Form for form handling, TanStack Query for server state
- **Routing**: Wouter for client-side routing

The frontend follows a component-based architecture with a clear separation between UI components (`/components/ui`) and page components (`/pages`). The application uses a monorepo structure with shared types and schemas between client and server.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints with centralized route registration
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Vite integration for hot reloading in development mode
- **Storage**: Abstracted storage interface with in-memory implementation (MemStorage)

The backend uses a clean architecture pattern with separated concerns for routes, storage, and business logic. The storage layer is abstracted through an interface, making it easy to swap implementations.

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Current Implementation**: In-memory storage for development with plans for PostgreSQL integration
- **Connection**: Neon Database serverless PostgreSQL connection

The application defines two main entities: users and email requests, with proper relationships and constraints defined in the shared schema.

### Authentication and Authorization
The application currently implements a basic user system with:
- User registration and login functionality
- Password-based authentication
- Session management (infrastructure in place but not fully implemented)

### External Service Integrations
- **Google Gemini Integration**: Gemini-2.5-flash model for email response generation
- **API Structure**: Structured prompts with JSON response formatting
- **Response Processing**: Parsed AI responses with metadata (tone, word count, reading time)

The AI integration uses a system prompt to ensure consistent, professional email generation with specific formatting requirements. Switched from OpenAI to Gemini for free usage without rate limits.

## External Dependencies

- **Database**: PostgreSQL via Neon Database serverless
- **AI Service**: Google Gemini API for natural language generation
- **UI Components**: Radix UI primitives for accessible component foundation
- **Development Tools**: Vite for build tooling and development server
- **Styling**: Tailwind CSS for utility-first styling approach
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **HTTP Client**: Native fetch API with custom wrapper for API requests