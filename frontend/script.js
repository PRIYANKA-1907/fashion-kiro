const API_URL = 'http://localhost:8000';

document.getElementById('imageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('imagePreview').innerHTML = 
                `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('styleForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData();
    const imageFile = document.getElementById('imageInput').files[0];
    const gender = document.getElementById('gender').value;
    const occasion = document.getElementById('occasion').value;
    const budget = document.getElementById('budget').value;
    
    // Collect all preferences
    const preferences = {
        gender: gender,
        occasion: occasion,
        budget: budget,
        styleType: document.getElementById('styleType').value,
        bodyType: document.getElementById('bodyType').value,
        skinTone: document.getElementById('skinTone').value,
        season: document.getElementById('season').value,
        weather: document.getElementById('weather').value,
        colors: Array.from(document.querySelectorAll('input[name="colors"]:checked')).map(cb => cb.value),
        requirements: Array.from(document.querySelectorAll('input[name="requirements"]:checked')).map(cb => cb.value)
    };
    
    formData.append('file', imageFile);
    formData.append('gender', gender);
    formData.append('occasion', occasion);
    formData.append('budget', budget);
    formData.append('preferences', JSON.stringify(preferences));
    
    // Show loading state
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Analyzing your preferences...';
    
    try {
        const response = await fetch(`${API_URL}/recommend/`, {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        // Add preferences to display
        data.userPreferences = preferences;
        
        displayResults(data);
    } catch (error) {
        alert('Error connecting to server. Make sure the backend is running.');
        console.error(error);
    } finally {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = originalText;
    }
});

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    const recommendationDiv = document.getElementById('recommendation');
    const outfitVisualsDiv = document.getElementById('outfitVisuals');
    
    const rec = data.recommendation;
    const images = data.images || {};
    const prefs = data.userPreferences || {};
    
    // Debug: Log the response data
    console.log('Backend Response:', data);
    console.log('Images:', images);
    
    // Create title based on occasion and budget
    const occasion = data.occasion || prefs.occasion || 'Event';
    const budget = data.budget || prefs.budget || 'Medium';
    const occasionTitle = occasion.charAt(0).toUpperCase() + occasion.slice(1);
    const budgetTitle = budget.charAt(0).toUpperCase() + budget.slice(1);
    
    // Create card-based layout HTML matching the reference image
    let layoutHTML = `
        <div class="outfit-display-container">
            <!-- Title Section -->
            <div class="outfit-title">
                <h2>🎉 ${occasionTitle} Outfit - ${budgetTitle} Budget</h2>
            </div>
            
            <!-- Card Grid Layout -->
            <div class="outfit-cards-grid">`;
    
    // Top Wear Card
    if (rec.top) {
        const topFallback = images.top_fallback || 'https://via.placeholder.com/300x200/FF69B4/FFFFFF?text=Top+Wear';
        layoutHTML += `
            <div class="outfit-card">
                <div class="card-image">
                    <img src="${images.top_image || topFallback}" 
                         alt="Top Wear" 
                         onerror="this.src='${topFallback}';">
                </div>
                <div class="card-content">
                    <h3>Top Wear</h3>
                    <p>${rec.top}</p>
                </div>
            </div>
        `;
    }
    
    // Bottom Wear Card
    if (rec.bottom && rec.bottom !== "N/A") {
        const bottomFallback = images.bottom_fallback || 'https://via.placeholder.com/300x200/4169E1/FFFFFF?text=Bottom+Wear';
        layoutHTML += `
            <div class="outfit-card">
                <div class="card-image">
                    <img src="${images.bottom_image || bottomFallback}" 
                         alt="Bottom Wear" 
                         onerror="this.src='${bottomFallback}';">
                </div>
                <div class="card-content">
                    <h3>Bottom Wear</h3>
                    <p>${rec.bottom}</p>
                </div>
            </div>
        `;
    }
    
    // Footwear Card
    if (rec.footwear) {
        const footwearFallback = images.footwear_fallback || 'https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Footwear';
        layoutHTML += `
            <div class="outfit-card">
                <div class="card-image">
                    <img src="${images.footwear_image || footwearFallback}" 
                         alt="Footwear" 
                         onerror="this.src='${footwearFallback}';">
                </div>
                <div class="card-content">
                    <h3>Footwear</h3>
                    <p>${rec.footwear}</p>
                </div>
            </div>
        `;
    }
    
    // Accessories Card
    if (rec.accessories) {
        const accessoriesFallback = images.accessories_fallback || 'https://via.placeholder.com/300x200/FFD700/FFFFFF?text=Accessories';
        layoutHTML += `
            <div class="outfit-card">
                <div class="card-image">
                    <img src="${images.accessories_image || accessoriesFallback}" 
                         alt="Accessories" 
                         onerror="this.src='${accessoriesFallback}';">
                </div>
                <div class="card-content">
                    <h3>Accessories</h3>
                    <p>${rec.accessories}</p>
                </div>
            </div>
        `;
    }
    
    layoutHTML += `
            </div>
    `;
    
    // Add enhanced outfit details section
    if (data.outfit_details) {
        layoutHTML += `
            <!-- Enhanced Outfit Details Section -->
            <div class="enhanced-details-section">
                <h3>📋 Complete Outfit Information</h3>
                <div class="details-grid">
        `;
        
        const details = data.outfit_details;
        
        // Top Wear Details
        if (details.top) {
            layoutHTML += `
                <div class="detail-card">
                    <h4>👔 Top Wear Details</h4>
                    <div class="detail-item"><strong>Brand:</strong> ${details.top.brand_name}</div>
                    <div class="detail-item"><strong>Fabric:</strong> ${details.top.fabric}</div>
                    <div class="detail-item"><strong>Fit:</strong> ${details.top.fit}</div>
                    <div class="detail-item"><strong>Price Range:</strong> ${details.top.price_range}</div>
                    <div class="detail-item"><strong>Season:</strong> ${details.top.season}</div>
                    <div class="detail-item"><strong>Care:</strong> ${details.top.care_instructions}</div>
                    <div class="detail-item purchase-info">
                        <strong>🛒 Buy Online:</strong> ${details.top.online_platforms.join(', ')}
                    </div>
                    <div class="detail-item purchase-info">
                        <strong>🏬 Buy Offline:</strong> ${details.top.offline_stores.join(', ')}
                    </div>
                </div>
            `;
        }
        
        // Bottom Wear Details
        if (details.bottom && details.bottom.name !== "N/A") {
            layoutHTML += `
                <div class="detail-card">
                    <h4>👖 Bottom Wear Details</h4>
                    <div class="detail-item"><strong>Brand:</strong> ${details.bottom.brand_name}</div>
                    <div class="detail-item"><strong>Fabric:</strong> ${details.bottom.fabric}</div>
                    <div class="detail-item"><strong>Fit:</strong> ${details.bottom.fit}</div>
                    <div class="detail-item"><strong>Price Range:</strong> ${details.bottom.price_range}</div>
                    <div class="detail-item"><strong>Season:</strong> ${details.bottom.season}</div>
                    <div class="detail-item"><strong>Care:</strong> ${details.bottom.care_instructions}</div>
                    <div class="detail-item purchase-info">
                        <strong>🛒 Buy Online:</strong> ${details.bottom.online_platforms.join(', ')}
                    </div>
                    <div class="detail-item purchase-info">
                        <strong>🏬 Buy Offline:</strong> ${details.bottom.offline_stores.join(', ')}
                    </div>
                </div>
            `;
        }
        
        // Footwear Details
        if (details.footwear) {
            layoutHTML += `
                <div class="detail-card">
                    <h4>👞 Footwear Details</h4>
                    <div class="detail-item"><strong>Brand:</strong> ${details.footwear.brand_name}</div>
                    <div class="detail-item"><strong>Type:</strong> ${details.footwear.type}</div>
                    <div class="detail-item"><strong>Material:</strong> ${details.footwear.material}</div>
                    <div class="detail-item"><strong>Heel Height:</strong> ${details.footwear.heel_height}</div>
                    <div class="detail-item"><strong>Comfort:</strong> ${details.footwear.comfort_rating}</div>
                    <div class="detail-item"><strong>Price Range:</strong> ${details.footwear.price_range}</div>
                    <div class="detail-item purchase-info">
                        <strong>🛒 Buy Online:</strong> ${details.footwear.online_platforms.join(', ')}
                    </div>
                    <div class="detail-item purchase-info">
                        <strong>🏬 Buy Offline:</strong> ${details.footwear.offline_stores.join(', ')}
                    </div>
                </div>
            `;
        }
        
        // Accessories Details
        if (details.accessories) {
            layoutHTML += `
                <div class="detail-card">
                    <h4>⌚ Accessories Details</h4>
                    <div class="detail-item"><strong>Brand:</strong> ${details.accessories.brand_name}</div>
                    <div class="detail-item"><strong>Items:</strong> ${details.accessories.items.join(', ')}</div>
                    <div class="detail-item"><strong>Price Range:</strong> ${details.accessories.price_range}</div>
                    <div class="detail-item"><strong>Styling Notes:</strong> ${details.accessories.styling_notes}</div>
                    <div class="detail-item purchase-info">
                        <strong>🛒 Buy Online:</strong> ${details.accessories.online_platforms.join(', ')}
                    </div>
                    <div class="detail-item purchase-info">
                        <strong>🏬 Buy Offline:</strong> ${details.accessories.offline_stores.join(', ')}
                    </div>
                </div>
            `;
        }
        
        layoutHTML += `
                </div>
            </div>
        `;
    }
    
    // Add color psychology section
    if (data.color_psychology) {
        layoutHTML += `
            <div class="color-psychology-section">
                <h3>🎨 Color Psychology</h3>
                <p>${data.color_psychology}</p>
            </div>
        `;
    }
    
    // Add metadata section
    if (data.metadata) {
        layoutHTML += `
            <div class="metadata-section">
                <h3>📊 Outfit Metadata</h3>
                <div class="metadata-grid">
                    <div class="metadata-item">
                        <span class="meta-icon">🛍️</span>
                        <span class="meta-label">Total Items:</span>
                        <span class="meta-value">${data.metadata.total_items}</span>
                    </div>
                    <div class="metadata-item">
                        <span class="meta-icon">💰</span>
                        <span class="meta-label">Estimated Cost:</span>
                        <span class="meta-value">${data.metadata.estimated_total_cost}</span>
                    </div>
                    <div class="metadata-item">
                        <span class="meta-icon">⏱️</span>
                        <span class="meta-label">Shopping Time:</span>
                        <span class="meta-value">${data.metadata.shopping_time}</span>
                    </div>
                    <div class="metadata-item">
                        <span class="meta-icon">🔄</span>
                        <span class="meta-label">Versatility:</span>
                        <span class="meta-value">${data.metadata.versatility_score}</span>
                    </div>
                    <div class="metadata-item">
                        <span class="meta-icon">📈</span>
                        <span class="meta-label">Trend Status:</span>
                        <span class="meta-value">${data.metadata.trend_status}</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Add pattern and body type badges if available (for dress dataset)
    if (data.pattern || data.body_type_match || data.dataset_source) {
        layoutHTML += `
            <!-- Additional Info Badges -->
            <div class="info-badges-section">
        `;
        
        if (data.pattern) {
            layoutHTML += `
            <div class="info-badge">
                <span class="badge-icon">🎨</span>
                <span class="badge-label">Pattern:</span>
                <span class="badge-value">${data.pattern}</span>
            </div>
            `;
        }
        
        if (data.body_type_match) {
            layoutHTML += `
            <div class="info-badge">
                <span class="badge-icon">👤</span>
                <span class="badge-label">Body Type:</span>
                <span class="badge-value">${data.body_type_match.charAt(0).toUpperCase() + data.body_type_match.slice(1)}</span>
            </div>
            `;
        }
        
        if (data.dataset_source) {
            const sourceText = data.dataset_source === 'dress_csv' ? 'CSV Dataset' : 'Fashion Collection';
            layoutHTML += `
            <div class="info-badge">
                <span class="badge-icon">📊</span>
                <span class="badge-label">Source:</span>
                <span class="badge-value">${sourceText}</span>
            </div>
            `;
        }
        
        layoutHTML += `
            </div>
        `;
    }
    
    // Add styling tip section
    if (data.styling_tip) {
        layoutHTML += `
            <!-- Styling Tip Section -->
            <div class="styling-tip-section">
                <div class="styling-tip-content">
                    <span class="tip-icon">💡</span>
                    <span class="tip-label">Styling Tip:</span>
                    <span class="tip-text">${data.styling_tip}</span>
                </div>
            </div>
        `;
    }
    
    // Add powered by section
    if (data.ai_generated) {
        layoutHTML += `
            <div class="powered-by-section">
                <span class="powered-icon">✨</span>
                <span class="powered-text">Powered by Gemini AI</span>
            </div>
        `;
    }
    
    layoutHTML += `
        </div>
    `;
    
    // Set the HTML
    resultsDiv.querySelector('h2').textContent = `Recommended Outfit for ${occasionTitle}`;
    outfitVisualsDiv.innerHTML = layoutHTML;
    recommendationDiv.innerHTML = '';
    
    // Show results
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}


// Navigation Toggle for Mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Active link highlighting on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section, header');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
