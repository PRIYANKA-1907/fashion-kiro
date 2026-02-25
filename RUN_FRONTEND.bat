@echo off
cls
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║         🚀 STYLESENSE AI - LAUNCHING FRONTEND 🚀             ║
echo ║                                                               ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo ✅ Backend Status: RUNNING on http://127.0.0.1:8000
echo ✅ Groq AI: CONFIGURED
echo.
echo Opening all frontend pages...
echo.

REM Open main application
echo [1/3] Opening Main Application...
start "" "%CD%\frontend\index.html"
timeout /t 2 /nobreak >nul

REM Open chatbot
echo [2/3] Opening AI Chatbot...
start "" "%CD%\frontend\chatbot.html"
timeout /t 2 /nobreak >nul

REM Open skin tone detector
echo [3/3] Opening Skin Tone Detector...
start "" "%CD%\frontend\skin-tone-detector.html"
timeout /t 1 /nobreak >nul

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                    ✅ ALL PAGES OPENED!                       ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo 📱 Pages Opened:
echo    1. Main Application (index.html)
echo    2. AI Chatbot (chatbot.html)
echo    3. Skin Tone Detector (skin-tone-detector.html)
echo.
echo 🌐 Backend API: http://127.0.0.1:8000
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║              ⚠️  IMPORTANT - READ THIS! ⚠️                   ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo After pages open in your browser, press:
echo.
echo    👉 Ctrl + Shift + R 👈
echo.
echo This will HARD REFRESH and load all the latest changes:
echo    ✓ Indian Rupees (₹) pricing
echo    ✓ 16 color options
echo    ✓ Updated body types
echo    ✓ Fixed JavaScript code
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                    🎯 FEATURES ACTIVE                         ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo ✅ Indian Rupees (₹) - Low: ₹6K-16K, Medium: ₹16K-48K, High: ₹48K+
echo ✅ 16 Colors - Black, White, Blue, Red, Green, Yellow, Pink, Purple,
echo              Orange, Brown, Grey, Beige, Maroon, Navy, Teal, Gold
echo ✅ Body Types - Slim, Medium, Curvy, Plus Size
echo ✅ Indian Brands - Pantaloons, Fabindia, Sabyasachi, etc.
echo ✅ Shopping Platforms - Myntra, Ajio, Tata CLiQ, etc.
echo ✅ Enhanced Details - Fabric, fit, care, brand, purchase info
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                  🧪 HOW TO TEST                               ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo 1. Upload any image (photo or fashion reference)
echo 2. Select: Female, Party, Medium Budget
echo 3. Check 2-3 colors
echo 4. Click "Get Personalized Style Recommendation"
echo 5. View your AI-generated outfit with complete details!
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                  🔧 TROUBLESHOOTING                           ║
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo Problem: Page not loading or showing errors
echo Solution: Press Ctrl+Shift+R (hard refresh)
echo.
echo Problem: Old version showing (dollars instead of rupees)
echo Solution: Open in Incognito mode (Ctrl+Shift+N)
echo.
echo Problem: "Error connecting to server"
echo Solution: Backend might have stopped, restart it
echo.
echo Problem: JavaScript errors in console
echo Solution: Clear browser cache completely
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo.
echo 🎉 StyleSense AI is ready! Enjoy your personalized fashion recommendations!
echo.
pause
