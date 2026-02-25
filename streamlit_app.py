import streamlit as st
import google.generativeai as genai
from PIL import Image
import os
import io
import requests

# Page configuration
st.set_page_config(
    page_title="StyleSense - AI Fashion Recommender",
    page_icon="👗",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
<style>
    .main {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .stApp {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .outfit-card {
        background: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin: 10px;
        text-align: center;
    }
    .outfit-image {
        border-radius: 10px;
        width: 100%;
        height: 250px;
        object-fit: cover;
    }
    h1, h2, h3 {
        color: white !important;
    }
    .stButton>button {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 10px 30px;
        border-radius: 8px;
        font-weight: 600;
    }
</style>
""", unsafe_allow_html=True)

# Initialize session state
if 'recommendations' not in st.session_state:
    st.session_state.recommendations = None

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    vision_model = genai.GenerativeModel('gemini-1.5-flash')
else:
    vision_model = None

def get_outfit_images(outfit_item, category):
    """Generate image URLs for outfit items"""
    base_url = "https://source.unsplash.com/400x500/?"
    
    search_terms = {
        "top": f"{outfit_item},fashion,clothing,shirt,top",
        "bottom": f"{outfit_item},fashion,pants,trousers",
        "footwear": f"{outfit_item},fashion,shoes,footwear",
        "accessories": f"{outfit_item},fashion,accessories"
    }
    
    search_query = search_terms.get(category, outfit_item)
    return f"{base_url}{search_query.replace(' ', ',')}"

def get_recommendations(image, occasion, budget):
    """Get outfit recommendations using AI or fallback"""
    
    # Try AI first if available
    if vision_model:
        try:
            prompt = f"""You are a professional fashion stylist analyzing this image. Based on the person's style, body type, and preferences shown in the image, suggest a complete outfit for:

Occasion: {occasion}
Budget: {budget}

Analyze the image and provide personalized recommendations in this EXACT format:
Top: [specific clothing item with color and style]
Bottom: [specific clothing item with color and style]
Footwear: [specific shoe type with color]
Accessories: [2-3 accessories]
Styling Tip: [one sentence personalized styling advice based on the image]

Make it practical, trendy, and suitable for the occasion and budget."""

            response = vision_model.generate_content([prompt, image])
            ai_response = response.text
            
            # Parse AI response
            lines = ai_response.strip().split('\n')
            outfit = {}
            styling_tip = ""
            
            for line in lines:
                if ':' in line:
                    key, value = line.split(':', 1)
                    key = key.strip().lower()
                    value = value.strip()
                    
                    if 'top' in key:
                        outfit['top'] = value
                    elif 'bottom' in key:
                        outfit['bottom'] = value
                    elif 'footwear' in key or 'shoe' in key:
                        outfit['footwear'] = value
                    elif 'accessor' in key:
                        outfit['accessories'] = value
                    elif 'tip' in key or 'advice' in key:
                        styling_tip = value
            
            if outfit:
                return outfit, styling_tip, True
                
        except Exception as e:
            st.warning(f"AI analysis unavailable: {str(e)}")
    
    # Fallback recommendations
    recommendations = {
        "Party": {
            "Low": {"top": "Printed Shirt", "bottom": "Dark Jeans", "footwear": "Sneakers", "accessories": "Watch, Belt"},
            "Medium": {"top": "Navy Blue Blazer", "bottom": "Beige Chinos", "footwear": "Brown Loafers", "accessories": "Watch, Pocket Square"},
            "High": {"top": "Designer Suit", "bottom": "Tailored Pants", "footwear": "Oxford Shoes", "accessories": "Cufflinks, Tie"}
        },
        "Office": {
            "Low": {"top": "Cotton Shirt", "bottom": "Formal Pants", "footwear": "Formal Shoes", "accessories": "Belt, Watch"},
            "Medium": {"top": "Linen Shirt", "bottom": "Dress Pants", "footwear": "Derby Shoes", "accessories": "Leather Belt, Watch"},
            "High": {"top": "Premium Suit", "bottom": "Wool Trousers", "footwear": "Brogues", "accessories": "Tie, Cufflinks"}
        },
        "Wedding": {
            "Low": {"top": "Kurta", "bottom": "Churidar", "footwear": "Mojari", "accessories": "Watch, Brooch"},
            "Medium": {"top": "Sherwani", "bottom": "Pajama", "footwear": "Jutti", "accessories": "Turban, Brooch"},
            "High": {"top": "Designer Sherwani", "bottom": "Silk Pajama", "footwear": "Embroidered Jutti", "accessories": "Turban, Jewelry"}
        },
        "Casual": {
            "Low": {"top": "T-Shirt", "bottom": "Jeans", "footwear": "Sneakers", "accessories": "Cap, Sunglasses"},
            "Medium": {"top": "Polo Shirt", "bottom": "Chinos", "footwear": "Casual Shoes", "accessories": "Watch, Sunglasses"},
            "High": {"top": "Designer Casual Shirt", "bottom": "Premium Jeans", "footwear": "Designer Sneakers", "accessories": "Watch, Belt"}
        }
    }
    
    outfit = recommendations.get(occasion, {}).get(budget, {
        "top": "White Shirt",
        "bottom": "Black Pants",
        "footwear": "Formal Shoes",
        "accessories": "Watch"
    })
    
    styling_tip = f"Perfect for {occasion} with a {budget} budget"
    return outfit, styling_tip, False

# Header
st.title("👗 StyleSense")
st.subheader("Your AI-Powered Fashion Assistant")

# Sidebar
with st.sidebar:
    st.header("📸 Upload & Configure")
    
    # Image upload
    uploaded_file = st.file_uploader("Upload Your Photo", type=['jpg', 'jpeg', 'png'])
    
    # Occasion selection
    occasion = st.selectbox(
        "Select Occasion",
        ["Party", "Office", "Wedding", "Casual"]
    )
    
    # Budget selection
    budget = st.selectbox(
        "Select Budget",
        ["Low", "Medium", "High"]
    )
    
    # Get recommendations button
    if st.button("✨ Get Style Recommendations", use_container_width=True):
        if uploaded_file is not None:
            with st.spinner("Analyzing your style..."):
                # Load image
                image = Image.open(uploaded_file)
                
                # Get recommendations
                outfit, styling_tip, ai_generated = get_recommendations(image, occasion, budget)
                
                # Store in session state
                st.session_state.recommendations = {
                    'outfit': outfit,
                    'styling_tip': styling_tip,
                    'ai_generated': ai_generated,
                    'occasion': occasion,
                    'budget': budget,
                    'image': image
                }
                
                st.success("Recommendations ready!")
        else:
            st.error("Please upload an image first!")
    
    # API Key status
    st.divider()
    if GEMINI_API_KEY:
        st.success("✅ AI Enabled")
    else:
        st.info("💡 Add GEMINI_API_KEY for AI analysis")

# Main content
if st.session_state.recommendations:
    rec = st.session_state.recommendations
    
    # Display uploaded image
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        st.image(rec['image'], caption="Your Photo", use_container_width=True)
    
    st.markdown("---")
    
    # Display recommendations header
    st.header(f"🎨 Your Personalized Style - {rec['occasion']} ({rec['budget']} Budget)")
    
    # Display outfit cards
    cols = st.columns(4)
    
    outfit_items = [
        ('top', '👔 Top Wear', rec['outfit'].get('top', 'N/A')),
        ('bottom', '👖 Bottom Wear', rec['outfit'].get('bottom', 'N/A')),
        ('footwear', '👞 Footwear', rec['outfit'].get('footwear', 'N/A')),
        ('accessories', '⌚ Accessories', rec['outfit'].get('accessories', 'N/A'))
    ]
    
    for idx, (category, title, description) in enumerate(outfit_items):
        with cols[idx]:
            # Get image URL
            image_url = get_outfit_images(description, category)
            
            # Display card
            st.markdown(f"""
            <div class="outfit-card">
                <img src="{image_url}" class="outfit-image" alt="{title}">
                <h3 style="color: #667eea; margin-top: 15px;">{title}</h3>
                <p style="color: #555;">{description}</p>
            </div>
            """, unsafe_allow_html=True)
    
    # Styling tip
    st.markdown("---")
    st.info(f"💡 **Styling Tip:** {rec['styling_tip']}")
    
    # Badges
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        if rec['ai_generated']:
            st.success("✨ Powered by Gemini AI")
            st.info("📸 Image Analyzed for Personalized Recommendations")
        else:
            st.info("💡 Using Smart Recommendations")

else:
    # Welcome screen
    st.markdown("""
    <div style="text-align: center; padding: 50px; background: white; border-radius: 20px; margin: 20px;">
        <h2 style="color: #667eea;">Welcome to StyleSense! 👗</h2>
        <p style="font-size: 1.2em; color: #666;">Upload your photo and get personalized outfit recommendations</p>
        <br>
        <h3 style="color: #764ba2;">Features:</h3>
        <ul style="text-align: left; display: inline-block; color: #555;">
            <li>📸 AI-powered image analysis</li>
            <li>🎨 Real dress images in recommendations</li>
            <li>🎯 Occasion-based styling</li>
            <li>💰 Budget-aware suggestions</li>
            <li>✨ Professional styling tips</li>
        </ul>
        <br><br>
        <p style="color: #888;">👈 Upload your photo in the sidebar to get started!</p>
    </div>
    """, unsafe_allow_html=True)

# Footer
st.markdown("---")
st.markdown("""
<div style="text-align: center; color: white; padding: 20px;">
    <p>Made with ❤️ using Streamlit & Gemini AI</p>
    <p style="font-size: 0.9em;">Images powered by Unsplash</p>
</div>
""", unsafe_allow_html=True)
