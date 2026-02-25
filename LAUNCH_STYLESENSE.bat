@echo off
cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              🚀 LAUNCHING STYLESENSE 🚀                      ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo ✅ Backend Server: ALREADY RUNNING
echo    └─ URL: http://127.0.0.1:8000
echo.
echo 🌐 Opening Frontend in Browser...
echo.
start "" "frontend\index.html"
timeout /t 2 /nobreak >nul
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              ✅ STYLESENSE IS READY! ✅                      ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 📍 QUICK ACCESS:
echo    Frontend: Should be open in your browser now!
echo    Backend:  http://127.0.0.1:8000
echo    API Docs: http://127.0.0.1:8000/docs
echo.
echo 👤 NEW FEATURE: Gender Preference
echo    └─ Select Male, Female, or Unisex/Non-binary
echo    └─ First field in Basic Preferences
echo    └─ Purple gradient styling
echo.
echo ⚡ QUICK TEST:
echo    1. Upload a photo
echo    2. Select Gender (Male/Female/Unisex) ⭐
echo    3. Select Occasion (Party)
echo    4. Select Budget (Medium)
echo    5. Click "Get Personalized Style Recommendation"
echo    6. See your personalized outfit!
echo.
echo 📚 DOCUMENTATION:
echo    - RUNNING_NOW.txt
echo    - PROJECT_RUNNING_STATUS.txt
echo    - GENDER_QUICK_START.md
echo    - README.md
echo.
echo 🛑 TO STOP:
echo    - Backend: Press Ctrl+C in backend terminal
echo    - Frontend: Close browser tab
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              🎉 ENJOY STYLESENSE! 🎉                        ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
pause
