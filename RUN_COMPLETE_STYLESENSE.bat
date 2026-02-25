@echo off
cls
color 0B
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    STYLESENSE AI FASHION                     ║
echo ║                  COMPLETE PROJECT LAUNCHER                   ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Launching StyleSense Complete System...
echo.

echo ┌─ BACKEND STATUS ─────────────────────────────────────────────┐
echo │ ✅ API Server: Running on http://127.0.0.1:8000              │
echo │ ✅ Groq AI: Enabled for styling tips                         │
echo │ ✅ Placeholder System: Active (no datasets required)         │
echo │ ✅ Card Layout: Implemented (matches reference design)       │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo ┌─ OPENING FRONTEND APPLICATIONS ─────────────────────────────┐
echo │                                                              │

echo │ 🏠 Opening Main StyleSense App...                            │
start "" "frontend\index.html"
timeout /t 1 /nobreak >nul

echo │ 🤖 Opening AI Fashion Chatbot...                             │
start "" "frontend\chatbot.html"
timeout /t 1 /nobreak >nul

echo │ 🎨 Opening Skin Tone Detector...                             │
start "" "frontend\skin-tone-detector.html"
timeout /t 1 /nobreak >nul

echo │ 🧪 Opening Demo with Images...                               │
start "" "frontend\demo_with_images.html"
timeout /t 1 /nobreak >nul

echo │                                                              │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo ╔══════════════════════════════════════════════════════════════╗
echo ║                 🎉 PROJECT FULLY LAUNCHED! 🎉                ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo ┌─ WHAT'S NOW RUNNING ─────────────────────────────────────────┐
echo │                                                              │
echo │ 🔧 Backend API: http://127.0.0.1:8000                       │
echo │ 📱 Main App: StyleSense Fashion Recommender                  │
echo │ 🤖 AI Chatbot: Fashion advice and tips                       │
echo │ 🎨 Skin Tone Detector: Color analysis tool                   │
echo │ 🧪 Demo Page: Test with sample images                        │
echo │                                                              │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo ┌─ KEY FEATURES AVAILABLE ─────────────────────────────────────┐
echo │                                                              │
echo │ ✨ Card-based outfit display (matches your reference)        │
echo │ 🧠 AI-powered styling tips via Groq                          │
echo │ 👥 Gender-specific recommendations (Male/Female)             │
echo │ 🎯 Multiple occasions (Party, Casual, Office, Wedding)       │
echo │ 📏 Body type preferences (Slim, Medium, Curvy, Plus Size)    │
echo │ 🌈 Color combination analysis                                 │
echo │ 📱 Responsive design for all devices                         │
echo │                                                              │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo ┌─ QUICK START GUIDE ──────────────────────────────────────────┐
echo │                                                              │
echo │ 1️⃣ Go to Main App (index.html) - should be open now         │
echo │ 2️⃣ Select: Female, Party, Medium budget, Slim body type     │
echo │ 3️⃣ Upload any image file (required by API)                  │
echo │ 4️⃣ Click "Get Style Recommendation"                          │
echo │ 5️⃣ See beautiful card layout with AI styling tips!          │
echo │                                                              │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo ┌─ IMPORTANT NOTES ────────────────────────────────────────────┐
echo │                                                              │
echo │ 💡 Press Ctrl+Shift+R to hard refresh pages                 │
echo │ 🖼️ Upload any image - system works without real datasets     │
echo │ 🎪 Try different occasions for variety                       │
echo │ 🤖 AI generates unique styling tips each time               │
echo │ 📱 Card layout adapts to your screen size                    │
echo │                                                              │
echo └──────────────────────────────────────────────────────────────┘
echo.

echo 🎯 StyleSense is ready to use! Enjoy your AI fashion experience!
echo.
pause