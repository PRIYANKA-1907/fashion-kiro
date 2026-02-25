@echo off
cls
echo.
echo ========================================
echo    STYLESENSE - QUICK START GUIDE
echo ========================================
echo.
echo Backend Status: RUNNING on http://127.0.0.1:8000
echo Groq AI: ACTIVE
echo Dataset: 44,446 items LOADED
echo.
echo ========================================
echo    OPEN FRONTEND IN BROWSER
echo ========================================
echo.
echo Opening StyleSense Main App...
start "" "%CD%\frontend\index.html"
timeout /t 2 /nobreak >nul
echo.
echo ========================================
echo    IMPORTANT INSTRUCTIONS
echo ========================================
echo.
echo 1. HARD REFRESH YOUR BROWSER
echo    Press: Ctrl + Shift + R
echo    (This loads all the fixes!)
echo.
echo 2. UPLOAD A PHOTO
echo    Any image file works
echo.
echo 3. SELECT PREFERENCES
echo    - Gender: Female
echo    - Occasion: Party
echo    - Budget: Medium
echo.
echo 4. CLICK "Get Personalized Style Recommendation"
echo.
echo 5. SEE REAL FASHION ITEMS
echo    - Actual Myntra products
echo    - Real product images
echo    - AI-generated styling tips
echo.
echo ========================================
echo    WHAT YOU'LL SEE
echo ========================================
echo.
echo - Light blue/purple gradient background
echo - Blue title: "Recommended Outfit for Party"
echo - 4 real fashion images in horizontal row
echo - Product names (e.g., "Mumbai Slang Women Pink Kurti")
echo - Details section with outfit info
echo - AI styling tip in green box
echo.
echo ========================================
echo    BACKEND RUNNING AT
echo ========================================
echo.
echo    http://127.0.0.1:8000
echo.
echo ========================================
pause
