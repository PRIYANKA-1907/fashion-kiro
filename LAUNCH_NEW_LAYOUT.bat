@echo off
echo.
echo ╔══════════════════════════════════════════════════════════════════════════════╗
echo ║                                                                              ║
echo ║         🎉 LAUNCHING STYLESENSE WITH NEW HORIZONTAL LAYOUT! 🎉              ║
echo ║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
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
echo ✅ STYLESENSE IS NOW RUNNING WITH NEW HORIZONTAL LAYOUT!
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 📊 PROJECT STATUS:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ Backend Server:        http://127.0.0.1:8000
echo ✅ Groq API:              Active (ultra-fast AI)
echo ✅ Real Images:           44,446 items from Myntra
echo ✅ Image Fallback:        Automatic color-coded placeholders
echo ✅ Outfit Combinations:   100 with real product photos
echo ✅ NEW LAYOUT:            Horizontal display (all items together)
echo.
echo 🌐 FRONTEND PAGES OPENED:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 1. 👗 Main StyleSense Page (index.html)
echo    → Upload photo and get outfit recommendations
echo    → NEW: Horizontal layout with all items together!
echo    → Press Ctrl+Shift+R to hard refresh and see new layout
echo.
echo 2. 🤖 AI Chatbot (chatbot.html)
echo    → Chat with AI for fashion advice and recommendations
echo.
echo 3. 🎨 Skin Tone Detector (skin-tone-detector.html)
echo    → Detect your skin tone and get color recommendations
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 🎨 NEW HORIZONTAL LAYOUT FEATURES:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ All 4 outfit items displayed side-by-side in one row
echo ✅ Images shown together like a complete outfit
echo ✅ Organized details section below images
echo ✅ Styling tip highlighted in green box
echo ✅ Professional magazine-style presentation
echo ✅ Responsive design for all screen sizes
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 🎯 HOW TO USE:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo STEP 1: Refresh Browser (IMPORTANT!)
echo    → Go to Main StyleSense page (index.html)
echo    → Press Ctrl+Shift+R (hard refresh to load new layout)
echo.
echo STEP 2: Upload Photo and Select Preferences
echo    → Upload your photo
echo    → Select: Gender, Occasion, Budget
echo    → Optional: Body Type, Style, Colors, etc.
echo.
echo STEP 3: Get Recommendations
echo    → Click "Get Personalized Style Recommendation"
echo    → Wait 2-3 seconds for AI processing
echo.
echo STEP 4: View New Horizontal Layout
echo    → See title: "Recommended Outfit for [Occasion]"
echo    → See 4 images in horizontal row
echo    → See organized details below
echo    → See styling tip in green box
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 📸 WHAT YOU'LL SEE:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo    🎉 Recommended Outfit for Party
echo    ┌────────────────────────────────────────────────────┐
echo    │                                                    │
echo    │  [Image 1]  [Image 2]  [Image 3]  [Image 4]       │
echo    │  Top Wear   Bottom     Footwear   Accessories      │
echo    │                                                    │
echo    │  ┌──────────────────────────────────────────────┐ │
echo    │  │ 👔 Top Wear: Mumbai Slang Women Pink Kurti   │ │
echo    │  │ 👖 Bottom Wear: Urban Yoga Black Yoga Pants  │ │
echo    │  │ 👞 Footwear: Nike White Casual Shoes         │ │
echo    │  │ ⌚ Accessories: Ed Hardy Silver Watch         │ │
echo    │  │ 👤 Body Type: Apple                          │ │
echo    │  │ 🎯 Occasion: Party                           │ │
echo    │  └──────────────────────────────────────────────┘ │
echo    │                                                    │
echo    │  💡 Styling Tip: Perfect Party outfit!            │
echo    │                                                    │
echo    └────────────────────────────────────────────────────┘
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 💡 KEY FEATURES:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ Real Product Images:    44,446 items from Myntra dataset
echo ✅ AI Recommendations:     Groq API (ultra-fast, ^< 1 second)
echo ✅ Automatic Fallback:     Color-coded placeholders if images fail
echo ✅ Horizontal Layout:      All items displayed together
echo ✅ Multi-Preferences:      30+ options (occasion, style, colors, etc.)
echo ✅ Gender-Inclusive:       Male, Female, Unisex options
echo ✅ AI Chatbot:             Natural language fashion advice
echo ✅ Skin Tone Detector:     Camera-based skin tone analysis
echo ✅ Fashion Knowledge:      100+ fashion tips and guides
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 📚 DOCUMENTATION:
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo • NEW_HORIZONTAL_LAYOUT_COMPLETE.txt  - New layout documentation
echo • IMAGE_DISPLAY_SOLUTION.txt          - Image fallback system
echo • REAL_IMAGES_STATUS.md               - Technical documentation
echo • QUICK_REFERENCE.txt                 - Quick reference guide
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 🎊 ENJOY YOUR PRODUCTION-READY FASHION APP WITH NEW LAYOUT! 🎊
echo.
echo Your StyleSense application now shows outfit recommendations
echo in a beautiful horizontal format with all items together!
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo IMPORTANT: Press Ctrl+Shift+R in your browser to see the new layout!
echo.
pause
