# Gratitude Journal

A full-stack web application that helps users maintain a daily gratitude practice by submitting three gratitudes each day, viewing their history, and getting inspired by daily quotes. Built with React, TypeScript, FastAPI, and Google Sheets integration.

## Overview

Gratitude Journal is a simple yet elegant application designed to encourage daily mindfulness and gratitude practice. Users can:

- 📝 Submit three gratitude entries daily (minimum 10 characters each)
- 📚 View their complete history with pagination
- 🔍 Search past entries by date
- ✨ Get inspired by rotating daily quotes
- 🔐 Securely authenticate via Google OAuth
- 💾 Store entries in Google Drive (Google Sheets)

## Live Demo

Coming soon...

## Screenshots
![Login to the application](images/login.png)

![Add gratitude entry](images/add_entry.png)

![History of entries](images/history.png)


## Architecture

### Tech Stack

#### Frontend
- **React 18.2.0** - UI library
- **TypeScript 5.2.2** - Type-safe JavaScript
- **Vite 5.0.8** - Build tool and dev server
- **Axios 1.6.5** - HTTP client
- **CSS Modules** - Scoped styling

#### Backend
- **FastAPI 0.109.0** - Python web framework
- **Python 3.11+** - Programming language
- **Google OAuth 2.0** - Authentication
- **Google Sheets API** - Data storage
- **Google Drive API** - File management
- **Uvicorn 0.27.0** - ASGI server

### Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + TS)                    │
│              http://localhost:5173                           │
│                                                              │
│  ┌──────────────┐  ┌───────────────┐  ┌────────────────┐   │
│  │  Login Page  │  │  Home Page     │  │  History Page  │   │
│  └──────────────┘  └───────────────┘  └────────────────┘   │
│         │                │                     │            │
│         └────────────────┴─────────────────────┘            │
│                         │                                    │
│                    Services Layer                           │
│            (authService, apiService)                        │
└─────────────────────────┬──────────────────────────────────┘
                          │ HTTP (Axios)
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Backend (FastAPI)                           │
│              http://localhost:8000                           │
│                                                              │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐  │
│  │  Auth Routes   │  │ Gratitude      │  │  Google      │  │
│  │  /api/auth/*   │  │ Routes         │  │  Services    │  │
│  │                │  │ /api/gratitude │  │              │  │
│  └────────────────┘  └────────────────┘  └──────────────┘  │
│         │                    │                    │          │
│         └────────────────────┴────────────────────┘          │
└─────────────────────────┬──────────────────────────────────┘
                          │
                          ↓
        ┌─────────────────────────────────────┐
        │      Google Cloud Services          │
        │                                     │
        │  ┌────────────┐  ┌──────────────┐  │
        │  │  OAuth 2.0 │  │ Google Drive │  │
        │  └────────────┘  └──────────────┘  │
        │                                     │
        │  ┌────────────────────────────┐    │
        │  │   Google Sheets API        │    │
        │  │  (Data Storage)            │    │
        │  └────────────────────────────┘    │
        └─────────────────────────────────────┘
```

## Project Structure

```
gratitude-journal/
├── frontend/                      # React frontend application
│   ├── src/
│   │   ├── components/           # Reusable React components
│   │   ├── pages/                # Page components
│   │   ├── services/             # API and auth services
│   │   ├── data/                 # Static data (quotes)
│   │   ├── types/                # TypeScript type definitions
│   │   ├── App.tsx               # Main app component
│   │   ├── main.tsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── .env
│   ├── .gitignore
│   └── README.md
│
├── backend/                       # FastAPI backend application
│   ├── app/
│   │   ├── routes/               # API endpoints
│   │   ├── services/             # Business logic
│   │   ├── models/               # Pydantic models
│   │   ├── main.py               # FastAPI app
│   │   └── config.py             # Configuration
│   ├── requirements.txt
│   ├── .env
│   ├── .gitignore
│   └── README.md
│
└── README.md                      # This file
```

## Quick Start

### Prerequisites

- **Node.js** 16+ and **npm** 9+
- **Python** 3.11+
- **Google Cloud Project** with OAuth credentials
- **Git** (for cloning)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/gratitude-journal.git
cd gratitude-journal
```

### Step 2: Set Up Google OAuth

Follow the detailed instructions in `backend/README.md`:

1. Create Google Cloud Project
2. Enable Google Drive and Google Sheets APIs
3. Create OAuth 2.0 credentials
4. Add test user to OAuth consent screen

### Step 3: Set Up Backend

```bash
cd backend

# Create virtual environment
python3.12 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your Google OAuth credentials

# Run server
python -m app.main
```

Backend will start at `http://localhost:8000`

### Step 4: Set Up Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# .env should contain: VITE_API_URL=http://localhost:8000

# Run development server
npm run dev
```

Frontend will start at `http://localhost:5173`

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

Click "Sign in with Google" to start journaling!

## Usage Guide

### 1. Login

- Click the "Sign in with Google" button
- Complete Google OAuth authentication
- Grant permissions for Google Drive access
- You'll be redirected to the home page

### 2. Submit Daily Gratitude

On the Home page:
1. Fill in three gratitude text areas
2. Each gratitude must be at least 10 characters
3. Real-time character count shows progress
4. Click "Submit Gratitude" when ready
5. Success message confirms entry was saved

### 3. View Your History

- Click "View History" button
- See all your past gratitude entries
- Navigate through pages using Previous/Next
- Entries displayed in beautiful card format

### 4. Search by Date

In History page:
1. Select a date using the date picker
2. Click "Search"
3. View entries for that specific date
4. Click "Clear" to see all entries again

### 5. Get Inspired

- Home page displays a rotating daily quote
- Same quote for all users each day
- 10 different gratitude quotes
- Updates at midnight

### 6. Logout

Click the "Logout" button in the header to:
- Clear your local session
- Remove stored tokens
- Redirect to login page

## Features in Detail

### 📝 Daily Gratitude Submission

- **Three Entries**: Submit exactly three gratitudes daily
- **Validation**: Minimum 10 characters per entry (enforced client and server-side)
- **Auto-save**: Entries saved to Google Sheets immediately
- **Real-time Feedback**: Character count and validation indicators
- **Success Messages**: Confirmation after submission
- **Form Reset**: Form clears automatically after successful submission

### 📚 History & Pagination

- **Full History**: View all past gratitude entries
- **Pagination**: 10 entries per page
- **Card Layout**: Beautiful grid display
- **Entry Details**: Shows date and all three gratitudes
- **Navigation**: Previous/Next buttons to browse
- **Entry Count**: See total entries and current page

### 🔍 Search Functionality

- **Date Search**: Find entries by specific date
- **Quick Navigation**: Jump to any date instantly
- **Clear Search**: Return to full history view
- **Responsive**: Works seamlessly on all devices

### ✨ Daily Inspirational Quotes

- **Daily Rotation**: Different quote each day
- **Consistent**: Same quote for all users on same day
- **10 Quotes**: Rotating set of gratitude-focused quotes
- **Styling**: Beautiful quote display with formatting

### 🔐 Secure Authentication

- **Google OAuth 2.0**: Industry-standard security
- **Token Management**: Secure token storage and handling
- **Session Persistence**: Stay logged in across browser restarts
- **Logout Support**: Clean session termination

### 💾 Google Sheets Integration

- **Automatic Sheet Creation**: Creates sheet on first use
- **Cloud Storage**: Entries stored securely in your Google Drive
- **Manual Access**: View raw data anytime in Google Sheets
- **Real-time Sync**: Entries sync immediately

## API Endpoints

### Authentication

```
GET  /api/auth/login              # Get Google OAuth URL
GET  /api/auth/callback           # Handle OAuth callback
```

### Gratitude Operations

```
POST /api/gratitude/submit        # Submit gratitude entry
GET  /api/gratitude/history       # Get paginated history
GET  /api/gratitude/search        # Search by date
```

### Health Check

```
GET  /health                      # API health check
```

See `backend/README.md` for detailed endpoint documentation.

## Environment Variables

### Frontend (.env)

```bash
VITE_API_URL=http://localhost:8000
```

For production:
```bash
VITE_API_URL=https://your-backend.railway.app
```

### Backend (.env)

```bash
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/auth/callback

ENVIRONMENT=development
FRONTEND_URL=http://localhost:5173

API_PORT=8000
API_HOST=0.0.0.0
```

For production:
```bash
GOOGLE_REDIRECT_URI=https://your-backend.railway.app/api/auth/callback
FRONTEND_URL=https://your-frontend.vercel.app
ENVIRONMENT=production
```

## Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables:
   - `VITE_API_URL=https://your-backend.railway.app`
4. Deploy automatically on git push

### Backend Deployment (Railway)

1. Push code to GitHub
2. Create account at railway.app
3. Connect GitHub repository
4. Add environment variables in Railway dashboard
5. Deploy with one click

### Database (Google Drive)

No setup needed! Your data is stored in your Google Drive automatically.

## Troubleshooting

### Frontend Issues

**"Failed to fetch from backend"**
- Verify backend is running on correct port
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors

**"Blank page or styles not loading"**
- Clear browser cache: Cmd + Shift + Delete
- Restart dev server: `npm run dev`
- Check console for JavaScript errors

**"Login not working"**
- Verify you're added as test user in Google Cloud Console
- Check backend logs for OAuth errors
- Verify Google credentials are correct

### Backend Issues

**"Missing required parameter: redirect_uri"**
- Verify `GOOGLE_REDIRECT_URI` in `.env` matches Google Cloud Console
- Restart backend after changing `.env`

**"Access blocked: Gratitude Journal has not completed verification"**
- Add your Gmail to test users in OAuth consent screen
- See backend README for detailed steps

**"Port 8000 already in use"**
- Find and kill process: `lsof -i :8000` then `kill -9 <PID>`
- Or change port in `.env` and `VITE_API_URL`

See individual README files for more troubleshooting.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Best Practices

- ✅ OAuth 2.0 for authentication
- ✅ HTTPS for production
- ✅ Environment variables for secrets
- ✅ Token expiration handling
- ✅ CORS configuration
- ✅ Input validation (client & server)
- ✅ Secure password-less authentication

Never commit `.env` files or credentials to version control!

## Performance

- **Frontend Build**: ~200KB (minified)
- **Backend**: Sub-100ms API response times
- **Pagination**: 10 entries per page (optimized)
- **Quotes**: Client-side calculation (instant)

## Design Philosophy

### UI/UX Principles

- **Minimalist Design**: Clean, distraction-free interface
- **Color Psychology**: Soft pink palette (calming, gratitude-focused)
- **Intuitive Navigation**: Clear, logical flow
- **Accessibility**: Readable text, proper contrast
- **Mobile-First**: Responsive across all devices
- **Smooth Interactions**: Subtle animations and transitions

### Code Philosophy

- **Modular Components**: Small, focused, reusable
- **Type Safety**: Full TypeScript coverage
- **Clean Code**: Clear naming, good documentation
- **Separation of Concerns**: Services, components, pages
- **Error Handling**: Graceful failure and user feedback

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Commit with clear messages: `git commit -m "Add feature description"`
5. Push to your fork: `git push origin feature/your-feature`
6. Open a Pull Request

Please ensure:
- Code follows project style
- Changes are well-documented
- Tests pass (when applicable)
- README is updated if needed

## Roadmap

### Planned Features

- [ ] Email digest of weekly gratitude
- [ ] Gratitude streak counter
- [ ] Export entries as PDF
- [ ] Mobile app (React Native)
- [ ] Sharing entries (with privacy controls)
- [ ] AI-powered gratitude suggestions
- [ ] Community quotes feature
- [ ] Dark mode support
- [ ] Multiple languages
- [ ] Integration with habit tracking apps

## Known Limitations

- Access tokens expire after ~1 hour (refresh token flow not implemented)
- No offline support (internet required)
- No real-time collaboration
- Entries stored in individual Google Drive (not shared)
- No advanced filtering or sorting (only pagination & date search)

## License

This project is open source and available under the [MIT License](LICENSE).

## Support & Feedback

- 📧 Report bugs via GitHub Issues
- 💡 Request features via GitHub Discussions
- 📖 Read detailed docs in individual README files
- 🐛 Check troubleshooting sections

## Credits

Built with ❤️ using:
- [React](https://react.dev/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Google APIs](https://developers.google.com/)
- [Vite](https://vitejs.dev/)

## Changelog

### v1.0.0 (Released)
- Google OAuth authentication
- Submit 3 daily gratitude entries
- View history with pagination
- Search entries by date
- Daily inspirational quotes
- Beautiful responsive UI
- Google Sheets integration

## What's Next?

Start your gratitude practice today! 

1. Clone this repository
2. Follow the Quick Start guide
3. Sign in with Google
4. Submit your first gratitude entry
5. Embrace the practice of gratitude

---

**Happy journaling! Remember, gratitude is the gateway to abundance. 🙏✨**

For detailed setup and troubleshooting, see:
- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)