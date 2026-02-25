const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const cameraBtn = document.getElementById('cameraBtn');
const captureBtn = document.getElementById('captureBtn');
const fileInput = document.getElementById('fileInput');
const result = document.getElementById('result');
const recommendations = document.getElementById('recommendations');
const getOutfitBtn = document.getElementById('getOutfitBtn');

let stream = null;
let detectedSkinTone = null;

// Camera Button
cameraBtn.addEventListener('click', async () => {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        video.style.display = 'block';
        canvas.style.display = 'none';
        captureBtn.style.display = 'block';
        result.classList.remove('active');
        if (recommendations) recommendations.style.display = 'none';
    } catch (err) {
        alert('Camera access denied or not available');
        console.error('Camera error:', err);
    }
});

// Capture Button
captureBtn.addEventListener('click', () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    video.style.display = 'none';
    canvas.style.display = 'block';
    captureBtn.style.display = 'none';
    
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    
    detectSkinTone();
});

// File Input
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                canvas.style.display = 'block';
                video.style.display = 'none';
                captureBtn.style.display = 'none';
                detectSkinTone();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Detect Skin Tone
function detectSkinTone() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let r = 0, g = 0, b = 0, count = 0;
    
    for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        
        if (isSkinColor(red, green, blue)) {
            r += red;
            g += green;
            b += blue;
            count++;
        }
    }
    
    if (count > 0) {
        r = Math.round(r / count);
        g = Math.round(g / count);
        b = Math.round(b / count);
        displayResult(r, g, b);
    } else {
        result.innerHTML = '<p>No skin tone detected. Please try another image.</p>';
        result.classList.add('active');
    }
}

// Check if color is skin color
function isSkinColor(r, g, b) {
    return r > 95 && g > 40 && b > 20 &&
           r > g && r > b &&
           Math.abs(r - g) > 15 &&
           Math.max(r, g, b) - Math.min(r, g, b) > 15;
}

// Get Skin Tone Category
function getSkinToneCategory(r, g, b) {
    const brightness = (r + g + b) / 3;
    
    if (brightness > 220) return {
        name: 'Very Fair',
        category: 'Type I - Fitzpatrick Scale',
        description: 'Very pale, often burns, rarely tans',
        colors: ['Pastels', 'Soft pinks', 'Light blues', 'Lavender', 'Mint green'],
        avoid: ['Neon colors', 'Very dark colors that create harsh contrast'],
        metals: 'Silver, white gold, platinum',
        tips: 'Soft, cool tones complement your delicate complexion. Avoid overly bright colors that can wash you out.',
        mappedTone: 'fair'
    };
    
    if (brightness > 200) return {
        name: 'Fair',
        category: 'Type II - Fitzpatrick Scale',
        description: 'Fair skin, burns easily, tans minimally',
        colors: ['Coral', 'Peach', 'Rose', 'Soft yellow', 'Light gray', 'Navy'],
        avoid: ['Extremely pale colors', 'Harsh black near face'],
        metals: 'Rose gold, silver, white gold',
        tips: 'Warm and cool tones both work. Try jewel tones like emerald and sapphire for elegant looks.',
        mappedTone: 'fair'
    };
    
    if (brightness > 170) return {
        name: 'Light',
        category: 'Type III - Fitzpatrick Scale',
        description: 'Light skin, sometimes burns, gradually tans',
        colors: ['Olive green', 'Burgundy', 'Teal', 'Mustard', 'Warm browns'],
        avoid: ['Colors too similar to skin tone', 'Washed-out pastels'],
        metals: 'Gold, rose gold, bronze',
        tips: 'You can wear most colors! Earth tones and rich jewel tones are especially flattering.',
        mappedTone: 'medium'
    };
    
    if (brightness > 140) return {
        name: 'Medium',
        category: 'Type IV - Fitzpatrick Scale',
        description: 'Moderate brown skin, rarely burns, tans easily',
        colors: ['Bright red', 'Cobalt blue', 'Emerald', 'Purple', 'Orange', 'Hot pink'],
        avoid: ['Muddy browns', 'Dull grays'],
        metals: 'Gold, copper, bronze',
        tips: 'Bold, vibrant colors look stunning on you. Don\'t shy away from bright and saturated hues.',
        mappedTone: 'medium'
    };
    
    if (brightness > 100) return {
        name: 'Tan',
        category: 'Type V - Fitzpatrick Scale',
        description: 'Dark brown skin, very rarely burns, tans very easily',
        colors: ['Fuchsia', 'Turquoise', 'Bright yellow', 'Royal blue', 'White', 'Crimson'],
        avoid: ['Dull, muted tones', 'Colors too close to skin tone'],
        metals: 'Gold, brass, copper',
        tips: 'Vibrant colors pop beautifully against your skin. Whites and bright colors create stunning contrast.',
        mappedTone: 'tan'
    };
    
    return {
        name: 'Deep',
        category: 'Type VI - Fitzpatrick Scale',
        description: 'Deeply pigmented dark brown to black skin, never burns',
        colors: ['Electric blue', 'Bright white', 'Neon colors', 'Magenta', 'Lime green', 'Gold'],
        avoid: ['Very dark colors without contrast', 'Muddy tones'],
        metals: 'Gold, brass, statement pieces',
        tips: 'You can rock the boldest colors! Bright, saturated colors and metallics look incredible on deep skin tones.',
        mappedTone: 'deep'
    };
}

// Display Result
function displayResult(r, g, b) {
    const tone = getSkinToneCategory(r, g, b);
    detectedSkinTone = tone.mappedTone;
    
    const hexColor = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    
    result.className = 'result active';
    result.innerHTML = `
        <div class="tone-info">
            <div class="color-box" style="background-color: rgb(${r}, ${g}, ${b});"></div>
            <div class="tone-name">${tone.name}</div>
            <div class="tone-details">
                <p><strong>Skin Tone Type:</strong> ${tone.category}</p>
                <p style="margin: 10px 0; font-style: italic;">${tone.description}</p>
                <p><strong>RGB:</strong> ${r}, ${g}, ${b} | <strong>HEX:</strong> ${hexColor}</p>
                
                <div style="margin-top: 20px; text-align: left; background: #fff; padding: 15px; border-radius: 8px;">
                    <h3 style="color: #667eea; margin-bottom: 10px;">👗 Fashion Recommendations</h3>
                    
                    <p style="margin: 10px 0;"><strong>✨ Best Colors for You:</strong></p>
                    <p style="color: #555;">${tone.colors.join(', ')}</p>
                    
                    <p style="margin: 10px 0;"><strong>❌ Colors to Avoid:</strong></p>
                    <p style="color: #555;">${tone.avoid.join(', ')}</p>
                    
                    <p style="margin: 10px 0;"><strong>💍 Jewelry & Metals:</strong></p>
                    <p style="color: #555;">${tone.metals}</p>
                    
                    <p style="margin: 10px 0;"><strong>💡 Style Tips:</strong></p>
                    <p style="color: #555; font-style: italic;">${tone.tips}</p>
                </div>
            </div>
        </div>
    `;
    
    // Show recommendations section if it exists
    if (recommendations) {
        recommendations.style.display = 'block';
        if (getOutfitBtn) {
            getOutfitBtn.style.display = 'block';
        }
    }
}

// Get Outfit Recommendations (if button exists)
if (getOutfitBtn) {
    getOutfitBtn.addEventListener('click', () => {
        // Store in session storage
        sessionStorage.setItem('detectedSkinTone', detectedSkinTone);
        
        // Redirect to main page
        window.location.href = `index.html?skinTone=${detectedSkinTone}`;
    });
}
