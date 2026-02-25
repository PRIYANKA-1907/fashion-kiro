# StyleSense API Specification v1.0

## Base URL
```
Development: http://localhost:8000/api/v1
Production: https://api.stylesense.ai/api/v1
```

## Authentication
All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Rate Limiting
- Authenticated users: 100 requests/minute
- Anonymous users: 20 requests/minute

## Response Format
All responses follow this structure:
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "timestamp": "2024-02-24T10:30:00Z"
}
```

Error responses:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  },
  "timestamp": "2024-02-24T10:30:00Z"
}
```

---

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "full_name": "John Doe"
}

Response 201:
{
  "success": true,
  "data": {
    "user_id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "created_at": "2024-02-24T10:30:00Z"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response 200:
{
  "success": true,
  "data": {
    "access_token": "eyJ...",
    "refresh_token": "eyJ...",
    "token_type": "bearer",
    "expires_in": 3600
  }
}
```

### Recommendations

#### Generate Recommendation
```http
POST /recommendations/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "occasion": "party",
  "budget": "medium",
  "season": "summer",
  "image_url": "https://...",
  "preferences": {
    "style": "modern",
    "colors": ["blue", "white"]
  }
}

Response 200:
{
  "success": true,
  "data": {
    "recommendation_id": "uuid",
    "outfit": {
      "top": {...},
      "bottom": {...},
      "footwear": {...},
      "accessories": {...}
    },
    "styling_advice": {...},
    "ai_analysis": {...}
  }
}
```

