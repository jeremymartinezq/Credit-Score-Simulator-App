# 🎯 START HERE - Smart Credit Score Simulator

Welcome! This is your complete MVP for a credit score simulator.

## 🚀 Choose Your Setup Method

### Option 1: Docker (Recommended) ⭐

**Easiest way to get started!**

1. Make sure Docker Desktop is installed and running
2. Open PowerShell in this directory
3. Run:
   ```powershell
   docker-compose up --build
   ```
4. Open http://localhost:5173 in your browser
5. Create an account and start simulating!

**Alternative**: Double-click `start-app.ps1` (if execution policy allows)

---

### Option 2: Manual Setup (No Docker)

**For when you want more control:**

1. Make sure you have installed:
   - Python 3.11+
   - Node.js 18+
   - PostgreSQL 15+

2. Open PowerShell in this directory
3. Run:
   ```powershell
   .\start-manual.ps1
   ```

Or follow the detailed guide in [SETUP.md](SETUP.md)

---

## 📖 Available Documentation

| File | Description |
|------|-------------|
| **QUICK_START.md** | 5-minute quick start guide |
| **SETUP.md** | Detailed setup instructions with troubleshooting |
| **README.md** | Full project documentation |
| **PROJECT_SUMMARY.md** | Complete technical overview |

---

## 🎯 What You Get

✅ **Full-Stack Application**
- React frontend with beautiful UI
- FastAPI backend with PostgreSQL
- Complete authentication system
- Credit score simulation engine

✅ **Production-Ready**
- Docker containerization
- Database migrations
- API documentation
- Responsive design

✅ **Educational Value**
- Learn how credit scores work
- Understand financial decisions
- Interactive simulations
- Real-time insights

---

## 🔗 Quick Links (After Starting)

- **App**: http://localhost:5173
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## ❓ Need Help?

1. **Docker Issues**: See [SETUP.md](SETUP.md) troubleshooting section
2. **Manual Setup**: Check [SETUP.md](SETUP.md) detailed instructions
3. **Understanding Code**: Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 🎓 First Time User?

After starting the app:

1. **Register** at http://localhost:5173/register
2. **Login** with your new account
3. **Adjust** credit factors on the dashboard
4. **Click** "Run Simulation"
5. **View** your projected credit score
6. **Explore** simulation history

---

## 📊 Project Structure

```
Credit Score Simulator/
├── backend/          # FastAPI + PostgreSQL
├── frontend/         # React + Tailwind
├── docker-compose.yml
└── Documentation files
```

---

## 🌟 Key Features

### Dashboard
- Real-time credit score gauge
- 5 adjustable credit factors
- 3 scenario actions (miss payment, pay debt, open card)
- 12-month projection chart
- AI-style insights

### History
- View all past simulations
- Filter and sort
- Detailed breakdown

### Authentication
- Secure JWT tokens
- Password hashing
- Protected routes

---

## 🚦 Status Check

After starting, verify:
- ✅ Frontend loads at http://localhost:5173
- ✅ Backend responds at http://localhost:8000
- ✅ Can register a new account
- ✅ Can run a simulation
- ✅ Results display correctly

---

## 💻 Development Mode

Both frontend and backend support hot-reload:
- Change React files → Auto refresh
- Change Python files → Auto reload

---

## 🎉 You're All Set!

Choose Docker or Manual setup above and you'll be running in minutes!

**Happy Simulating!** 🚀

---

*For detailed technical information, see [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)*

