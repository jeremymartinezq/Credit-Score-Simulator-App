# Architecture Diagrams - Text Format for Visual Creation

**Project:** Smart Credit Score Simulator  
**Purpose:** Reference for creating visual diagrams

---

## Diagram 1: High-Level System Architecture

**Recommended Tool:** draw.io, Lucidchart, or Figma

```
┌─────────────────────────────────────────────────────────────┐
│                    USER'S WEB BROWSER                        │
│                  http://localhost:5173                       │
│                                                              │
│  [Chrome] [Firefox] [Safari] [Edge]                         │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ HTTP/HTTPS
                          │ REST API + JWT Token
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              REACT FRONTEND APPLICATION                      │
│                    (Port 5173)                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  User Interface Layer                                  │  │
│  │  • Dashboard Page                                      │  │
│  │  • History Page                                        │  │
│  │  • Login/Register Pages                                │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Component Layer                                       │  │
│  │  • CreditScoreGauge (Chart.js)                        │  │
│  │  • ProjectionChart (Chart.js)                         │  │
│  │  • CreditFactors (Sliders)                            │  │
│  │  • ActionButtons (Toggles)                            │  │
│  │  • InsightsPanel                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  State Management (Zustand)                            │  │
│  │  • useAuthStore (authentication)                       │  │
│  │  • useSimulationStore (simulation data)               │  │
│  │  • useAchievementsStore (gamification)                │  │
│  │  • useGoalsStore (goal tracking)                       │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  API Service Layer (Axios)                             │  │
│  │  • HTTP Client                                         │  │
│  │  • JWT Token Management                                │  │
│  │  • Request/Response Interceptors                       │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ REST API Calls
                          │ Authorization: Bearer {JWT}
                          ▼
┌─────────────────────────────────────────────────────────────┐
│             FASTAPI BACKEND APPLICATION                      │
│                    (Port 8000)                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  API Router Layer                                      │  │
│  │  • /api/auth/* (register, login)                      │  │
│  │  • /api/simulate (run simulation)                     │  │
│  │  • /api/simulations (get history)                     │  │
│  │  • /api/profile (user profile)                        │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Authentication & Authorization                        │  │
│  │  • JWT Token Validation                                │  │
│  │  • Password Hashing (bcrypt)                          │  │
│  │  • User Identity Extraction                            │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Business Logic Layer                                  │  │
│  │  • Credit Simulation Engine (credit_model.py)         │  │
│  │  • Score Calculation Algorithm                         │  │
│  │  • Timeline Projection Generator                       │  │
│  │  • Insights Generation Engine                          │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Data Access Layer                                     │  │
│  │  • SQLAlchemy ORM                                      │  │
│  │  • Pydantic Schemas (validation)                      │  │
│  │  • Database Models (User, Simulation)                 │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ SQL Queries
                          │ SELECT, INSERT, UPDATE
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              POSTGRESQL DATABASE                             │
│                    (Port 5432)                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  users Table                                           │  │
│  │  • id (UUID, Primary Key)                             │  │
│  │  • email (VARCHAR, UNIQUE)                            │  │
│  │  • password_hash (VARCHAR)                            │  │
│  │  • created_at (TIMESTAMP)                             │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  simulations Table                                     │  │
│  │  • id (UUID, Primary Key)                             │  │
│  │  • user_id (UUID, Foreign Key → users.id)            │  │
│  │  • current_score, utilization, payment_history, etc.  │  │
│  │  • result_score, score_change                         │  │
│  │  • projected_timeline (JSON)                          │  │
│  │  • insights (TEXT)                                     │  │
│  │  • created_at (TIMESTAMP)                             │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Visual Elements to Include:**
- 📱 Browser icon for user layer
- ⚛️ React logo for frontend
- 🐍 Python/FastAPI logo for backend
- 🐘 PostgreSQL elephant logo for database
- ➡️ Arrows showing data flow direction
- 🔒 Lock icons on JWT-protected connections
- Color coding: Blue (frontend), Green (backend), Purple (database)

---

## Diagram 2: Data Flow - Run Simulation

**Step-by-Step Process Diagram**

```
┌──────────────────────────────────────────────────────────────┐
│ 1. USER ACTION                                                │
│    User adjusts credit factor sliders and clicks             │
│    "Run Simulation" button                                    │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 2. FRONTEND STATE CAPTURE (Zustand)                          │
│    useSimulationStore captures:                               │
│    • currentScore: 700                                        │
│    • utilization: 80                                          │
│    • paymentHistory: 85                                       │
│    • accountAge: 60 months                                    │
│    • inquiries: 5                                             │
│    • missedPayment: true                                      │
│    • setIsSimulating(true) → Show loading state              │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 3. API REQUEST (Axios)                                        │
│    POST http://localhost:8000/api/simulate                    │
│    Headers: {                                                 │
│      Authorization: "Bearer eyJhbGciOiJIUzI1NiIs..."         │
│    }                                                          │
│    Body: {                                                    │
│      current_score: 700,                                      │
│      utilization: 80,                                         │
│      payment_history: 85,                                     │
│      account_age: 60,                                         │
│      inquiries: 5,                                            │
│      missed_payment: true,                                    │
│      add_card: false,                                         │
│      pay_off_debt: false                                      │
│    }                                                          │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 4. BACKEND RECEIVES REQUEST (FastAPI)                        │
│    • Validate JWT token → Extract user email                 │
│    • Query database for user record → Get user_id            │
│    • Validate request body with Pydantic schema              │
│    • Check parameter ranges (300-850, 0-100%, etc.)          │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 5. CREDIT SIMULATION ENGINE (credit_model.py)                │
│                                                               │
│    A. Apply Action Impacts:                                   │
│       • Missed Payment: -75 points                            │
│                                                               │
│    B. Calculate Factor Impacts:                               │
│       • Payment History (35%): -10.5 points                   │
│       • Utilization (30%): -37.5 points                       │
│       • Account Age (15%): +12 points                         │
│       • Inquiries (10%): -25 points                           │
│       • Credit Mix (10%): +20 points                          │
│                                                               │
│    C. Sum All Impacts:                                        │
│       700 - 75 - 10.5 - 37.5 + 12 - 25 + 20 = 584           │
│                                                               │
│    D. Enforce Bounds:                                         │
│       final_score = max(300, min(850, 584)) = 584           │
│                                                               │
│    E. Generate 12-Month Timeline:                             │
│       [584, 595, 606, 617, 628, 639, 650, 661, 672, 683,    │
│        694, 705]  (Recovery pattern)                          │
│                                                               │
│    F. Create Personalized Insights:                           │
│       "⚠️ Missing a payment caused a 116-point drop.         │
│        It may take 12-24 months to fully recover..."         │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 6. DATABASE PERSISTENCE (PostgreSQL)                         │
│    SQLAlchemy creates new Simulation record:                  │
│    INSERT INTO simulations (                                  │
│      id, user_id, current_score, utilization,                │
│      payment_history, account_age, inquiries,                 │
│      missed_payment, add_card, pay_off_debt,                 │
│      result_score, score_change, projected_timeline,          │
│      insights, created_at                                     │
│    ) VALUES (                                                 │
│      'uuid-here', 'user-uuid', 700, 80, 85, 60, 5,          │
│      true, false, false, 584, -116,                          │
│      '[584, 595, ...]', 'AI insights...', NOW()             │
│    )                                                          │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 7. API RESPONSE (JSON)                                        │
│    Status: 201 Created                                        │
│    Body: {                                                    │
│      "id": "sim-uuid",                                        │
│      "current_score": 700,                                    │
│      "result_score": 584,                                     │
│      "score_change": -116,                                    │
│      "projected_timeline": [584, 595, 606, ...],             │
│      "insights": "⚠️ Missing a payment...",                  │
│      "created_at": "2025-11-26T10:30:00Z"                    │
│    }                                                          │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 8. FRONTEND STATE UPDATE (Zustand)                           │
│    • setResult(response.data)                                 │
│    • setIsSimulating(false)                                   │
│    • addToHistory(response.data)                              │
│    • Trigger component re-renders                             │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 9. UI UPDATES (React Components)                             │
│    • CreditScoreGauge: Animates from 700 → 584              │
│      - Color changes to yellow (Fair rating)                  │
│    • ProjectionChart: Displays 12-month recovery curve       │
│      - Line chart with gradient fill                          │
│    • InsightsPanel: Shows AI-generated insights              │
│      - Red warning box with recovery timeline                 │
│    • SimulationHistory: Adds new card at top                 │
│      - Shows all parameters and results                       │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ 10. USER VIEWS RESULTS                                        │
│     User sees:                                                │
│     • Credit score dropped dramatically (700 → 584)          │
│     • Visual gauge shows "Fair" rating                        │
│     • Chart projects gradual recovery over 12 months         │
│     • Insights explain why and how to recover                │
│     • New simulation appears in history                       │
│                                                               │
│     User learns: Missing payments has severe, long-term      │
│                  consequences for credit scores               │
└──────────────────────────────────────────────────────────────┘
```

**Visual Elements:**
- Number each step (1-10)
- Use different colors for different layers (UI, API, Logic, DB)
- Show data examples at each step
- Include timing estimates (e.g., "< 100ms")
- Add error handling paths (optional branch)

---

## Diagram 3: Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    REGISTRATION FLOW                         │
└─────────────────────────────────────────────────────────────┘

USER FILLS FORM                    FRONTEND VALIDATES
  email: user@example.com    →    • Email format ✓
  password: secret123               • Password length ≥ 6 ✓
  confirm: secret123                • Passwords match ✓
                                    
                ↓
                
POST /api/auth/register
Headers: { Content-Type: application/json }
Body: { email: "user@example.com", password: "secret123" }

                ↓
                
BACKEND PROCESSING (auth.py)
  1. Check if email already exists
     - Query: SELECT * FROM users WHERE email = 'user@example.com'
     - If exists: Return 400 Bad Request
     
  2. Hash password with bcrypt
     - password_hash = bcrypt.hash("secret123")
     - Result: "$2b$12$abcd1234..." (60 chars)
     
  3. Create user record
     - INSERT INTO users (id, email, password_hash, created_at)
     - VALUES (uuid, 'user@example.com', hash, NOW())
     
  4. Generate JWT token
     - Payload: { "sub": "user@example.com", "exp": 30min }
     - Secret: SECRET_KEY from environment
     - Algorithm: HS256
     - Token: "eyJhbGciOiJIUzI1NiIs..."
     
  5. Return response
     - Status: 201 Created
     - Body: { access_token: "eyJ...", token_type: "bearer" }

                ↓
                
FRONTEND STORES TOKEN
  - localStorage.setItem('token', response.access_token)
  - useAuthStore.setToken(response.access_token)
  - useAuthStore.setIsAuthenticated(true)
  - Navigate to '/dashboard'

┌─────────────────────────────────────────────────────────────┐
│                       LOGIN FLOW                             │
└─────────────────────────────────────────────────────────────┘

USER SUBMITS CREDENTIALS
  email: user@example.com
  password: secret123
  
                ↓
                
POST /api/auth/login
Body: { email: "user@example.com", password: "secret123" }

                ↓
                
BACKEND VERIFICATION (auth.py)
  1. Query user by email
     - SELECT * FROM users WHERE email = 'user@example.com'
     - If not found: Return 401 Unauthorized
     
  2. Verify password
     - bcrypt.verify("secret123", stored_password_hash)
     - If incorrect: Return 401 Unauthorized
     
  3. Generate JWT token (same as registration)
     - access_token = create_jwt({"sub": email})
     
  4. Return token
     - Status: 200 OK
     - Body: { access_token: "eyJ...", token_type: "bearer" }

                ↓
                
FRONTEND STORES & REDIRECTS
  - Store token in localStorage
  - Update auth state
  - Navigate to '/dashboard'

┌─────────────────────────────────────────────────────────────┐
│                   PROTECTED ROUTE ACCESS                     │
└─────────────────────────────────────────────────────────────┘

USER NAVIGATES TO /dashboard
                ↓
FRONTEND CHECKS AUTH
  - const { isAuthenticated } = useAuthStore()
  - if (!isAuthenticated) → Redirect to /login
  - if (isAuthenticated) → Render Dashboard
  
USER MAKES API REQUEST
                ↓
AXIOS INTERCEPTOR ADDS TOKEN
  - config.headers.Authorization = `Bearer ${token}`
  
                ↓
                
BACKEND VALIDATES JWT (middleware)
  1. Extract token from Authorization header
  2. Decode and verify with SECRET_KEY
  3. Check expiration time
  4. Extract user email from payload
  5. Query user from database
  6. Attach user to request context
  
If valid → Process request
If invalid → Return 401 Unauthorized → Frontend redirects to login
```

**Visual Elements:**
- Flow arrows (→, ↓)
- Decision diamonds for conditionals
- Different colors for success/error paths
- Lock icons for secure operations
- Database icons for queries
- Token visualization

---

## Diagram 4: Database Schema (ERD)

```
┌─────────────────────────────────────────┐
│              users                       │
├─────────────────────────────────────────┤
│ 🔑 id              UUID    PRIMARY KEY   │
│ 📧 email           VARCHAR UNIQUE        │
│ 🔒 password_hash   VARCHAR NOT NULL      │
│ 📅 created_at      TIMESTAMP DEFAULT NOW │
└─────────────────────────────────────────┘
                    │
                    │ 1
                    │
                    │ has many
                    │
                    │ N
                    ▼
┌─────────────────────────────────────────┐
│           simulations                    │
├─────────────────────────────────────────┤
│ 🔑 id                  UUID PRIMARY KEY  │
│ 🔗 user_id             UUID FOREIGN KEY  │
│                        → users(id)       │
│                                          │
│ INPUT PARAMETERS:                        │
│ 📊 current_score       INTEGER           │
│ 💳 utilization         FLOAT             │
│ 💵 payment_history     FLOAT             │
│ ⏱️ account_age         INTEGER           │
│ 🔍 inquiries           INTEGER           │
│ ➕ add_card            BOOLEAN           │
│ ⚠️ missed_payment      BOOLEAN           │
│ 💰 pay_off_debt        BOOLEAN           │
│                                          │
│ RESULTS:                                 │
│ 🎯 result_score        INTEGER           │
│ 📈 score_change        INTEGER           │
│ 📅 projected_timeline  JSON              │
│    [584, 595, 606, ...]                 │
│ 💡 insights            TEXT              │
│ 📆 created_at          TIMESTAMP         │
└─────────────────────────────────────────┘

RELATIONSHIP:
One user can have many simulations
Each simulation belongs to one user

INDEXES:
• users.email (UNIQUE) → Fast login lookups
• simulations.user_id → Fast history queries
• simulations.created_at → Sorted history

EXAMPLE DATA:

users table:
┌──────────┬─────────────────────┬─────────────────┬────────────┐
│ id       │ email               │ password_hash   │ created_at │
├──────────┼─────────────────────┼─────────────────┼────────────┤
│ uuid-123 │ john@example.com    │ $2b$12$abc... │ 2025-11-20 │
│ uuid-456 │ jane@example.com    │ $2b$12$def... │ 2025-11-21 │
└──────────┴─────────────────────┴─────────────────┴────────────┘

simulations table:
┌──────────┬──────────┬──────────┬───────────┬────────────────┐
│ id       │ user_id  │ current  │ result    │ score_change   │
│          │          │ _score   │ _score    │                │
├──────────┼──────────┼──────────┼───────────┼────────────────┤
│ sim-001  │ uuid-123 │ 700      │ 584       │ -116           │
│ sim-002  │ uuid-123 │ 700      │ 742       │ +42            │
│ sim-003  │ uuid-456 │ 650      │ 625       │ -25            │
└──────────┴──────────┴──────────┴───────────┴────────────────┘
```

---

## Diagram 5: Component Hierarchy (Frontend)

```
App.jsx
├── React Router (BrowserRouter)
    ├── Route: "/" → Redirect to /login or /dashboard
    ├── Route: "/login" → Login.jsx
    ├── Route: "/register" → Register.jsx
    └── ProtectedRoute (requires authentication)
        ├── Route: "/dashboard" → Dashboard.jsx
        │   ├── Navbar
        │   │   ├── Logo
        │   │   ├── Navigation Links
        │   │   └── Logout Button
        │   │
        │   ├── Dashboard Content (Grid Layout)
        │   │   ├── LEFT COLUMN
        │   │   │   ├── CreditFactors
        │   │   │   │   ├── Slider: Current Score
        │   │   │   │   ├── Slider: Utilization
        │   │   │   │   ├── Slider: Payment History
        │   │   │   │   ├── Slider: Account Age
        │   │   │   │   └── Slider: Inquiries
        │   │   │   │
        │   │   │   ├── ActionButtons
        │   │   │   │   ├── Toggle: Miss Payment
        │   │   │   │   ├── Toggle: Pay Debt
        │   │   │   │   └── Toggle: Add Card
        │   │   │   │
        │   │   │   ├── Run Simulation Button
        │   │   │   └── Reset Button
        │   │   │
        │   │   ├── CENTER/RIGHT COLUMNS
        │   │   │   ├── CreditScoreGauge (Chart.js)
        │   │   │   │   └── Doughnut Chart
        │   │   │   │
        │   │   │   ├── ProjectionChart (Chart.js)
        │   │   │   │   └── Line Chart (12 months)
        │   │   │   │
        │   │   │   ├── InsightsPanel
        │   │   │   │   ├── Primary Insight
        │   │   │   │   └── Factor-Specific Tips
        │   │   │   │
        │   │   │   ├── ComparisonView (Modal)
        │   │   │   ├── ShareableCard (Modal)
        │   │   │   └── ExportReports (Modal)
        │   │   │
        │   │   └── FULL WIDTH BOTTOM
        │   │       ├── FactorBreakdownChart
        │   │       ├── SimulationHistory
        │   │       │   └── History Cards (last 10)
        │   │       └── Educational Footer
        │   │
        │   ├── ThemeToggle (Dark/Light Mode)
        │   ├── AchievementsPanel
        │   ├── GoalsPanel
        │   ├── GlossaryModal
        │   └── OnboardingTour
        │
        └── Route: "/history" → History.jsx
            ├── Navbar
            └── Full Simulation History
                └── Grid of History Cards (all)

STATE MANAGEMENT (Zustand):
├── useAuthStore
│   ├── token
│   ├── isAuthenticated
│   ├── login()
│   └── logout()
│
├── useSimulationStore
│   ├── currentScore
│   ├── utilization
│   ├── paymentHistory
│   ├── accountAge
│   ├── inquiries
│   ├── missedPayment
│   ├── addCard
│   ├── payOffDebt
│   ├── result
│   ├── history
│   ├── runSimulation()
│   └── resetParameters()
│
├── useAchievementsStore
│   ├── achievements
│   ├── unlockedAchievements
│   └── checkAchievements()
│
└── useGoalsStore
    ├── goals
    ├── addGoal()
    └── updateProgress()
```

---

## Diagram 6: Credit Scoring Algorithm Flow

```
INPUT PARAMETERS
├── current_score: 700
├── utilization: 80%
├── payment_history: 85%
├── account_age: 60 months (5 years)
├── inquiries: 5
└── actions:
    ├── missed_payment: true
    ├── add_card: false
    └── pay_off_debt: false

                ↓

STEP 1: INITIALIZE
├── score = 700.0
├── insights = []
└── weights = {
    payment_history: 0.35,
    utilization: 0.30,
    account_age: 0.15,
    inquiries: 0.10,
    credit_mix: 0.10
}

                ↓

STEP 2: APPLY MAJOR ACTIONS (Immediate Impact)

IF missed_payment == true:
    penalty = 60 + (payment_history / 100 * 40)
    penalty = 60 + (85 / 100 * 40) = 60 + 34 = 94
    score = 700 - 94 = 606
    insights.add("⚠️ Missing a payment dropped your score by 94 points")

IF add_card == true:
    inquiry_penalty = 5 + (inquiries * 2) = 5 + 10 = 15
    score -= 15

IF pay_off_debt == true:
    boost = min(50, (utilization - 30) * 1.5)
    score += boost

                ↓

STEP 3: PAYMENT HISTORY IMPACT (35% weight)

payment_impact = (payment_history - 95) * weights.payment_history * 3
payment_impact = (85 - 95) * 0.35 * 3
payment_impact = -10 * 1.05 = -10.5

score = 606 - 10.5 = 595.5

insights.add("💡 Your payment history is at 85%. Aim for 100%...")

                ↓

STEP 4: CREDIT UTILIZATION IMPACT (30% weight)

IF utilization > 30:
    utilization_impact = -(utilization - 30) * weights.utilization * 2.5
    utilization_impact = -(80 - 30) * 0.30 * 2.5
    utilization_impact = -50 * 0.75 = -37.5
    
    score = 595.5 - 37.5 = 558
    
    potential_gain = (utilization - 30) * 0.75 = 50 * 0.75 = 37.5
    insights.add("📊 Reducing utilization from 80% to 30% could 
                  raise your score by ~38 points")

                ↓

STEP 5: ACCOUNT AGE IMPACT (15% weight)

age_years = 60 / 12 = 5 years

IF age_years < 7:
    age_impact = (age_years / 7) * weights.account_age * 40
    age_impact = (5 / 7) * 0.15 * 40
    age_impact = 0.714 * 6 = 4.3
    
    score = 558 + 4.3 = 562.3
    
    insights.add("⏳ Your 5.0 year credit history will improve over time...")

                ↓

STEP 6: INQUIRIES IMPACT (10% weight)

inquiry_impact = -(inquiries * (5 + inquiries * 0.5)) * weights.inquiries
inquiry_impact = -(5 * (5 + 5 * 0.5)) * 0.10
inquiry_impact = -(5 * 7.5) * 0.10
inquiry_impact = -37.5 * 0.10 = -3.75

score = 562.3 - 3.75 = 558.55

insights.add("🔍 You have 5 hard inquiries. Avoid applying for 
              new credit for 6-12 months...")

                ↓

STEP 7: CREDIT MIX BONUS (10% weight)

credit_mix_bonus = weights.credit_mix * 20
credit_mix_bonus = 0.10 * 20 = 2

score = 558.55 + 2 = 560.55

                ↓

STEP 8: FINALIZE SCORE (Enforce Bounds)

final_score = max(300, min(850, round(560.55)))
final_score = 561

score_change = 561 - 700 = -139

                ↓

STEP 9: GENERATE 12-MONTH PROJECTION

BECAUSE missed_payment == true:
    recovery_rate = abs(-139) / 24 = 5.79 points per month
    
    timeline = [
        561,                           # Month 0 (current)
        561 + 5.79 = 567,             # Month 1
        567 + 5.79 = 573,             # Month 2
        579, 585, 591, 597, 603,      # Months 3-7
        609, 615, 621, 627            # Months 8-11
    ]

                ↓

STEP 10: GENERATE PRIMARY INSIGHT

primary_insight = "⚠️ Missing a payment caused a 139-point drop. 
                   It may take 12-24 months to fully recover with 
                   perfect payment history."

insights.insert(0, primary_insight)

                ↓

OUTPUT RESULTS
├── final_score: 561
├── score_change: -139
├── timeline: [561, 567, 573, 579, 585, 591, 597, 603, 609, 615, 621, 627]
└── insights: "⚠️ Missing a payment... 💡 Your payment history... 
               📊 Reducing utilization... ⏳ Your 5.0 year... 
               🔍 You have 5 hard inquiries..."
```

---

## How to Create Visual Diagrams

### Recommended Tools:

1. **draw.io (diagrams.net)** - FREE
   - Web-based or desktop app
   - Export as PNG, JPG, PDF, SVG
   - Shapes: Rectangles, arrows, icons
   - Templates available

2. **Lucidchart** - FREE tier available
   - Professional diagrams
   - Collaboration features
   - Export options

3. **Figma** - FREE
   - Design tool with diagramming capability
   - Great for UI mockups + architecture
   - Real-time collaboration

4. **Microsoft Visio** - Paid (if available through school)
   - Professional tool
   - Many templates

5. **Mermaid.js** - FREE (code-based)
   - Write diagrams as code
   - GitHub renders automatically
   - Great for version control

### Steps to Create:

1. **Open draw.io** (https://app.diagrams.net/)
2. **Choose blank canvas**
3. **Use shapes from left sidebar:**
   - Rectangles for components
   - Arrows for connections
   - Text for labels
4. **Color code by layer:**
   - Blue: Frontend/UI
   - Green: Backend/API
   - Purple: Database
   - Yellow: External services
5. **Add icons** (optional):
   - Search "icons" in shape library
   - Add logos for React, Python, PostgreSQL
6. **Export as PNG** at high resolution (300 DPI)
7. **Save original file** for future edits

### Design Tips:

- ✅ Use consistent colors and shapes
- ✅ Keep text readable (minimum 12pt font)
- ✅ Add legends if using color coding
- ✅ Use arrows to show direction of data flow
- ✅ Group related components
- ✅ Add numbers for sequential steps
- ✅ Export at high resolution for presentations

---

**END OF ARCHITECTURE DIAGRAMS REFERENCE**

Use these text diagrams as templates to create professional visual diagrams for your presentation and report!

