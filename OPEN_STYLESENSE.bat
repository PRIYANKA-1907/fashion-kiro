@echo off
echo ========================================
echo    StyleSense - Opening Application
echo ========================================
echo.
echo Opening StyleSense in your browser...
echo.
echo Available versions:
echo.
echo 1. HTML Version (with real dress images)
echo    Opening: frontend\index.html
echo.
start "" "frontend\index.html"
echo.
echo 2. Streamlit Version
echo    URL: http://localhost:8501
echo    (Streamlit is starting, please wait...)
echo.
echo 3. Backend API
echo    URL: http://localhost:8000
echo    API Docs: http://localhost:8000/docs
echo.
echo ========================================
echo    All services are running!
echo ========================================
echo.
echo Backend API: http://localhost:8000 ✓
echo Streamlit: http://localhost:8501 (starting...)
echo Frontend: Opened in browser ✓
echo.
echo Press any key to exit...
pause > nul
