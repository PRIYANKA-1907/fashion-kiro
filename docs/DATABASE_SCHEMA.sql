-- StyleSense Database Schema
-- PostgreSQL 15+

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);

-- User Profiles Table
CREATE TABLE user_profiles (
    profile_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    body_type VARCHAR(50), -- hourglass, pear, apple, rectangle, inverted_triangle
    height_cm INTEGER,
    weight_kg INTEGER,
    skin_tone VARCHAR(50), -- fair, medium, olive, tan, deep
    style_preferences JSONB DEFAULT '{}',
    budget_range VARCHAR(50) DEFAULT 'medium',
    preferred_colors TEXT[],
    avoided_colors TEXT[],
    cultural_preferences TEXT[],
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id)
);

CREATE INDEX idx_profiles_user_id ON user_profiles(user_id);

-- Images Table
CREATE TABLE images (
    image_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    file_path TEXT NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(50),
    width INTEGER,
    height INTEGER,
    analysis_status VARCHAR(20) DEFAULT 'pending',
    analysis_result JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP
);

CREATE INDEX idx_images_user_id ON images(user_id);
CREATE INDEX idx_images_created_at ON images(created_at);

-- Recommendations Table
CREATE TABLE recommendations (
    recommendation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    image_id UUID REFERENCES images(image_id) ON DELETE SET NULL,
    occasion VARCHAR(50) NOT NULL,
    budget VARCHAR(50) NOT NULL,
    season VARCHAR(20),
    region VARCHAR(50),
    outfit_data JSONB NOT NULL,
    styling_advice JSONB,
    ai_metadata JSONB,
    user_rating INTEGER CHECK (user_rating BETWEEN 1 AND 5),
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_recommendations_user_id ON recommendations(user_id);
CREATE INDEX idx_recommendations_created_at ON recommendations(created_at);
CREATE INDEX idx_recommendations_occasion ON recommendations(occasion);

-- Wardrobe Items Table
CREATE TABLE wardrobe_items (
    item_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    name VARCHAR(255),
    image_url TEXT,
    color VARCHAR(50),
    brand VARCHAR(100),
    purchase_date DATE,
    price DECIMAL(10, 2),
    tags TEXT[],
    wear_count INTEGER DEFAULT 0,
    last_worn DATE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_wardrobe_user_id ON wardrobe_items(user_id);
CREATE INDEX idx_wardrobe_category ON wardrobe_items(category);

-- Fashion Trends Table
CREATE TABLE fashion_trends (
    trend_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50),
    season VARCHAR(20),
    year INTEGER,
    region VARCHAR(50),
    description TEXT,
    keywords TEXT[],
    popularity_score FLOAT DEFAULT 0.0,
    image_urls TEXT[],
    source VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP
);

CREATE INDEX idx_trends_season_year ON fashion_trends(season, year);
CREATE INDEX idx_trends_region ON fashion_trends(region);
CREATE INDEX idx_trends_popularity ON fashion_trends(popularity_score DESC);

-- Conversation History Table
CREATE TABLE conversation_history (
    conversation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    message_role VARCHAR(20) NOT NULL, -- user, assistant
    message_content TEXT NOT NULL,
    context_data JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_conversations_user_id ON conversation_history(user_id);
CREATE INDEX idx_conversations_created_at ON conversation_history(created_at);

-- User Feedback Table
CREATE TABLE user_feedback (
    feedback_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    recommendation_id UUID REFERENCES recommendations(recommendation_id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    feedback_text TEXT,
    feedback_type VARCHAR(50), -- helpful, not_helpful, inappropriate
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_feedback_recommendation_id ON user_feedback(recommendation_id);

-- Analytics Events Table
CREATE TABLE analytics_events (
    event_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE SET NULL,
    event_type VARCHAR(100) NOT NULL,
    event_data JSONB,
    session_id VARCHAR(255),
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_analytics_user_id ON analytics_events(user_id);
CREATE INDEX idx_analytics_event_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_created_at ON analytics_events(created_at);

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update trigger to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
