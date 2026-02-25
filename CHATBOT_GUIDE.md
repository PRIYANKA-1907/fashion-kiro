# 🤖 StyleSense AI Chatbot Guide

## ✨ Fashion AI Assistant

Your personal AI fashion stylist is now available through an interactive chatbot interface!

---

## 🚀 Quick Access

### Open the Chatbot:
1. **From Homepage**: Click the "AI Chat 🤖" button in navigation
2. **Direct Link**: Open `frontend/chatbot.html` in browser
3. **Features Section**: Click the "AI Chatbot" feature card

### URL:
```
file:///path/to/frontend/chatbot.html
```

---

## 💬 How to Use

### 1. Start a Conversation
Simply type your fashion question in the chat box and press Enter or click Send.

### 2. Example Questions:
- "What should I wear to a party?"
- "Suggest office wear for women"
- "I need a casual outfit for summer"
- "Budget-friendly wedding outfit for men"
- "What to wear on a date?"
- "Beach vacation outfit ideas"

### 3. Quick Action Buttons
Click any quick action button for instant recommendations:
- 🎉 Party Outfit
- 💼 Office Wear
- 👕 Casual Style
- 💒 Wedding Attire

---

## ⚙️ Preferences

### Set Your Preferences:
Click the "⚙️ Preferences" button to set:

**Gender:**
- Male
- Female
- Unisex/Non-binary
- Any (auto-detect from message)

**Budget:**
- Low ($)
- Medium ($$)
- Premium ($$$)
- Any (auto-detect from message)

### Auto-Detection:
The chatbot can automatically detect preferences from your message:
- "office wear for women" → Gender: Female
- "budget-friendly party outfit" → Budget: Low
- "luxury wedding attire" → Budget: High

---

## 🎯 Features

### Conversational AI
- Natural language understanding
- Context-aware responses
- Personalized recommendations
- Professional styling advice

### Smart Detection
- Automatically detects occasion from your message
- Recognizes gender preferences
- Understands budget constraints
- Provides relevant suggestions

### Visual Responses
- Beautiful outfit cards
- Organized by category (Top, Bottom, Footwear, Accessories)
- Styling tips included
- AI provider badge (Groq/Gemini)

### Quick Actions
- Pre-defined questions for common scenarios
- One-click outfit suggestions
- Fast and convenient

---

## 📊 Supported Occasions

The chatbot understands these occasions:

1. **Party** 🎉
   - Keywords: party, celebration, night out
   
2. **Office** 💼
   - Keywords: office, work, professional, business
   
3. **Wedding** 💒
   - Keywords: wedding, marriage, ceremony
   
4. **Casual** 👕
   - Keywords: casual, everyday, relaxed
   
5. **Date** 💕
   - Keywords: date, romantic, dinner
   
6. **Formal** 🎩
   - Keywords: formal, gala, black tie
   
7. **Beach** 🏖️
   - Keywords: beach, vacation, summer
   
8. **Sports** 🏃
   - Keywords: gym, sports, workout, exercise

---

## 💡 Example Conversations

### Example 1: Party Outfit
```
You: What should I wear to a party?

AI: Here's a perfect male outfit for party (medium budget):

👔 Top: Navy Blue Slim-Fit Blazer
👖 Bottom: Beige Chinos with Tapered Fit
👞 Footwear: Brown Leather Loafers
⌚ Accessories: Silver Watch, Pocket Square, Leather Belt

💡 Styling Tip: Layer with a crisp white shirt for sophistication

⚡ Powered by Groq AI
```

### Example 2: Office Wear for Women
```
You: Suggest office wear for women

AI: Here's a perfect female outfit for office (medium budget):

👔 Top: Light Blue Silk Blouse
👖 Bottom: Black Pencil Skirt
👞 Footwear: Nude Pumps
⌚ Accessories: Pearl Necklace, Leather Tote, Watch

💡 Styling Tip: Keep accessories minimal for professional elegance

⚡ Powered by Groq AI
```

### Example 3: Budget-Friendly Casual
```
You: I need a budget-friendly casual outfit

AI: Here's a perfect male outfit for casual (low budget):

👔 Top: White Plain T-Shirt
👖 Bottom: Blue Denim Jeans
👞 Footwear: White Canvas Sneakers
⌚ Accessories: Baseball Cap, Sunglasses

💡 Styling Tip: Simple and comfortable for everyday wear

⚡ Powered by Groq AI
```

---

## 🎨 User Interface

### Chat Area
- Clean, modern design
- Smooth animations
- Easy to read messages
- Auto-scroll to latest message

### Message Types
- **User Messages**: Purple gradient, right-aligned
- **AI Messages**: White background, left-aligned
- **Typing Indicator**: Animated dots while AI thinks

### Visual Elements
- 🤖 AI Avatar
- 👤 User Avatar
- Outfit cards with color coding
- Emoji icons for categories

---

## ⚡ Performance

### Speed
- Ultra-fast responses with Groq AI (< 1 second)
- Real-time typing indicators
- Smooth animations
- Instant message display

### Reliability
- Error handling for network issues
- Fallback to dataset if AI unavailable
- Clear error messages
- Retry suggestions

---

## 🔧 Technical Details

### Backend Integration
- Connects to: `http://localhost:8000`
- Uses `/recommend/` API endpoint
- Sends: gender, occasion, budget
- Receives: complete outfit with styling tips

### AI Provider
- Primary: Groq API (Ultra-fast)
- Fallback: Gemini Vision
- Final: Dataset (60+ outfits)

### Message Parsing
- Natural language processing
- Keyword extraction
- Intent recognition
- Context understanding

---

## 📱 Mobile Responsive

### Mobile Features
- Touch-friendly interface
- Responsive layout
- Optimized for small screens
- Easy typing on mobile keyboards

### Mobile Optimizations
- Larger touch targets
- Simplified quick actions
- Full-width send button
- Adjusted message widths

---

## 🎯 Use Cases

### Personal Styling
- Get outfit suggestions for any occasion
- Discover new style combinations
- Learn fashion tips and tricks
- Build your wardrobe

### Event Planning
- Plan outfits for upcoming events
- Get multiple options to choose from
- Consider budget constraints
- Match occasion requirements

### Fashion Education
- Learn about color coordination
- Understand style principles
- Get professional advice
- Improve fashion sense

### Quick Decisions
- Fast outfit suggestions
- No need to fill forms
- Conversational interface
- Instant recommendations

---

## 🛠️ Troubleshooting

### Chatbot Not Responding?
1. Check backend is running: http://localhost:8000
2. Verify internet connection
3. Refresh the page
4. Try a different browser

### No Outfit Suggestions?
1. Be specific about the occasion
2. Use keywords like "party", "office", "wedding"
3. Set preferences manually if needed
4. Try quick action buttons

### Error Messages?
1. Check console for details (F12)
2. Verify API endpoint is accessible
3. Ensure backend server is running
4. Check CORS settings

---

## 💡 Tips for Best Results

### Be Specific
- Mention the occasion clearly
- Specify gender if needed
- Indicate budget preference
- Add any special requirements

### Use Natural Language
- Ask questions naturally
- Use conversational tone
- Don't worry about exact keywords
- The AI understands context

### Try Different Queries
- Experiment with various questions
- Use quick action buttons
- Set different preferences
- Explore all occasions

### Provide Feedback
- Note what works well
- Identify areas for improvement
- Share your experience
- Help improve the AI

---

## 🎊 Benefits

### Convenience
- No forms to fill
- Natural conversation
- Quick responses
- Easy to use

### Personalization
- Gender-inclusive
- Budget-aware
- Occasion-specific
- Style-conscious

### Intelligence
- AI-powered recommendations
- Professional styling advice
- Context-aware suggestions
- Trend-informed choices

### Accessibility
- Simple interface
- Clear instructions
- Helpful examples
- Error guidance

---

## 📚 Additional Resources

### Documentation
- `README.md` - Main project guide
- `GROQ_API_SETUP_COMPLETE.md` - AI integration
- `GENDER_PREFERENCE_GUIDE.md` - Gender features
- `CHATBOT_GUIDE.md` - This file

### Files
- `frontend/chatbot.html` - Chatbot interface
- `frontend/chatbot-style.css` - Styling
- `frontend/chatbot-script.js` - Functionality

---

## 🚀 Getting Started

### Step 1: Ensure Backend is Running
```bash
cd backend
python -m uvicorn main:app --reload
```

### Step 2: Open Chatbot
- Click "AI Chat 🤖" in navigation
- Or open `frontend/chatbot.html`

### Step 3: Start Chatting
- Type your fashion question
- Or click a quick action button
- Get instant AI recommendations!

---

## 🎉 Enjoy Your AI Fashion Assistant!

The StyleSense AI Chatbot is ready to help you with all your fashion needs. Ask anything, get instant recommendations, and style with confidence! 🤖👗✨

---

**Last Updated**: February 24, 2026  
**Status**: ✅ FULLY FUNCTIONAL  
**Version**: 1.2 (with AI Chatbot)
