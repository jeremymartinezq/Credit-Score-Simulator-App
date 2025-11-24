========================================
 QUICK START GUIDE
========================================

FASTEST WAY TO START:
---------------------
1. Double-click: START_SERVERS.bat
2. Wait 15 seconds
3. Open browser: http://localhost:5173
4. Click "Create Account" (not login!)
5. Register and start simulating!


WHAT THE BATCH FILE DOES:
--------------------------
- Opens 2 windows:
  * BACKEND SERVER (Port 8000)
  * FRONTEND SERVER (Port 5173)
- Starts both automatically
- Keeps them running


MANUAL STARTUP:
---------------
If batch file doesn't work:

TERMINAL 1 (Backend):
  cd backend
  set SECRET_KEY=dev-secret-key-12345678
  python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000

TERMINAL 2 (Frontend):
  cd frontend
  npm run dev


STOPPING SERVERS:
-----------------
- Double-click: STOP_SERVERS.bat
- OR close the server windows
- OR press CTRL+C in each window


FIRST TIME ONLY:
----------------
You MUST create an account first!
1. Go to http://localhost:5173
2. Click "Create Account"
3. Enter email + password (6+ chars)
4. You'll auto-login after registration


URLS:
-----
Frontend:  http://localhost:5173
Backend:   http://localhost:8000
API Docs:  http://localhost:8000/docs


TROUBLESHOOTING:
----------------
Port in use?
  - Run: STOP_SERVERS.bat
  - Then: START_SERVERS.bat

Dependencies missing?
  Backend:  cd backend && pip install -r requirements.txt
  Frontend: cd frontend && npm install

For detailed help, see: STARTUP_INSTRUCTIONS.md


========================================

