# Biotiwa Web

Frontend application for **Biotiwa**, the e-commerce platform built for the Açaípulse product line. The web application provides the customer-facing storefront, shopping and checkout experience, affiliate area and administrative interface required to operate the platform.

The storefront allows customers to discover products and offers, manage their shopping carts, authenticate, calculate shipping, apply promotional codes and complete purchases through Stripe Checkout. It also allows eligible users to participate in the affiliate program, create referral codes and monitor sales and commissions. Administrators have a dedicated area for reviewing affiliate registrations, managing commission availability and inspecting orders.

The application is built with Next.js and TypeScript, using a feature-oriented organization, reusable UI components and a backend-for-frontend (BFF) layer. Business rules and financial calculations remain the responsibility of the Biotiwa API. The current release focuses on the essential workflows of the MVP.

## Table of Contents

- [Biotiwa Web](#biotiwa-web)
	- [Table of Contents](#table-of-contents)
	- [Technology Stack](#technology-stack)
	- [Architecture](#architecture)
		- [Layer Responsibilities](#layer-responsibilities)
		- [Source Organization](#source-organization)
	- [Business Modules](#business-modules)
	- [Getting Started](#getting-started)
		- [Prerequisites](#prerequisites)
		- [Installation](#installation)
		- [Start the Web Application](#start-the-web-application)
	- [Environment Variables](#environment-variables)
	- [Available Scripts](#available-scripts)
	- [Application Routes](#application-routes)
	- [API Communication](#api-communication)
		- [Backend-for-Frontend (BFF)](#backend-for-frontend-bff)
		- [Browser and Server Clients](#browser-and-server-clients)
		- [Error Handling](#error-handling)
	- [Authentication and Authorization](#authentication-and-authorization)
	- [State Management](#state-management)
		- [TanStack Query](#tanstack-query)
		- [Cart and Checkout State](#cart-and-checkout-state)
	- [UI and Design System](#ui-and-design-system)
	- [External Integrations](#external-integrations)
	- [Testing](#testing)
	- [Deployment](#deployment)
	- [Development Guidelines](#development-guidelines)

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js (App Router) | Application framework, routing, layouts, server rendering and BFF route handlers |
| React | Component-based user interface |
| TypeScript | Type-safe application development |
| Tailwind CSS | Utility-first styling and responsive layouts |
| shadcn/ui | Reusable UI components and design system foundations |
| Radix UI | Accessible, composable UI primitives |
| Motion (`motion/react`) | Interface animations and visual transitions |
| Lucide React | Interface icons |
| TanStack Query v5 | Server-state management, queries, mutations and cache synchronization |
| ky | HTTP client and API communication |
| React Hook Form | Form state and submission handling |
| Zod | Runtime validation and form schemas |
| Better Auth | Session-based authentication, provided by the backend |
| pnpm | Dependency management |
| Vercel | Frontend hosting and deployment |

Refer to `package.json` and `pnpm-lock.yaml` for the exact versions used by the repository.

## Architecture

The frontend follows a feature-oriented architecture. Routing and composition are handled by the Next.js App Router, while domain-specific interfaces, API requests, query hooks, form schemas and components are organized around application features.

The web application does not access the database or implement payment, pricing, commission or shipping business rules directly. These responsibilities belong to the Biotiwa API.

```mermaid
flowchart TD
    Browser[Customer or Admin Browser] --> UI[Next.js Pages and Components]
    UI --> Queries[TanStack Query / Feature Hooks]
    Queries --> Client[Feature Requests / clientApi]
    Client --> BFF[Next.js BFF Route Handlers]
    BFF --> API[Biotiwa Fastify API]
    Server[Next.js Server Components] --> ServerAPI[Server-side API Client]
    ServerAPI --> API
    API --> DB[(PostgreSQL)]
    API --> Providers[Stripe / Melhor Envio / Bling]
    Browser --> Stripe[Stripe Hosted Checkout]
    Stripe --> API
```

### Layer Responsibilities

| Layer | Responsibility |
| --- | --- |
| App Router | Pages, route groups, layouts, route handlers and navigation |
| Features | Domain-specific components, hooks, types, schemas and application interactions |
| API requests | HTTP communication and transformation of API responses into frontend models |
| Query hooks | Query keys, loading states, mutations, caching and invalidation |
| Shared UI | Reusable design system components and visual primitives |
| HTTP infrastructure | Browser-side and server-side clients, BFF forwarding and error handling |
| Shared utilities | Formatting, validation helpers and other framework-independent functions |

### Source Organization

The following is a simplified representation of the architecture, not an exhaustive directory listing. Directory names and import aliases should be checked against the current repository.

```text
src/
├── app/                         # Next.js App Router
│   ├── api/
│   │   ├── bff/                 # Backend-for-frontend proxy
│   │   └── referral/            # Referral cookie management
│   ├── admin/                   # Administrative pages and layout
│   ├── affiliate/               # Affiliate registration and dashboard
│   ├── layout.tsx               # Root layout and shared providers
│   └── page.tsx                 # Storefront landing page
├── components/
│   └── ui/                      # Shared shadcn/Radix UI components
├── features/
│   ├── auth/                    # Authentication and user session
│   ├── commerce/                # Products and offers
│   ├── cart/                    # Shopping cart
│   ├── checkout/                # Checkout forms and summary
│   ├── affiliate/               # Affiliate and referral workflows
│   └── admin/
│       ├── components/          # Admin layout, guard and navigation
│       ├── dashboard/           # Operational dashboard
│       ├── affiliates/          # Affiliate management
│       ├── commissions/         # Commission management
│       └── orders/              # Order listing and details
├── lib/                         # HTTP clients and shared infrastructure
└── utils/                       # Formatting and shared helpers

public/                          # Static assets and product imagery
```

A feature may contain the following structure, depending on its complexity:

```text
features/admin/dashboard/
├── api/                         # Request functions and API mapping
├── components/                  # Feature-specific UI
├── constants/                   # Fixed options and configuration
├── hooks/                       # Query and mutation hooks
└── types/                       # API contracts and frontend models
```

Form-heavy features may also contain a `schemas/` directory. Small features do not need every directory; introduce abstractions only when they provide a clear separation of responsibilities.

## Business Modules

| Module | Responsibilities |
| --- | --- |
| Storefront | Product presentation, offers, landing sections and purchase entry points |
| Authentication | Registration, sign-in, session handling and sign-out |
| Customer experience | Customer information and shipping details used during checkout |
| Cart | Persistent shopping cart, cart items and cross-tab synchronization |
| Checkout | Customer forms, shipping options, promotional codes, checkout summaries and payment redirection |
| Promotions and referrals | Manual promotion application, affiliate referral capture and attribution |
| Affiliate area | Registration, application status, dashboard, sales history and promotional code creation |
| Admin dashboard | Revenue, order, affiliate and commission metrics and pending actions |
| Admin affiliates | Paginated listing, status filtering and registration review |
| Admin commissions | Commission listing, eligibility filtering and manual release |
| Admin orders | Order search, filters, pagination and read-only order details |

## Getting Started

### Prerequisites

- Node.js 24.x, or the version declared by the frontend repository.
- pnpm, using the version specified in `package.json` or the `packageManager` field.
- Access to a running instance of the Biotiwa API.
- A development API environment with the required products, offers and market settings.
- Test accounts for customer and administrative workflows.

For integrated checkout testing, the backend must also have the appropriate Stripe and shipping provider test configuration. Database access and external service credentials are not required directly by the frontend.

### Installation

Clone the frontend repository using its actual Git remote and install dependencies:

```bash
git clone <frontend-repository-url>
cd <frontend-repository-directory>
pnpm install --frozen-lockfile
```

Create a local environment file using the repository's template, if available. Configure the frontend and backend URLs as described below.

Start the Biotiwa API separately before testing features that depend on backend data. Refer to the API repository's README for database setup, migrations, seed data and provider configuration.

### Start the Web Application

```bash
pnpm dev
```

Unless a different port has been configured, the Next.js development application is available at:

```text
http://localhost:3000
```

Verify that public storefront requests, authentication and the checkout summary work against the configured development API before testing payment or administrative workflows.

## Environment Variables

Use the environment configuration and validation code in the repository as the authoritative source for required variables. The following example illustrates the application URLs used by the frontend's BFF architecture.

```dotenv
# Backend origin (server-side only)
APP_URL=http://localhost:3734

# Public origin of the Next.js application
NEXT_PUBLIC_APP_BASE_URL=http://localhost:3000
```

| Variable | Description |
| --- | --- |
| `APP_URL` | Backend origin used by server-side HTTP infrastructure; verify the exact name and URL convention in the current client configuration |
| `NEXT_PUBLIC_APP_BASE_URL` | Public frontend origin used where an absolute application URL is required |

The backend port and API prefix must match the configured Biotiwa API. The local URLs above are examples; adjust them to the development environment. If the HTTP client appends `/api` internally, do not duplicate that prefix in the configured base URL.

Variables beginning with `NEXT_PUBLIC_` may be included in the browser bundle. Never use them for secrets, Stripe secret keys, OAuth credentials, webhook signing secrets, database connection strings or authentication signing keys.

Server-side variables should remain in server-only code. Keep local environment files out of source control and configure deployment-specific values through the hosting environment. Review the exact environment names and required values before deployment; this example is not an exhaustive environment schema.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Generate the production build |
| `pnpm start` | Run the production build locally |
| `pnpm lint` | Run lint checks, if configured in `package.json` |
| `pnpm exec tsc --noEmit` | Run the TypeScript compiler without emitting files |

The repository's `package.json` defines the available scripts. Use its configured test and formatting commands where present; do not assume a particular frontend testing framework is installed.

## Application Routes

The application uses the Next.js App Router with dedicated layouts for administrative and affiliate areas. The following table documents the established entry points, rather than every route in the application.

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Storefront landing page, product and affiliate program presentation | Public |
| `/affiliate/register` | Request participation in the affiliate program | Authenticated user |
| `/affiliate` | Affiliate dashboard and registration/status feedback | Authenticated user |
| `/affiliate/sales` | Affiliate sales and commission history | Authenticated affiliate |
| `/affiliate/codes` | Affiliate promotional codes and referral links | Authenticated affiliate; creation requires eligibility |
| `/admin` | Operational dashboard | Administrator |
| `/admin/affiliates` | Affiliate listing and registration review | Administrator |
| `/admin/commissions` | Commission listing and release | Administrator |
| `/admin/orders` | Order listing and detail inspection | Administrator |
| `/api/bff/...` | Same-origin forwarding to the backend | Depends on the backend endpoint |
| `/api/referral` | Referral cookie management | Public attribution workflow |

The storefront also contains authentication, product discovery, cart and checkout routes. Consult the current `app/` directory for their exact paths.

Route groups may be used to separate affiliate registration from the affiliate dashboard guard without changing public URLs. A user who is not yet an affiliate must be able to reach the registration flow; an affiliate-only guard must not block registration.

Administrative order details are displayed in a right-side Sheet within the current page. They do not require a separate frontend route in the current MVP.

## API Communication

### Backend-for-Frontend (BFF)

The Next.js BFF provides a same-origin communication boundary between the browser and the Biotiwa API. Browser requests use the configured `clientApi`, generally targeting the application's `/api/bff` route instead of the external backend origin directly.

```mermaid
sequenceDiagram
    participant Browser
    participant BFF as Next.js BFF
    participant API as Biotiwa API
    Browser->>BFF: Same-origin request with session cookie
    BFF->>API: Forward method, path, query and required headers
    API-->>BFF: Response and applicable Set-Cookie headers
    BFF-->>Browser: Forward response and session cookie changes
```

The forwarding layer is responsible for preserving the relevant HTTP method, request body, query parameters, status code and headers, including the cookies required for authentication. Authentication responses must preserve all applicable `Set-Cookie` headers so that sign-in and sign-out work correctly through the BFF.

Keep the proxy target fixed to the configured backend. Do not accept arbitrary external destinations, blindly forward hop-by-hop headers or expose backend secrets. Responses containing user, order, cart or administrative information must not be cached publicly.

### Browser and Server Clients

| Client | Responsibility |
| --- | --- |
| `clientApi` | Requests originating from browser components and feature hooks, through the BFF |
| `serverApi` | Requests originating from server-side Next.js code, using the configured server-side API path and explicit session forwarding where required |

The server-side client must not assume the browser's cookie jar is automatically available to server-to-server requests. Forward the incoming session cookie explicitly when a protected request requires it. Do not import server-only configuration or server APIs into Client Components.

For authenticated server-side requests, use an appropriate non-shared caching strategy, such as `no-store`, to avoid serving another user's data.


### Error Handling

Use the shared API error handling conventions to distinguish authentication errors, authorization failures, validation problems, business errors and unexpected infrastructure failures.

Known business error codes should be translated into clear user-facing messages. Do not expose raw server stack traces, provider credentials, internal SQL errors or sensitive response bodies to customers.

Queries should provide appropriate loading, error, empty and success states. Mutations should prevent duplicate submissions where necessary, report failures and update affected cached data after successful operations.

## Authentication and Authorization

The application uses Better Auth through the Biotiwa API. Authentication is session-based, and the BFF forwards the cookies required to establish, retrieve and terminate the session.

The current user can be retrieved through the backend's `/users/me` endpoint. Session cookies should remain HTTP-only where configured by the authentication service; do not copy session tokens into browser storage or React state.

| Role | Access |
| --- | --- |
| `CUSTOMER` | Customer-facing functionality and eligible affiliate workflows |
| `ADMIN` | Authorized administrative functionality |

The frontend uses the current user and role to determine whether to display administrative navigation and protected interfaces. The `AdminGuard` is a user-experience boundary, not the final security boundary.

The API enforces authentication, RBAC, explicit administrative permissions and resource ownership policies. Hidden buttons, client-side role checks and route guards must never be treated as substitutes for backend authorization.

Affiliate participation is independent of the user's authorization role. A user can remain a `CUSTOMER` while having an associated affiliate profile with its own business status. The affiliate area displays appropriate states for users who have not registered, are awaiting review or have an inactive or suspended profile.

Handle expired sessions and account changes consistently. Remove or reset user-specific cached data when the authenticated identity changes so that cart, affiliate and administrative data cannot be reused across accounts.

## State Management

The application distinguishes between server state, local interaction state, form state and persistent customer data.

| State | Approach |
| --- | --- |
| Server data | TanStack Query queries and mutations |
| Form inputs and validation | React Hook Form and Zod |
| Component interactions | Local React state, such as selected order ID or dialog visibility |
| Shared cart state | Cart context and synchronization with the backend |
| Checkout draft | Temporary persistence of permitted form data, subject to privacy requirements |
| Referral attribution | Server-managed HTTP-only cookie through the referral route |
| Active admin navigation | Current Next.js pathname |

### TanStack Query

Feature hooks centralize query keys, request functions, caching and mutation invalidation. Query keys must include every parameter that changes the response, such as page, filters, market, promotion code or dashboard period.

The administrative dashboard uses a key based on the selected number of days:

```ts
['admin', 'dashboard', days]
```

After successful administrative mutations, invalidate the affected listing and dashboard queries. When affiliate codes are created, update the affiliate's code list, dashboard and creation settings. Prefer focused invalidation when the affected data is known.

Use `keepPreviousData` where retaining the previous result improves pagination or period transitions. Clearly indicate background loading when stale or placeholder data remains visible, especially when financial metrics are displayed. Label metrics according to the period in the returned data rather than assuming they already match the newly selected period.

User-specific cache entries must be scoped to the current authenticated identity or cleared when that identity changes. Do not persist private administrative query data in shared browser storage.

### Cart and Checkout State

Cart state is synchronized with the persistent backend cart and supports updates across browser tabs. The backend remains the source of truth for quantities, item availability and pricing.

Checkout form state is separate from server-calculated checkout totals. Temporary draft persistence should be limited to necessary fields, cleared when appropriate and reviewed for personal-data exposure. Never persist payment card information, authentication secrets or provider checkout URLs in a draft.

The promotional code input distinguishes between a draft value being typed and an applied code that has already been validated. Avoid duplicating derived state or introducing effects solely to keep identical values synchronized.

## UI and Design System

The application uses Tailwind CSS for styling and shadcn/ui components built on Radix UI primitives. Shared components should define consistent visual and interaction patterns across the storefront, affiliate area and administrative interface.

Use Motion for purposeful transitions, such as landing-page reveal animations and the shared-layout indicator in the administrative navigation. Respect reduced-motion preferences and avoid animations that delay access to important information.

Feature-specific components should focus on presentation and interaction. Reuse existing components for status badges, monetary formatting, loading skeletons, error states, pagination, copy actions and order details.

Accessibility requirements include semantic navigation, descriptive labels, keyboard interaction, visible focus indicators, accessible dialog and Sheet titles, and readable feedback for loading and errors. Preserve the semantics and focus management of the underlying Radix primitives when customizing components. A navigation control that changes pages should retain appropriate link/navigation semantics.

Administrative tables should support horizontal overflow on smaller screens. Dialogs and Sheets should provide scrollable content without hiding their accessible titles and close actions.

## External Integrations

| Integration | Frontend responsibility |
| --- | --- |
| Biotiwa API | Retrieve commerce data, authenticate users, submit checkout requests and execute authorized administrative actions |
| Stripe | Redirect customers to the checkout URL issued by the backend and display backend-confirmed payment status |
| Melhor Envio | Present shipping quote options returned by the backend and submit the selected rate identifier |
| Bling | Display relevant order information supplied by the backend; ERP credentials and synchronization are backend responsibilities |

Third-party service credentials belong to the backend. Do not reproduce provider authentication, pricing, webhook processing or synchronization logic in browser components.

## Testing

Use the repository's configured automated checks and test scripts, if available. At a minimum, validate the TypeScript code and production build before merging or deploying changes:

```bash
pnpm exec tsc --noEmit
pnpm build
```

Run the configured lint command as part of the same verification process.

The following manual regression scenarios are especially important for the current MVP:

| Area | Scenarios |
| --- | --- |
| Storefront | Landing page, offer selection, affiliate entry points and responsive navigation |
| Authentication | Sign-in, registration, session restoration, sign-out and expired sessions |
| Cart | Item updates, reload persistence, cross-tab synchronization and account isolation |
| Checkout | Shipping selection, summary recalculation, invalid promotions, retries and payment redirection |
| Referrals | Capture, cookie persistence, last-click replacement, automatic application and manual removal |
| Affiliates | Registration, pending/active/inactive states, code creation constraints, sales and copy actions |
| Administration | Role restrictions, pagination, filters, affiliate review, commission release and cache updates |
| Dashboard | Period changes, correct currency grouping, pending actions and recent-order details |
| Order details | Loading, empty/error handling, nullable shipping/promotion/payment data and Sheet navigation |

Use an isolated development API and sandbox payment credentials for integrated testing. Do not use live payment methods, customer records or production administrative accounts in routine development tests.

## Deployment

The frontend is hosted on Vercel. The Biotiwa API is deployed separately on Render, with PostgreSQL hosted on Neon.

```mermaid
flowchart LR
    User[Browser] --> Vercel[Vercel / Next.js Web]
    Vercel --> Render[Render / Biotiwa API]
    Render --> Neon[(Neon PostgreSQL)]
    Render --> Providers[External Service Providers]
```

A typical frontend build is:

```bash
pnpm install --frozen-lockfile
pnpm build
```

For deployment, configure the Next.js project with the appropriate Node.js version, pnpm version, repository root and environment variables. Vercel manages the Next.js application runtime; `pnpm start` is primarily useful for validating a production build locally.

Ensure the production frontend uses the production backend origin and its own public application origin. A deployed application must not use `localhost` for server-side absolute requests or production BFF destinations. Configure separate environments for development, previews and production as appropriate, and redeploy after changing build-time public variables.

Before releasing a new version:

- Verify the frontend can reach the backend through its configured HTTP clients and BFF.
- Verify authentication cookies, session forwarding, sign-out and secure production behavior.
- Confirm the backend's allowed frontend origins and authentication configuration match the deployment.
- Verify storefront, affiliate and admin routes after a production build.
- Confirm the Stripe environment and return URLs are appropriate for the intended deployment.
- Verify private responses are not cached publicly and administrative routes remain protected by the backend.
- Review the environment for accidental development credentials, `localhost` URLs and exposed secrets.

## Development Guidelines

- Organize domain-specific behavior by feature, and keep App Router pages focused on composition.
- Use Server Components where appropriate and introduce Client Components only where browser APIs, hooks or interaction require them.
- Keep HTTP requests in feature request functions and server-state behavior in TanStack Query hooks.
- Map backend contracts at the API boundary rather than spreading `snake_case` serialization details through UI components.
- Keep query keys consistent and invalidate related data after successful mutations.
- Validate form inputs with Zod and React Hook Form; backend validation remains authoritative.
- Derive state from existing sources where possible, including navigation from the pathname and display values from validated form state.
- Reuse shared shadcn/Radix components, maintain accessibility and use Motion for meaningful visual transitions.
- Preserve currency and use the established formatting helpers for monetary values and percentage rates. For BRL and USD, amounts are represented in cents (`12990 = BRL 129.90` when the currency is BRL). Basis points represent percentages (`1000 = 10%`). Do not format a basis-point value as a whole percentage or divide monetary amounts twice.
- Display order snapshots and backend-calculated totals rather than reconstructing historical purchase values from the current product catalog.
- Treat frontend authorization guards as UI controls only. The backend must enforce all permissions, ownership restrictions and business invariants.
- Minimize personal information in the interface, browser storage, logs, analytics and cached data. Do not expose provider checkout URLs or other sensitive integration details unnecessarily.
- Handle loading, empty, error and success states consistently, and prevent repeated submissions for sensitive operations.
- Use Conventional Commits for commit messages (for example, `feat: add admin dashboard period filter`).
