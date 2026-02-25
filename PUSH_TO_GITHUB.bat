@echo off
echo ========================================
echo   STYLESENSE - PUSH TO GITHUB
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Go to: https://git-scm.com/download/win
    echo 2. Download and install Git
    echo 3. Restart this script
    echo.
    pause
    exit /b 1
)

echo Git is installed! ✓
echo.

REM Check if this is first time setup
if not exist .git (
    echo This is your first time pushing to GitHub.
    echo.
    echo STEP 1: Configure Git
    echo ----------------------------------------
    set /p username="Enter your name: "
    set /p email="Enter your email: "
    
    git config --global user.name "%username%"
    git config --global user.email "%email%"
    
    echo.
    echo STEP 2: Initialize Git Repository
    echo ----------------------------------------
    git init
    echo Git repository initialized! ✓
    echo.
    
    echo STEP 3: Add all files
    echo ----------------------------------------
    git add .
    echo Files added! ✓
    echo.
    
    echo STEP 4: Create first commit
    echo ----------------------------------------
    git commit -m "Initial commit: StyleSense AI Fashion Recommender with Indian market features"
    echo First commit created! ✓
    echo.
    
    echo STEP 5: Rename branch to main
    echo ----------------------------------------
    git branch -M main
    echo Branch renamed to main! ✓
    echo.
    
    echo STEP 6: Add GitHub remote
    echo ----------------------------------------
    echo.
    echo Now you need to:
    echo 1. Go to https://github.com
    echo 2. Create a new repository named: stylesense-ai-fashion-recommender
    echo 3. DO NOT initialize with README
    echo 4. Copy the repository URL
    echo.
    set /p repo_url="Paste your GitHub repository URL here: "
    
    git remote add origin %repo_url%
    echo Remote added! ✓
    echo.
    
    echo STEP 7: Push to GitHub
    echo ----------------------------------------
    echo Pushing to GitHub...
    echo.
    git push -u origin main
    
    if %errorlevel% equ 0 (
        echo.
        echo ========================================
        echo   SUCCESS! ✓
        echo ========================================
        echo Your code is now on GitHub!
        echo Repository: %repo_url%
        echo.
    ) else (
        echo.
        echo ========================================
        echo   AUTHENTICATION NEEDED
        echo ========================================
        echo.
        echo If authentication failed, you need a Personal Access Token:
        echo 1. Go to: https://github.com/settings/tokens
        echo 2. Generate new token (classic)
        echo 3. Select 'repo' scope
        echo 4. Copy the token
        echo 5. Use it as password when Git asks
        echo.
        echo OR use GitHub Desktop for easier authentication:
        echo https://desktop.github.com/
        echo.
    )
) else (
    echo Git repository already exists.
    echo.
    echo Checking for changes...
    git status
    echo.
    
    set /p commit_msg="Enter commit message (or press Enter to skip): "
    
    if not "%commit_msg%"=="" (
        echo.
        echo Adding changes...
        git add .
        
        echo Committing changes...
        git commit -m "%commit_msg%"
        
        echo Pushing to GitHub...
        git push
        
        if %errorlevel% equ 0 (
            echo.
            echo ========================================
            echo   SUCCESS! ✓
            echo ========================================
            echo Changes pushed to GitHub!
            echo.
        ) else (
            echo.
            echo ERROR: Push failed!
            echo Try: git pull origin main --rebase
            echo Then run this script again.
            echo.
        )
    ) else (
        echo No changes to commit.
    )
)

echo.
pause
