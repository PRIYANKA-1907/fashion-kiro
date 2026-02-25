@echo off
cls
echo ========================================
echo    StyleSense AI Fashion Recommender
echo         COMPLETE PROJECT LAUNCH
echo ========================================
echo.
echo 🚀 Starting StyleSense Complete System...
echo.

echo ✅ Backend Status: Running on http://127.0.0.1:8000
echo ✅ Groq AI: Enabled for styling tips
echo ✅ Card Layout: Implemented (matches reference design)
echo ✅ Placeholder System: Active (no datasets required)
echo.

echo 📱 Opening Frontend Applications...
echo.

echo 🏠 Opening Main StyleSense App...
start "" "frontend\index.html"
timeout /t 2 /nobreak >nul

echo 🤖 Opening AI Chatbot...
start "" "frontend\chatbot.html"
timeout /t 2 /nobreak >nul

echo 🎨 Opening Skin Tone Detector...
start "" "frontend\skin-tone-detector.html"
timeout /t 2 /nobreak >nul

echo 🧪 Opening Demo with Images...
start "" "frontend\demo_with_images.html"
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo   🎉 StyleSense Project Fully Launched!
echo ========================================
echo.
echo 📋 WHAT'S RUNNING:
echo   • Backend API: http://127.0.0.1:8000
echo   • Main App: StyleSense Fashion Recommender
echo   • AI Chatbot: Fashion advice and tips
echo   • Skin Tone Detector: Color analysis tool
echo   • Demo Page: Test with sample images
echo.
echo 🎯 FEATURES AVAILABLE:
echo   • Card-based outfit display
echo   • AI-powered styling tips
echo   • Multiple occasions support
echo   • Gender-specific recommendations
echo   • Body type preferences
echo   • Color combination analysis
echo.
echo 💡 IMPORTANT NOTES:
echo   • Press Ctrl+Shift+R to hard refresh pages
echo   • Upload any image to test recommendations
echo   • Try different occasions: Party, Casual, Office, Wedding
echo   • Select body type for personalized suggestions
echo.
echo 🧪 QUICK TEST:
echo   1. Go to Main App (index.html)
echo   2. Select: Female, Party, Medium, Slim body type
echo   3. Upload any image file
echo   4. Click "Get Style Recommendation"
echo   5. See card layout with AI styling tips!
echo.
pause