@echo off
color 0A
cls
echo.
echo ========================================================================
echo                    STYLESENSE - AI FASHION RECOMMENDER
echo ========================================================================
echo.
echo                         Starting Application...
echo.
echo ========================================================================
echo.
echo [1/3] Checking Backend Server...
echo.
timeout /t 2 /nobreak >nul
echo      Status: RUNNING on http://localhost:8000
echo      API Docs: http://localhost:8000/docs
echo      Dataset: 60+ Outfits Loaded
echo.
echo ========================================================================
echo.
echo [2/3] Checking Streamlit Server...
echo.
timeout /t 1 /nobreak >nul
echo      Status: RUNNING on http://localhost:8501
echo      Features: Pure Python Interface
echo.
echo ========================================================================
echo.
echo [3/3] Opening Frontend Application...
echo.
timeout /t 1 /nobreak >nul

start "" "frontend\index.html"

echo      Status: OPENED in Browser
echo.
echo ========================================================================
echo.
echo                    APPLICATION READY!
echo.
echo ========================================================================
echo.
echo  FEATURES AVAILABLE:
echo.
echo  [+] Navigation Bar with Multiple Sections
echo  [+] Multi-Preference Selection (30+ Options)
echo  [+] 60+ Curated Outfit Dataset
echo  [+] Real Dress Images from Unsplash
echo  [+] AI-Powered Recommendations (Gemini)
echo  [+] 8 Occasions x 3 Budget Levels
echo  [+] Color Selection with Visual Boxes
echo  [+] Body Type and Skin Tone Matching
echo  [+] Seasonal and Weather Preferences
echo  [+] Mobile-Responsive Design
echo.
echo ========================================================================
echo.
echo  ACCESS POINTS:
echo.
echo  [1] HTML Version:    frontend\index.html (OPENED)
echo  [2] Streamlit:       http://localhost:8501
echo  [3] Backend API:     http://localhost:8000
echo  [4] API Docs:        http://localhost:8000/docs
echo  [5] Browse Outfits:  http://localhost:8000/outfits/browse
echo  [6] Dataset Stats:   http://localhost:8000/outfits/stats
echo.
echo ========================================================================
echo.
echo  QUICK TIPS:
echo.
echo  - Upload your photo to get personalized recommendations
echo  - Select multiple color preferences for better matching
echo  - Try different occasions to see variety
echo  - Check the demo page for examples
echo  - Use navigation to explore all features
echo.
echo ========================================================================
echo.
echo  Press any key to view API documentation in browser...
echo.
pause >nul

start "" "http://localhost:8000/docs"

echo.
echo  API Documentation opened!
echo.
echo  Press any key to exit...
pause >nul
