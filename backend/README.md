# Gratitude Journal Backend

A FastAPI-based backend for the Gratitude Journal application. This service handles Google OAuth authentication, Google Sheets integration, and RESTful API endpoints for managing gratitude entries.

## Features

- **Google OAuth 2.0 Authentication** - Secure user authentication via Google
- **Google Sheets Integration** - Store gratitude entries in user's Google Drive
- **RESTful API** - Clean and intuitive API endpoints
- **Data Validation** - Minimum 10 characters per gratitude entry
- **Pagination Support** - Retrieve gratitude history with pagination
- **Search Functionality** - Search gratitude entries by date
- **CORS Enabled** - Cross-origin requests for frontend integration

## Technology Stack

- **Framework**: FastAPI
- **Server**: Uvicorn
- **Authentication**: Google OAuth 2.0
- **APIs**: Google Drive API, Google Sheets API
- **Language**: Python 3.11+

## Prerequisites

- Python 3.11 or higher
- pip (Python package manager)
- Google Cloud Project with OAuth credentials
- Frontend running on `http://localhost:5173` (for CORS)

## Installation

### 1. Clone the Project

```bash
cd /Users/shamikadharmasiri/Documents/my-it-projects/gratitude-journel/gratitude-journal
```

### 2. Navigate to Backend Directory

```bash
cd backend
```

### 3. Create Virtual Environment

```bash
python3.12 -m venv venv
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 5. Create Environment Variables File

```bash
cp .env.example .env
```

### 6. Configure Environment Variables

Edit `.env` and add your Google OAuth credentials:

```bash
# Google OAuth
GOOGLE_CLIENT_ID=your_client_id_from_google_cloud
GOOGLE_CLIENT_SECRET=your_client_secret_from_google_cloud
GOOGLE_REDIRECT_URI=http://localhost:8000/api/auth/callback

# Environment
ENVIRONMENT=development
FRONTEND_URL=http://localhost:5173

# API
API_PORT=8000
API_HOST=0.0.0.0
```

## Getting Google OAuth Credentials

### Step 1: Create Google Cloud Project

1. Visit https://console.cloud.google.com/
2. Click project dropdown → **NEW PROJECT**
3. Enter name: `Gratitude Journal`
4. Click **CREATE**

### Step 2: Enable Required APIs

1. Go to **APIs & Services** → **Library**
2. Search for **Google Drive API** → Click **ENABLE**
3. Search for **Google Sheets API** → Click **ENABLE**

### Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
3. Configure OAuth consent screen:
   - Choose **External** user type
   - **App name**: Gratitude Journal
   - **User support email**: your-email@gmail.com
   - **Developer contact**: your-email@gmail.com
   - Click **SAVE AND CONTINUE**
4. Skip scopes, click **SAVE AND CONTINUE**
5. Click **BACK TO DASHBOARD**

### Step 4: Create OAuth Client ID

1. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
2. Select **Web application**
3. Under **Authorized JavaScript origins**, add:
   - `http://localhost:5173`
   - `http://localhost:8000`
4. Under **Authorized redirect URIs**, add:
   - `http://localhost:8000/api/auth/callback`
5. Click **CREATE**
6. Copy **Client ID** and **Client Secret** to your `.env` file

### Step 5: Add Test User (for development)

1. Go to **APIs & Services** → **OAuth consent screen**
2. Click **EDIT APP**
3. Scroll to **Test users**
4. Click **+ ADD USERS**
5. Enter your Gmail address
6. Click **ADD**

## Running the Server

### Development Mode

```bash
source venv/bin/activate
python -m app.main
```

The server will start at `http://localhost:8000`

### With Auto-reload

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Documentation

Once the server is running, access the interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Health Check

```
GET /health
```

Returns:
```json
{"status": "healthy"}
```

### Authentication

#### Get Login URL

```
GET /api/auth/login
```

Response:
```json
{
  "auth_url": "https://accounts.google.com/o/oauth2/auth?...",
  "state": "state_token"
}
```

#### OAuth Callback

```
GET /api/auth/callback?code=CODE&state=STATE
```

Redirects to frontend with:
```
http://localhost:5173/callback?success=true&access_token=TOKEN&sheet_id=SHEET_ID
```

### Gratitude Entries

#### Submit Gratitude Entry

```
POST /api/gratitude/submit
```

**Query Parameters:**
- `access_token` (required) - User's Google access token
- `sheet_id` (required) - User's Google Sheet ID

**Request Body:**
```json
{
  "gratitude_1": "Grateful for my family and their support (min 10 chars)",
  "gratitude_2": "Grateful for good health and wellness today",
  "gratitude_3": "Grateful for the opportunity to learn and grow"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Gratitude entry saved successfully",
  "date": "2025-12-19"
}
```

#### Get Gratitude History

```
GET /api/gratitude/history
```

**Query Parameters:**
- `access_token` (required) - User's Google access token
- `sheet_id` (required) - User's Google Sheet ID
- `page` (optional) - Page number (default: 1)
- `page_size` (optional) - Entries per page (default: 10, max: 100)

**Response:**
```json
{
  "entries": [
    {
      "date": "2025-12-19",
      "gratitude_1": "Grateful for my family",
      "gratitude_2": "Grateful for good health",
      "gratitude_3": "Grateful for learning"
    }
  ],
  "total": 50,
  "page": 1,
  "page_size": 10
}
```

#### Search by Date

```
GET /api/gratitude/search
```

**Query Parameters:**
- `access_token` (required) - User's Google access token
- `sheet_id` (required) - User's Google Sheet ID
- `date` (required) - Date in format `YYYY-MM-DD`

**Response:**
```json
{
  "date": "2025-12-19",
  "entries": [
    {
      "date": "2025-12-19",
      "gratitude_1": "Grateful for my family",
      "gratitude_2": "Grateful for good health",
      "gratitude_3": "Grateful for learning"
    }
  ],
  "found": true
}
```

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application entry point
│   ├── config.py               # Configuration settings
│   ├── models/
│   │   ├── __init__.py
│   │   └── gratitude.py        # Pydantic models for validation
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── auth.py             # Authentication endpoints
│   │   └── gratitude.py        # Gratitude endpoints
│   └── services/
│       ├── __init__.py
│       ├── google_auth.py      # Google OAuth service
│       └── google_drive.py     # Google Drive/Sheets service
├── requirements.txt            # Python dependencies
├── .env.example               # Environment variables template
├── .env                       # Environment variables (not in git)
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200 OK` - Successful request
- `400 Bad Request` - Invalid input or validation error
- `401 Unauthorized` - Invalid or missing authentication token
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation error (e.g., < 10 characters)
- `500 Internal Server Error` - Server error

## Validation Rules

- **Gratitude Entry**: Minimum 10 characters per entry
- **Date Format**: `YYYY-MM-DD` (e.g., `2025-12-19`)
- **Pagination**: Page size max 100 entries

## Debugging

### Enable Debug Logging

The backend includes debug print statements. Check terminal output for:
```
DEBUG: CLIENT_ID = ...
DEBUG: REDIRECT_URI = ...
DEBUG: Token exchanged successfully
```

### Common Issues

**1. `Missing required parameter: redirect_uri`**
- Verify `GOOGLE_REDIRECT_URI` in `.env` matches Google Cloud Console

**2. `Access blocked: Gratitude Journal has not completed verification`**
- Add your test email to OAuth consent screen test users
- See "Add Test User" section above

**3. `Failed to get login URL`**
- Check Google Client ID and Secret are correct
- Verify APIs are enabled in Google Cloud Console

**4. `Failed to retrieve entries`**
- Verify access token is valid
- Check Google Drive permissions

## CORS Configuration

The backend allows requests from:
- Frontend URL (from `.env` - default: `http://localhost:5173`)

To add more origins, modify `app/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Deployment

### Railway Deployment

1. Push code to GitHub
2. Create account at https://railway.app
3. Create new project → Connect GitHub repository
4. Add environment variables in Railway dashboard:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_REDIRECT_URI` (update to Railway URL)
   - `FRONTEND_URL` (update to Vercel URL)
5. Deploy

### Environment Variables for Production

```bash
GOOGLE_CLIENT_ID=your_production_client_id
GOOGLE_CLIENT_SECRET=your_production_secret
GOOGLE_REDIRECT_URI=https://your-backend.railway.app/api/auth/callback
FRONTEND_URL=https://your-frontend.vercel.app
ENVIRONMENT=production
API_PORT=8000
API_HOST=0.0.0.0
```

## Performance Considerations

- **Sheet Operations**: Limited by Google Sheets API quotas
- **Pagination**: Default 10 entries per page to reduce response time
- **Caching**: Currently no caching implemented (can be added)

## Security Notes

- Never commit `.env` file with real credentials
- Use environment variables for all sensitive data
- Access tokens are valid for ~1 hour
- Refresh tokens are stored in user's browser localStorage

## Testing with cURL

```bash
# Health check
curl http://localhost:8000/health

# Get login URL
curl http://localhost:8000/api/auth/login

# Submit gratitude (with actual token and sheet_id)
curl -X POST http://localhost:8000/api/gratitude/submit \
  -H "Content-Type: application/json" \
  -d '{
    "gratitude_1": "Grateful for family support",
    "gratitude_2": "Grateful for good health today",
    "gratitude_3": "Grateful for learning opportunities"
  }' \
  -G \
  --data-urlencode "access_token=YOUR_TOKEN" \
  --data-urlencode "sheet_id=YOUR_SHEET_ID"
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 8000
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Virtual Environment Issues

```bash
# Deactivate current environment
deactivate

# Remove and recreate
rm -rf venv
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Clear Python Cache

```bash
find . -type d -name __pycache__ -exec rm -rf {} +
find . -type f -name "*.pyc" -delete
```

## Contributing

When making changes:

1. Ensure all endpoints are documented
2. Add validation for new endpoints
3. Test with Swagger UI at `/docs`
4. Update this README with new features

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review API documentation at `/docs`
3. Check debug logs in terminal
4. Verify Google Cloud Console settings

## License

This project is private and for personal use.

## Changelog

### v1.0.0 (Initial Release)
- Google OAuth authentication
- Google Sheets integration
- Submit gratitude entries
- View history with pagination
- Search by date functionality