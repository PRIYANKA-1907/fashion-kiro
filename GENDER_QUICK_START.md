# Gender Preference - Quick Start Guide

## 🚀 Quick Overview

Gender preference is now available in StyleSense! Users can select Male, Female, or Unisex/Non-binary for personalized fashion recommendations.

---

## ⚡ Quick Test (30 seconds)

### 1. Start Backend
```bash
cd backend
python -m uvicorn main:app --reload
```

### 2. Open Frontend
Double-click: `frontend/index.html`

### 3. Test It
1. Upload any photo
2. Select **Gender**: Male/Female/Unisex
3. Select **Occasion**: Party
4. Select **Budget**: Medium
5. Click **Get Personalized Style Recommendation**
6. ✅ See gender in preference summary!

---

## 📍 Where to Find It

### In the Form
- **Location**: Basic Preferences section (first field)
- **Label**: "Gender" with 👤 icon
- **Style**: Purple gradient background
- **Required**: Yes (must select)

### In the Results
- **Location**: Preference Summary section
- **Display**: "Gender: Male" (or Female/Unisex)
- **Icon**: ✓ checkmark

---

## 🎯 Gender Options

| Option | Description | Use Case |
|--------|-------------|----------|
| **Male** | Men's fashion | Masculine styling, men's wear |
| **Female** | Women's fashion | Feminine styling, women's wear |
| **Unisex/Non-binary** | Gender-neutral | Androgynous, inclusive fashion |

---

## 💡 What It Does

### With Gemini AI (if API key set)
- AI analyzes your photo
- Considers gender for recommendations
- Suggests gender-appropriate outfits
- Provides personalized styling tips

### Without AI (fallback)
- Uses outfit dataset
- Selects from 60+ curated outfits
- Currently male-focused dataset
- Female/unisex recommendations via AI only

---

## 🎨 Visual Features

- **Purple gradient** background
- **Person icon** (👤) before label
- **Bold text** for emphasis
- **Purple border** when focused
- **Validation colors** (red/green)
- **Mobile responsive**

---

## ✅ What's Working

- ✅ Gender field in form
- ✅ 3 gender options
- ✅ Required validation
- ✅ Visual styling
- ✅ JavaScript collection
- ✅ Backend integration
- ✅ AI prompt inclusion
- ✅ Results display
- ✅ Mobile responsive
- ✅ No errors

---

## 📁 Files Changed

| File | What Changed |
|------|--------------|
| `frontend/index.html` | Added gender dropdown field |
| `frontend/style.css` | Added purple gradient styling |
| `frontend/script.js` | Collects and sends gender |
| `backend/main.py` | Accepts and uses gender |

---

## 🔧 Technical Details

### Frontend
```javascript
// Collect gender
const gender = document.getElementById('gender').value;

// Send to backend
formData.append('gender', gender);
```

### Backend
```python
# Receive gender
gender: str = Form(...)

# Use in AI prompt
prompt = f"Gender: {gender}..."
```

---

## 🐛 Troubleshooting

### Gender field not showing?
- Clear browser cache
- Refresh page (Ctrl+F5)
- Check `frontend/index.html` exists

### Validation error?
- Gender is required
- Must select an option
- Cannot be empty

### Not in results?
- Check JavaScript console
- Verify backend is running
- Check API response

---

## 📚 More Information

- **Full Guide**: `GENDER_PREFERENCE_GUIDE.md`
- **Status**: `GENDER_FEATURE_STATUS.md`
- **Main README**: `README.md`

---

## 🎉 Success!

Gender preference is fully implemented and ready to use! Enjoy personalized, gender-inclusive fashion recommendations! 🌈👗✨

---

**Quick Links**:
- [Full Documentation](GENDER_PREFERENCE_GUIDE.md)
- [Implementation Status](GENDER_FEATURE_STATUS.md)
- [Main Project Guide](README.md)
