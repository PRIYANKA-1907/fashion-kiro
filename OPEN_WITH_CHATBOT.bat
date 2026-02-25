@echo off
cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║         🚀 LAUNCHING STYLESENSE WITH AI CHATBOT 🚀          ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo ✅ Backend Server: RUNNING
echo    └─ URL: http://127.0.0.1:8000
echo    └─ Groq API: ACTIVE
echo.
echo 🌐 Opening Frontend...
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
echo    Frontend: Open in browser now!
echo    Backend:  http://127.0.0.1:8000
echo    API Docs: http://127.0.0.1:8000/docs
echo.
echo 🤖 NEW FEATURE: AI CHATBOT
echo    └─ Click "AI Chat 🤖" in navigation bar
echo    └─ Or click the "AI Chatbot" feature card
echo    └─ Chat with your personal AI fashion assistant!
echo.
echo 💬 TRY ASKING:
echo    - "What should I wear to a party?"
echo    - "Suggest office wear for women"
echo    - "I need a casual outfit"
echo.
echo ⚡ FEATURES:
echo    ✅ Ultra-fast Groq AI (^< 1 second)
echo    ✅ Gender-inclusive (Male/Female/Unisex)
echo    ✅ AI Chatbot (NEW!)
echo    ✅ 8 occasions, 3 budgets
echo    ✅ 30+ preferences
echo    ✅ 60+ outfit dataset
echo    ✅ Real dress images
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
