# 👗 StyleSense AI Fashion Recommender

An AI-powered fashion recommendation system that provides personalized outfit suggestions based on user preferences, occasion, and budget. Specially localized for the Indian market with Rupee pricing, Indian brands, and local shopping platforms.

![StyleSense Banner](https://via.placeholder.com/1200x300/667eea/ffffff?text=StyleSense+AI+Fashion+Recommender)

## ✨ Features

### Core Features
- 🤖 **AI-Powered Recommendations** - Uses Groq AI (Llama 3.3) for intelligent styling suggestions
- 📸 **Image Upload** - Upload your photo for personalized recommendations
- 🎨 **16 Color Options** - Select multiple favorite colors for better matching
- 💰 **Budget-Friendly** - Three budget tiers with Indian Rupee (₹) pricing
- 👔 **Occasion-Based** - Recommendations for Party, Office, Wedding, Casual, and more
- 🛍️ **Shopping Information** - Online platforms and offline stores for each item

### Indian Market Localization
- 💵 **Indian Rupees (₹)** - All pricing in INR
  - Low Budget: ₹6,000 - ₹16,000
  - Medium Budget: ₹16,000 - ₹48,000
  - Premium: ₹48,000 - ₹1,60,000+
- 🏪 **Indian Brands** - Pantaloons, Fabindia, W for Woman, Sabyasachi, Manish Malhotra
- 🛒 **Online Platforms** - Myntra, Ajio, Tata CLiQ, Nykaa Fashion, Flipkart Fashion
- 🏬 **Offline Stores** - Shoppers Stop, Lifestyle, Westside, Central, Max Fashion

### Enhanced Outfit Details
- 🧵 **Fabric Suggestions** - Recommended materials for each item
- 📏 **Fit Recommendations** - Based on body type (Slim, Medium, Curvy, Plus Size)
- 💎 **Brand Suggestions** - Multiple brand options per budget tier
- 🌡️ **Season Suitability** - Best seasons for each outfit
- 🧼 **Care Instructions** - How to maintain your clothes
- 👠 **Footwear Details** - Type, heel height, comfort rating, material
- ⌚ **Accessories Details** - Complete items list with styling notes
- 🎨 **Color Psychology** - Meaning and impact of color choices

### Additional Tools
- 💬 **AI Chatbot** - Personal fashion assistant for instant advice
- 🎨 **Skin Tone Detector** - Discover your skin tone for better color recommendations

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- Modern web browser (Chrome, Firefox, Edge)
- Groq API key (free at https://console.groq.com)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/stylesense-ai-fashion-recommender.git
cd stylesense-ai-fashion-recommender
```

2. **Install Python dependencies**
```bash
cd backend
pip install fastapi uvicorn python-multipart groq python-dotenv
```

3. **Set up environment variables**
```bash
# Create .env file in backend folder
echo GROQ_API_KEY=your_groq_api_key_here > .env
```

4. **Start the backend server**
```bash
python -m uvicorn main:app --reload
```

The backend will run on http://127.0.0.1:8000

5. **Open the frontend**
- Navigate to the `frontend` folder
- Double-click `index.html` to open in your browser
- Or right-click and select "Open with" → Your browser

## 📁 Project Structure

```
stylesense-ai-fashion-recommender/
├── backend/
│   ├── main.py              # FastAPI backend with all logic
│   ├── .env                 # Environment variables (API keys)
│   └── .env.example         # Example environment file
├── frontend/
│   ├── index.html           # Main application page
│   ├── style.css            # Styling for main app
│   ├── script.js            # Frontend logic
│   ├── chatbot.html         # AI chatbot interface
│   ├── chatbot-style.css    # Chatbot styling
│   ├── chatbot-script.js    # Chatbot logic
│   ├── skin-tone-detector.html  # Skin tone analyzer
│   ├── skin-tone-style.css      # Skin tone styling
│   └── skin-tone-script.js      # Skin tone logic
├── docs/
│   ├── API_SPECIFICATION.md
│   ├── ARCHITECTURE_DIAGRAM.txt
│   ├── DATABASE_SCHEMA.sql
│   ├── DEPLOYMENT_GUIDE.md
│   └── TECHNICAL_IMPLEMENTATION_PLAN.md
├── .gitignore
├── README.md
└── HOW_TO_RUN.txt
```

## 🎯 Usage

1. **Upload Your Photo** - Click to upload or drag & drop
2. **Select Preferences**:
   - Gender (Male/Female/Unisex)
   - Occasion (Party, Office, Wedding, etc.)
   - Budget (Low/Medium/Premium)
3. **Choose Style Options**:
   - Select up to 16 colors
   - Pick your body type
   - Add special requirements
4. **Get Recommendations** - Click submit to receive AI-powered outfit suggestions
5. **View Details** - See complete information including:
   - Brand names
   - Online shopping platforms
   - Offline store locations
   - Fabric and fit details
   - Care instructions
   - Price ranges in ₹

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Groq AI** - Llama 3.3 70B model for AI recommendations
- **Python 3.8+** - Core programming language
- **Uvicorn** - ASGI server

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6+)** - Interactive functionality
- **Fetch API** - Backend communication

### AI & APIs
- **Groq API** - AI-powered styling suggestions
- **Llama 3.3 70B** - Large language model

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` folder:

```env
GROQ_API_KEY=your_groq_api_key_here
```

### API Endpoints

- `GET /` - Health check
- `POST /recommend/` - Get outfit recommendations
- `GET /stats/` - Get system statistics

## 📊 Features Breakdown

### Budget Tiers (Indian Rupees)

| Tier | Price Range per Item | Total Outfit Cost |
|------|---------------------|-------------------|
| Low | ₹1,500 - ₹4,000 | ₹6,000 - ₹16,000 |
| Medium | ₹4,000 - ₹12,000 | ₹16,000 - ₹48,000 |
| High | ₹12,000 - ₹40,000+ | ₹48,000 - ₹1,60,000+ |

### Supported Occasions
- Party
- Office/Work
- Wedding/Traditional
- Casual/Everyday
- Date Night
- Formal Event
- Beach/Vacation
- Sports/Gym

### Body Types
- Slim
- Medium
- Curvy
- Plus Size

### Color Options (16 Total)
Black, White, Blue, Red, Green, Yellow, Pink, Purple, Orange, Brown, Grey, Beige, Maroon, Navy, Teal, Gold

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Groq for providing the AI API
- FastAPI for the excellent web framework
- The open-source community

## 📞 Support

For support, email your.email@example.com or open an issue in the repository.

## 🔮 Future Enhancements

- [ ] Real product dataset integration
- [ ] User authentication and saved preferences
- [ ] Outfit history and favorites
- [ ] Social sharing features
- [ ] Mobile app version
- [ ] Virtual try-on using AR
- [ ] Size recommendation system
- [ ] Multi-language support

---

Made with ❤️ for fashion enthusiasts in India
