const API_URL = 'http://localhost:8000';
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const preferencesPanel = document.getElementById('preferencesPanel');

// Fashion Knowledge Base
const FASHION_KNOWLEDGE = {
    colorTheory: {
        complementary: {
            red: ['green', 'teal'],
            blue: ['orange', 'coral'],
            yellow: ['purple', 'violet'],
            green: ['red', 'pink'],
            purple: ['yellow', 'gold'],
            orange: ['blue', 'navy']
        },
        skinTones: {
            fair: {
                best: ['pastels', 'soft pinks', 'light blues', 'lavender', 'mint green'],
                avoid: ['neon colors', 'very dark colors'],
                metals: 'silver, white gold, platinum'
            },
            medium: {
                best: ['bright red', 'cobalt blue', 'emerald', 'purple', 'orange'],
                avoid: ['muddy browns', 'dull grays'],
                metals: 'gold, copper, bronze'
            },
            tan: {
                best: ['fuchsia', 'turquoise', 'bright yellow', 'royal blue', 'white'],
                avoid: ['dull tones', 'colors too close to skin tone'],
                metals: 'gold, brass, copper'
            },
            deep: {
                best: ['electric blue', 'bright white', 'neon colors', 'magenta', 'gold'],
                avoid: ['very dark colors without contrast'],
                metals: 'gold, brass, statement pieces'
            }
        }
    },
    
    bodyTypes: {
        hourglass: {
            description: 'Balanced bust and hips with defined waist',
            best: ['wrap dresses', 'belted styles', 'fitted tops', 'high-waisted bottoms'],
            avoid: ['boxy shapes', 'shapeless clothing'],
            tips: 'Emphasize your waist with belts and fitted styles'
        },
        pear: {
            description: 'Hips wider than shoulders',
            best: ['A-line skirts', 'boat neck tops', 'statement sleeves', 'dark bottoms'],
            avoid: ['tight bottoms', 'skinny jeans', 'cargo pants'],
            tips: 'Draw attention upward with interesting necklines and patterns'
        },
        apple: {
            description: 'Broader shoulders and bust, narrower hips',
            best: ['V-neck tops', 'empire waist', 'A-line dresses', 'bootcut pants'],
            avoid: ['tight tops', 'horizontal stripes on top', 'crop tops'],
            tips: 'Create balance by highlighting your legs and décolletage'
        },
        rectangle: {
            description: 'Shoulders, waist, and hips similar width',
            best: ['peplum tops', 'ruffles', 'layered looks', 'belted styles'],
            avoid: ['straight cuts', 'shapeless clothing'],
            tips: 'Create curves with strategic layering and belts'
        },
        inverted_triangle: {
            description: 'Broad shoulders, narrow hips',
            best: ['wide-leg pants', 'A-line skirts', 'V-necks', 'dark tops'],
            avoid: ['shoulder pads', 'boat necks', 'cap sleeves'],
            tips: 'Balance proportions by adding volume to lower body'
        }
    },
    
    occasions: {
        party: {
            dos: ['Bold colors', 'Statement accessories', 'Trendy styles', 'Confidence'],
            donts: ['Overly casual', 'Too formal', 'Uncomfortable shoes'],
            tips: 'Choose something that makes you feel confident and allows you to move freely',
            mustHaves: ['Statement jewelry', 'Clutch bag', 'Heels or dressy flats']
        },
        office: {
            dos: ['Professional cuts', 'Neutral colors', 'Polished look', 'Comfortable fabrics'],
            donts: ['Too revealing', 'Wrinkled clothes', 'Loud patterns', 'Flip flops'],
            tips: 'Invest in quality basics and add personality with accessories',
            mustHaves: ['Blazer', 'White shirt', 'Black pants', 'Professional bag']
        },
        wedding: {
            dos: ['Elegant styles', 'Appropriate length', 'Dressy fabrics', 'Formal shoes'],
            donts: ['White/cream (unless bride)', 'Too casual', 'Overly revealing'],
            tips: 'Check dress code and venue. When in doubt, slightly overdressed is better',
            mustHaves: ['Formal dress/suit', 'Dressy shoes', 'Elegant accessories']
        },
        casual: {
            dos: ['Comfortable fit', 'Clean and neat', 'Personal style', 'Layering'],
            donts: ['Stained clothes', 'Too sloppy', 'Ill-fitting items'],
            tips: 'Casual doesn\'t mean careless. Keep it neat and put-together',
            mustHaves: ['Good jeans', 'Basic tees', 'Sneakers', 'Casual jacket']
        },
        date: {
            dos: ['Flattering fit', 'Confidence', 'Personal style', 'Appropriate for venue'],
            donts: ['Too revealing', 'Uncomfortable', 'Overdressed for venue'],
            tips: 'Wear something that makes you feel attractive and comfortable',
            mustHaves: ['Flattering outfit', 'Nice shoes', 'Subtle fragrance']
        }
    },
    
    fashionTerms: {
        'athleisure': 'Athletic-inspired clothing worn for everyday activities',
        'capsule wardrobe': 'Small collection of essential, versatile pieces',
        'color blocking': 'Wearing solid blocks of different colors together',
        'monochrome': 'Outfit in shades of one color',
        'layering': 'Wearing multiple pieces on top of each other',
        'statement piece': 'Bold item that draws attention',
        'minimalist': 'Simple, clean aesthetic with few accessories',
        'boho': 'Bohemian style with flowing fabrics and earthy tones',
        'preppy': 'Classic, collegiate-inspired style',
        'edgy': 'Bold, unconventional fashion choices',
        'smart casual': 'Polished but not formal attire',
        'business casual': 'Professional but relaxed office wear'
    },
    
    seasonalTips: {
        spring: {
            colors: ['pastels', 'light pink', 'mint green', 'lavender', 'soft yellow'],
            fabrics: ['cotton', 'linen', 'light denim'],
            mustHaves: ['light jacket', 'floral prints', 'ankle boots', 'sunglasses'],
            tips: 'Layer for unpredictable weather. Embrace florals and pastels.'
        },
        summer: {
            colors: ['bright colors', 'white', 'coral', 'turquoise', 'yellow'],
            fabrics: ['linen', 'cotton', 'breathable materials'],
            mustHaves: ['sundress', 'shorts', 'sandals', 'sunhat', 'sunglasses'],
            tips: 'Choose breathable fabrics. Protect from sun with hats and light layers.'
        },
        fall: {
            colors: ['burgundy', 'mustard', 'olive green', 'rust', 'brown'],
            fabrics: ['wool', 'corduroy', 'suede', 'denim'],
            mustHaves: ['boots', 'sweaters', 'scarves', 'leather jacket'],
            tips: 'Perfect for layering. Embrace rich, warm tones and textures.'
        },
        winter: {
            colors: ['navy', 'black', 'gray', 'burgundy', 'forest green'],
            fabrics: ['wool', 'cashmere', 'fleece', 'heavy knits'],
            mustHaves: ['coat', 'boots', 'gloves', 'scarf', 'warm layers'],
            tips: 'Layer for warmth. Invest in quality outerwear and accessories.'
        }
    },
    
    trends2024: [
        'Oversized blazers and structured shoulders',
        'Sheer and transparent fabrics',
        'Bold prints and patterns',
        'Sustainable and eco-friendly fashion',
        'Y2K revival (low-rise jeans, mini skirts)',
        'Monochrome outfits',
        'Statement sleeves',
        'Metallic and shimmer',
        'Utility and cargo styles',
        'Vintage and thrifted pieces'
    ],
    
    stylingTips: [
        'The rule of thirds: Balance your outfit by dividing it into thirds',
        'Invest in quality basics: Good jeans, white tee, black blazer',
        'Accessorize strategically: One statement piece is enough',
        'Fit is everything: Tailored clothes look more expensive',
        'Mix high and low: Combine designer with affordable pieces',
        'Know your colors: Stick to colors that complement your skin tone',
        'Less is more: Don\'t over-accessorize',
        'Confidence is key: Wear what makes you feel good',
        'Build a capsule wardrobe: Versatile pieces that mix and match',
        'Take care of your clothes: Proper storage and cleaning extends life'
    ],
    
    // NEW: Body Type Identification Guide
    bodyTypeIdentification: {
        howToMeasure: [
            '1. Shoulders: Measure across the widest part of your shoulders',
            '2. Bust: Measure around the fullest part of your bust',
            '3. Waist: Measure around the narrowest part of your waist',
            '4. Hips: Measure around the fullest part of your hips'
        ],
        identificationSteps: {
            hourglass: 'Bust and hips are nearly equal, waist is significantly smaller (at least 25% smaller)',
            pear: 'Hips are larger than bust, waist is well-defined',
            apple: 'Bust is larger than hips, waist is not well-defined, weight carried in midsection',
            rectangle: 'Bust, waist, and hips are similar measurements, minimal curves',
            inverted_triangle: 'Shoulders/bust are wider than hips, athletic build'
        },
        visualCues: {
            hourglass: 'Curves in and out, defined waist, balanced proportions',
            pear: 'Smaller upper body, fuller lower body, defined waist',
            apple: 'Fuller midsection, slimmer legs, broad shoulders',
            rectangle: 'Straight up and down, athletic, minimal waist definition',
            inverted_triangle: 'Broad shoulders, narrow hips, athletic upper body'
        }
    },
    
    // NEW: Skin Tone Detection Guide
    skinToneDetection: {
        methods: {
            veinTest: {
                name: 'Vein Test (Undertone)',
                steps: [
                    'Look at the veins on your wrist in natural light',
                    'Green veins = Warm undertone',
                    'Blue/purple veins = Cool undertone',
                    'Both colors = Neutral undertone'
                ]
            },
            jewelryTest: {
                name: 'Jewelry Test',
                steps: [
                    'Which looks better on you?',
                    'Gold jewelry = Warm undertone',
                    'Silver jewelry = Cool undertone',
                    'Both look good = Neutral undertone'
                ]
            },
            whiteTest: {
                name: 'White Paper Test',
                steps: [
                    'Hold white paper next to your face',
                    'Skin looks yellow/golden = Warm undertone',
                    'Skin looks pink/rosy = Cool undertone',
                    'Skin looks gray = Neutral undertone'
                ]
            },
            sunTest: {
                name: 'Sun Reaction Test',
                steps: [
                    'How does your skin react to sun?',
                    'Burns easily, tans minimally = Fair/Cool',
                    'Burns then tans = Light/Neutral',
                    'Tans easily, rarely burns = Medium-Deep/Warm'
                ]
            }
        },
        fitzpatrickScale: {
            type1: 'Very Fair - Always burns, never tans',
            type2: 'Fair - Usually burns, tans minimally',
            type3: 'Light - Sometimes burns, tans gradually',
            type4: 'Medium - Rarely burns, tans easily',
            type5: 'Tan - Very rarely burns, tans very easily',
            type6: 'Deep - Never burns, deeply pigmented'
        },
        undertones: {
            warm: {
                characteristics: 'Golden, yellow, peachy undertones',
                bestColors: ['warm reds', 'oranges', 'yellows', 'olive green', 'warm browns', 'coral'],
                metals: 'Gold, brass, copper',
                celebrities: 'Jennifer Lopez, Beyoncé, Jessica Alba'
            },
            cool: {
                characteristics: 'Pink, red, bluish undertones',
                bestColors: ['blues', 'purples', 'emerald green', 'magenta', 'cool grays', 'true white'],
                metals: 'Silver, white gold, platinum',
                celebrities: 'Anne Hathaway, Lupita Nyongo, Mindy Kaling'
            },
            neutral: {
                characteristics: 'Mix of warm and cool, balanced',
                bestColors: ['most colors work', 'jade green', 'dusty pink', 'soft white', 'taupe'],
                metals: 'Both gold and silver',
                celebrities: 'Kerry Washington, Drew Barrymore, Rihanna'
            }
        }
    },
    
    // NEW: Pattern Selection Guide
    patternGuide: {
        bodyTypePatterns: {
            hourglass: {
                best: ['fitted patterns', 'wrap patterns', 'vertical stripes', 'small to medium prints'],
                avoid: ['oversized patterns', 'horizontal stripes across waist'],
                tips: 'Patterns that follow your curves look best'
            },
            pear: {
                best: ['patterns on top', 'horizontal stripes on top', 'bold prints on upper body', 'solid dark bottoms'],
                avoid: ['large patterns on hips', 'horizontal stripes on bottom'],
                tips: 'Draw attention upward with patterns'
            },
            apple: {
                best: ['vertical stripes', 'V-neck patterns', 'diagonal patterns', 'small prints'],
                avoid: ['horizontal stripes', 'large patterns on midsection', 'busy prints at waist'],
                tips: 'Vertical patterns elongate your torso'
            },
            rectangle: {
                best: ['color blocking', 'horizontal stripes', 'bold patterns', 'layered patterns'],
                avoid: ['single color head to toe', 'vertical stripes only'],
                tips: 'Patterns create the illusion of curves'
            },
            inverted_triangle: {
                best: ['patterns on bottom', 'horizontal stripes on legs', 'bold prints on lower body'],
                avoid: ['shoulder emphasis patterns', 'horizontal stripes on top'],
                tips: 'Balance with patterns on lower body'
            }
        },
        patternTypes: {
            stripes: {
                vertical: 'Elongates and slims - great for everyone',
                horizontal: 'Widens - use strategically where you want volume',
                diagonal: 'Slimming and dynamic - flattering on most body types'
            },
            florals: {
                small: 'Delicate and feminine - works for petite frames',
                large: 'Bold and statement-making - best for taller frames',
                tips: 'Scale of floral should match your frame size'
            },
            geometric: {
                description: 'Modern and structured',
                best: 'Rectangle and inverted triangle body types',
                tips: 'Creates visual interest and structure'
            },
            animal: {
                description: 'Bold and confident',
                tips: 'Use as accent or statement piece, not head-to-toe',
                best: 'Neutral base with animal print accessories'
            },
            polkaDots: {
                small: 'Subtle and classic - universally flattering',
                large: 'Playful and bold - best on smaller areas',
                tips: 'Smaller dots are more versatile'
            },
            plaid: {
                description: 'Classic and preppy',
                tips: 'Smaller plaids are more slimming than large ones',
                best: 'Great for casual and smart-casual looks'
            }
        },
        patternMixing: {
            rules: [
                'Mix different scales: pair large with small patterns',
                'Stick to a color palette: use 2-3 colors max',
                'Vary pattern types: stripes + florals, not stripes + stripes',
                'Use solid as anchor: break up patterns with solid pieces',
                'Start small: begin with accessories before full outfits'
            ],
            examples: [
                'Striped top + floral skirt (same color family)',
                'Plaid blazer + polka dot blouse + solid pants',
                'Geometric print dress + solid blazer + patterned scarf'
            ]
        },
        heightConsiderations: {
            petite: 'Small to medium patterns, vertical stripes, avoid oversized prints',
            average: 'Most patterns work, experiment freely',
            tall: 'Can wear large bold patterns, horizontal stripes, oversized prints'
        }
    },
    
    // NEW: Gender-Specific Fashion Advice
    genderSpecificAdvice: {
        male: {
            essentials: [
                'Well-fitted suit (navy or charcoal)',
                'White dress shirts (2-3)',
                'Dark denim jeans',
                'Chinos (khaki, navy, gray)',
                'Leather dress shoes (brown and black)',
                'White sneakers',
                'Leather belt (brown and black)',
                'Watch',
                'Casual button-downs',
                'Plain t-shirts (white, black, gray)'
            ],
            bodyTypeAdvice: {
                slim: 'Layering adds bulk, horizontal stripes, fitted not tight',
                athletic: 'Fitted clothes show physique, avoid baggy styles',
                heavyset: 'Vertical stripes, darker colors, proper fit is key',
                tall: 'Horizontal patterns okay, layer with confidence',
                short: 'Monochrome looks, avoid cuffs, fitted silhouettes'
            },
            styleTypes: {
                casual: 'Jeans, t-shirts, sneakers, hoodies, casual jackets',
                smart_casual: 'Chinos, button-downs, loafers, blazer optional',
                business: 'Suit, dress shirt, tie, dress shoes, leather accessories',
                formal: 'Tuxedo or dark suit, bow tie or tie, polished shoes'
            },
            colorAdvice: {
                safe: 'Navy, gray, black, white, brown - build foundation',
                accent: 'Burgundy, forest green, mustard - add personality',
                patterns: 'Start with subtle patterns, build confidence'
            },
            fitTips: [
                'Shoulders: Seam should hit at shoulder edge',
                'Sleeves: End at wrist bone, show 1/4-1/2 inch of shirt cuff',
                'Pants: Break slightly on shoes, no bunching',
                'Shirt: Fitted but not tight, can pinch 2-3 inches at sides',
                'Jacket: Button should sit at navel, can fit fist when buttoned'
            ]
        },
        female: {
            essentials: [
                'Little black dress',
                'Well-fitted jeans (2-3 styles)',
                'White button-down shirt',
                'Black blazer',
                'Neutral pumps',
                'White sneakers',
                'Leather handbag',
                'Statement jewelry',
                'Versatile cardigan',
                'Basic tees (various colors)'
            ],
            bodyTypeAdvice: {
                hourglass: 'Emphasize waist, fitted styles, wrap dresses',
                pear: 'A-line skirts, statement tops, dark bottoms',
                apple: 'Empire waist, V-necks, bootcut pants',
                rectangle: 'Create curves with belts, peplum, ruffles',
                inverted_triangle: 'Wide-leg pants, A-line skirts, V-necks'
            },
            styleTypes: {
                casual: 'Jeans, t-shirts, sneakers, casual dresses, flats',
                smart_casual: 'Blouses, trousers, midi skirts, loafers, blazers',
                business: 'Suits, pencil skirts, blouses, pumps, structured bags',
                formal: 'Evening gowns, cocktail dresses, heels, elegant accessories',
                boho: 'Flowing fabrics, earthy tones, layered jewelry, sandals',
                minimalist: 'Clean lines, neutral colors, simple accessories'
            },
            colorAdvice: {
                safe: 'Black, white, navy, beige, gray - timeless foundation',
                accent: 'Blush, burgundy, emerald, mustard - add femininity',
                seasonal: 'Pastels in spring, brights in summer, jewel tones in fall/winter'
            },
            fitTips: [
                'Bra: Band should be level, straps shouldn\'t dig in',
                'Dress: Hem at knee or just above/below for most flattering',
                'Pants: No gaping at waist, smooth over hips',
                'Tops: Fitted at shoulders, appropriate neckline',
                'Skirts: Sits at natural waist or hips, doesn\'t ride up'
            ],
            accessoryTips: [
                'Statement necklace with simple outfit',
                'Scarf adds color and interest',
                'Belt defines waist and adds polish',
                'Handbag should be proportional to body size',
                'Shoes can make or break an outfit'
            ]
        },
        unisex: {
            essentials: [
                'Quality denim jeans',
                'Plain t-shirts (various colors)',
                'Comfortable sneakers',
                'Versatile jacket (denim or bomber)',
                'Black pants',
                'White button-down',
                'Minimal accessories',
                'Comfortable footwear'
            ],
            styleApproach: [
                'Focus on fit and comfort',
                'Neutral color palette is versatile',
                'Layering creates dimension',
                'Quality over quantity',
                'Express personal style confidently',
                'Mix traditionally gendered pieces freely',
                'Tailoring makes everything look better'
            ],
            brands: 'Look for brands with inclusive sizing and gender-neutral lines'
        }
    }
};

// Handle Enter key
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Toggle preferences panel
function togglePreferences() {
    preferencesPanel.classList.toggle('active');
}

// Send quick message
function sendQuickMessage(message) {
    chatInput.value = message;
    sendMessage();
}

// Add message to chat
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = isUser ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (typeof content === 'string') {
        contentDiv.innerHTML = content.replace(/\n/g, '<br>');
    } else {
        contentDiv.appendChild(content);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-message';
    typingDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    
    contentDiv.appendChild(typingIndicator);
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Check if message is asking for fashion information
function checkFashionQuery(message) {
    const lowerMessage = message.toLowerCase();
    
    // Body type identification
    if (lowerMessage.includes('identify body type') || lowerMessage.includes('find my body type') || 
        lowerMessage.includes('determine body type') || lowerMessage.includes('measure body type') ||
        lowerMessage.includes('how to know body type') || lowerMessage.includes('body type test')) {
        return { type: 'body_type_identification', message };
    }
    
    // Skin tone detection
    if (lowerMessage.includes('detect skin tone') || lowerMessage.includes('find my skin tone') || 
        lowerMessage.includes('determine skin tone') || lowerMessage.includes('skin tone test') ||
        lowerMessage.includes('undertone') || lowerMessage.includes('how to know skin tone')) {
        return { type: 'skin_tone_detection', message };
    }
    
    // Pattern selection
    if (lowerMessage.includes('pattern') && (lowerMessage.includes('choose') || lowerMessage.includes('select') || 
        lowerMessage.includes('which pattern') || lowerMessage.includes('pattern guide') || 
        lowerMessage.includes('pattern for') || lowerMessage.includes('mix pattern'))) {
        return { type: 'pattern_guide', message };
    }
    
    // Gender-specific advice
    if ((lowerMessage.includes('men') || lowerMessage.includes('male') || lowerMessage.includes('guy')) && 
        (lowerMessage.includes('fashion') || lowerMessage.includes('style') || lowerMessage.includes('wardrobe') || 
         lowerMessage.includes('essential') || lowerMessage.includes('advice'))) {
        return { type: 'gender_advice_male', message };
    }
    
    if ((lowerMessage.includes('women') || lowerMessage.includes('female') || lowerMessage.includes('lady')) && 
        (lowerMessage.includes('fashion') || lowerMessage.includes('style') || lowerMessage.includes('wardrobe') || 
         lowerMessage.includes('essential') || lowerMessage.includes('advice'))) {
        return { type: 'gender_advice_female', message };
    }
    
    if (lowerMessage.includes('unisex') || lowerMessage.includes('gender neutral') || lowerMessage.includes('non-binary')) {
        return { type: 'gender_advice_unisex', message };
    }
    
    // Color theory queries
    if (lowerMessage.includes('color') && (lowerMessage.includes('match') || lowerMessage.includes('go with') || lowerMessage.includes('complement'))) {
        return { type: 'color_matching', message };
    }
    
    // Skin tone queries
    if (lowerMessage.includes('skin tone') || lowerMessage.includes('complexion')) {
        return { type: 'skin_tone', message };
    }
    
    // Body type queries
    if (lowerMessage.includes('body type') || lowerMessage.includes('body shape') || 
        lowerMessage.includes('hourglass') || lowerMessage.includes('pear') || 
        lowerMessage.includes('apple') || lowerMessage.includes('rectangle')) {
        return { type: 'body_type', message };
    }
    
    // Fashion terms
    if (lowerMessage.includes('what is') || lowerMessage.includes('what does') || 
        lowerMessage.includes('define') || lowerMessage.includes('meaning of')) {
        return { type: 'fashion_term', message };
    }
    
    // Seasonal queries
    if (lowerMessage.includes('season') || lowerMessage.includes('spring') || 
        lowerMessage.includes('summer') || lowerMessage.includes('fall') || 
        lowerMessage.includes('autumn') || lowerMessage.includes('winter')) {
        return { type: 'seasonal', message };
    }
    
    // Trends
    if (lowerMessage.includes('trend') || lowerMessage.includes('trending') || 
        lowerMessage.includes('popular') || lowerMessage.includes('in style')) {
        return { type: 'trends', message };
    }
    
    // Styling tips
    if (lowerMessage.includes('tip') || lowerMessage.includes('advice') || 
        lowerMessage.includes('how to style') || lowerMessage.includes('fashion rule')) {
        return { type: 'styling_tips', message };
    }
    
    // Occasion guide
    if (lowerMessage.includes('guide') || lowerMessage.includes('dos and donts') || 
        lowerMessage.includes('what to wear') || lowerMessage.includes('dress code')) {
        return { type: 'occasion_guide', message };
    }
    
    return null;
}

// Handle fashion information queries
function handleFashionQuery(query) {
    const { type, message } = query;
    const lowerMessage = message.toLowerCase();
    
    switch(type) {
        case 'body_type_identification':
            return getBodyTypeIdentificationGuide();
        
        case 'skin_tone_detection':
            return getSkinToneDetectionGuide();
        
        case 'pattern_guide':
            return getPatternGuide(lowerMessage);
        
        case 'gender_advice_male':
            return getGenderAdvice('male');
        
        case 'gender_advice_female':
            return getGenderAdvice('female');
        
        case 'gender_advice_unisex':
            return getGenderAdvice('unisex');
        
        case 'color_matching':
            return getColorMatchingAdvice(lowerMessage);
        
        case 'skin_tone':
            return getSkinToneAdvice(lowerMessage);
        
        case 'body_type':
            return getBodyTypeAdvice(lowerMessage);
        
        case 'fashion_term':
            return getFashionTermDefinition(lowerMessage);
        
        case 'seasonal':
            return getSeasonalAdvice(lowerMessage);
        
        case 'trends':
            return getTrendsInfo();
        
        case 'styling_tips':
            return getStylingTips();
        
        case 'occasion_guide':
            return getOccasionGuide(lowerMessage);
        
        default:
            return null;
    }
}

// NEW: Body Type Identification Guide
function getBodyTypeIdentificationGuide() {
    let response = '<strong>📏 How to Identify Your Body Type</strong><br><br>';
    
    response += '<strong>STEP 1: Take Your Measurements</strong><br>';
    FASHION_KNOWLEDGE.bodyTypeIdentification.howToMeasure.forEach(step => {
        response += `${step}<br>`;
    });
    
    response += '<br><strong>STEP 2: Compare Your Measurements</strong><br><br>';
    
    for (const [type, description] of Object.entries(FASHION_KNOWLEDGE.bodyTypeIdentification.identificationSteps)) {
        const displayName = type.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        response += `<strong>🔹 ${displayName}:</strong><br>${description}<br><br>`;
    }
    
    response += '<strong>STEP 3: Visual Cues</strong><br><br>';
    
    for (const [type, cues] of Object.entries(FASHION_KNOWLEDGE.bodyTypeIdentification.visualCues)) {
        const displayName = type.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        response += `<strong>${displayName}:</strong> ${cues}<br>`;
    }
    
    response += '<br><strong>💡 Pro Tips:</strong><br>';
    response += '• Measure in underwear for accuracy<br>';
    response += '• Use a flexible measuring tape<br>';
    response += '• Stand naturally, don\'t suck in<br>';
    response += '• Take measurements in the morning<br>';
    response += '• Ask someone to help for best results<br><br>';
    
    response += '<em>Once you know your body type, ask me: "Styling tips for [your body type]"</em>';
    
    return response;
}

// NEW: Skin Tone Detection Guide
function getSkinToneDetectionGuide() {
    let response = '<strong>🎨 How to Detect Your Skin Tone</strong><br><br>';
    
    response += '<strong>METHOD 1: Vein Test (Most Accurate)</strong><br>';
    FASHION_KNOWLEDGE.skinToneDetection.methods.veinTest.steps.forEach(step => {
        response += `• ${step}<br>`;
    });
    
    response += '<br><strong>METHOD 2: Jewelry Test</strong><br>';
    FASHION_KNOWLEDGE.skinToneDetection.methods.jewelryTest.steps.forEach(step => {
        response += `• ${step}<br>`;
    });
    
    response += '<br><strong>METHOD 3: White Paper Test</strong><br>';
    FASHION_KNOWLEDGE.skinToneDetection.methods.whiteTest.steps.forEach(step => {
        response += `• ${step}<br>`;
    });
    
    response += '<br><strong>METHOD 4: Sun Reaction</strong><br>';
    FASHION_KNOWLEDGE.skinToneDetection.methods.sunTest.steps.forEach(step => {
        response += `• ${step}<br>`;
    });
    
    response += '<br><strong>📊 Fitzpatrick Scale (Skin Depth)</strong><br>';
    for (const [type, description] of Object.entries(FASHION_KNOWLEDGE.skinToneDetection.fitzpatrickScale)) {
        response += `<strong>${type.toUpperCase()}:</strong> ${description}<br>`;
    }
    
    response += '<br><strong>🌈 Understanding Undertones</strong><br><br>';
    
    for (const [tone, info] of Object.entries(FASHION_KNOWLEDGE.skinToneDetection.undertones)) {
        const displayName = tone.charAt(0).toUpperCase() + tone.slice(1);
        response += `<strong>${displayName} Undertone:</strong><br>`;
        response += `${info.characteristics}<br>`;
        response += `<strong>Best Colors:</strong> ${info.bestColors.join(', ')}<br>`;
        response += `<strong>Metals:</strong> ${info.metals}<br><br>`;
    }
    
    response += '<strong>💡 Quick Tips:</strong><br>';
    response += '• Do tests in natural daylight<br>';
    response += '• Remove makeup for accurate results<br>';
    response += '• You can have different undertones in different areas<br>';
    response += '• Use our Skin Tone Detector tool for instant analysis!<br><br>';
    
    response += '<em>Once you know your undertone, ask: "Best colors for [warm/cool/neutral] undertone"</em>';
    
    return response;
}

// NEW: Pattern Selection Guide
function getPatternGuide(message) {
    let response = '<strong>👗 Pattern Selection Guide</strong><br><br>';
    
    // Check if asking about specific body type
    const bodyTypes = ['hourglass', 'pear', 'apple', 'rectangle', 'inverted'];
    let foundType = null;
    
    for (const type of bodyTypes) {
        if (message.includes(type)) {
            foundType = type === 'inverted' ? 'inverted_triangle' : type;
            break;
        }
    }
    
    if (foundType && FASHION_KNOWLEDGE.patternGuide.bodyTypePatterns[foundType]) {
        const patternInfo = FASHION_KNOWLEDGE.patternGuide.bodyTypePatterns[foundType];
        const displayName = foundType.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        
        response += `<strong>Patterns for ${displayName} Body Type</strong><br><br>`;
        response += `<strong>✅ Best Patterns:</strong><br>• ${patternInfo.best.join('<br>• ')}<br><br>`;
        response += `<strong>❌ Avoid:</strong><br>• ${patternInfo.avoid.join('<br>• ')}<br><br>`;
        response += `<strong>💡 Tip:</strong> ${patternInfo.tips}<br>`;
    } else {
        // General pattern guide
        response += '<strong>🎨 Pattern Types & When to Wear Them</strong><br><br>';
        
        response += '<strong>STRIPES:</strong><br>';
        response += `• Vertical: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.stripes.vertical}<br>`;
        response += `• Horizontal: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.stripes.horizontal}<br>`;
        response += `• Diagonal: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.stripes.diagonal}<br><br>`;
        
        response += '<strong>FLORALS:</strong><br>';
        response += `• Small: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.florals.small}<br>`;
        response += `• Large: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.florals.large}<br>`;
        response += `💡 ${FASHION_KNOWLEDGE.patternGuide.patternTypes.florals.tips}<br><br>`;
        
        response += '<strong>GEOMETRIC:</strong><br>';
        response += `${FASHION_KNOWLEDGE.patternGuide.patternTypes.geometric.description}<br>`;
        response += `Best for: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.geometric.best}<br><br>`;
        
        response += '<strong>ANIMAL PRINTS:</strong><br>';
        response += `${FASHION_KNOWLEDGE.patternGuide.patternTypes.animal.description}<br>`;
        response += `💡 ${FASHION_KNOWLEDGE.patternGuide.patternTypes.animal.tips}<br><br>`;
        
        response += '<strong>POLKA DOTS:</strong><br>';
        response += `• Small: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.polkaDots.small}<br>`;
        response += `• Large: ${FASHION_KNOWLEDGE.patternGuide.patternTypes.polkaDots.large}<br><br>`;
        
        response += '<strong>📐 Pattern Mixing Rules:</strong><br>';
        FASHION_KNOWLEDGE.patternGuide.patternMixing.rules.forEach(rule => {
            response += `• ${rule}<br>`;
        });
        
        response += '<br><strong>✨ Pattern Mixing Examples:</strong><br>';
        FASHION_KNOWLEDGE.patternGuide.patternMixing.examples.forEach(example => {
            response += `• ${example}<br>`;
        });
        
        response += '<br><strong>📏 Height Considerations:</strong><br>';
        for (const [height, advice] of Object.entries(FASHION_KNOWLEDGE.patternGuide.heightConsiderations)) {
            response += `<strong>${height.charAt(0).toUpperCase() + height.slice(1)}:</strong> ${advice}<br>`;
        }
    }
    
    return response;
}

// NEW: Gender-Specific Advice
function getGenderAdvice(gender) {
    let response = `<strong>👔 Fashion Advice for ${gender.charAt(0).toUpperCase() + gender.slice(1)}</strong><br><br>`;
    
    const advice = FASHION_KNOWLEDGE.genderSpecificAdvice[gender];
    
    if (!advice) return 'Gender advice not available.';
    
    response += '<strong>🎯 Wardrobe Essentials:</strong><br>';
    advice.essentials.forEach(item => {
        response += `• ${item}<br>`;
    });
    
    if (advice.bodyTypeAdvice) {
        response += '<br><strong>👗 Body Type Styling:</strong><br>';
        for (const [type, tip] of Object.entries(advice.bodyTypeAdvice)) {
            const displayType = type.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            response += `<strong>${displayType}:</strong> ${tip}<br>`;
        }
    }
    
    if (advice.styleTypes) {
        response += '<br><strong>🎨 Style Categories:</strong><br>';
        for (const [style, description] of Object.entries(advice.styleTypes)) {
            const displayStyle = style.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            response += `<strong>${displayStyle}:</strong> ${description}<br>`;
        }
    }
    
    if (advice.colorAdvice) {
        response += '<br><strong>🎨 Color Guidance:</strong><br>';
        for (const [category, colors] of Object.entries(advice.colorAdvice)) {
            const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);
            response += `<strong>${displayCategory}:</strong> ${colors}<br>`;
        }
    }
    
    if (advice.fitTips) {
        response += '<br><strong>📏 Perfect Fit Guide:</strong><br>';
        advice.fitTips.forEach(tip => {
            response += `• ${tip}<br>`;
        });
    }
    
    if (advice.accessoryTips) {
        response += '<br><strong>💍 Accessory Tips:</strong><br>';
        advice.accessoryTips.forEach(tip => {
            response += `• ${tip}<br>`;
        });
    }
    
    if (advice.styleApproach) {
        response += '<br><strong>✨ Style Approach:</strong><br>';
        advice.styleApproach.forEach(tip => {
            response += `• ${tip}<br>`;
        });
    }
    
    if (advice.brands) {
        response += `<br><strong>🛍️ Shopping Tip:</strong><br>${advice.brands}`;
    }
    
    return response;
}

// Color matching advice
function getColorMatchingAdvice(message) {
    let response = '<strong>🎨 Color Matching Guide</strong><br><br>';
    
    // Check for specific colors
    const colors = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
    let foundColor = null;
    
    for (const color of colors) {
        if (message.includes(color)) {
            foundColor = color;
            break;
        }
    }
    
    if (foundColor && FASHION_KNOWLEDGE.colorTheory.complementary[foundColor]) {
        const matches = FASHION_KNOWLEDGE.colorTheory.complementary[foundColor];
        response += `<strong>${foundColor.charAt(0).toUpperCase() + foundColor.slice(1)} pairs beautifully with:</strong><br>`;
        response += `• ${matches.join('<br>• ')}<br><br>`;
    }
    
    response += '<strong>Universal Color Pairing Rules:</strong><br>';
    response += '• Navy blue goes with almost everything<br>';
    response += '• Black and white are timeless neutrals<br>';
    response += '• Earth tones (brown, beige, olive) work well together<br>';
    response += '• Monochrome (different shades of one color) is always chic<br>';
    response += '• Complementary colors (opposite on color wheel) create bold looks<br><br>';
    
    response += '<strong>Pro Tips:</strong><br>';
    response += '• Use the 60-30-10 rule: 60% dominant color, 30% secondary, 10% accent<br>';
    response += '• Metallics (gold, silver) are neutral and go with everything<br>';
    response += '• When in doubt, add denim - it\'s a universal neutral<br>';
    
    return response;
}

// Skin tone advice
function getSkinToneAdvice(message) {
    let response = '<strong>✨ Skin Tone Fashion Guide</strong><br><br>';
    
    // Check for specific skin tone
    const tones = ['fair', 'medium', 'tan', 'deep'];
    let foundTone = null;
    
    for (const tone of tones) {
        if (message.includes(tone)) {
            foundTone = tone;
            break;
        }
    }
    
    if (foundTone && FASHION_KNOWLEDGE.colorTheory.skinTones[foundTone]) {
        const toneInfo = FASHION_KNOWLEDGE.colorTheory.skinTones[foundTone];
        response += `<strong>For ${foundTone.charAt(0).toUpperCase() + foundTone.slice(1)} Skin Tone:</strong><br><br>`;
        response += `<strong>✅ Best Colors:</strong><br>• ${toneInfo.best.join('<br>• ')}<br><br>`;
        response += `<strong>❌ Colors to Avoid:</strong><br>• ${toneInfo.avoid.join('<br>• ')}<br><br>`;
        response += `<strong>💍 Jewelry Metals:</strong><br>${toneInfo.metals}<br>`;
    } else {
        response += '<strong>General Skin Tone Guidelines:</strong><br><br>';
        response += '<strong>Fair Skin:</strong> Pastels, soft colors, jewel tones<br>';
        response += '<strong>Medium Skin:</strong> Bright, vibrant colors work beautifully<br>';
        response += '<strong>Tan Skin:</strong> Bold colors, whites, and bright hues<br>';
        response += '<strong>Deep Skin:</strong> Electric colors, neons, and metallics<br><br>';
        response += '💡 <em>Tip: Use our Skin Tone Detector to find your exact tone!</em>';
    }
    
    return response;
}

// Body type advice
function getBodyTypeAdvice(message) {
    let response = '<strong>👗 Body Type Styling Guide</strong><br><br>';
    
    // Check for specific body type
    const types = ['hourglass', 'pear', 'apple', 'rectangle', 'inverted_triangle'];
    let foundType = null;
    
    for (const type of types) {
        if (message.includes(type) || message.includes(type.replace('_', ' '))) {
            foundType = type;
            break;
        }
    }
    
    if (foundType && FASHION_KNOWLEDGE.bodyTypes[foundType]) {
        const typeInfo = FASHION_KNOWLEDGE.bodyTypes[foundType];
        const displayName = foundType.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        
        response += `<strong>${displayName} Body Type</strong><br>`;
        response += `<em>${typeInfo.description}</em><br><br>`;
        response += `<strong>✅ Best Styles:</strong><br>• ${typeInfo.best.join('<br>• ')}<br><br>`;
        response += `<strong>❌ Avoid:</strong><br>• ${typeInfo.avoid.join('<br>• ')}<br><br>`;
        response += `<strong>💡 Pro Tip:</strong><br>${typeInfo.tips}`;
    } else {
        response += '<strong>Common Body Types:</strong><br><br>';
        Object.keys(FASHION_KNOWLEDGE.bodyTypes).forEach(type => {
            const info = FASHION_KNOWLEDGE.bodyTypes[type];
            const displayName = type.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            response += `<strong>${displayName}:</strong> ${info.description}<br>`;
        });
        response += '<br>Ask me about a specific body type for detailed styling advice!';
    }
    
    return response;
}

// Fashion term definition
function getFashionTermDefinition(message) {
    let response = '<strong>📚 Fashion Dictionary</strong><br><br>';
    
    // Check for specific term
    let foundTerm = null;
    for (const term in FASHION_KNOWLEDGE.fashionTerms) {
        if (message.includes(term)) {
            foundTerm = term;
            break;
        }
    }
    
    if (foundTerm) {
        response += `<strong>${foundTerm.charAt(0).toUpperCase() + foundTerm.slice(1)}:</strong><br>`;
        response += `${FASHION_KNOWLEDGE.fashionTerms[foundTerm]}<br>`;
    } else {
        response += '<strong>Common Fashion Terms:</strong><br><br>';
        let count = 0;
        for (const term in FASHION_KNOWLEDGE.fashionTerms) {
            if (count < 8) {
                response += `<strong>${term}:</strong> ${FASHION_KNOWLEDGE.fashionTerms[term]}<br><br>`;
                count++;
            }
        }
        response += '<em>Ask me about any specific fashion term!</em>';
    }
    
    return response;
}

// Seasonal advice
function getSeasonalAdvice(message) {
    let response = '<strong>🌸 Seasonal Fashion Guide</strong><br><br>';
    
    // Check for specific season
    const seasons = ['spring', 'summer', 'fall', 'autumn', 'winter'];
    let foundSeason = null;
    
    for (const season of seasons) {
        if (message.includes(season)) {
            foundSeason = season === 'autumn' ? 'fall' : season;
            break;
        }
    }
    
    if (foundSeason && FASHION_KNOWLEDGE.seasonalTips[foundSeason]) {
        const seasonInfo = FASHION_KNOWLEDGE.seasonalTips[foundSeason];
        response += `<strong>${foundSeason.charAt(0).toUpperCase() + foundSeason.slice(1)} Fashion</strong><br><br>`;
        response += `<strong>🎨 Colors:</strong><br>• ${seasonInfo.colors.join('<br>• ')}<br><br>`;
        response += `<strong>🧵 Fabrics:</strong><br>• ${seasonInfo.fabrics.join('<br>• ')}<br><br>`;
        response += `<strong>👜 Must-Haves:</strong><br>• ${seasonInfo.mustHaves.join('<br>• ')}<br><br>`;
        response += `<strong>💡 Tips:</strong><br>${seasonInfo.tips}`;
    } else {
        response += 'I can provide seasonal fashion advice for:<br>';
        response += '• Spring 🌸<br>• Summer ☀️<br>• Fall 🍂<br>• Winter ❄️<br><br>';
        response += 'Ask me about a specific season!';
    }
    
    return response;
}

// Trends information
function getTrendsInfo() {
    let response = '<strong>🔥 Current Fashion Trends 2024-2026</strong><br><br>';
    
    FASHION_KNOWLEDGE.trends2024.forEach((trend, index) => {
        response += `${index + 1}. ${trend}<br>`;
    });
    
    response += '<br><strong>💡 Remember:</strong> Trends come and go, but personal style is forever. Choose trends that align with your aesthetic!';
    
    return response;
}

// Styling tips
function getStylingTips() {
    let response = '<strong>✨ Professional Styling Tips</strong><br><br>';
    
    // Select 5 random tips
    const shuffled = [...FASHION_KNOWLEDGE.stylingTips].sort(() => 0.5 - Math.random());
    const selectedTips = shuffled.slice(0, 5);
    
    selectedTips.forEach((tip, index) => {
        response += `${index + 1}. ${tip}<br><br>`;
    });
    
    response += '<em>Ask me again for more styling tips!</em>';
    
    return response;
}

// Occasion guide
function getOccasionGuide(message) {
    let response = '<strong>👔 Occasion Styling Guide</strong><br><br>';
    
    // Check for specific occasion
    const occasions = ['party', 'office', 'wedding', 'casual', 'date'];
    let foundOccasion = null;
    
    for (const occasion of occasions) {
        if (message.includes(occasion)) {
            foundOccasion = occasion;
            break;
        }
    }
    
    if (foundOccasion && FASHION_KNOWLEDGE.occasions[foundOccasion]) {
        const occInfo = FASHION_KNOWLEDGE.occasions[foundOccasion];
        response += `<strong>${foundOccasion.charAt(0).toUpperCase() + foundOccasion.slice(1)} Attire Guide</strong><br><br>`;
        response += `<strong>✅ Do's:</strong><br>• ${occInfo.dos.join('<br>• ')}<br><br>`;
        response += `<strong>❌ Don'ts:</strong><br>• ${occInfo.donts.join('<br>• ')}<br><br>`;
        response += `<strong>💡 Pro Tip:</strong><br>${occInfo.tips}<br><br>`;
        response += `<strong>👜 Must-Haves:</strong><br>• ${occInfo.mustHaves.join('<br>• ')}`;
    } else {
        response += 'I can provide detailed guides for:<br>';
        response += '• Party 🎉<br>• Office 💼<br>• Wedding 💒<br>• Casual 👕<br>• Date 💕<br><br>';
        response += 'Ask me about a specific occasion!';
    }
    
    return response;
}

// Parse user message to extract intent
function parseUserMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Extract occasion
    let occasion = '';
    if (lowerMessage.includes('party')) occasion = 'party';
    else if (lowerMessage.includes('office') || lowerMessage.includes('work')) occasion = 'office';
    else if (lowerMessage.includes('wedding')) occasion = 'wedding';
    else if (lowerMessage.includes('casual')) occasion = 'casual';
    else if (lowerMessage.includes('date')) occasion = 'date';
    else if (lowerMessage.includes('formal')) occasion = 'formal';
    else if (lowerMessage.includes('beach') || lowerMessage.includes('vacation')) occasion = 'beach';
    else if (lowerMessage.includes('gym') || lowerMessage.includes('sport')) occasion = 'sports';
    
    // Extract gender
    let gender = document.getElementById('chatGender').value;
    if (!gender) {
        if (lowerMessage.includes('men') || lowerMessage.includes('male') || lowerMessage.includes('guy')) gender = 'male';
        else if (lowerMessage.includes('women') || lowerMessage.includes('female') || lowerMessage.includes('girl') || lowerMessage.includes('lady')) gender = 'female';
        else if (lowerMessage.includes('unisex') || lowerMessage.includes('non-binary')) gender = 'unisex';
        else gender = 'male'; // default
    }
    
    // Extract budget
    let budget = document.getElementById('chatBudget').value;
    if (!budget) {
        if (lowerMessage.includes('cheap') || lowerMessage.includes('budget') || lowerMessage.includes('affordable')) budget = 'low';
        else if (lowerMessage.includes('premium') || lowerMessage.includes('luxury') || lowerMessage.includes('expensive')) budget = 'high';
        else budget = 'medium'; // default
    }
    
    return { occasion, gender, budget };
}

// Format outfit response
function formatOutfitResponse(data) {
    const container = document.createElement('div');
    
    const intro = document.createElement('p');
    intro.innerHTML = `<strong>Here's a perfect ${data.gender} outfit for ${data.occasion} (${data.budget} budget):</strong>`;
    container.appendChild(intro);
    
    const outfit = data.recommendation;
    
    if (outfit.top) {
        const topCard = document.createElement('div');
        topCard.className = 'outfit-card-chat';
        topCard.innerHTML = `<strong>👔 Top:</strong> ${outfit.top}`;
        container.appendChild(topCard);
    }
    
    if (outfit.bottom) {
        const bottomCard = document.createElement('div');
        bottomCard.className = 'outfit-card-chat';
        bottomCard.innerHTML = `<strong>👖 Bottom:</strong> ${outfit.bottom}`;
        container.appendChild(bottomCard);
    }
    
    if (outfit.footwear) {
        const footwearCard = document.createElement('div');
        footwearCard.className = 'outfit-card-chat';
        footwearCard.innerHTML = `<strong>👞 Footwear:</strong> ${outfit.footwear}`;
        container.appendChild(footwearCard);
    }
    
    if (outfit.accessories) {
        const accessoriesCard = document.createElement('div');
        accessoriesCard.className = 'outfit-card-chat';
        accessoriesCard.innerHTML = `<strong>⌚ Accessories:</strong> ${outfit.accessories}`;
        container.appendChild(accessoriesCard);
    }
    
    if (data.styling_tip) {
        const tip = document.createElement('p');
        tip.innerHTML = `<br><strong>💡 Styling Tip:</strong> ${data.styling_tip}`;
        container.appendChild(tip);
    }
    
    if (data.ai_provider) {
        const provider = document.createElement('p');
        provider.innerHTML = `<br><em>⚡ Powered by ${data.ai_provider} AI</em>`;
        provider.style.fontSize = '0.9em';
        provider.style.color = '#667eea';
        container.appendChild(provider);
    }
    
    return container;
}

// Send message
async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    chatInput.value = '';
    
    // Disable send button
    sendBtn.disabled = true;
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
        // First check if it's a fashion information query
        const fashionQuery = checkFashionQuery(message);
        
        if (fashionQuery) {
            // Handle fashion information query
            removeTypingIndicator();
            const response = handleFashionQuery(fashionQuery);
            if (response) {
                addMessage(response);
                sendBtn.disabled = false;
                chatInput.focus();
                return;
            }
        }
        
        // Parse user message for outfit recommendation
        const { occasion, gender, budget } = parseUserMessage(message);
        
        // If no occasion detected, provide general advice
        if (!occasion) {
            removeTypingIndicator();
            const response = `I'd love to help you! I can assist with:

<strong>🎯 Outfit Recommendations:</strong>
• Specify an occasion (party, office, wedding, casual, date, formal, beach, sports)
• Example: "What should I wear to a party?"

<strong>📏 Body Type Identification:</strong>
• "How to identify my body type?"
• "Body type test"
• "Measure body type"

<strong>🎨 Skin Tone Detection:</strong>
• "How to detect my skin tone?"
• "Skin tone test"
• "Find my undertone"

<strong>👗 Pattern Selection:</strong>
• "Pattern guide for [body type]"
• "Which patterns suit me?"
• "How to mix patterns?"

<strong>👔 Gender-Specific Advice:</strong>
• "Fashion advice for men"
• "Fashion advice for women"
• "Unisex fashion tips"

<strong>📚 Fashion Knowledge:</strong>
• Color matching: "What colors go with blue?"
• Body type tips: "Styling for pear body type"
• Fashion terms: "What is athleisure?"
• Seasonal trends: "Summer fashion tips"
• Current trends: "What's trending in fashion?"

<strong>💡 Popular Questions:</strong>
• "How to identify my body type?"
• "How to detect my skin tone?"
• "Pattern guide for hourglass body"
• "Fashion essentials for men"
• "What colors complement red?"`;
            addMessage(response);
            sendBtn.disabled = false;
            return;
        }
        
        // Create a dummy image file (since we're doing text-based chat)
        const dummyBlob = new Blob(['dummy'], { type: 'image/png' });
        const formData = new FormData();
        formData.append('file', dummyBlob, 'dummy.png');
        formData.append('gender', gender);
        formData.append('occasion', occasion);
        formData.append('budget', budget);
        
        // Call API
        const response = await fetch(`${API_URL}/recommend/`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Failed to get recommendation');
        }
        
        const data = await response.json();
        
        // Remove typing indicator
        removeTypingIndicator();
        
        // Format and add response
        const formattedResponse = formatOutfitResponse(data);
        addMessage(formattedResponse);
        
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        
        const errorMsg = `Sorry, I encountered an error. Please make sure:
        
• The backend server is running (http://localhost:8000)
• You have a stable internet connection
• Try asking again with a specific occasion

<strong>You can also ask me about:</strong>
• Color matching and coordination
• Body type styling advice
• Fashion trends and tips
• Seasonal fashion guides`;
        addMessage(errorMsg);
    } finally {
        sendBtn.disabled = false;
        chatInput.focus();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    chatInput.focus();
});
