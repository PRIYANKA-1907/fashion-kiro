# 🚀 Gemini AI Setup Guide for StyleSense

## Current Status ✅
- Backend server is running on http://127.0.0.1:8000
- Gemini AI integration code is complete
- Frontend updated to display accessories and AI badge

## Next Steps to Enable AI

### 1. Get Your Gemini API Key
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key

### 2. Configure the API Key
1. In the `backend` folder, create a new file named `.env`
2. Add this line (replace with your actual key):
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### 3. Restart the Backend Server
The server should auto-reload, but if not:
1. Stop the current server (Ctrl+C in the terminal)
2. Run: `python -m uvicorn main:app --reload`

### 4. Test the AI Integration
1. Open `frontend/index.html` in your browser
2. Upload any image
3. Select occasion and budget
4. Click "Get Style Recommendations"
5. You should see "✨ Powered by Gemini AI" at the bottom if AI is working

## How It Works

### Without API Key (Current State)
- Uses rule-based recommendations
- Basic outfit suggestions based on occasion/budget

### With API Key (AI-Powered)
- Gemini AI generates personalized styling advice
- More creative and detailed recommendations
- Context-aware suggestions
- Professional styling tips

## Troubleshooting

### If AI doesn't work:
1. Check if `.env` file exists in `backend` folder
2. Verify API key is correct (no extra spaces)
3. Check terminal for error messages
4. Make sure `google-generativeai` package is installed:
   ```bash
   pip install google-generativeai
   ```

### Check AI Status:
Visit http://127.0.0.1:8000 in browser
- Should show: `"ai_enabled": true` if configured correctly

## Features

✅ AI-powered outfit recommendations
✅ Occasion-based styling
✅ Budget-aware suggestions
✅ Accessories recommendations
✅ Professional styling tips
✅ Fallback to rule-based system if AI fails

Enjoy your AI-powered fashion stylist! 👗✨
