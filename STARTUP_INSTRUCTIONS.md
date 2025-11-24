# 🚀 Quick Startup Instructions

## ⚡ **FASTEST WAY (Recommended)**

### **Method 1: Double-Click the Batch File**

1. **Double-click** `START_SERVERS.bat`
2. **Wait 15 seconds** for both servers to start
3. **Open browser** to: http://localhost:5173
4. **Create account** and start simulating!

That's it! 🎉

---

## 🛠️ **Manual Startup (If Batch File Doesn't Work)**

### **Step 1: Start Backend**

Open **PowerShell** or **Command Prompt** and run:

```powershell
cd "C:\Users\Jeremy\Desktop\Assignments\Credit Score Simulator\backend"
$env:SECRET_KEY='dev-secret-key-12345678'
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

**OR** if using Command Prompt (cmd):

```cmd
cd "C:\Users\Jeremy\Desktop\Assignments\Credit Score Simulator\backend"
set SECRET_KEY=dev-secret-key-12345678
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

**Wait for this message:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Application startup complete.
```

### **Step 2: Start Frontend**

Open a **NEW** PowerShell or Command Prompt window and run:

```powershell
cd "C:\Users\Jeremy\Desktop\Assignments\Credit Score Simulator\frontend"
npm run dev
```

**Wait for this message:**
```
VITE v5.x.x  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### **Step 3: Open in Browser**

Go to: **http://localhost:5173**

---

## 🎯 **First Time Usage**

### **Register an Account**

1. Go to http://localhost:5173
2. Click **"Create Account"** or **"Register"**
3. Enter:
   - Email: `your@email.com`
   - Password: `yourpassword` (6+ characters)
4. Click **"Create Account"**
5. You'll be auto-logged in!

### **Run Your First Simulation**

1. **Adjust the sliders:**
   - Credit Utilization (try 30%)
   - Payment History (try 95%)
   - Account Age (try 36 months)
   - Hard Inquiries (try 1)

2. **Try an action:**
   - Click "Miss a Payment" to see negative impact
   - OR "Pay Down Debt" to see positive impact

3. **Click "Run Simulation"**

4. **View results:**
   - See your projected credit score
   - Read the AI insights
   - Check the 12-month chart

---

## 🔄 **Stopping the Servers**

### **Easy Way:**
Double-click `STOP_SERVERS.bat`

### **Manual Way:**
- Close the PowerShell/Command Prompt windows where servers are running
- Or press `CTRL + C` in each window

---

## 🆘 **Troubleshooting**

### **"Port already in use" Error**

**Backend (Port 8000):**
```powershell
# PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess | Stop-Process -Force

# OR Command Prompt
netstat -ano | findstr :8000
taskkill /PID [PID_NUMBER] /F
```

**Frontend (Port 5173):**
```powershell
# PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force

# OR Command Prompt
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F
```

### **"Module not found" Error**

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### **Database Error**

If you get database errors, recreate it:

```bash
cd backend
del credit_simulator.db
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
```

---

## 📋 **Server Status Check**

### **Check if servers are running:**

**PowerShell:**
```powershell
# Check Backend
Invoke-WebRequest -Uri "http://localhost:8000" -UseBasicParsing

# Check Frontend
Invoke-WebRequest -Uri "http://localhost:5173" -UseBasicParsing
```

**Browser:**
- Backend: http://localhost:8000 (should show JSON)
- Backend API Docs: http://localhost:8000/docs (interactive docs)
- Frontend: http://localhost:5173 (should show app)

---

## 🎓 **Common Workflows**

### **Daily Development Workflow**

1. Double-click `START_SERVERS.bat`
2. Wait 15 seconds
3. Open http://localhost:5173
4. Code and test
5. Servers auto-reload on file changes
6. When done, double-click `STOP_SERVERS.bat`

### **After Making Code Changes**

**Backend changes:**
- Server auto-reloads (watch the backend window)
- Refresh your browser

**Frontend changes:**
- Vite auto-reloads
- Browser auto-refreshes

**Database model changes:**
```bash
cd backend
del credit_simulator.db
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
# Restart backend server
```

---

## 🌐 **URLs Reference**

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Main application |
| **Backend API** | http://localhost:8000 | API endpoint |
| **API Docs** | http://localhost:8000/docs | Interactive API documentation |
| **API Alternative Docs** | http://localhost:8000/redoc | ReDoc API documentation |

---

## 💾 **Data Persistence**

- **Database Location:** `backend/credit_simulator.db`
- **User accounts:** Stored in database
- **Simulation history:** Stored in database
- **Data persists** between server restarts

To **reset everything:**
```bash
cd backend
del credit_simulator.db
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
```

---

## 🎉 **You're Ready!**

**Recommended startup:**
1. Double-click `START_SERVERS.bat`
2. Wait 15 seconds
3. Go to http://localhost:5173
4. Start simulating!

**Need help?** Check the main README.md or SETUP.md

---

*Happy simulating! 🚀*

