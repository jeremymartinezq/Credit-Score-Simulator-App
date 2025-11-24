# Smart Credit Score Simulator MVP

A modern FinTech application that helps users understand how different financial behaviors affect their credit scores through interactive simulations.

## 🚀 Features

- **Interactive Dashboard**: Real-time credit score simulation with visual feedback
- **Smart Predictions**: 12-month credit score projections based on financial behaviors
- **User Authentication**: Secure JWT-based authentication system
- **Simulation History**: Save and review past simulations
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Chart.js for data visualization
- Zustand for state management
- Axios for API calls
- React Router for navigation

### Backend
- FastAPI (Python 3.11+)
- PostgreSQL for data persistence
- SQLAlchemy ORM
- Alembic for database migrations
- JWT authentication with bcrypt
- Pydantic for data validation

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Docker and Docker Compose (recommended)
- PostgreSQL 15+ (if not using Docker)

### Quick Start with Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd smart-credit-simulator
```

2. Start the application:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

5. Run database migrations:
```bash
alembic upgrade head
```

6. Start the server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API URL
```

4. Start development server:
```bash
npm run dev
```

## 📁 Project Structure

```
smart-credit-simulator/
│
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Zustand state management
│   │   ├── services/        # API service layer
│   │   ├── utils/           # Helper functions
│   │   └── App.jsx          # Main app component
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # FastAPI backend application
│   ├── routers/             # API route handlers
│   │   ├── auth.py
│   │   ├── simulate.py
│   │   └── user.py
│   ├── models.py            # SQLAlchemy database models
│   ├── schemas.py           # Pydantic schemas
│   ├── database.py          # Database configuration
│   ├── credit_model.py      # Credit score simulation engine
│   ├── main.py              # FastAPI application
│   ├── requirements.txt
│   └── alembic/             # Database migrations
│
├── docker-compose.yml
└── README.md
```

## 🔐 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login and get JWT token | No |
| POST | `/api/simulate` | Run credit score simulation | Yes |
| GET | `/api/simulations` | Get user's simulation history | Yes |
| GET | `/api/profile` | Get user profile | Yes |

## 🧮 Credit Score Simulation Model

The simulator uses a weighted model based on the five key factors that affect credit scores:

- **Payment History (35%)**: On-time payment percentage
- **Credit Utilization (30%)**: Percentage of available credit used
- **Credit History Length (15%)**: Age of credit accounts
- **Credit Inquiries (10%)**: Number of hard inquiries
- **Credit Mix (10%)**: Variety of credit types

### Simulation Parameters:
- Credit Utilization: 0-100%
- Payment History: 0-100%
- Account Age: 0-300 months
- Hard Inquiries: 0-10
- Actions: Add new card, miss payment, pay off debt

## 🎨 UI/UX Features

- **Credit Score Gauge**: Visual radial gauge showing current score (300-850)
- **Interactive Sliders**: Real-time adjustment of credit factors
- **Action Buttons**: Simulate major financial events
- **Projection Chart**: 12-month score forecast with trend line
- **Smart Insights**: Contextual tips and recommendations
- **Responsive Layout**: Mobile-first design approach

## 🔒 Security

- Passwords hashed with bcrypt
- JWT tokens for stateless authentication
- CORS protection
- SQL injection prevention via ORM
- Input validation with Pydantic

## 📊 Database Schema

### Users Table
- id (UUID)
- email (unique)
- password_hash
- created_at

### Simulations Table
- id (UUID)
- user_id (foreign key)
- utilization
- payment_history
- account_age
- inquiries
- add_card (boolean)
- missed_payment (boolean)
- result_score
- projected_timeline (JSON)
- created_at

## 🚢 Deployment

### Frontend
- Recommended: Vercel, Netlify
- Build command: `npm run build`
- Output directory: `dist`

### Backend
- Recommended: Render, AWS EC2, Railway
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### Database
- Recommended: Neon.tech, Supabase, AWS RDS
- PostgreSQL 15+

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/credit_simulator
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## 🧪 Testing

### Backend
```bash
cd backend
pytest
```

### Frontend
```bash
cd frontend
npm test
```

## 📄 License

MIT License

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for financial literacy and education**

