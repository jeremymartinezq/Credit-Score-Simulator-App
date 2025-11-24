# 🚀 START HERE FIRST - Credit Score Simulator

## ⚡ **QUICK START (30 Seconds)**

### **Step 1: Start Servers**
**Double-click this file:** `START_SERVERS.bat`

Two windows will open:
- ✅ Backend Server (Port 8000)
- ✅ Frontend Server (Port 5173)

### **Step 2: Wait**
⏳ Wait **15 seconds** for servers to fully start

### **Step 3: Open Browser**
🌐 Go to: **http://localhost:5173**

### **Step 4: Create Account**
👤 Click **"Create Account"** (NOT login!)
- Enter any email
- Enter password (6+ characters)
- Click "Create Account"

### **Step 5: Start Simulating!**
🎮 You're in! Adjust sliders and click "Run Simulation"

---

## 📂 **Important Files**

| File | What It Does |
|------|--------------|
| `START_SERVERS.bat` | ⭐ **DOUBLE-CLICK THIS** to start everything |
| `STOP_SERVERS.bat` | Stop all servers |
| `STARTUP_INSTRUCTIONS.md` | Detailed startup guide |
| `README_STARTUP.txt` | Quick reference text file |

---

## ❓ **FAQ**

### **Q: Why can't I login?**
**A:** You need to **CREATE AN ACCOUNT FIRST**! Click "Create Account" not "Login".

### **Q: Registration fails?**
**A:** Wait 15 seconds after starting servers. Backend needs time to fully start.

### **Q: How do I stop the servers?**
**A:** Double-click `STOP_SERVERS.bat` OR close the server windows.

### **Q: Servers won't start?**
**A:** See troubleshooting in `STARTUP_INSTRUCTIONS.md`

### **Q: Can I create a desktop shortcut?**
**A:** Yes! See `CREATE_DESKTOP_SHORTCUT.md`

---

## 🎯 **What Each Server Does**

### **Backend (Port 8000)**
- Handles credit score calculations
- Stores user accounts
- Saves simulation history
- Provides API endpoints

### **Frontend (Port 5173)**
- Beautiful dashboard interface
- Interactive sliders and buttons
- Charts and visualizations
- User registration/login

---

## 🌟 **Your First Simulation**

After creating an account:

1. **Set Credit Factors:**
   - Current Score: 700
   - Credit Utilization: 30%
   - Payment History: 95%
   - Account Age: 36 months (3 years)
   - Hard Inquiries: 1

2. **Try an Action:**
   - Click "Miss a Payment" to see negative impact
   - OR "Pay Down Debt" to see positive impact

3. **Run Simulation:**
   - Click the big "Run Simulation" button

4. **View Results:**
   - See your new projected score
   - Read AI-generated insights
   - Check 12-month projection chart
   - View simulation in history

---

## 🔗 **URLs You'll Need**

| What | URL |
|------|-----|
| **Main App** | http://localhost:5173 |
| **API Endpoint** | http://localhost:8000 |
| **API Docs** | http://localhost:8000/docs |

---

## 📝 **Daily Workflow**

1. Double-click `START_SERVERS.bat`
2. Wait 15 seconds
3. Open http://localhost:5173
4. Login (after first registration)
5. Run simulations
6. When done, close server windows

---

## 🎓 **Learning the App**

The simulator teaches you about:
- ✅ How credit scores are calculated
- ✅ Impact of payment history (35% of score)
- ✅ Credit utilization effects (30% of score)
- ✅ Account age importance (15% of score)
- ✅ Hard inquiry penalties (10% of score)
- ✅ Recovery timelines after mistakes
- ✅ Best practices for credit building

---

## 🆘 **Need Help?**

**Quick fixes:**
- Can't start? See `STARTUP_INSTRUCTIONS.md`
- Port in use? Run `STOP_SERVERS.bat` first
- Missing dependencies? See troubleshooting below

**Detailed documentation:**
- `README.md` - Main project documentation
- `SETUP.md` - Installation & setup guide
- `FEATURES.md` - Complete feature list
- `ARCHITECTURE.md` - Technical architecture

---

## 🔧 **One-Time Setup (If Needed)**

Only if you're setting up for the first time or after a fresh clone:

### **Backend Dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

### **Frontend Dependencies:**
```bash
cd frontend
npm install
```

### **Create Database:**
```bash
cd backend
python -c "from database import Base, engine; Base.metadata.create_all(bind=engine)"
```

---

## ✨ **Tips for Best Experience**

1. **Always start with** `START_SERVERS.bat`
2. **Wait 15 seconds** before opening browser
3. **Create account first**, don't try to login without one
4. **Keep server windows open** while using the app
5. **Stop servers** when done to free up ports

---

## 🎉 **You're Ready!**

Just double-click `START_SERVERS.bat` and you're good to go!

Have fun learning about credit scores! 🚀

---

*For questions, see the full documentation in README.md*

