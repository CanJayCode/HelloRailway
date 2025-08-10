# Railway Starter App

## Overview

A modern full-stack web application built with Express.js and React, featuring a glassmorphism UI design. This starter application provides a foundation for building scalable web applications with proper API logging, health monitoring, and a beautiful user interface. The app includes basic API endpoints for health checks and greeting messages, along with comprehensive API request logging and statistics tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Component-based UI built with React 18 and TypeScript for type safety
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Routing**: Lightweight client-side routing solution
- **TanStack Query**: Data fetching, caching, and synchronization for API calls
- **Shadcn/ui Component Library**: Modern, accessible UI components built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Glassmorphism Design**: Modern UI aesthetic with translucent elements and blur effects
- **Framer Motion**: Smooth animations and transitions throughout the interface

### Backend Architecture
- **Express.js Server**: RESTful API server with TypeScript support
- **Memory Storage Layer**: In-memory data storage for development with interface abstraction for future database integration
- **API Logging Middleware**: Comprehensive request/response logging with performance metrics
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development Hot Reload**: Vite integration for seamless frontend-backend development

### Data Storage Solutions
- **Drizzle ORM**: Type-safe database schema definition and query builder
- **PostgreSQL Ready**: Database configuration prepared for PostgreSQL with Neon serverless support
- **Schema Management**: Structured database schemas for users and API logs with Zod validation
- **Migration Support**: Database migration system using Drizzle Kit

### Authentication and Authorization
- **Session Infrastructure**: Connect-pg-simple for PostgreSQL session storage (configured but not implemented)
- **User Schema**: Database schema prepared for user management with username/password fields
- **Security Headers**: Basic security middleware for API protection

### External Dependencies
- **Neon Database**: Serverless PostgreSQL database service for production data storage
- **Railway Deployment**: Platform-optimized configuration for Railway hosting
- **Replit Development**: Special development tools and error overlay for Replit environment
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **UI Component Libraries**: Extensive Radix UI primitives for accessible, customizable components

## Key Features
- Real-time API health monitoring with uptime and performance statistics
- Interactive glassmorphism dashboard with animated components
- Responsive design optimized for desktop and mobile devices
- Comprehensive API documentation display
- Request logging and analytics tracking
- Development-friendly error handling and debugging tools
- Type-safe data validation across frontend and backend
- Modular component architecture for easy extension and customization

## Deployment Configuration
- **Railway Ready**: Configured with railway.json and nixpacks.toml for seamless Railway deployment
- **Production Build**: Optimized Vite build process with minified assets and tree-shaking
- **Node.js 20**: Latest LTS Node.js version for optimal performance and security
- **Environment Variables**: Ready for production environment configuration
- **Health Monitoring**: Built-in health check endpoints for deployment monitoring

## Recent Changes
- ✅ Fixed TypeScript type compatibility issues in storage layer
- ✅ Added Railway deployment configuration files (railway.json, nixpacks.toml)
- ✅ Verified production build process works correctly
- ✅ Application running successfully with real-time API statistics
- ✅ All glassmorphism UI components functioning properly with smooth animations