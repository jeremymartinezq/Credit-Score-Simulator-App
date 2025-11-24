# System Architecture - Smart Credit Score Simulator

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                    http://localhost:5173                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Components Layer                                       │ │
│  │  • Login/Register  • Dashboard  • History              │ │
│  │  • CreditScoreGauge  • Charts  • Sliders              │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  State Management (Zustand)                            │ │
│  │  • useAuthStore  • useSimulationStore                  │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  API Service Layer (Axios)                             │ │
│  │  • JWT Token Management  • HTTP Interceptors           │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ REST API + JWT
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   FASTAPI BACKEND (Python)                   │
│                    http://localhost:8000                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  API Routers                                            │ │
│  │  • /api/auth/*  • /api/simulate  • /api/profile       │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Business Logic                                         │ │
│  │  • Credit Simulation Engine (credit_model.py)          │ │
│  │  • JWT Authentication & Validation                     │ │
│  │  • Password Hashing (bcrypt)                           │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Data Access Layer                                      │ │
│  │  • SQLAlchemy ORM  • Pydantic Schemas                  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ SQL Queries
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   POSTGRESQL DATABASE                        │
│                    localhost:5432                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Tables                                                 │ │
│  │  • users (id, email, password_hash, created_at)        │ │
│  │  • simulations (id, user_id, parameters, results)      │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow - Run Simulation

```
1. USER ACTION
   └─> User adjusts sliders and clicks "Run Simulation"

2. FRONTEND STATE UPDATE
   └─> Zustand store captures all parameters
   └─> setIsSimulating(true)

3. API REQUEST
   └─> Axios POST to /api/simulate
   └─> JWT token attached in Authorization header
   └─> Body: { current_score, utilization, payment_history, ... }

4. BACKEND PROCESSING
   └─> FastAPI receives request
   └─> JWT token validated → get current user
   └─> Pydantic validates input parameters
   └─> Credit engine calculates:
       • Final score (weighted algorithm)
       • Score change (difference)
       • 12-month timeline (projection)
       • Insights (AI-style feedback)

5. DATABASE PERSISTENCE
   └─> SQLAlchemy creates Simulation record
   └─> Links to user_id
   └─> Stores parameters + results as JSON
   └─> Returns saved record with ID

6. RESPONSE TO FRONTEND
   └─> JSON response with simulation results
   └─> Status 201 Created

7. FRONTEND UPDATE
   └─> Store updates with result
   └─> Charts re-render with new data
   └─> Insights panel displays feedback
   └─> History refreshed
   └─> setIsSimulating(false)

8. USER VIEWS RESULTS
   └─> Credit score gauge animates to new score
   └─> Projection chart shows 12-month timeline
   └─> Insights explain the changes
```

## 🔐 Authentication Flow

```
REGISTRATION
─────────────
User Form → Frontend Validation → POST /api/auth/register
→ Backend: Hash password (bcrypt) → Save to DB → Generate JWT
→ Response: { access_token, token_type: "bearer" }
→ Store token in localStorage → Redirect to Dashboard

LOGIN
─────
User Form → POST /api/auth/login
→ Backend: Verify email exists → Compare password hash
→ Generate JWT → Response: { access_token }
→ Store token → Redirect to Dashboard

PROTECTED ROUTES
────────────────
Request → Axios Interceptor adds: Authorization: Bearer {token}
→ Backend: Decode JWT → Extract user email
→ Query user from DB → Attach to request
→ Route handler accesses current_user
```

## 🧮 Credit Scoring Algorithm

```python
# Simplified Architecture View

INPUT PARAMETERS:
├── current_score: 300-850
├── utilization: 0-100%
├── payment_history: 0-100%
├── account_age: 0-300 months
├── inquiries: 0-10
└── actions: [add_card, missed_payment, pay_off_debt]

PROCESSING LAYERS:
├── 1. Action Impact Layer
│   ├── Missed Payment: -60 to -100 points
│   ├── Pay Off Debt: +0 to +50 points
│   └── Add Card: -5 to -15 points
│
├── 2. Factor Weight Layer
│   ├── Payment History (35%): -∞ to +∞
│   ├── Utilization (30%): -∞ to +∞
│   ├── Account Age (15%): 0 to +40
│   ├── Inquiries (10%): -∞ to 0
│   └── Credit Mix (10%): +20 (fixed bonus)
│
├── 3. Score Calculation
│   └── new_score = current_score + Σ(all impacts)
│
├── 4. Bounds Enforcement
│   └── final_score = max(300, min(850, new_score))
│
├── 5. Timeline Projection
│   └── Generate 12 monthly scores based on:
│       ├── Recovery patterns (if negative)
│       ├── Growth patterns (if positive)
│       └── Realistic improvement rate
│
└── 6. Insight Generation
    └── Analyze factors and generate:
        ├── Primary insight (score change explanation)
        ├── Factor-specific tips
        └── Actionable recommendations

OUTPUT:
├── final_score: 300-850
├── score_change: -∞ to +∞
├── timeline: [score_month_0, ..., score_month_11]
└── insights: "AI-generated explanation..."
```

## 📦 Component Hierarchy - Frontend

```
App.jsx
├── Router
    ├── Login (Public Route)
    ├── Register (Public Route)
    └── ProtectedRoute
        ├── Dashboard
        │   ├── Navbar
        │   ├── CreditScoreGauge (Chart.js)
        │   ├── CreditFactors
        │   │   └── 5 Range Sliders
        │   ├── ActionButtons
        │   │   └── 3 Toggle Buttons
        │   ├── ProjectionChart (Chart.js Line)
        │   ├── InsightsPanel
        │   └── SimulationHistory
        │       └── History Cards (Recent 10)
        └── History
            ├── Navbar
            └── Simulation Grid
                └── Simulation Cards (All)
```

## 🗄️ Database Schema

```sql
-- USERS TABLE
users
├── id (UUID, PK)
├── email (VARCHAR, UNIQUE, INDEXED)
├── password_hash (VARCHAR)
└── created_at (TIMESTAMP)

-- SIMULATIONS TABLE
simulations
├── id (UUID, PK)
├── user_id (UUID, FK → users.id, INDEXED)
├── current_score (INTEGER)
├── utilization (FLOAT)
├── payment_history (FLOAT)
├── account_age (INTEGER)
├── inquiries (INTEGER)
├── add_card (BOOLEAN)
├── missed_payment (BOOLEAN)
├── pay_off_debt (BOOLEAN)
├── result_score (INTEGER)
├── score_change (INTEGER)
├── projected_timeline (JSON)
├── insights (TEXT)
└── created_at (TIMESTAMP)

RELATIONSHIPS:
users.id ←──(1:N)──→ simulations.user_id
```

## 🔌 API Endpoints Architecture

```
/api/auth/*
├── POST /register
│   └── Input: { email, password }
│   └── Output: { access_token, token_type }
│   └── Creates user + JWT
│
└── POST /login
    └── Input: { email, password }
    └── Output: { access_token, token_type }
    └── Validates credentials + JWT

/api/profile
└── GET /
    └── Headers: Authorization: Bearer {token}
    └── Output: { id, email, created_at }
    └── Returns current user info

/api/simulate
└── POST /
    └── Headers: Authorization: Bearer {token}
    └── Input: { current_score, utilization, ... }
    └── Output: Full simulation record
    └── Runs simulation + saves to DB

/api/simulations
├── GET /
│   └── Headers: Authorization: Bearer {token}
│   └── Query: ?limit=20&offset=0
│   └── Output: { simulations: [...], total: N }
│   └── Returns user's simulation history
│
└── GET /{id}
    └── Headers: Authorization: Bearer {token}
    └── Output: Single simulation record
    └── Returns specific simulation
```

## 🐳 Docker Architecture

```
docker-compose.yml
├── Service: postgres
│   ├── Image: postgres:15-alpine
│   ├── Port: 5432:5432
│   ├── Volume: postgres_data:/var/lib/postgresql/data
│   └── Healthcheck: pg_isready
│
├── Service: backend
│   ├── Build: ./backend/Dockerfile
│   ├── Port: 8000:8000
│   ├── Depends: postgres (healthy)
│   ├── Command: alembic upgrade head && uvicorn main:app
│   └── Volume: ./backend:/app (hot-reload)
│
└── Service: frontend
    ├── Build: ./frontend/Dockerfile
    ├── Port: 5173:5173
    ├── Depends: backend
    ├── Command: npm run dev -- --host 0.0.0.0
    └── Volume: ./frontend:/app (hot-reload)
```

## 🔒 Security Architecture

```
LAYERS OF SECURITY:

1. TRANSPORT LAYER
   └── HTTPS in production
   └── CORS protection (specific origins)

2. AUTHENTICATION LAYER
   └── JWT with expiration (30 min default)
   └── Secure token storage (localStorage)
   └── Automatic token refresh on requests

3. PASSWORD SECURITY
   └── bcrypt hashing (cost factor: 12)
   └── No plain-text storage
   └── Salted hashes

4. INPUT VALIDATION
   └── Pydantic schemas (backend)
   └── Type checking (frontend)
   └── Range validation (300-850 scores, etc.)

5. SQL INJECTION PREVENTION
   └── SQLAlchemy ORM (no raw queries)
   └── Parameterized queries
   └── Input sanitization

6. API PROTECTION
   └── Protected routes require JWT
   └── User-scoped data queries
   └── Rate limiting (can be added)

7. ERROR HANDLING
   └── Generic error messages (no info leakage)
   └── Logging for debugging
   └── Try-catch blocks
```

## 📊 Performance Characteristics

```
RESPONSE TIMES (Typical):
├── Database Queries: < 10ms
├── Credit Calculation: < 5ms
├── API Response: < 50ms
└── Frontend Render: < 100ms

SCALABILITY:
├── Stateless backend (horizontal scaling)
├── Database indexing on user_id, email
├── JSON storage for flexible schema
└── Docker for easy deployment

OPTIMIZATION:
├── Vite for fast frontend builds
├── SQLAlchemy connection pooling
├── Zustand for minimal re-renders
└── Chart.js for performant visualizations
```

## 🚀 Deployment Architecture

```
PRODUCTION SETUP:

Frontend (Vercel/Netlify)
├── Build: npm run build
├── Output: dist/ (static files)
└── Environment: VITE_API_URL=https://api.domain.com

Backend (Render/Railway/AWS)
├── Container: Docker image
├── Command: uvicorn main:app --host 0.0.0.0 --port $PORT
├── Environment: DATABASE_URL, SECRET_KEY
└── Auto-scaling: Based on load

Database (Neon/Supabase/RDS)
├── Type: Managed PostgreSQL
├── Backups: Automatic daily
└── Connection: SSL required
```

---

This architecture provides:
- ✅ Separation of concerns
- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ Developer experience

