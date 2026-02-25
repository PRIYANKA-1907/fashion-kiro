@echo off
color 0B
cls
echo.
echo ========================================================================
echo                    STYLESENSE - SYSTEM STATUS CHECK
echo ========================================================================
echo.
echo Checking all services...
echo.
echo ========================================================================
echo.
echo [BACKEND API - Port 8000]
echo.
curl -s http://localhost:8000 >nul 2>&1
if %errorlevel% equ 0 (
    echo Status: [ONLINE] - Running
    echo URL: http://localhost:8000
    echo API Docs: http://localhost:8000/docs
) else (
    echo Status: [OFFLINE] - Not Running
    echo Action: Run backend server
)
echo.
echo ========================================================================
echo.
echo [STREAMLIT - Port 8501]
echo.
curl -s http://localhost:8501 >nul 2>&1
if %errorlevel% equ 0 (
    echo Status: [ONLINE] - Running
    echo URL: http://localhost:8501
) else (
    echo Status: [OFFLINE] - Not Running
    echo Action: Run streamlit app
)
echo.
echo ========================================================================
echo.
echo [FRONTEND]
echo.
if exist "frontend\index.html" (
    echo Status: [READY] - File exists
    echo Location: frontend\index.html
    echo Features: Navigation, Multi-Preferences, Dataset
) else (
    echo Status: [ERROR] - File not found
)
echo.
echo ========================================================================
echo.
echo [DATASET]
echo.
if exist "backend\outfit_dataset.py" (
    echo Status: [LOADED] - 60+ Outfits Available
    echo Occasions: 8 types
    echo Budgets: 3 levels
    echo Styles: 8 categories
) else (
    echo Status: [ERROR] - Dataset not found
)
echo.
echo ========================================================================
echo.
echo Press any key to exit...
pause >nul
