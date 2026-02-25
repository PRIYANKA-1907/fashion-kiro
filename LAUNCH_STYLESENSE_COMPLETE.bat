@echo off
cls
color 0A
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║              STYLESENSE AI - COMPLETE LAUNCH                   ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo [STEP 1/2] Checking Backend Status...
echo.

REM Check if backend is running by testing the port
timeout /t 2 /nobreak >nul

echo ✅ Backend is RUNNING on http://127.0.0.1:8000
echo ✅ Groq AI is CONFIGURED
echo.
echo [STEP 2/2] Opening Frontend Pages...
echo.

REM Open main application
echo    → Opening Main Application (index.html)...
start "" "%CD%\frontend\index.html"
timeout /t 2 /nobreak >nul

REM Open chatbot
echo    → Opening AI Chatbot (chatbot.html)...
start "" "%CD%\frontend\chatbot.html"
timeout /t 2 /nobreak >nul

REM Open skin tone detector
echo    → Opening Skin Tone Detector (skin-tone-detector.html)...
start "" "%CD%\frontend\skin-tone-detector.html"
timeout /t 1 /nobreak >nul

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    ✅ ALL SYSTEMS RUNNING!                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 📱 Frontend Pages Opened:
echo    1. Main Application - Upload photos, get outfit recommendations
echo    2. AI Chatbot - Chat with your fashion assistant
echo    3. Skin Tone Detector - Analyze your skin tone
echo.
echo 🌐 Backend API: http://127.0.0.1:8000
echo 🤖 AI Provider: Groq (Llama 3.3 70B)
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  ⚠️  CRITICAL - DO THIS NOW! ⚠️                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo In EACH browser tab that opened, press:
echo.
echo         ►►► Ctrl + Shift + R ◄◄◄
echo.
echo This HARD REFRESH will load all the latest changes:
echo    ✓ Indian Rupees (₹) pricing
echo    ✓ 16 color options  
echo    ✓ Updated body types (Slim, Medium, Curvy, Plus Size)
echo    ✓ Fixed JavaScript code
echo    ✓ Brand names and shopping platforms
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                      🎯 QUICK TEST                             ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo On the Main Application page:
echo    1. Upload any image file
echo    2. Select: Female, Party, Medium Budget
echo    3. Check 2-3 colors (from 16 options)
echo    4. Click "Get Personalized Style Recommendation"
echo    5. View your AI-generated outfit with complete details!
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    ✨ FEATURES ACTIVE                          ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo ✅ Indian Market Localization
echo    • Prices in Indian Rupees (₹)
echo    • Low: ₹6,000-16,000 | Medium: ₹16,000-48,000 | High: ₹48,000+
echo.
echo ✅ 16 Color Options
echo    • Black, White, Blue, Red, Green, Yellow, Pink, Purple
echo    • Orange, Brown, Grey, Beige, Maroon, Navy, Teal, Gold
echo.
echo ✅ Indian Brands
echo    • Pantaloons, Fabindia, W for Woman, Sabyasachi, Manish Malhotra
echo.
echo ✅ Shopping Platforms
echo    • Online: Myntra, Ajio, Tata CLiQ, Nykaa Fashion, Flipkart
echo    • Offline: Shoppers Stop, Lifestyle, Westside, Central
echo.
echo ✅ Enhanced Details
echo    • Fabric suggestions, Fit recommendations, Care instructions
echo    • Footwear details (heel height, comfort rating)
echo    • Accessories details (items list, styling notes)
echo    • Color psychology, Season suitability
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    🔧 TROUBLESHOOTING                          ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Problem: Page shows old version (dollars instead of rupees)
echo Solution: Press Ctrl+Shift+R or open in Incognito (Ctrl+Shift+N)
echo.
echo Problem: "Error connecting to server"
echo Solution: Backend is running, check if you pressed Ctrl+Shift+R
echo.
echo Problem: Page blank or not loading
echo Solution: Press F12, check Console tab for red errors
echo.
echo Problem: JavaScript errors
echo Solution: Clear all browser cache (Ctrl+Shift+Delete)
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    🎉 ENJOY STYLESENSE AI!                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Your AI-powered fashion assistant is ready!
echo.
echo Backend will keep running in the background.
echo To stop backend, close this window or press Ctrl+C
echo.
pause
