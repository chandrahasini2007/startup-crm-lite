# Startup CRM Lite

<div align="center">

<!-- Project Logo Placeholder -->
<img src="https://img.shields.io/badge/CRM-Startup%20Lite-6366f1?style=for-the-badge&logo=salesforce&logoColor=white" alt="Startup CRM Lite Logo" height="60" />

<br /><br />

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
[![Deployed on Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render&logoColor=white)](https://render.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-success?style=flat-square)](package.json)

<br />

**A production-ready, full-stack Customer Relationship Management system purpose-built for startups and small sales teams.**

[Live Demo](https://startup-crm-lite-omega.vercel.app) · [Backend API](https://startup-crm-lite-77xp.onrender.com/api/health) · [Report a Bug](https://github.com/your-org/startup-crm-lite/issues) · [Request a Feature](https://github.com/your-org/startup-crm-lite/issues)

</div>

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Vision & Objectives](#3-vision--objectives)
4. [Key Features](#4-key-features)
5. [Target Users](#5-target-users)
6. [Use Cases](#6-use-cases)
7. [Business Value](#7-business-value)
8. [System Architecture](#8-system-architecture)
9. [Application Workflow](#9-application-workflow)
10. [Technology Stack](#10-technology-stack)
11. [Project Folder Structure](#11-project-folder-structure)
12. [Explanation of Major Folders & Files](#12-explanation-of-major-folders--files)
13. [Frontend Architecture](#13-frontend-architecture)
14. [Backend Architecture](#14-backend-architecture)
15. [Database Architecture](#15-database-architecture)
16. [API Reference](#16-api-reference)
17. [Authentication & Authorization](#17-authentication--authorization)
18. [State Management](#18-state-management)
19. [Data Export & Storage Strategy](#19-data-export--storage-strategy)
20. [Development Prerequisites](#20-development-prerequisites)
21. [Installation Guide](#21-installation-guide)
22. [Environment Variables](#22-environment-variables)
23. [Running the Project](#23-running-the-project)
24. [Build Process](#24-build-process)
25. [Deployment Guide](#25-deployment-guide)
26. [Security Considerations](#26-security-considerations)
27. [Performance Optimizations](#27-performance-optimizations)
28. [Coding Standards & Conventions](#28-coding-standards--conventions)
29. [Contribution Guidelines](#29-contribution-guidelines)
30. [Known Limitations](#30-known-limitations)
31. [Future Roadmap](#31-future-roadmap)
32. [Frequently Asked Questions](#32-frequently-asked-questions)
33. [Troubleshooting Guide](#33-troubleshooting-guide)
34. [Changelog](#34-changelog)
35. [License](#35-license)
36. [Credits & Acknowledgements](#36-credits--acknowledgements)
37. [Contact Information](#37-contact-information)

---

## 1. Project Overview

**Startup CRM Lite** is a lightweight, full-stack Customer Relationship Management (CRM) application designed specifically for the constraints and pace of early-stage startups and small sales teams. It provides a clean, focused interface for tracking sales leads through a pipeline — from initial discovery through to closed won or lost — without the overwhelming complexity and cost of enterprise CRM platforms like Salesforce or HubSpot.

The application is a **MERN-stack** (MongoDB, Express.js, React, Node.js) web application, with the frontend deployed on **Vercel** and the backend API deployed on **Render**, both backed by a cloud **MongoDB Atlas** cluster. It supports multi-user accounts with strict data isolation — every user can only see and interact with their own leads.

---

## 2. Problem Statement

Startups and small sales teams suffer from one of two extremes:

- **Under-tooled**: Using spreadsheets, sticky notes, or email threads that break down quickly as team size and lead volume grow.
- **Over-tooled**: Adopting expensive enterprise CRM platforms that require weeks of onboarding, complex configuration, and steep per-seat subscription costs that are unaffordable for early-stage companies.

The result is mismanaged pipelines, lost follow-ups, missed revenue opportunities, and zero actionable insight into sales performance — all at the worst possible time: when a startup's survival depends on closing deals.

---

## 3. Vision & Objectives

> *"A CRM that gets out of the way and lets salespeople sell."*

**Vision**: To be the simplest, most deployable CRM that a startup can adopt in a single afternoon, providing real sales intelligence without requiring dedicated CRM administrators.

**Objectives**:
- Provide a fully functional lead tracking pipeline with zero-config setup.
- Deliver meaningful sales analytics without requiring a data analyst.
- Keep the interface fast, intuitive, and distraction-free.
- Be fully deployable on free/low-cost cloud infrastructure tiers.
- Serve as a production-ready reference implementation for full-stack MERN development.

---

## 4. Key Features

| Feature | Description | Status |
|---|---|---|
| **User Authentication** | Register and login with JWT-based sessions that persist across browser refreshes | ✅ Implemented |
| **Lead Management** | Full CRUD operations — create, view, update, and delete leads with complete contact information | ✅ Implemented |
| **Sales Pipeline Tracking** | Six-stage pipeline: New → Contacted → Meeting Scheduled → Proposal Sent → Won / Lost | ✅ Implemented |
| **Lead Source Tracking** | Track acquisition channels: Website, Referral, LinkedIn, Cold Call, Email Campaign, Other | ✅ Implemented |
| **Advanced Filtering** | Filter leads by pipeline status, acquisition source, and custom date ranges | ✅ Implemented |
| **Full-Text Search** | Real-time search across lead name, company, and email fields | ✅ Implemented |
| **Analytics Dashboard** | 14 purpose-built analytics components: conversion funnel, monthly trends, source breakdown, activity heatmap, forecasts, and more | ✅ Implemented |
| **Dashboard Overview** | Summary statistics, recent leads, pipeline overview, and quick-action shortcuts | ✅ Implemented |
| **CSV Export** | Configurable field selection, status/date filtering, and one-click browser download | ✅ Implemented |
| **Dark Mode** | Full dark/light theme toggle, persisted in localStorage | ✅ Implemented |
| **Responsive Design** | Fully responsive layout using Tailwind CSS v4 utility classes | ✅ Implemented |
| **Pagination** | Server-side paginated lead listing with configurable page size | ✅ Implemented |
| **Profile Management** | Update display name and change password from the user profile screen | ✅ Implemented |
| **Role-Based Access** | User schema defines `admin` and `user` roles (enforcement partially implemented) | ⚠️ Partial |
| **Team / Multi-user Sharing** | Each user sees only their own data; no shared team pipeline | ❌ Not Implemented |
| **Email Notifications** | Follow-up reminders or pipeline change notifications | ❌ Planned |

---

## 5. Target Users

- **Solo Founders** running their own sales process and needing structure.
- **Early-Stage Sales Representatives** tracking prospects during a startup's initial go-to-market push.
- **Sales Managers** at small companies (< 20 people) who want a simple pipeline overview without expensive tooling.
- **Freelancers & Consultants** managing client relationships and business development.
- **Developers** seeking a production-quality MERN reference project for learning or scaffolding.

---

## 6. Use Cases

**Scenario 1 — Solo Founder Outreach**
A founder cold-emailing 50 prospects can add each as a lead in `New` status, move them through stages after each interaction, and monitor the conversion rate on the Analytics page.

**Scenario 2 — Sales Rep Pipeline Tracking**
A sales rep moving deals through a month-long sales cycle can update statuses in real time, filter by `Meeting Scheduled` to prepare for the week, and export the current pipeline to CSV for a manager review.

**Scenario 3 — End-of-Month Reporting**
A manager can review the 6-month trend chart on the Analytics page to identify peak lead acquisition months, compare `Won` vs. `Lost` ratios, and identify the top-performing lead source channels.

**Scenario 4 — Data Portability**
A team migrating to a different CRM can export all current leads as a CSV file with configurable field selection in seconds.

---

## 7. Business Value

- **Zero per-seat CRM cost** — self-hostable or deployable on always-free cloud tiers.
- **Immediate time-to-value** — setup under 30 minutes; no training required.
- **Data ownership** — all lead data lives in your own MongoDB Atlas cluster.
- **Extensible foundation** — the clean architecture makes it straightforward to add email notifications, Zapier integrations, or team-sharing features without a full rebuild.

---

## 8. System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Tier — Vercel CDN"
        Browser["Browser\n(React 19 SPA)"]
    end

    subgraph "API Tier — Render.com"
        Express["Express 5 REST API\n(Node.js)"]
        Middleware["Middleware Stack\n(Helmet · CORS · Rate Limiter\nMorgan · Sanitizer · JWT Auth)"]
    end

    subgraph "Data Tier — MongoDB Atlas"
        MongoDB["MongoDB Atlas\n(Cloud Cluster)"]
        Users[("users collection")]
        Leads[("leads collection")]
    end

    Browser -- "HTTPS + Bearer JWT" --> Express
    Express --> Middleware
    Middleware --> Express
    Express --> MongoDB
    MongoDB --> Users
    MongoDB --> Leads
```

### Deployment Topology

```mermaid
graph LR
    Dev["Developer\nLocalhost"]
    Vite["Vite Dev Server\n:5173\n(Frontend)"]
    Node["Node.js / Express\n:5000\n(Backend)"]
    Atlas["MongoDB Atlas\n(Cloud)"]

    Dev --> Vite
    Dev --> Node
    Vite -- "/api/* proxy" --> Node
    Node --> Atlas

    subgraph "Production"
        Vercel["Vercel\n(Frontend CDN)"]
        Render["Render.com\n(Backend API)"]
        AtlasProd["MongoDB Atlas\n(Cloud Cluster)"]
    end

    Vercel -- "HTTPS API calls" --> Render
    Render --> AtlasProd
```

---

## 9. Application Workflow

### End-to-End User Flow

```mermaid
sequenceDiagram
    actor User
    participant Frontend as React SPA (Vercel)
    participant API as Express API (Render)
    participant DB as MongoDB Atlas

    User->>Frontend: Visit app URL
    Frontend->>Frontend: Check localStorage for JWT token
    alt No token found
        Frontend->>User: Redirect to /login
        User->>Frontend: Submit credentials
        Frontend->>API: POST /api/auth/login
        API->>DB: Validate user & compare password hash
        DB-->>API: User document
        API-->>Frontend: JWT token + user object
        Frontend->>Frontend: Store JWT in localStorage
    end
    Frontend->>User: Render Dashboard

    User->>Frontend: Navigate to Leads page
    Frontend->>API: GET /api/leads (with Bearer JWT)
    API->>API: Verify JWT via protect middleware
    API->>DB: Query leads scoped to req.user._id
    DB-->>API: Paginated lead documents
    API-->>Frontend: JSON { leads, pagination, count }
    Frontend->>User: Render lead table/cards

    User->>Frontend: Create new lead
    Frontend->>API: POST /api/leads
    API->>DB: Insert new lead with owner = req.user._id
    DB-->>API: New lead document
    API-->>Frontend: 201 Created + lead object
    Frontend->>Frontend: Prepend lead to local state (optimistic)
    Frontend->>User: Toast notification "Lead created!"
```

---

## 10. Technology Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI component library and rendering engine |
| **Vite** | 8.x | Build tool, dev server with HMR, and Vite proxy |
| **React Router DOM** | 7.x | Client-side routing with lazy-loaded code splitting |
| **Tailwind CSS** | 4.x | Utility-first styling framework (via `@tailwindcss/vite` plugin) |
| **Axios** | 1.x | HTTP client with interceptors for JWT injection and 401 handling |
| **Recharts** | 3.x | Composable charting library for all analytics visualizations |
| **Lucide React** | 1.x | Modern icon library |
| **React Hot Toast** | 2.x | Toast notification system |
| **concurrently** | 10.x | Run frontend and backend dev servers in parallel |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | JavaScript runtime environment |
| **Express** | 5.x | Web application framework (REST API) |
| **Mongoose** | 9.x | MongoDB ODM with schema validation and middleware |
| **MongoDB Atlas** | Cloud | Managed cloud database cluster |
| **jsonwebtoken** | 9.x | JWT signing and verification |
| **bcryptjs** | 3.x | Password hashing (bcrypt with salt rounds = 10) |
| **Helmet** | 8.x | Security HTTP response headers |
| **cors** | 2.x | Cross-Origin Resource Sharing configuration |
| **express-rate-limit** | 8.x | Request throttling to prevent brute-force and DoS attacks |
| **express-validator** | 7.x | Declarative request body validation |
| **morgan** | 1.x | HTTP request logging middleware |
| **dotenv** | 17.x | Environment variable loading from `.env` files |
| **nodemon** | 3.x | Auto-restart on file change during development |

### Infrastructure & Deployment

| Service | Role |
|---|---|
| **Vercel** | Frontend hosting and global CDN delivery |
| **Render.com** | Backend API hosting with `render.yaml` configuration |
| **MongoDB Atlas** | Managed database with automatic backups and failover |

---

## 11. Project Folder Structure

```
startup-crm-lite/
│
├── 📁 backend/                     # Express.js REST API
│   ├── 📁 config/
│   │   └── database.js             # Mongoose connection setup
│   ├── 📁 controllers/
│   │   ├── authController.js       # Registration, login, profile logic
│   │   └── leadController.js       # Full lead CRUD + stats aggregation
│   ├── 📁 middleware/
│   │   ├── auth.js                 # JWT protect() guard middleware
│   │   ├── authMiddleware.js       # Role-based authorization helpers
│   │   ├── errorHandler.js         # Centralized global error handler
│   │   └── validate.js             # express-validator result checker
│   ├── 📁 models/
│   │   ├── Lead.js                 # Lead Mongoose schema & indexes
│   │   └── User.js                 # User Mongoose schema with bcrypt hooks
│   ├── 📁 routes/
│   │   ├── authRoutes.js           # /api/auth/* route definitions
│   │   └── leadRoutes.js           # /api/leads/* route definitions
│   ├── 📁 utils/
│   │   └── apiResponse.js          # Standardized API response helpers
│   ├── .env                        # Backend environment variables (not committed)
│   ├── package.json                # Backend dependencies
│   ├── render.yaml                 # Render.com deployment configuration
│   └── server.js                   # Express app entry point
│
├── 📁 src/                         # React frontend application
│   ├── 📁 assets/                  # Static assets (images, SVGs)
│   ├── 📁 components/
│   │   ├── 📁 analytics/           # 14 analytics chart and card components
│   │   ├── 📁 common/              # Shared UI: Layout, SearchBar, FilterBar, ExportModal, etc.
│   │   ├── 📁 dashboard/           # Dashboard widgets: StatsCard, RecentLeads, PipelineOverview, etc.
│   │   └── 📁 leads/               # Lead-specific UI: LeadCard, LeadForm, LeadTable, StatusBadge
│   ├── 📁 constants/
│   │   └── analyticsColors.js      # Shared color palette for chart components
│   ├── 📁 context/
│   │   ├── AuthContext.jsx         # Global auth state (login/logout/register/profile)
│   │   ├── LeadContext.jsx         # Global lead state (CRUD + pagination)
│   │   └── ThemeContext.jsx        # Dark/light mode toggle + localStorage persistence
│   ├── 📁 hooks/
│   │   ├── useAnalytics.js         # Custom hook for analytics data fetching and computation
│   │   └── useLocalStorage.js      # Reusable hook for localStorage read/write
│   ├── 📁 pages/
│   │   ├── Analytics.jsx           # Full analytics page with filter controls
│   │   ├── Dashboard.jsx           # Main CRM dashboard overview
│   │   ├── Leads.jsx               # Lead management page (table + card views)
│   │   ├── Login.jsx               # Authentication login screen
│   │   ├── NotFound.jsx            # 404 error page
│   │   └── Register.jsx            # User registration screen
│   ├── 📁 routes/
│   │   ├── index.jsx               # Route definitions with lazy loading and protected routes
│   │   └── PrivateRoute.jsx        # HOC that enforces authentication on protected routes
│   ├── 📁 services/
│   │   ├── api.js                  # Canonical Axios instance with interceptors
│   │   ├── authService.js          # Auth API calls (login, register, profile)
│   │   └── leadService.js          # Lead API calls (CRUD, stats, search)
│   ├── 📁 utils/
│   │   ├── analyticsHelpers.js     # Pure functions for analytics data transformation
│   │   ├── apiClient.js            # Legacy Axios client (backward-compat shim)
│   │   └── exportHelpers.js        # CSV column config, filtering, and browser download
│   ├── App.jsx                     # Root React component with providers and router
│   ├── index.css                   # Global CSS / Tailwind imports
│   └── main.jsx                    # React DOM entry point
│
├── 📁 public/                      # Public static files served directly
├── 📁 dist/                        # Vite production build output (not committed)
├── .env                            # Frontend environment variables (not committed)
├── .gitignore                      # Git ignore rules
├── eslint.config.js                # ESLint flat configuration
├── index.html                      # Root HTML document (Vite entry point)
├── package.json                    # Frontend + workspace dependencies and scripts
├── vercal.json                     # (Duplicate/legacy) Vercel rewrite config
├── vercel.json                     # Vercel SPA rewrite configuration
└── vite.config.js                  # Vite build and dev server configuration
```

---

## 12. Explanation of Major Folders & Files

### `backend/server.js` — API Entry Point
The heart of the Express application. Sequentially applies the full middleware stack in the correct order: DNS override → environment validation → database connection → logging → CORS → security headers → rate limiting → MongoDB injection sanitization → body parsing → route mounting → centralized error handling. Also implements graceful SIGINT/SIGTERM shutdown that cleanly closes the HTTP server and MongoDB connection before exiting.

### `backend/controllers/` — Business Logic Layer
Controllers are the sole layer that performs database operations. `authController.js` handles user lifecycle (registration, login, profile retrieval and update). `leadController.js` implements all eight lead operations including two MongoDB aggregation pipelines: `getLeadStats` (using `$facet` to compute the full stats dashboard in a single query) and `getMonthlyStats` (6-month trend buckets).

### `backend/middleware/` — Cross-Cutting Concerns
- **`auth.js`**: The `protect` function extracts the Bearer token, verifies it with `jsonwebtoken`, loads the owning user from the database, and attaches them to `req.user`. Deliberately returns identical 401 responses for all failure modes to prevent information leakage to attackers.
- **`errorHandler.js`**: Translates Mongoose validation errors, CastErrors (invalid ObjectIds), MongoDB duplicate key conflicts (code 11000), and JWT errors into clean, structured HTTP responses. In development mode, includes the stack trace.
- **`validate.js`**: Runs `express-validator`'s `validationResult()` and short-circuits the request with a 422 if any validation rules fail.

### `backend/models/` — Database Schema Definitions
- **`User.js`**: Defines the user document schema with server-side validation rules (name length, email regex, password minimum length). Includes a `pre('save')` bcrypt hook that automatically hashes the password before storing it and a `comparePassword()` method for login verification. Password is hidden from all API responses via `select: false` and `toJSON()` override.
- **`Lead.js`**: Defines the lead document with six pipeline statuses and six source types as enforced enumerations. Includes five compound MongoDB indexes optimized for the most common query patterns (owner-scoped filtering, pagination, search, and analytics). Exposes a virtual `age` field that computes the elapsed days since lead creation.

### `src/context/` — Global Application State
Three React Contexts power the global state:
- **`AuthContext.jsx`**: Persists the JWT in `localStorage` under the key `crm-token`. On application mount, re-hydrates user state by calling `GET /api/auth/profile` if a token exists — preventing logout on page refresh. Exposes `login`, `register`, `logout`, and `updateProfile` actions.
- **`LeadContext.jsx`**: Manages the lead list, pagination metadata, and loading state. Normalizes MongoDB's `_id` field to `id` for cleaner UI consumption. Provides `fetchLeads`, `addLead`, `updateLead`, `updateLeadStatus`, `deleteLead`, and `getLeadById` actions.
- **`ThemeContext.jsx`**: Manages dark/light mode by toggling the `dark` class on `document.documentElement` and persisting the preference in `localStorage` under `isDarkMode`.

### `src/services/` — API Communication Layer
- **`api.js`**: The canonical Axios instance. Computes the correct base URL (using `/api` for dev proxy, or the full `VITE_API_URL` for production). Attaches the JWT Bearer token to every outgoing request via a request interceptor. Handles 401 responses globally by clearing localStorage and redirecting to `/login`. Surfaces a user-friendly toast for network-level errors.
- **`authService.js`** / **`leadService.js`**: Thin wrappers over the `api.js` instance — one method per API endpoint. They abstract URL construction and response normalization from the contexts that call them.

### `src/utils/exportHelpers.js` — CSV Export Engine
A self-contained, zero-dependency CSV export pipeline. Defines all 12 exportable column definitions with data accessor functions. Provides `filterLeadsForExport` (status + date range filtering), `leadsToCSV` (converts lead objects to correctly escaped CSV text), `downloadCSV` (triggers browser file download via a Blob URL), and `exportLeadsCSV` (the high-level orchestrator).

### `src/routes/index.jsx` — Route Configuration
Defines the application's route tree using React Router DOM v7's `useRoutes` hook. All page components are lazy-loaded with `React.lazy()` for code splitting. The `ProtectedRoute` component checks token presence from `AuthContext` and displays a loading spinner during the session re-hydration window to prevent flash redirects.

### `vite.config.js` — Development Proxy
During development, Vite proxies all requests matching `/api/*` to `http://localhost:5000`. This means the browser makes same-origin requests and CORS is entirely bypassed in development — eliminating one of the most common full-stack pain points.

### `backend/render.yaml` — Render Deployment Manifest
Declaratively configures the backend service on Render.com: Node runtime, build command (`npm install`), start command (`npm start`), environment variables (marking secrets as `sync: false` so they must be set manually in the Render dashboard), and production port `10000`.

### `vercel.json` — Vercel SPA Routing
Configures a single rewrite rule `"/(.*)" → "/index.html"` so that Vercel serves the React SPA for all routes — a requirement for any client-side router like React Router DOM.

---

## 13. Frontend Architecture

The frontend is a **Single Page Application (SPA)** built with React 19 and bundled by Vite.

### Component Hierarchy

```
App.jsx
└── AuthProvider (AuthContext)
    └── BrowserRouter
        └── Toaster (react-hot-toast)
        └── Suspense (lazy loading boundary)
            └── AppRoutes (useRoutes)
                ├── /login → Login.jsx
                ├── /register → Register.jsx
                └── ProtectedRoute
                    └── Layout.jsx (Sidebar + Navbar)
                        ├── / (index) → Dashboard.jsx
                        │   └── ThemeProvider (ThemeContext)
                        │       └── LeadProvider (LeadContext)
                        │           ├── StatsCard × 4
                        │           ├── RecentLeads
                        │           ├── PipelineOverview
                        │           └── QuickActions
                        ├── /leads → Leads.jsx
                        │   ├── SearchBar
                        │   ├── FilterBar
                        │   ├── LeadTable (desktop)
                        │   ├── LeadCard × N (mobile)
                        │   ├── LeadForm (modal)
                        │   └── ExportModal
                        └── /analytics → Analytics.jsx
                            ├── AnalyticsFilters
                            ├── StatsCards
                            ├── LineChartCard
                            ├── BarChartCard
                            ├── PieChartCard
                            ├── FunnelChartCard
                            ├── LeadSourceChart
                            ├── ForecastCard
                            ├── SalesVelocityCard
                            ├── RevenueChartCard
                            ├── ActivityHeatmap
                            └── TopPerformersCard
```

### Routing Strategy
The app uses React Router DOM v7's declarative `useRoutes` pattern. All page components are code-split with `React.lazy()`, meaning each page is downloaded as a separate JavaScript chunk only when the user first navigates to it. A `<Suspense>` boundary at the root renders a spinner during chunk download.

### Styling Architecture
TailwindCSS v4 is loaded as a Vite plugin — no `tailwind.config.js` is required. The `dark:` variant prefix is driven by the `dark` class on `<html>`, managed by `ThemeContext`. Global base styles are in `src/index.css`.

---

## 14. Backend Architecture

The backend follows the classic **MVC (Model-View-Controller)** pattern adapted for REST APIs — routes define the URL surface, controllers contain business logic, and models define database schemas.

### Middleware Execution Order

Every API request passes through this stack in sequence:

```
Incoming Request
       │
       ▼
Morgan (HTTP logging)
       │
       ▼
CORS (origin allow-list validation)
       │
       ▼
Helmet (security HTTP headers)
       │
       ▼
Rate Limiter (general: 500/15min, auth: 100/15min)
       │
       ▼
MongoDB Injection Sanitizer (strip $ and . keys)
       │
       ▼
JSON Body Parser (10kb payload limit)
       │
       ▼
Router (authRoutes / leadRoutes)
       │
       ▼
protect middleware (JWT verification — protected routes only)
       │
       ▼
validate middleware (express-validator result check)
       │
       ▼
Controller (business logic + database operation)
       │
       ▼
errorHandler (global catch-all, last middleware)
       │
       ▼
JSON Response
```

### Graceful Shutdown
The server intercepts `SIGINT` (Ctrl+C) and `SIGTERM` (system termination signals, sent by Render during deploys) and performs an ordered shutdown: stop accepting new connections → drain in-flight requests → close MongoDB connection → exit with code 0. A 10-second timeout forces a hard exit if any step hangs.

---

## 15. Database Architecture

The application uses **MongoDB Atlas** (cloud-hosted) with **Mongoose 9** as the Object Document Mapper.

### Collections

#### `users` Collection

| Field | Type | Constraints | Default |
|---|---|---|---|
| `_id` | ObjectId | Auto-generated | — |
| `name` | String | Required, 2–50 chars, trimmed | — |
| `email` | String | Required, unique, lowercase, regex-validated | — |
| `password` | String | Required, min 6 chars, bcrypt-hashed, `select: false` | — |
| `role` | String | Enum: `admin` \| `user` | `"user"` |
| `isActive` | Boolean | — | `true` |
| `createdAt` | Date | Auto-generated by `timestamps: true` | — |
| `updatedAt` | Date | Auto-generated by `timestamps: true` | — |

#### `leads` Collection

| Field | Type | Constraints | Default |
|---|---|---|---|
| `_id` | ObjectId | Auto-generated | — |
| `name` | String | Required, 2–100 chars, trimmed | — |
| `company` | String | Required, trimmed | — |
| `email` | String | Required, trimmed, regex-validated | — |
| `phone` | String | Optional, trimmed | — |
| `status` | String | Enum: `New`, `Contacted`, `Meeting Scheduled`, `Proposal Sent`, `Won`, `Lost` | `"New"` |
| `source` | String | Enum: `Website`, `Referral`, `LinkedIn`, `Cold Call`, `Email Campaign`, `Other` | `"Website"` |
| `notes` | String | Optional, max 1000 chars | — |
| `owner` | ObjectId | Required, ref: `User` | — |
| `createdAt` | Date | Auto-generated | — |
| `updatedAt` | Date | Auto-generated | — |
| `age` *(virtual)* | Number | Computed: days elapsed since `createdAt` | — |

### Database Indexes

The Lead model defines five compound indexes for high-performance queries:

| Index | Purpose |
|---|---|
| `{ owner: 1, status: 1 }` | Fast pipeline filter queries |
| `{ email: 1 }` | Quick email-based lookups |
| `{ owner: 1, createdAt: -1 }` | Chronological pagination |
| `{ owner: 1, source: 1 }` | Source-grouped analytics |
| `{ owner: 1, name: 1, company: 1, email: 1 }` | Autocomplete / search queries |

### Data Isolation
Every lead document carries an `owner` field referencing the creating user's `_id`. All queries in `leadController.js` include `owner: req.user._id` in their filter predicate — MongoDB enforces this at the query level, making it impossible for one user to access another user's leads.

---

## 16. API Reference

All endpoints are prefixed with `/api`. Protected endpoints require an `Authorization: Bearer <JWT>` header.

### Authentication Routes — `/api/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create a new user account and receive a JWT |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/api/auth/profile` | 🔒 Protected | Get the current authenticated user's profile |
| `PUT` | `/api/auth/profile` | 🔒 Protected | Update name and/or password |
| `GET` | `/api/auth/me` | 🔒 Protected | Alias for `/profile` (backward compatibility) |

### Lead Routes — `/api/leads`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/leads` | 🔒 Protected | List leads (paginated, filtered, sorted) |
| `POST` | `/api/leads` | 🔒 Protected | Create a new lead |
| `GET` | `/api/leads/:id` | 🔒 Protected | Get a single lead by ID |
| `PUT` | `/api/leads/:id` | 🔒 Protected | Update all fields of a lead |
| `DELETE` | `/api/leads/:id` | 🔒 Protected | Delete a lead |
| `PATCH` | `/api/leads/:id/status` | 🔒 Protected | Update only the status field |
| `GET` | `/api/leads/search` | 🔒 Protected | Autocomplete search (name, company, email) |
| `GET` | `/api/leads/stats` | 🔒 Protected | Aggregated dashboard statistics |
| `GET` | `/api/leads/monthly-stats` | 🔒 Protected | 6-month monthly trend data |

### Utility Routes

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Health check — returns `{ status: "OK", timestamp }` |

### Query Parameters for `GET /api/leads`

| Parameter | Type | Default | Description |
|---|---|---|---|
| `page` | number | `1` | Page number |
| `limit` | number | `20` | Records per page |
| `sortBy` | string | `createdAt` | Field to sort by |
| `sortOrder` | string | `desc` | `asc` or `desc` |
| `status` | string | — | Filter by pipeline status |
| `source` | string | — | Filter by lead source |
| `search` | string | — | Search name, company, email |
| `dateFrom` | ISO date | — | Filter leads created on or after this date |
| `dateTo` | ISO date | — | Filter leads created on or before this date |

---

## 17. Authentication & Authorization

### Authentication Flow
1. User submits credentials → `POST /api/auth/login`.
2. Server retrieves the user by email, loads the hashed password using `.select('+password')`, and compares using `bcrypt.compare()`.
3. On success, the server signs a JWT with `jsonwebtoken.sign()` using `JWT_SECRET`, valid for `JWT_EXPIRES_IN` (default: `7d`).
4. The client stores the JWT in `localStorage` under the key `crm-token`.
5. All subsequent API requests include the token as `Authorization: Bearer <token>`.
6. The `protect` middleware verifies the token signature and expiration, loads the user document, and attaches it to `req.user`.
7. On 401 responses, the frontend interceptor clears the stored token and redirects to `/login`.

### Token Security Notes
- Tokens are stored in `localStorage` (not `httpOnly` cookies). This approach is simpler to implement but carries XSS risk. See [Known Limitations](#30-known-limitations) for context.
- The `protect` middleware deliberately returns identical 401 responses for all failure modes (missing token, expired token, invalid token, deleted user) to prevent enumeration attacks.
- Token expiry is set to 7 days by default, configurable via `JWT_EXPIRES_IN`.

### Authorization (Role-Based Access)
The `User` schema defines two roles: `admin` and `user`. The `authMiddleware.js` file includes role-checking helpers, but role-based route enforcement is not yet implemented on all endpoints. This is an architectural placeholder for future multi-role access control.

---

## 18. State Management

The application uses **React Context API** with `useReducer`-style patterns (via `useState` + `useCallback`). No external state management library (Redux, Zustand, Jotai) is used.

### Context Architecture

| Context | Scope | Key State |
|---|---|---|
| `AuthContext` | Global (app root) | `user`, `token`, `isLoading`, `isAuthenticated` |
| `LeadContext` | Protected routes | `leads[]`, `pagination`, `isLoading`, `error` |
| `ThemeContext` | Global (app root) | `isDarkMode` |

### Design Decision
Context API was chosen over a library like Redux or Zustand because:
- The data graph is flat (no deeply nested relational state).
- There are only two main domain entities (users and leads).
- The overhead of a state management library is not justified for this application's complexity.

For future scaling (e.g., adding a team pipeline, deal value tracking, activity logs), migrating to Zustand is recommended over Redux for its minimal boilerplate.

---

## 19. Data Export & Storage Strategy

### CSV Export
The `ExportModal` component (powered by `exportHelpers.js`) allows users to:
1. Select which of the 12 available columns to include.
2. Filter by lead status and date range.
3. Download the result as a `.csv` file via a Blob URL, triggered entirely in-browser without a server round-trip.

The export always timestamps the filename (e.g., `crm-leads-2026-07-16.csv`).

### Client-Side Storage

| Key | Location | Contents | TTL |
|---|---|---|---|
| `crm-token` | `localStorage` | JWT authentication token | Until logout or token expiry |
| `isDarkMode` | `localStorage` | `"true"` or `"false"` | Until user changes preference |

### Server-Side Storage
All application data is stored exclusively in **MongoDB Atlas**. There is no file upload, S3, or other blob storage in the current implementation.

---

## 20. Development Prerequisites

Ensure the following are installed on your machine before beginning:

| Requirement | Minimum Version | Notes |
|---|---|---|
| **Node.js** | 18.x LTS | Use [nvm](https://github.com/nvm-sh/nvm) to manage versions |
| **npm** | 9.x | Bundled with Node.js |
| **Git** | 2.x | For version control |
| **MongoDB Atlas Account** | — | Free tier (M0) is sufficient. [Sign up here](https://www.mongodb.com/atlas) |

> **Windows Users**: It is recommended to use [Git Bash](https://git-scm.com/downloads) or WSL2 for the best shell experience with the `npm` scripts in this project.

---

## 21. Installation Guide

### Step 1 — Clone the Repository

```bash
git clone https://github.com/your-org/startup-crm-lite.git
cd startup-crm-lite
```

### Step 2 — Install Frontend Dependencies

From the project root:

```bash
npm install
```

### Step 3 — Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Step 4 — Configure Environment Variables

Create environment files as described in the [Environment Variables](#22-environment-variables) section. At minimum you need:
- `.env` in the project root (frontend)
- `backend/.env` (backend)

### Step 5 — Verify MongoDB Atlas Connectivity

Ensure your MongoDB Atlas cluster is running and that your Atlas IP access list permits connections from your local IP address (or `0.0.0.0/0` for development).

---

## 22. Environment Variables

### Frontend — Root `.env`

Create a file named `.env` in the project root directory:

```env
# Leave empty for local development — Vite proxy handles /api/* requests
# In production (Vercel), set this to your deployed Render backend URL
VITE_API_URL=https://your-backend.onrender.com
```

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes (production only) | Full URL of the deployed backend API. In local development, leave this empty — the Vite proxy handles API routing. |

> **Note**: Vite exposes only variables prefixed with `VITE_` to the browser bundle. Never put secrets in `VITE_` variables.

### Backend — `backend/.env`

Create a file named `.env` inside the `backend/` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?appName=<appName>
JWT_SECRET=your-long-random-secret-key-at-least-32-characters
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Port the Express server listens on. Defaults to `5000`. |
| `MONGODB_URI` | **Yes** | Full MongoDB Atlas connection string. The application will exit immediately if this is missing. |
| `JWT_SECRET` | **Yes** | Secret key used to sign and verify JWT tokens. Use a cryptographically random string of at least 32 characters. |
| `JWT_EXPIRES_IN` | No | JWT token lifetime. Defaults to `7d`. Accepts values like `1h`, `24h`, `30d`. |
| `NODE_ENV` | No | Runtime environment. Set to `production` in deployed environments. Affects logging format and error response verbosity. |
| `FRONTEND_URL` | No | Explicitly allowed CORS origin. Required in production if your Vercel URL doesn't match the built-in URL patterns. |

> **Security**: Never commit `.env` files to version control. Both `.env` files are listed in `.gitignore`.

---

## 23. Running the Project

### Development — Full Stack (Recommended)

Run both the frontend and backend concurrently from the project root:

```bash
npm run dev:full
```

This starts:
- **Backend** at `http://localhost:5000` (Node.js / Express)
- **Frontend** at `http://localhost:5173` (Vite dev server with HMR)

All `/api/*` requests from the browser are automatically proxied by Vite to the backend on port 5000.

### Development — Frontend Only

```bash
npm run dev
```

The frontend will start at `http://localhost:5173`. API calls will use the URL defined in `VITE_API_URL` (must point to a running backend).

### Development — Backend Only

```bash
npm run backend
```

Or, for auto-restart on file changes:

```bash
cd backend && npm run dev
```

The backend API will be available at `http://localhost:5000`.

---

## 24. Build Process

### Frontend Production Build

```bash
npm run build
```

Vite compiles and optimizes the React application into the `dist/` directory. This includes:
- Tree-shaking of unused code.
- CSS purging of unused Tailwind classes.
- Separate chunk bundles per lazy-loaded page (code splitting).
- Minified and compressed JavaScript and CSS assets.

### Preview the Production Build Locally

```bash
npm run preview
```

Serves the `dist/` output at `http://localhost:4173` to validate the production build before deploying.

### Backend Build
The backend is pure Node.js and requires no compilation step. The `build` script in `backend/package.json` is a no-op (`echo 'No build step required'`).

---

## 25. Deployment Guide

### Frontend — Vercel

1. Push your code to GitHub/GitLab/Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Vite. Set the **Root Directory** to `/` (project root, not `/src`).
4. Under **Environment Variables**, add `VITE_API_URL` pointing to your Render backend URL.
5. Deploy. The `vercel.json` file configures SPA routing rewrites automatically.

### Backend — Render.com

The `backend/render.yaml` file fully automates the Render deployment configuration:

1. Push your code to GitHub.
2. In Render, go to **New → Web Service** and connect your repository.
3. Render will detect `render.yaml` and configure the service automatically.
4. Go to the service's **Environment** tab and manually add the secret variables:
   - `MONGODB_URI` (your Atlas connection string)
   - `JWT_SECRET` (your secret key)
   - `FRONTEND_URL` (your Vercel deployment URL, e.g., `https://startup-crm-lite-omega.vercel.app`)
5. Deploy. The service will start on port `10000`.

> **Important**: After deploying the backend, update `VITE_API_URL` in your Vercel environment settings to the Render service URL and redeploy the frontend.

### Post-Deployment Verification

1. Visit `https://your-backend.onrender.com/api/health` — should return `{ "status": "OK" }`.
2. Visit `https://your-frontend.vercel.app` — should display the login screen.
3. Register a new account and verify you can create leads.

---

## 26. Security Considerations

### Implemented Measures

| Layer | Measure | Details |
|---|---|---|
| **Network** | HTTPS everywhere | Vercel and Render provide free TLS certificates |
| **HTTP Headers** | Helmet | Sets `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, `Content-Security-Policy`, etc. |
| **CORS** | Allowlist-based origin validation | Pattern-matches against known Vercel domains and `FRONTEND_URL`; rejects all others |
| **Rate Limiting** | `express-rate-limit` | General: 500 requests / 15 min; Auth: 100 attempts / 15 min |
| **Input Validation** | `express-validator` | Validates and sanitizes all request body fields before they reach controllers |
| **NoSQL Injection** | Custom sanitizer middleware | Strips any key beginning with `$` or containing `.` from request bodies |
| **Password Security** | bcryptjs with salt rounds = 10 | Industry-standard adaptive hashing; never stored in plaintext |
| **JWT Security** | `jsonwebtoken` with secret | Tokens signed with HMAC SHA-256; `JWT_SECRET` validated at startup |
| **Data Isolation** | Owner-scoped queries | Every database query includes `owner: req.user._id` to prevent cross-user data access |
| **Payload Limiting** | Express body parser limit | 10kb maximum request body size prevents memory exhaustion attacks |
| **Proxy Trust** | `app.set('trust proxy', 1)` | Ensures rate limiter reads real client IPs from `X-Forwarded-For` on Render |

### Known Security Trade-offs

- **JWT in localStorage**: The JWT is stored in `localStorage`, which is accessible to JavaScript and therefore vulnerable to XSS attacks. A more secure approach stores tokens in `httpOnly` cookies. This is an accepted trade-off for simplicity in the current version.
- **No refresh tokens**: JWTs have a fixed 7-day expiry. There is no token refresh mechanism, meaning users must re-login after expiry.

---

## 27. Performance Optimizations

| Optimization | Implementation |
|---|---|
| **Code Splitting** | All page components use `React.lazy()`, creating separate JS chunks downloaded on demand |
| **Database Indexes** | Five compound indexes on the `leads` collection covering all major query patterns |
| **Aggregation Pipelines** | `getLeadStats` uses a single `$facet` aggregation to compute all dashboard stats in one database round-trip |
| **Request Timeout** | Axios client enforces a 10-second timeout to prevent hanging requests from degrading UX |
| **Toast Deduplication** | Network error toasts use a fixed `id` to prevent duplicate notifications on rapid retries |
| **Stable DNS** | Backend overrides DNS resolvers to `8.8.8.8` / `1.1.1.1` to ensure reliable Atlas cluster connections on Render |
| **Vite Production Build** | Tree-shaking, dead code elimination, CSS purging, and asset minification |
| **Promise.all()** | `getLeads` fetches leads and their count in parallel using `Promise.all()` |

---

## 28. Coding Standards & Conventions

### JavaScript
- **Module system**: ES Modules (`import`/`export`) throughout both frontend and backend.
- **Async/Await**: All asynchronous code uses `async/await` with `try/catch`. Raw `.then()/.catch()` chains are avoided.
- **No TypeScript** (current version): The codebase is plain JavaScript with JSDoc annotations for type context.

### React
- **Functional components only**: No class-based components.
- **Hooks**: Custom hooks are prefixed with `use` (e.g., `useAnalytics`, `useLocalStorage`).
- **Context**: Used for global cross-cutting state only. Component-local state uses `useState`.
- **`useCallback`**: Applied to all context actions to prevent unnecessary re-renders from context consumers.

### API Responses
All API responses follow a consistent shape:

- **Success**: `{ success: true, data/lead/leads/stats, count?, pagination? }`
- **Error**: `{ success: false, message: string, errors?: object }`

### File Naming
- React components: `PascalCase.jsx`
- Utility files, services, hooks: `camelCase.js`
- Backend files: `camelCase.js`

### ESLint
The project uses ESLint with the `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` plugins configured in `eslint.config.js`. Run linting with `npm run lint`.

---

## 29. Contribution Guidelines

We welcome contributions! Please follow these steps:

1. **Fork** the repository and create a new feature branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Follow coding standards** described in the [Coding Standards](#28-coding-standards--conventions) section.

3. **Test your changes** manually by running both frontend and backend locally.

4. **Lint your code** before committing:
   ```bash
   npm run lint
   ```

5. **Write clear commit messages** in the imperative mood: `Add CSV export date range filter`, `Fix 401 redirect loop on login page`.

6. **Submit a Pull Request** against the `main` branch with:
   - A clear title describing the change.
   - A description of what was changed and why.
   - Any relevant screenshots for UI changes.

### Reporting Issues
Please include:
- Steps to reproduce.
- Expected behavior vs. actual behavior.
- Browser version (for frontend issues) or Node.js version (for backend issues).
- Relevant console error output.

---

## 30. Known Limitations

| Limitation | Description | Workaround |
|---|---|---|
| **No team/shared pipeline** | Each user account has a fully isolated lead database. There is no way to share leads between users. | Use a single shared login for team scenarios (not recommended for production). |
| **JWT stored in localStorage** | Susceptible to XSS attacks in theory. | Ensure no third-party scripts run in the app; migrate to httpOnly cookies for high-security deployments. |
| **No token refresh** | Sessions expire after 7 days and cannot be silently refreshed. | Users must re-login after token expiry. |
| **Role enforcement incomplete** | The `admin` role exists in the schema but no admin-specific routes are currently protected. | Manual database update of the `role` field for privileged users. |
| **No email notifications** | No automated follow-up reminders or pipeline change notifications. | Planned for a future release (see Roadmap). |
| **No deal value (revenue)** | The Lead model does not include a monetary deal value field. The `exportHelpers.js` references a `value` field but it is not in the schema. | Add a `value: Number` field to the Lead schema as a community contribution. |
| **Free-tier cold starts** | The Render.com free tier spins down after 15 minutes of inactivity. First requests after inactivity may take 30–60 seconds. | Upgrade to a paid Render tier or use a cron-based health ping service. |
| **No automated tests** | The test scripts in both `package.json` files are no-ops. | All testing is currently manual. |

---

## 31. Future Roadmap

| Priority | Feature | Description |
|---|---|---|
| 🔴 High | **Automated Testing** | Jest + React Testing Library for frontend; Jest + Supertest for backend API |
| 🔴 High | **Deal Value Field** | Add `value: Number` to Lead schema and display in table/analytics |
| 🔴 High | **httpOnly Cookie Auth** | Migrate JWT storage from localStorage to httpOnly cookies for improved XSS security |
| 🟡 Medium | **Email Notifications** | Nodemailer or SendGrid integration for follow-up reminders and pipeline change alerts |
| 🟡 Medium | **Team / Multi-user Sharing** | Organization-level data model allowing team members to share a single lead pipeline |
| 🟡 Medium | **Token Refresh** | Silent JWT refresh mechanism using a refresh token to prevent mid-session logout |
| 🟡 Medium | **Admin Panel** | Role-enforced admin routes for user management and system-wide statistics |
| 🟢 Low | **Lead Tags / Custom Fields** | Flexible metadata system for custom lead categorization |
| 🟢 Low | **Activity Log** | Chronological audit trail of all actions taken on a lead |
| 🟢 Low | **Kanban Board View** | Drag-and-drop pipeline view as an alternative to the table/card views |
| 🟢 Low | **Zapier / Webhook Integration** | Outbound webhooks on lead creation or status change |
| 🟢 Low | **TypeScript Migration** | Full type-safety for both frontend and backend codebases |

---

## 32. Frequently Asked Questions

**Q: Can I use this for a real business?**
A: Yes. The application is production-ready for small teams. Be aware of the [Known Limitations](#30-known-limitations), particularly around team sharing and JWT storage security.

**Q: How do I reset a user's password?**
A: Users can change their own password via the profile settings. There is no admin password reset interface yet. To reset manually, update the `password` field directly in MongoDB Atlas (the `User` model's `pre('save')` hook will hash it automatically if you trigger a save).

**Q: Why does the backend take a long time to respond the first time?**
A: If deployed on Render's free tier, the service spins down after 15 minutes of inactivity and needs to cold-start on the next request. This can take 30–60 seconds. Upgrading to a paid Render plan eliminates this.

**Q: Can I self-host this without MongoDB Atlas?**
A: Yes. Any MongoDB instance works. Set the `MONGODB_URI` to point to your local or self-hosted MongoDB instance's connection string.

**Q: How do I add a new lead field (e.g., deal value)?**
A: Three changes are required: (1) Add the field to `backend/models/Lead.js`. (2) Update the validation rules in `backend/routes/leadRoutes.js`. (3) Add the field to the `LeadForm.jsx` component in the frontend and update `exportHelpers.js` if it should be exportable.

**Q: The analytics page shows no data. What's wrong?**
A: The analytics page aggregates your lead data. If you have no leads, all charts will be empty or show zero states. Create some leads first and revisit.

---

## 33. Troubleshooting Guide

### Backend Won't Start

**Symptom**: Server exits immediately with a fatal error.

**Cause**: Missing required environment variables. The startup check explicitly halts if `MONGODB_URI` or `JWT_SECRET` are absent.

**Fix**: Ensure `backend/.env` exists and contains both variables. Run `cat backend/.env` to verify.

---

### CORS Error in Browser

**Symptom**: `Access to XMLHttpRequest at '...' from origin '...' has been blocked by CORS policy`.

**Cause**: The frontend origin is not in the backend's allowed list.

**Fix**: Set `FRONTEND_URL` in `backend/.env` to your exact frontend URL (including `https://`). Restart the backend after changing `.env`.

---

### MongoDB Connection Failure

**Symptom**: `MongoNetworkError: connection refused` or similar.

**Cause**: Either the `MONGODB_URI` is incorrect, or your IP address is not whitelisted in MongoDB Atlas.

**Fix**:
1. Verify the `MONGODB_URI` connection string in Atlas under **Database → Connect**.
2. In Atlas, go to **Network Access** and add your current IP address (or `0.0.0.0/0` for development).

---

### 401 Unauthorized on All API Requests

**Symptom**: Every API call returns 401 immediately after login.

**Cause**: The JWT stored in localStorage may be expired, malformed, or the `JWT_SECRET` was changed on the backend.

**Fix**: Open browser DevTools → Application → Local Storage → delete `crm-token`. Refresh and log in again.

---

### Vite Dev Server Not Proxying API Calls

**Symptom**: API calls to `/api/*` return 404 in development.

**Cause**: The backend server is not running on port 5000.

**Fix**: Start both servers using `npm run dev:full`, or start the backend separately with `npm run backend`.

---

### Render Cold Start Timeouts

**Symptom**: First API call after a period of inactivity times out (frontend shows "Cannot connect to server").

**Cause**: Render free-tier services sleep after 15 minutes of inactivity.

**Fix**: Wait 30–60 seconds and retry. Consider using a free uptime monitoring service (e.g., UptimeRobot) to ping the health endpoint every 5 minutes and keep the service warm.

---

## 34. Changelog

### v1.0.0 — Initial Release *(July 2026)*

- Full-stack MERN CRM application with React 19 + Vite 8 frontend.
- JWT-based authentication with bcrypt password hashing.
- Complete Lead CRUD with six pipeline stages and six source types.
- MongoDB aggregation-based dashboard statistics.
- 14-component analytics page with Recharts visualizations.
- CSV export with configurable field selection and date/status filtering.
- Dark/light mode with localStorage persistence.
- Vercel frontend + Render backend deployment configuration.
- Server-side rate limiting, Helmet security headers, and MongoDB injection sanitization.
- Graceful shutdown handling for SIGINT and SIGTERM.

---

## 35. License

This project is licensed under the **ISC License**.

```
ISC License

Copyright (c) 2026 Startup CRM Lite Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

---

## 36. Credits & Acknowledgements

| Resource | Usage |
|---|---|
| [React](https://react.dev/) | UI library |
| [Vite](https://vite.dev/) | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | Styling framework |
| [Recharts](https://recharts.org/) | Analytics charting components |
| [Lucide React](https://lucide.dev/) | Icon library |
| [Express.js](https://expressjs.com/) | Backend web framework |
| [Mongoose](https://mongoosejs.com/) | MongoDB ODM |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Cloud database |
| [Vercel](https://vercel.com/) | Frontend hosting platform |
| [Render](https://render.com/) | Backend hosting platform |
| [Helmet](https://helmetjs.github.io/) | HTTP security headers |
| [react-hot-toast](https://react-hot-toast.com/) | Toast notifications |
| [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) | JWT implementation |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | Password hashing |
| [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit) | API rate limiting |
| [express-validator](https://express-validator.github.io/) | Request validation |

---

## 37. Contact Information

| Channel | Details |
|---|---|
| **GitHub Issues** | [Report bugs and request features](https://github.com/your-org/startup-crm-lite/issues) |
| **Pull Requests** | [Contribute code](https://github.com/your-org/startup-crm-lite/pulls) |
| **Live Application** | [startup-crm-lite-omega.vercel.app](https://startup-crm-lite-omega.vercel.app) |
| **Backend API Health** | [startup-crm-lite-77xp.onrender.com/api/health](https://startup-crm-lite-77xp.onrender.com/api/health) |

---

<div align="center">

**Built with ❤️ for founders who ship.**

*Startup CRM Lite — Simple pipeline. Real results.*

</div>
