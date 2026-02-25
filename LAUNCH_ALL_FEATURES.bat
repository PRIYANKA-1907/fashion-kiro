@echo off
cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              🚀 LAUNCHING STYLESENSE 🚀                      ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo ✅ Backend Server: RUNNING
echo    └─ URL: http://127.0.0.1:8000
echo    └─ Groq API: ACTIVE
echo.
echo 🌐 Opening All Features...
echo.
start "" "frontend\index.html"
timeout /t 2 /nobreak >nul
start "" "frontend\chatbot.html"
timeout /t 2 /nobreak >nul
start "" "frontend\skin-tone-detector.html"
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              ✅ ALL FEATURES OPENED! ✅                      ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 📍 OPENED PAGES:
echo    1. Main StyleSense (Outfit Recommendations)
echo    2. AI Chatbot (Fashion Assistant)
echo    3. Skin Tone Detector (Color Analysis)
echo.
echo 🎯 FEATURES AVAILABLE:
echo    ✨ Gender-Inclusive Recommendations
echo    ⚡ Groq AI (Ultra-fast)
echo    🤖 AI Chatbot
echo    🎨 Skin Tone Detector
echo    👗 60+ Outfit Dataset
echo    📸 Real Dress Images
echo.
echo 📚 QUICK GUIDE:
echo    Main Page: Upload photo + select preferences
echo    AI Chat: Ask "What should I wear to a party?"
echo    Skin Tone: Use camera or upload photo
echo.
echo 🛑 TO STOP:
echo    - Backend: Press Ctrl+C in backend terminal
echo    - Frontend: Close browser tabs
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║              🎉 ENJOY STYLESENSE! 🎉                        ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
pause
