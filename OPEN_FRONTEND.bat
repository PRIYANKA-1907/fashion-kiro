@echo off
echo ========================================
echo   Opening StyleSense Frontend Pages
echo ========================================
echo.
echo Opening Main App (index.html)...
start "" "%CD%\frontend\index.html"
timeout /t 2 /nobreak >nul

echo Opening AI Chatbot...
start "" "%CD%\frontend\chatbot.html"
timeout /t 1 /nobreak >nul

echo Opening Skin Tone Detector...
start "" "%CD%\frontend\skin-tone-detector.html"
timeout /t 1 /nobreak >nul

echo.
echo ========================================
echo   All pages opened in your browser!
echo ========================================
echo.
echo IMPORTANT: Press Ctrl+Shift+R to hard refresh
echo            and load the fixed JavaScript!
echo.
echo Backend running at: http://127.0.0.1:8000
echo.
pause
