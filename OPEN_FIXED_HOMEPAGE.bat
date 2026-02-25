@echo off
echo ========================================
echo   OPENING FIXED HOMEPAGE
echo ========================================
echo.
echo The duplicate code issue has been fixed!
echo.
echo Opening homepage in your browser...
start "" "%CD%\frontend\index.html"
echo.
echo ========================================
echo   IMPORTANT!
echo ========================================
echo.
echo After the page opens, press:
echo   Ctrl + Shift + R
echo.
echo This will clear the cache and load the fixed version!
echo.
echo If you still see issues:
echo 1. Open browser console (F12)
echo 2. Check for error messages
echo 3. Try opening in Incognito mode (Ctrl+Shift+N)
echo.
echo Backend is running on: http://127.0.0.1:8000
echo.
pause
