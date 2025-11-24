# Smart Credit Score Simulator - Setup Guide

This guide will help you get the Smart Credit Score Simulator running on your local machine.

## Prerequisites

Make sure you have the following installed:
- **Docker Desktop** (recommended) - [Download here](https://www.docker.com/products/docker-desktop/)
- **Node.js 18+** and npm - [Download here](https://nodejs.org/)
- **Python 3.11+** - [Download here](https://www.python.org/)
- **PostgreSQL 15+** (if not using Docker) - [Download here](https://www.postgresql.org/)

## Quick Start with Docker (Recommended)

This is the easiest way to get started. Docker will handle all the dependencies and setup for you.

### 1. Clone the Repository

```bash
cd "C:\Users\Jeremy\Desktop\Assignments\Credit Score Simulator"
```

### 2. Start All Services

```bash
docker-compose up --build
```

This single command will:
- Start PostgreSQL database
- Run database migrations
- Start the FastAPI backend on http://localhost:8000
- Start the React frontend on http://localhost:5173

### 3. Access the Application

- **Frontend**: Open http://localhost:5173 in your browser
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### 4. Create Your First Account

1. Go to http://localhost:5173
2. Click "Create Account"
3. Enter your email and password
4. Start simulating!

## Manual Setup (Without Docker)

If you prefer to run the services manually:

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create a virtual environment:**
```bash
python -m venv venv
```

3. **Activate the virtual environment:**

**Windows (PowerShell):**
```bash
venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```bash
venv\Scripts\activate.bat
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

4. **Install Python dependencies:**
```bash
pip install -r requirements.txt
```

5. **Set up environment variables:**

Create a `.env` file in the `backend` directory:
```env
DATABASE_URL=postgresql://credit_user:credit_pass@localhost:5432/credit_simulator
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

6. **Set up PostgreSQL database:**

Make sure PostgreSQL is running, then create the database:
```sql
CREATE DATABASE credit_simulator;
CREATE USER credit_user WITH PASSWORD 'credit_pass';
GRANT ALL PRIVILEGES ON DATABASE credit_simulator TO credit_user;
```

7. **Run database migrations:**
```bash
alembic upgrade head
```

8. **Start the FastAPI server:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend should now be running at http://localhost:8000

### Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
```bash
cd frontend
```

2. **Install Node dependencies:**
```bash
npm install
```

3. **Set up environment variables:**

Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:8000
```

4. **Start the development server:**
```bash
npm run dev
```

The frontend should now be running at http://localhost:5173

## Testing the Application

### 1. Register a New User
- Go to http://localhost:5173/register
- Create an account with your email and password

### 2. Run Your First Simulation
- Adjust the credit factors using the sliders
- Toggle actions like "Miss a Payment" or "Pay Down Debt"
- Click "Run Simulation"
- View your projected credit score and insights

### 3. View Simulation History
- Click on "History" in the navigation menu
- See all your past simulations

## Troubleshooting

### Docker Issues

**Port Already in Use:**
If you see an error about ports being in use:
```bash
# Stop all running containers
docker-compose down

# If that doesn't work, stop specific processes using the port
# Windows PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess | Stop-Process
```

**Database Connection Issues:**
```bash
# Reset the database
docker-compose down -v
docker-compose up --build
```

### Backend Issues

**Python Module Not Found:**
```bash
# Make sure virtual environment is activated
pip install -r requirements.txt
```

**Database Connection Error:**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env file
- Ensure database and user exist

**Alembic Migration Errors:**
```bash
# Reset migrations
alembic downgrade base
alembic upgrade head
```

### Frontend Issues

**Module Not Found:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

**API Connection Error:**
- Verify backend is running at http://localhost:8000
- Check VITE_API_URL in .env file
- Clear browser cache and reload

### Common Issues

**CORS Errors:**
- Make sure backend CORS settings include http://localhost:5173
- Check that both frontend and backend are running

**JWT Token Errors:**
- Clear localStorage in browser developer tools
- Re-login to get a fresh token

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Changes to React files will auto-refresh
- Backend: Changes to Python files will auto-reload

### API Documentation
Visit http://localhost:8000/docs for interactive API documentation

### Database Inspection
Use a tool like pgAdmin or DBeaver to inspect the PostgreSQL database:
- Host: localhost
- Port: 5432
- Database: credit_simulator
- User: credit_user
- Password: credit_pass

### Viewing Logs
```bash
# Docker logs
docker-compose logs -f

# Specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Production Deployment

See [README.md](README.md) for deployment instructions to:
- Frontend: Vercel, Netlify
- Backend: Render, Railway, AWS
- Database: Neon, Supabase, AWS RDS

## Need Help?

- Check the [README.md](README.md) for more information
- Review the API documentation at http://localhost:8000/docs
- Open an issue on GitHub

## Next Steps

Once everything is running:
1. ✅ Register an account
2. ✅ Explore the dashboard
3. ✅ Run multiple simulations
4. ✅ Learn about credit factors
5. ✅ View your simulation history

Happy simulating! 🎉

