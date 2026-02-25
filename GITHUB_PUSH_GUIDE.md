# 🚀 How to Push StyleSense to GitHub

## Step 1: Install Git

### Option A: Download Git for Windows
1. Go to: https://git-scm.com/download/win
2. Download the installer
3. Run the installer (use default settings)
4. Restart your command prompt/terminal after installation

### Option B: Install via Winget (if available)
```bash
winget install --id Git.Git -e --source winget
```

## Step 2: Configure Git (First Time Only)

After installing Git, open Command Prompt or PowerShell and run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and email (use the same email as your GitHub account).

## Step 3: Create a GitHub Repository

1. Go to: https://github.com
2. Log in to your account (or create one if you don't have it)
3. Click the "+" icon in the top right corner
4. Select "New repository"
5. Fill in the details:
   - **Repository name**: `stylesense-ai-fashion-recommender`
   - **Description**: "AI-powered fashion recommendation system with Indian market features"
   - **Visibility**: Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have files)
6. Click "Create repository"

## Step 4: Initialize Git in Your Project

Open Command Prompt or PowerShell in your project folder and run:

```bash
# Navigate to your project folder (if not already there)
cd "C:\Users\Rathi Devi S\Desktop\fashion kiro"

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: StyleSense AI Fashion Recommender with Indian market features"
```

## Step 5: Connect to GitHub and Push

After creating the repository on GitHub, you'll see instructions. Run these commands:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/stylesense-ai-fashion-recommender.git

# Push your code to GitHub
git push -u origin main
```

**Note**: Replace `YOUR_USERNAME` with your actual GitHub username.

If you get an error about "master" vs "main", run:
```bash
git branch -M main
git push -u origin main
```

## Step 6: Authentication

When you push for the first time, GitHub will ask for authentication:

### Option A: Personal Access Token (Recommended)
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "StyleSense Project"
4. Select scopes: Check "repo" (full control of private repositories)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. When Git asks for password, paste the token

### Option B: GitHub Desktop (Easier)
1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in
3. Click "Add" → "Add existing repository"
4. Select your project folder
5. Click "Publish repository"

---

## 📋 Quick Command Reference

### After Initial Setup, Use These Commands:

```bash
# Check status of your files
git status

# Add all changed files
git add .

# Commit changes with a message
git commit -m "Your commit message here"

# Push to GitHub
git push

# Pull latest changes from GitHub
git pull
```

### Common Commit Messages:
```bash
git commit -m "Add Indian Rupees pricing"
git commit -m "Add 16 color options"
git commit -m "Update body type options"
git commit -m "Fix: Resolve image loading issues"
git commit -m "Feature: Add brand and purchase information"
```

---

## 🔒 Important: Protect Your API Keys

Before pushing, you should protect your Groq API key!

### Create .gitignore file:

Run this command in your project folder:

```bash
echo backend/.env > .gitignore
echo backend/__pycache__/ >> .gitignore
echo *.pyc >> .gitignore
echo .env >> .gitignore
```

This prevents your `.env` file (which contains your API key) from being uploaded to GitHub.

### If you already pushed the .env file:

1. Remove it from Git tracking:
```bash
git rm --cached backend/.env
```

2. Add .gitignore:
```bash
echo backend/.env > .gitignore
git add .gitignore
git commit -m "Add .gitignore to protect API keys"
git push
```

3. **IMPORTANT**: Go to Groq and regenerate your API key since the old one was exposed!

---

## 📁 Recommended .gitignore Content

Create a file named `.gitignore` in your project root with this content:

```
# Environment variables
backend/.env
.env

# Python
backend/__pycache__/
*.pyc
*.pyo
*.pyd
__pycache__/
*.so
*.egg
*.egg-info/
dist/
build/

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db
desktop.ini

# Logs
*.log

# Temporary files
*.tmp
*.temp
```

---

## 🎯 Complete Workflow Example

Here's a complete example of pushing your project:

```bash
# 1. Navigate to project
cd "C:\Users\Rathi Devi S\Desktop\fashion kiro"

# 2. Create .gitignore first
echo backend/.env > .gitignore
echo backend/__pycache__/ >> .gitignore

# 3. Initialize Git
git init

# 4. Add all files
git add .

# 5. First commit
git commit -m "Initial commit: StyleSense AI Fashion Recommender

Features:
- AI-powered outfit recommendations using Groq API
- Indian market localization (Rupees, brands, platforms)
- 16 color options for personalized recommendations
- Enhanced outfit details (fabric, fit, care instructions)
- Brand and purchase information (online/offline)
- Skin tone detector
- AI chatbot assistant"

# 6. Rename branch to main (if needed)
git branch -M main

# 7. Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/stylesense-ai-fashion-recommender.git

# 8. Push to GitHub
git push -u origin main
```

---

## 🔄 Daily Workflow (After Initial Setup)

When you make changes to your project:

```bash
# 1. Check what changed
git status

# 2. Add changes
git add .

# 3. Commit with descriptive message
git commit -m "Update: Add more color options"

# 4. Push to GitHub
git push
```

---

## ❓ Troubleshooting

### Error: "git is not recognized"
- Git is not installed. Follow Step 1 above.

### Error: "failed to push some refs"
```bash
git pull origin main --rebase
git push
```

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/your-repo.git
```

### Error: Authentication failed
- Use Personal Access Token instead of password
- Or use GitHub Desktop for easier authentication

### Want to undo last commit?
```bash
git reset --soft HEAD~1
```

---

## 📚 Additional Resources

- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com/
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

## ✅ Checklist Before Pushing

- [ ] Git is installed
- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] .gitignore file created
- [ ] API keys protected (not in Git)
- [ ] All files committed
- [ ] Remote origin added
- [ ] Successfully pushed to GitHub

---

**Need Help?** If you encounter any issues, let me know the exact error message!
