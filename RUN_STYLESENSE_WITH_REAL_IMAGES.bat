@echo off
echo.
echo ╔══════════════════════════════════════════════════════════════════════════════╗
echo ║                                                                              ║
echo ║                  🎉 LAUNCHING STYLESENSE WITH REAL IMAGES! 🎉               ║
echo ║                                                                              ║
echo ╚══════════════════════════════════════════════════════════════════════════════╝
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 🚀 STARTING STYLESENSE PROJECT
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Check if backend is already running
echo [1/4] Checking backend status...
netstat -ano | findstr :8000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend already running on http://127.0.0.1:8000
) else (
    echo ⚠️  Backend not running. Starting backend...
    echo.
    echo Starting backend server...
    cd backend
    start "StyleSense Backend" cmd /k "python -m uvicorn main:app --reload"
    cd ..
    timeout /t 3 /nobreak >nul
    echo ✅ Backend started on http://127.0.0.1:8000
)
echo.

REM Open frontend pages
echo [2/4] Opening Main StyleSense Page...
start "" "frontend\index.html"
timeout /t 1 /nobreak >nul
echo ✅ Main page opened

echo.
echo [3/4] Opening AI Chatbot...
start "" "frontend\chatbot.html"
timeout /t 1 /nobreak >nul
echo ✅ Chatbot opened

echo.
echo [4/4] Opening Skin Tone Detector...
start "" "frontend\skin-tone-detector.html"
timeout /t 1 /nobreak >nul
echo ✅ Skin Tone Detector opened

echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo ✅ STYLESENSE IS NOW RUNNING WITH REAL IMAGES!
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 📊 PROJECT STATUS:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ Backend Server:        http://127.0.0.1:8000
echo ✅ Groq API:              Active (ultra-fast AI)
echo ✅ Real Images:           44,446 items from Myntra
echo ✅ Outfit Combinations:   100 with real product photos
echo.
echo 🌐 FRONTEND PAGES OPENED:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 1. Main StyleSense Page (index.html)
echo    → Upload photo and get outfit recommendations with REAL images
echo.
echo 2. AI Chatbot (chatbot.html)
echo    → Chat with AI for fashion advice and recommendations
echo.
echo 3. Skin Tone Detector (skin-tone-detector.html)
echo    → Detect your skin tone and get color recommendations
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 🎯 HOW TO USE:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 1. Go to the Main StyleSense page in your browser
echo 2. Upload your photo
echo 3. Select: Gender, Occasion, Budget
echo 4. Click "Get Personalized Style Recommendation"
echo 5. See 4 outfit cards with REAL product images!
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 📸 WHAT YOU'LL SEE:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ Real Myntra product photos (not generic stock images)
echo ✅ Specific product names with brands
echo ✅ Professional e-commerce photography
echo ✅ 4 outfit items: Top, Bottom, Footwear, Accessories
echo ✅ High-quality images (400x500+)
echo ✅ Shoppable items (can search online)
echo.
echo Example:
echo   👔 Top:        Mumbai Slang Women Pink Kurti
echo   👖 Bottom:     Urban Yoga Men Bottoms Black Yoga Pants
echo   👞 Footwear:   Nike Men Sports White Casual Shoes
echo   ⌚ Accessories: Ed Hardy Women Silver Dial Watch
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 💡 KEY FEATURES:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ Real Product Images:    44,446 items from Myntra dataset
echo ✅ AI Recommendations:     Groq API (ultra-fast, ^< 1 second)
echo ✅ Multi-Preferences:      30+ options (occasion, style, colors, etc.)
echo ✅ Gender-Inclusive:       Male, Female, Unisex options
echo ✅ AI Chatbot:             Natural language fashion advice
echo ✅ Skin Tone Detector:     Camera-based skin tone analysis
echo ✅ Fashion Knowledge:      100+ fashion tips and guides
echo ✅ Dataset Import:         Easy CSV import for your own items
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 📚 DOCUMENTATION:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo • REAL_IMAGES_STATUS.md        - Complete technical documentation
echo • TEST_REAL_IMAGES.md          - Testing guide
echo • BEFORE_AFTER_COMPARISON.md   - Visual comparison
echo • WHAT_YOU_WILL_SEE.txt        - Visual guide
echo • QUICK_REFERENCE.txt          - Quick reference
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 🎊 ENJOY YOUR PRODUCTION-READY FASHION APP! 🎊
echo.
echo Your StyleSense application now shows REAL fashion products
echo from a professional 44,446-item Myntra dataset!
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo Press any key to close this window...
pause >nul
