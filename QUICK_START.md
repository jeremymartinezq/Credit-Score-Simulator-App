# 🚀 Quick Start Guide

Get up and running in 5 minutes!

## Option 1: Docker (Easiest)

```bash
# Make sure Docker Desktop is running
docker-compose up --build
```

Then open http://localhost:5173 in your browser! 🎉

That's it! The command above:
- ✅ Sets up PostgreSQL database
- ✅ Runs migrations
- ✅ Starts backend API (port 8000)
- ✅ Starts frontend (port 5173)

## Option 2: Manual Setup

### Backend (Terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\Activate.ps1  # Windows PowerShell
pip install -r requirements.txt
```

Create `backend\.env`:
```env
DATABASE_URL=postgresql://credit_user:credit_pass@localhost:5432/credit_simulator
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Then:
```bash
# Make sure PostgreSQL is running and database is created
alembic upgrade head
uvicorn main:app --reload
```

### Frontend (Terminal 2)

```bash
cd frontend
npm install
```

Create `frontend\.env`:
```env
VITE_API_URL=http://localhost:8000
```

Then:
```bash
npm run dev
```

Open http://localhost:5173 🎉

## First Steps

1. **Register**: Create an account at http://localhost:5173/register
2. **Simulate**: Adjust credit factors and click "Run Simulation"
3. **Explore**: View insights, projections, and history

## Ports

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Database: localhost:5432

## Default Database Credentials

- User: credit_user
- Password: credit_pass
- Database: credit_simulator

## Troubleshooting

**Port in use?**
```bash
docker-compose down
```

**Database issues?**
```bash
docker-compose down -v
docker-compose up --build
```

**Need more help?** See [SETUP.md](SETUP.md) for detailed instructions.

---

**Pro tip**: Use the interactive API docs at http://localhost:8000/docs to test the backend!

