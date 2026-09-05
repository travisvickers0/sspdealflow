# SSP Deal Flow - Real Estate Investment Platform

## Overview

SSP Deal Flow is a full-stack real estate investment platform built for accredited investors to discover, analyze, and commit capital to vetted property opportunities. The application features a modern, Apple/Airbnb-inspired design with comprehensive property management, investment tracking, and administrative tools.

The platform enables investors to browse curated real estate deals, review detailed financial metrics, analyze comparable properties with interactive maps, and commit investment capital through a streamlined workflow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing without heavy dependencies
- React Query (@tanstack/react-query) for server state management, caching, and automatic refetching

**UI Component System**
- shadcn/ui component library (New York style) providing pre-built, accessible React components
- Radix UI primitives for unstyled, accessible component foundations
- Tailwind CSS v4 (using @tailwind directives) for utility-first styling with CSS variables for theming
- Custom design system inspired by Apple and Airbnb with generous whitespace, rounded cards, and subtle shadows
- Lucide icons for consistent iconography throughout the application

**State Management Pattern**
- Server state managed through React Query with queries and mutations
- Local UI state handled with React hooks (useState, useEffect)
- Form state managed by react-hook-form with Zod validation resolvers
- No global client-side state management library (Redux/Zustand) - leveraging React Query's caching

**Key Frontend Features**
- Property gallery with lightbox using yet-another-react-lightbox
- Google Maps integration via @react-google-maps/api for property and comparable location visualization
- Drag-and-drop functionality using @dnd-kit for sortable property images
- Responsive design with mobile-first approach
- Real-time property data updates with configurable refetch intervals

### Backend Architecture

**Runtime & Framework**
- Node.js with Express.js for the HTTP server
- TypeScript with ES modules (type: "module" in package.json)
- Production build uses esbuild for fast bundling with selective dependency bundling

**API Design**
- RESTful API endpoints under `/api` prefix
- Public endpoints: GET /api/properties, GET /api/properties/:id
- Admin endpoints: POST/PUT/DELETE /api/admin/properties for CRUD operations
- File upload endpoints for property photos and documents (BPOs, contracts)
- Multipart form data handling via multer middleware

**Request/Response Flow**
- Express middleware for JSON parsing with raw body capture for webhooks
- Custom logging middleware that tracks request duration and response status
- API routes excluded from Vite middleware in development
- Static file serving from dist/public in production

**Development vs Production**
- Development: Vite dev server middleware integrated with Express for HMR
- Production: Pre-built static assets served from dist/public
- Environment-specific plugin loading (Replit cartographer and dev banner only in development)

### Data Storage Solutions

**Database**
- PostgreSQL via Neon serverless with WebSocket connections
- Drizzle ORM for type-safe database queries and schema management
- Schema-first approach with shared TypeScript types between client and server
- Database migrations in `./migrations` directory managed by drizzle-kit

**Database Schema**
- `sessions` table: Session storage for Replit Auth (sid, sess, expire)
- `users` table: User profiles from Replit Auth (id, email, firstName, lastName, profileImageUrl)
- `properties` table: Core property data including address, financials, images, status, coordinates
- `activityLogs` table: Audit trail for property and commitment actions
- Property status workflow: needs_funding → committed → funded → archived

**File Storage**
- Local file system storage in `/uploads` directory
- Organized subdirectories: `/uploads/photos` and `/uploads/documents`
- Multer disk storage with unique filename generation (timestamp + random suffix)
- File type validation: images (JPEG, PNG, WebP) and PDFs only
- 10MB file size limit enforced at middleware level

**Data Validation**
- Zod schemas generated from Drizzle schema using drizzle-zod
- Runtime validation for API inputs with detailed error messages
- Type safety enforced across client-server boundary via shared schema exports

### Authentication and Authorization

**Current Implementation**
- Replit Auth via OpenID Connect for user authentication
- Users can log in with Google, GitHub, Apple, or email/password through Replit's OIDC provider
- Session management via express-session with PostgreSQL storage (connect-pg-simple)
- Admin-only access enforced on all /api/admin/* endpoints via isAdmin middleware
- Admin email: travisvickers0@gmail.com (hardcoded in server/replitAuth.ts)

**Authentication Flow**
- `/api/login` - Initiates Replit Auth login flow
- `/api/callback` - Handles OAuth callback and creates session
- `/api/logout` - Ends session and logs out from Replit
- `/api/auth/user` - Returns authenticated user's profile (protected)

**Frontend Auth**
- useAuth hook (client/src/hooks/useAuth.ts) provides isAuthenticated, isAdmin, and user state
- Admin link in navigation hidden for non-admin users
- /admin route redirects non-admins to home page
- Sign in/out buttons displayed conditionally based on auth state

### External Dependencies

**Google Services**
- Google Maps JavaScript API for interactive property and comparable sale maps
- Geocoding API for converting addresses to latitude/longitude coordinates
- API key required via GOOGLE_MAPS_API_KEY environment variable

**OpenAI Integration**
- OpenAI GPT models for BPO (Broker Price Opinion) document extraction
- PDF parsing to extract property details, comparable sales, and repair estimates
- Structured data extraction from unstructured documents
- API key required via OPENAI_API_KEY environment variable

**Database Provider**
- Neon serverless PostgreSQL (via @neondatabase/serverless package)
- WebSocket-based connection pooling for serverless compatibility
- Connection string required via DATABASE_URL environment variable

**Build and Development Tools**
- Replit-specific plugins: vite-plugin-cartographer, vite-plugin-dev-banner, vite-plugin-runtime-error-modal
- Custom vite-plugin-meta-images for OpenGraph image URL updates in Replit deployments
- ESBuild for production bundling with selective dependency externalization

**UI and Component Libraries**
- Complete Radix UI suite for headless components (dialog, select, dropdown, etc.)
- Recharts for data visualization (if analytics features are added)
- react-hook-form with @hookform/resolvers for form validation integration

**Development Dependencies**
- tsx for running TypeScript directly in development
- drizzle-kit for database schema management and migrations

## Approved SSP Fund I redesign guardrails

The implementation source of truth is `docs/design/HANDOFF.md`, then the desktop and mobile
HTML references in `docs/design/`. The repository root `.cursorrules` contains the complete
rules and must be read before redesign work.

- The public offering is SSP Capital Fund I, LLC: a $10,000,000 Reg D 506(c) secured-note
  offering with a 12.0% annual coupon and a 36-month term.
- Static numbers and legal copy come from `client/src/content.ts`; API data supplies properties
  and closed deals. Never hardcode marketing figures in JSX.
- Do not use the obsolete values 79 deals, 17 states, 105% ROI, $6M, $720k, or 99-day hold.
- Do not use “guaranteed,” “risk-free,” “projected return,” “expected return,” “passive income,”
  or “wealth building.” Operator economics are not noteholder returns.
- Keep the preliminary-overview/not-an-offer paragraph on every offering surface, all eight risk
  factors verbatim, all seven losing deals in the default track-record view, and the development
  outside-the-Fund disclosure.
- Use verified accredited investor language; the Fund has no leverage ahead of the notes.
- Keep government-source foreclosure channels confidential. Public copy, filters, exports, and
  generated labels must use “bank-owned,” “institutional disposition,” “REO,” or “foreclosure
  auction” language instead of naming the specific government source.
- Public property responses must not expose documents, comps, alert metadata, or partner-level
  economics. Public closed-deal responses may show operating results but must omit investor
  capital, payoff amounts, and operator/partner split amounts; those belong behind authorized access.
- Keep the existing React, TypeScript, Vite, Tailwind, wouter, shadcn/ui, lucide-react, and React
  Query stack. Add no dependencies and do not change API routes, schema, or query keys for UI work.
- Use only the design tokens registered in `client/src/index.css`. Preserve accessibility and
  existing `data-testid` attributes; add `{action}-{target}` test IDs to interactive elements.
- Tailwind CSS with autoprefixer via PostCSS