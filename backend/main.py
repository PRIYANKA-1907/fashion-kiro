from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
import random
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
groq_client = None
try:
    from groq import Groq
    groq_api_key = os.getenv("GROQ_API_KEY")
    if groq_api_key:
        groq_client = Groq(api_key=groq_api_key)
        print("✅ Groq API configured successfully!")
    else:
        print("⚠️ Groq API key not found in environment variables")
except ImportError:
    print("⚠️ Groq library not installed")
except Exception as e:
    print(f"⚠️ Groq API setup failed: {e}")

def get_placeholder_outfit(occasion, gender):
    """Generate a placeholder outfit based on occasion and gender"""
    
    # Define outfit templates by occasion
    outfit_templates = {
        "party": {
            "female": {
                "top": "Elegant Party Dress",
                "bottom": "N/A",
                "footwear": "High Heels",
                "accessories": "Statement Jewelry"
            },
            "male": {
                "top": "Dress Shirt",
                "bottom": "Formal Trousers",
                "footwear": "Dress Shoes",
                "accessories": "Watch & Tie"
            }
        },
        "casual": {
            "female": {
                "top": "Casual Blouse",
                "bottom": "Jeans",
                "footwear": "Sneakers",
                "accessories": "Casual Bag"
            },
            "male": {
                "top": "T-Shirt",
                "bottom": "Casual Pants",
                "footwear": "Casual Shoes",
                "accessories": "Baseball Cap"
            }
        },
        "office": {
            "female": {
                "top": "Professional Blouse",
                "bottom": "Pencil Skirt",
                "footwear": "Office Heels",
                "accessories": "Professional Bag"
            },
            "male": {
                "top": "Business Shirt",
                "bottom": "Formal Trousers",
                "footwear": "Oxford Shoes",
                "accessories": "Business Watch"
            }
        },
        "wedding": {
            "female": {
                "top": "Traditional Saree",
                "bottom": "N/A",
                "footwear": "Traditional Sandals",
                "accessories": "Gold Jewelry"
            },
            "male": {
                "top": "Kurta",
                "bottom": "Formal Pants",
                "footwear": "Traditional Shoes",
                "accessories": "Traditional Watch"
            }
        }
    }
    
    # Get template or use default
    template = outfit_templates.get(occasion.lower(), {})
    gender_template = template.get(gender.lower(), {})
    
    if not gender_template:
        # Default fallback
        gender_template = {
            "top": "Stylish Top",
            "bottom": "Matching Bottom",
            "footwear": "Comfortable Shoes",
            "accessories": "Coordinated Accessories"
        }
    
    return gender_template

def get_fabric_suggestion(occasion, item_type):
    """Get fabric suggestions based on occasion"""
    fabric_map = {
        "party": {
            "top": "Silk, Satin, Chiffon, Velvet",
            "bottom": "Silk, Polyester Blend, Crepe"
        },
        "casual": {
            "top": "Cotton, Linen, Jersey Knit",
            "bottom": "Denim, Cotton Twill, Stretch Cotton"
        },
        "office": {
            "top": "Cotton Blend, Polyester, Rayon",
            "bottom": "Wool Blend, Polyester, Cotton"
        },
        "wedding": {
            "top": "Silk, Brocade, Georgette, Organza",
            "bottom": "Silk, Satin, Crepe"
        }
    }
    return fabric_map.get(occasion, {}).get(item_type, "Cotton, Polyester Blend")

def get_fit_suggestion(body_type, item_type):
    """Get fit suggestions based on body type"""
    if not body_type:
        return "Regular Fit"
    
    fit_map = {
        "slim": {
            "top": "Fitted, Tailored, Slim Fit",
            "bottom": "Skinny, Slim Fit, Tapered"
        },
        "medium": {
            "top": "Regular Fit, Semi-Fitted",
            "bottom": "Straight Fit, Regular"
        },
        "curvy": {
            "top": "A-Line, Empire Waist, Wrap Style",
            "bottom": "Bootcut, Wide Leg, High Waist"
        },
        "plussize": {
            "top": "Relaxed Fit, Flowy, Empire Waist",
            "bottom": "Straight Leg, Bootcut, High Waist"
        }
    }
    return fit_map.get(body_type, {}).get(item_type, "Regular Fit")

def get_brand_suggestions(budget, item_type):
    """Get brand suggestions based on budget"""
    brand_map = {
        "low": ["H&M", "Zara", "Forever 21", "Uniqlo", "Pantaloons"],
        "medium": ["Mango", "Gap", "Banana Republic", "Fabindia", "W for Woman"],
        "high": ["Ralph Lauren", "Hugo Boss", "Ted Baker", "Sabyasachi", "Manish Malhotra"]
    }
    return brand_map.get(budget, brand_map["medium"])

def get_purchase_platforms(budget, item_type):
    """Get online platforms where items can be purchased"""
    platforms = {
        "low": ["Myntra", "Ajio", "Amazon Fashion", "Flipkart Fashion", "Meesho"],
        "medium": ["Myntra", "Ajio", "Tata CLiQ", "Nykaa Fashion", "Amazon Fashion"],
        "high": ["Tata CLiQ Luxury", "Pernia's Pop-Up Shop", "Aza Fashions", "Ogaan", "Myntra Luxe"]
    }
    return platforms.get(budget, platforms["medium"])

def get_offline_stores(budget):
    """Get offline store locations"""
    stores = {
        "low": ["Pantaloons", "Lifestyle", "Westside", "Max Fashion", "Reliance Trends"],
        "medium": ["Shoppers Stop", "Lifestyle", "Westside", "Central", "Brand Factory"],
        "high": ["Ensemble", "Ogaan", "Aza", "Carma", "Designer Boutiques"]
    }
    return stores.get(budget, stores["medium"])

def get_specific_brand_info(budget, item_type):
    """Get specific brand with purchase details"""
    brand_info = {
        "low": {
            "brand": "Zara / H&M",
            "price": "₹1,500 - ₹4,000",
            "online": ["Myntra", "Ajio", "Zara.com", "HM.com"],
            "offline": ["Zara Stores", "H&M Stores", "Select City Walk", "Phoenix Mall"]
        },
        "medium": {
            "brand": "Mango / Fabindia",
            "price": "₹4,000 - ₹12,000",
            "online": ["Myntra", "Ajio", "Tata CLiQ", "Mango.com", "Fabindia.com"],
            "offline": ["Mango Stores", "Fabindia Stores", "Shoppers Stop", "Lifestyle"]
        },
        "high": {
            "brand": "Sabyasachi / Manish Malhotra",
            "price": "₹12,000 - ₹40,000+",
            "online": ["Tata CLiQ Luxury", "Pernia's Pop-Up Shop", "Aza Fashions", "Ogaan"],
            "offline": ["Designer Boutiques", "Ensemble", "Aza Stores", "Ogaan Stores"]
        }
    }
    return brand_info.get(budget, brand_info["medium"])

def get_price_range(budget):
    """Get price range based on budget in Indian Rupees"""
    price_map = {
        "low": "₹1,500 - ₹4,000",
        "medium": "₹4,000 - ₹12,000",
        "high": "₹12,000 - ₹40,000+"
    }
    return price_map.get(budget, "₹4,000 - ₹12,000")

def get_care_instructions(occasion, item_type):
    """Get care instructions based on occasion and item"""
    care_map = {
        "party": "Dry clean recommended, Hand wash delicate fabrics, Store in garment bag",
        "casual": "Machine wash cold, Tumble dry low, Iron if needed",
        "office": "Machine wash or dry clean, Iron on medium heat, Hang to dry",
        "wedding": "Dry clean only, Professional pressing, Store in breathable garment bag"
    }
    return care_map.get(occasion, "Follow garment care label instructions")

def get_season_suitability(occasion):
    """Get season suitability"""
    season_map = {
        "party": "All Seasons (adjust fabric weight)",
        "casual": "Spring, Summer, Fall",
        "office": "All Seasons",
        "wedding": "Spring, Summer, Fall (Winter with layers)"
    }
    return season_map.get(occasion, "All Seasons")

def get_footwear_type(occasion, gender):
    """Get footwear type details"""
    footwear_map = {
        "party": {
            "female": "Stiletto Heels, Block Heels, Strappy Sandals",
            "male": "Oxford Shoes, Derby Shoes, Loafers"
        },
        "casual": {
            "female": "Sneakers, Flats, Sandals",
            "male": "Sneakers, Loafers, Boat Shoes"
        },
        "office": {
            "female": "Pumps, Block Heels, Loafers",
            "male": "Oxford Shoes, Derby Shoes, Brogues"
        },
        "wedding": {
            "female": "Embellished Heels, Traditional Sandals",
            "male": "Formal Shoes, Traditional Mojari"
        }
    }
    return footwear_map.get(occasion, {}).get(gender, "Comfortable Shoes")

def get_heel_height(occasion, gender):
    """Get heel height recommendation"""
    if gender.lower() != "female":
        return "N/A"
    
    heel_map = {
        "party": "3-4 inches (High Heels)",
        "casual": "Flat to 1 inch",
        "office": "2-3 inches (Medium Heels)",
        "wedding": "3-4 inches (High Heels)"
    }
    return heel_map.get(occasion, "2-3 inches")

def get_comfort_rating(occasion):
    """Get comfort rating for footwear"""
    comfort_map = {
        "party": "6/10 (Style over comfort)",
        "casual": "9/10 (Maximum comfort)",
        "office": "7/10 (Balanced)",
        "wedding": "5/10 (Style focused)"
    }
    return comfort_map.get(occasion, "7/10")

def get_footwear_material(occasion):
    """Get footwear material suggestions"""
    material_map = {
        "party": "Leather, Satin, Suede, Patent Leather",
        "casual": "Canvas, Mesh, Leather, Rubber",
        "office": "Leather, Suede, Synthetic Leather",
        "wedding": "Silk, Leather, Embellished Fabric"
    }
    return material_map.get(occasion, "Leather, Synthetic")

def get_accessory_items(occasion, gender):
    """Get detailed accessory items list"""
    accessory_map = {
        "party": {
            "female": ["Statement Necklace", "Earrings", "Clutch Bag", "Bracelet", "Ring"],
            "male": ["Watch", "Tie/Bow Tie", "Pocket Square", "Cufflinks", "Belt"]
        },
        "casual": {
            "female": ["Crossbody Bag", "Sunglasses", "Simple Jewelry", "Hair Accessories"],
            "male": ["Watch", "Baseball Cap", "Sunglasses", "Backpack"]
        },
        "office": {
            "female": ["Tote Bag", "Simple Jewelry", "Watch", "Scarf"],
            "male": ["Watch", "Tie", "Belt", "Briefcase"]
        },
        "wedding": {
            "female": ["Gold Jewelry Set", "Clutch", "Bangles", "Maang Tikka", "Earrings"],
            "male": ["Watch", "Brooch", "Pocket Square", "Traditional Accessories"]
        }
    }
    return accessory_map.get(occasion, {}).get(gender, ["Watch", "Bag", "Jewelry"])

def get_accessory_styling_notes(occasion):
    """Get accessory styling notes"""
    notes_map = {
        "party": "Go bold with statement pieces, Mix metals for modern look, Balance proportions",
        "casual": "Keep it minimal and functional, Layer delicate pieces, Choose versatile items",
        "office": "Professional and understated, Quality over quantity, Avoid excessive jewelry",
        "wedding": "Traditional and ornate, Coordinate with outfit color, Don't overdo it"
    }
    return notes_map.get(occasion, "Coordinate with outfit, Balance is key")

def get_color_psychology(color):
    """Get color psychology information"""
    psychology_map = {
        "Navy Blue": "Conveys trust, confidence, and professionalism. Perfect for making a strong impression.",
        "Black": "Represents elegance, sophistication, and power. Timeless and versatile.",
        "White": "Symbolizes purity, simplicity, and freshness. Creates a clean, modern look.",
        "Red": "Exudes confidence, passion, and energy. Makes a bold statement.",
        "Pink": "Represents femininity, romance, and playfulness. Soft and approachable.",
        "Green": "Symbolizes growth, harmony, and balance. Refreshing and calming.",
        "Blue": "Conveys calmness, stability, and trust. Professional yet approachable."
    }
    return psychology_map.get(color, "Creates a harmonious and balanced appearance.")

@app.get("/")
async def root():
    return {
        "message": "StyleSense API is running",
        "groq_enabled": groq_client is not None,
        "ai_provider": "Groq" if groq_client else "Placeholder System"
    }

@app.post("/recommend/")
async def recommend_style(
    file: UploadFile = File(...),
    gender: str = Form(...),
    occasion: str = Form(...),
    budget: str = Form(...),
    preferences: str = Form(None)
):
    # Read and process the uploaded image
    image_data = await file.read()
    
    # Prepare search criteria
    occasion_key = occasion.lower()
    budget_key = budget.lower()
    gender_key = gender.lower()
    
    # Parse preferences to get body type and color preferences
    body_type = None
    color_preferences = []
    if preferences:
        try:
            import json
            prefs = json.loads(preferences)
            body_type = prefs.get('bodyType', '').lower()
            color_preferences = prefs.get('colors', [])
        except:
            pass
    
    # Use placeholder outfit system
    outfit = get_placeholder_outfit(occasion_key, gender_key)
    
    # Get brand and purchase information
    brand_info = get_specific_brand_info(budget_key, "top")
    
    # Enhanced outfit details with more information
    outfit_details = {
        "top": {
            "name": outfit['top'],
            "fabric": get_fabric_suggestion(occasion_key, "top"),
            "fit": get_fit_suggestion(body_type, "top"),
            "brand_suggestions": get_brand_suggestions(budget_key, "top"),
            "price_range": get_price_range(budget_key),
            "care_instructions": get_care_instructions(occasion_key, "top"),
            "season": get_season_suitability(occasion_key),
            "brand_name": brand_info['brand'],
            "online_platforms": brand_info['online'],
            "offline_stores": brand_info['offline']
        },
        "bottom": {
            "name": outfit['bottom'],
            "fabric": get_fabric_suggestion(occasion_key, "bottom") if outfit['bottom'] != "N/A" else "N/A",
            "fit": get_fit_suggestion(body_type, "bottom") if outfit['bottom'] != "N/A" else "N/A",
            "brand_suggestions": get_brand_suggestions(budget_key, "bottom") if outfit['bottom'] != "N/A" else [],
            "price_range": get_price_range(budget_key) if outfit['bottom'] != "N/A" else "N/A",
            "care_instructions": get_care_instructions(occasion_key, "bottom") if outfit['bottom'] != "N/A" else "N/A",
            "season": get_season_suitability(occasion_key) if outfit['bottom'] != "N/A" else "N/A",
            "brand_name": brand_info['brand'] if outfit['bottom'] != "N/A" else "N/A",
            "online_platforms": brand_info['online'] if outfit['bottom'] != "N/A" else [],
            "offline_stores": brand_info['offline'] if outfit['bottom'] != "N/A" else []
        },
        "footwear": {
            "name": outfit['footwear'],
            "type": get_footwear_type(occasion_key, gender_key),
            "heel_height": get_heel_height(occasion_key, gender_key),
            "brand_suggestions": get_brand_suggestions(budget_key, "footwear"),
            "price_range": get_price_range(budget_key),
            "comfort_rating": get_comfort_rating(occasion_key),
            "material": get_footwear_material(occasion_key),
            "brand_name": brand_info['brand'],
            "online_platforms": get_purchase_platforms(budget_key, "footwear"),
            "offline_stores": get_offline_stores(budget_key)
        },
        "accessories": {
            "name": outfit['accessories'],
            "items": get_accessory_items(occasion_key, gender_key),
            "brand_suggestions": get_brand_suggestions(budget_key, "accessories"),
            "price_range": get_price_range(budget_key),
            "styling_notes": get_accessory_styling_notes(occasion_key),
            "brand_name": brand_info['brand'],
            "online_platforms": get_purchase_platforms(budget_key, "accessories"),
            "offline_stores": get_offline_stores(budget_key)
        }
    }
    
    # Use color preferences if provided, otherwise use defaults
    if color_preferences and len(color_preferences) > 0:
        colors = {
            "top": color_preferences[0] if len(color_preferences) > 0 else "Navy Blue",
            "bottom": color_preferences[1] if len(color_preferences) > 1 and outfit['bottom'] != "N/A" else ("Charcoal Gray" if outfit['bottom'] != "N/A" else "N/A"),
            "footwear": color_preferences[2] if len(color_preferences) > 2 else "Black",
            "accessories": color_preferences[3] if len(color_preferences) > 3 else "Silver"
        }
    else:
        # Create placeholder colors
        colors = {
            "top": "Navy Blue",
            "bottom": "Charcoal Gray" if outfit['bottom'] != "N/A" else "N/A",
            "footwear": "Black",
            "accessories": "Silver"
        }
    
    # Create color combination
    color_palette = [c for c in colors.values() if c != 'N/A']
    color_combination = " + ".join(color_palette)
    
    # Add color psychology
    color_psychology = get_color_psychology(colors['top'])
    
    # Create placeholder images with color-coded fallbacks
    outfit_images = {
        "top_image": "https://via.placeholder.com/300x200/FF69B4/FFFFFF?text=Top+Wear",
        "bottom_image": "https://via.placeholder.com/300x200/4169E1/FFFFFF?text=Bottom+Wear" if outfit['bottom'] != "N/A" else "https://via.placeholder.com/300x200/FF69B4/FFFFFF?text=Dress",
        "footwear_image": "https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Footwear",
        "accessories_image": "https://via.placeholder.com/300x200/FFD700/FFFFFF?text=Accessories",
        "top_fallback": "https://via.placeholder.com/300x200/FF69B4/FFFFFF?text=Top+Wear",
        "bottom_fallback": "https://via.placeholder.com/300x200/4169E1/FFFFFF?text=Bottom+Wear",
        "footwear_fallback": "https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Footwear",
        "accessories_fallback": "https://via.placeholder.com/300x200/FFD700/FFFFFF?text=Accessories"
    }
    
    # Determine dress style based on occasion
    style_guide = {
        "party": {
            "style": "Trendy & Vibrant",
            "description": "Bold colors, statement pieces, and eye-catching accessories",
            "tips": ["Mix textures", "Add metallic accents", "Choose comfortable yet stylish footwear"]
        },
        "formal": {
            "style": "Professional & Elegant",
            "description": "Classic colors, tailored fits, and minimal accessories",
            "tips": ["Stick to neutral tones", "Ensure proper fit", "Keep accessories subtle"]
        },
        "casual": {
            "style": "Relaxed & Comfortable",
            "description": "Easy-going colors, breathable fabrics, and practical accessories",
            "tips": ["Layer for versatility", "Choose comfortable footwear", "Keep it simple"]
        },
        "wedding": {
            "style": "Traditional & Festive",
            "description": "Rich colors, ethnic wear, and ornate accessories",
            "tips": ["Embrace traditional elements", "Coordinate colors", "Add statement jewelry"]
        },
        "date": {
            "style": "Romantic & Chic",
            "description": "Soft colors, flattering fits, and elegant accessories",
            "tips": ["Choose flattering silhouettes", "Add a pop of color", "Keep makeup natural"]
        },
        "office": {
            "style": "Business Casual",
            "description": "Professional colors, smart fits, and functional accessories",
            "tips": ["Maintain professional appearance", "Choose quality fabrics", "Keep it polished"]
        },
        "sports": {
            "style": "Athletic & Functional",
            "description": "Breathable fabrics, sporty colors, and performance accessories",
            "tips": ["Prioritize comfort", "Choose moisture-wicking fabrics", "Wear proper athletic shoes"]
        },
        "beach": {
            "style": "Breezy & Light",
            "description": "Light colors, flowing fabrics, and sun-protective accessories",
            "tips": ["Choose light fabrics", "Add sun protection", "Keep it airy and comfortable"]
        }
    }
    
    style_info = style_guide.get(occasion_key, {
        "style": "Versatile",
        "description": "Adaptable outfit suitable for various occasions",
        "tips": ["Mix and match", "Accessorize appropriately", "Dress for comfort"]
    })
    
    # Try to get AI-generated styling tip if Groq is available
    styling_tip = f"Perfect {occasion} outfit for {gender} with curated fashion recommendations!"
    
    if groq_client:
        try:
            outfit_desc = f"""Top: {outfit['top']} ({colors['top']})
Bottom: {outfit['bottom']} ({colors['bottom']})
Footwear: {outfit['footwear']} ({colors['footwear']})
Accessories: {outfit['accessories']} ({colors['accessories']})
Color Combination: {color_combination}
Style: {style_info['style']}
Occasion: {occasion}"""

            prompt = f"""You are a professional fashion stylist. I have selected this outfit for a {gender} going to a {occasion} event with a {budget} budget:

{outfit_desc}

Provide a detailed styling tip (2-3 sentences) that:
1. Explains why this color combination works well
2. Describes how the style suits the occasion
3. Gives one practical styling advice"""

            chat_completion = groq_client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="llama-3.3-70b-versatile",
                temperature=0.7,
                max_tokens=300,
            )
            
            styling_tip = chat_completion.choices[0].message.content.strip()
        except Exception as e:
            print(f"Groq API Error: {e}")
            styling_tip = f"{style_info['description']}. This {color_combination} color combination creates a harmonious look perfect for {occasion}."
    else:
        styling_tip = f"{style_info['description']}. This {color_combination} color combination creates a harmonious look perfect for {occasion}."
    
    return {
        "gender": gender,
        "occasion": occasion,
        "budget": budget,
        "body_type": body_type if body_type else "Not specified",
        "recommendation": outfit,
        "outfit_details": outfit_details,  # Enhanced detailed information
        "images": outfit_images,
        "colors": colors,
        "color_combination": color_combination,
        "color_psychology": color_psychology,  # Color meaning
        "style": style_info['style'],
        "style_description": style_info['description'],
        "styling_tips": style_info['tips'],
        "styling_tip": styling_tip,
        "ai_generated": groq_client is not None,
        "real_images": False,
        "outfit_id": "placeholder",
        "dataset_source": "placeholder_system",
        # Additional metadata
        "metadata": {
            "total_items": 4 if outfit['bottom'] != "N/A" else 3,
            "estimated_total_cost": get_estimated_total_cost(budget_key),
            "shopping_time": "2-3 hours",
            "versatility_score": get_versatility_score(occasion_key),
            "trend_status": "Current Season Trending"
        }
    }

def get_estimated_total_cost(budget):
    """Get estimated total cost for complete outfit in Indian Rupees"""
    cost_map = {
        "low": "₹6,000 - ₹16,000",
        "medium": "₹16,000 - ₹48,000",
        "high": "₹48,000 - ₹1,60,000+"
    }
    return cost_map.get(budget, "₹16,000 - ₹48,000")

def get_versatility_score(occasion):
    """Get versatility score for outfit"""
    score_map = {
        "party": "6/10 (Occasion-specific)",
        "casual": "10/10 (Highly versatile)",
        "office": "8/10 (Professional settings)",
        "wedding": "5/10 (Special occasions)"
    }
    return score_map.get(occasion, "7/10")

@app.get("/stats/")
async def get_outfit_stats():
    """Get statistics about available outfits"""
    return {
        "total_outfits": 0,
        "occasions": ["party", "casual", "office", "wedding", "formal", "date", "sports", "beach"],
        "genders": ["male", "female"],
        "system": "placeholder_based"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)