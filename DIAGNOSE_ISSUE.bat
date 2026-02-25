@echo off
echo ========================================
echo   DIAGNOSING HOMEPAGE ISSUE
echo ========================================
echo.
echo Opening diagnostic test page...
echo.
start "" "%CD%\frontend\test.html"
timeout /t 2 /nobreak >nul
echo.
echo Test page opened!
echo.
echo This will help us find the problem.
echo.
echo In the test page:
echo 1. Check if backend connection works
echo 2. Click "Test Backend Connection"
echo 3. If backend fails, we need to restart it
echo 4. If backend works, click "Go to Main Page"
echo 5. Press F12 on main page to see errors
echo.
echo Tell me what you see!
echo.
pause
