@echo off
echo ========================================
echo   STYLESENSE AI - QUICK ACCESS
echo ========================================
echo.
echo Opening all StyleSense pages...
echo.

REM Open main application
start "" "%CD%\frontend\index.html"
timeout /t 1 /nobreak >nul

REM Open chatbot
start "" "%CD%\frontend\chatbot.html"
timeout /t 1 /nobreak >nul

REM Open skin tone detector
start "" "%CD%\frontend\skin-tone-detector.html"

echo.
echo ========================================
echo   ALL PAGES OPENED!
echo ========================================
echo.
echo Main Application: index.html
echo AI Chatbot: chatbot.html
echo Skin Tone Detector: skin-tone-detector.html
echo.
echo Backend running on: http://127.0.0.1:8000
echo.
echo REMEMBER: Press Ctrl+Shift+R to see latest changes!
echo ========================================
echo.
pause
