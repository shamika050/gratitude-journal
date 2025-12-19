# Gratitude Journal Frontend

A beautiful, responsive React + TypeScript frontend for the Gratitude Journal application. Features a soft pink minimalist design with smooth interactions and intuitive user experience.

## Features

- **Google OAuth Authentication** - Secure login via Google account
- **Daily Gratitude Entries** - Submit 3 gratitude entries with validation
- **Inspirational Quotes** - Daily rotating gratitude quotes
- **History & Search** - View past entries with pagination and date search
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Persistent Login** - Stay logged in across browser sessions
- **Beautiful UI** - Soft pink minimalist design with smooth animations

## Technology Stack

- **Framework**: React 18.2.0
- **Language**: TypeScript 5.2.2
- **Build Tool**: Vite 5.0.8
- **HTTP Client**: Axios 1.6.5
- **Styling**: CSS Modules
- **State Management**: React Hooks

## Prerequisites

- Node.js 16+ and npm 9+
- Backend running on `http://localhost:8000`
- Google OAuth credentials from Google Cloud Console

## Installation

### 1. Navigate to Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables File

```bash
cp .env.example .env
```

### 4. Configure Environment Variables

Edit `.env` and set your backend API URL:

```bash
VITE_API_URL=http://localhost:8000
```

For production:
```bash
VITE_API_URL=https://your-backend.railway.app
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Creates optimized production build in `dist/` directory

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing

## Project Structure

```
frontend/
├── src/
│   ├── main.tsx                    # Entry point
│   ├── App.tsx                     # Main app component with routing
│   ├── index.css                   # Global styles
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── data/
│   │   └── quotes.ts               # Gratitude quotes data
│   ├── services/
│   │   ├── authService.ts          # Authentication service
│   │   └── apiService.ts           # API calls service
│   ├── pages/
│   │   ├── Home.tsx                # Home page component
│   │   ├── Home.module.css         # Home page styles
│   │   ├── Login.tsx               # Login page component
│   │   └── Login.module.css        # Login page styles
│   └── components/
│       ├── Header.tsx              # Header component
│       ├── Header.module.css       # Header styles
│       ├── QuoteDisplay.tsx        # Quote display component
│       ├── QuoteDisplay.module.css # Quote display styles
│       ├── GratitudeForm.tsx       # Form to submit gratitude
│       ├── GratitudeForm.module.css # Form styles
│       ├── HistoryPage.tsx         # History and search component
│       └── HistoryPage.module.css  # History page styles
├── index.html                      # HTML entry point
├── package.json                    # Project dependencies
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite configuration
├── .env.example                    # Environment variables template
├── .env                            # Environment variables (not in git)
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

## Components Overview

### App Component

Main application component that handles:
- Checking if user is authenticated
- Routing between Login and Home pages
- Managing authentication state
- Logout functionality

```typescript
// Location: src/App.tsx
// Checks localStorage for authentication tokens
// Shows Login page if not authenticated
// Shows Home page if authenticated
```

### Login Page

Login page component that:
- Displays welcome message and app description
- Provides Google OAuth login button
- Handles OAuth callback redirect
- Stores tokens in localStorage

**Features:**
- Beautiful UI with gradient background
- Clear call-to-action
- Error handling and display
- Loading state management

### Home Page

Main application page with:
- Header with date and logout button
- Daily inspirational quote
- Gratitude form for submitting entries
- Button to view history

**Features:**
- Toggle between form view and history view
- Navigation between pages
- Responsive layout

### GratitudeForm Component

Form for submitting daily gratitude entries:
- 3 textarea fields for gratitude entries
- Validation (minimum 10 characters each)
- Character count display
- Real-time validation feedback
- Submit button and history button

**Validation Rules:**
- Each gratitude must be at least 10 characters
- Form disabled while submitting
- Success/error message display
- Auto-clear form on successful submission

### HistoryPage Component

Component to view and search past entries:
- Display all gratitude entries in card grid
- Pagination with previous/next buttons
- Search by date functionality
- Clear search option
- Responsive grid layout

**Features:**
- Shows entry date for each card
- Displays all 3 gratitudes per entry
- Page indicator (e.g., "Page 1 of 5")
- Loading and error states
- Empty state message

### QuoteDisplay Component

Component showing daily inspirational quote:
- Same quote for all users each day
- 10 different quotes rotating daily
- Styled quote container
- Italic text formatting

**How it works:**
```typescript
// Uses day of year to generate consistent index
// Day 1 → Quote 1
// Day 2 → Quote 2
// Day 365 → Quote 5 (365 % 10)
```

### Header Component

Navigation header with:
- Application title
- Current date display
- Logout button (on home page only)
- Gradient background styling

## Services

### authService

Handles all authentication-related operations:

```typescript
// Get login URL for Google OAuth
authService.getLoginUrl()

// Handle OAuth callback from Google
authService.handleCallback(urlSearchParams)

// Get stored authentication from localStorage
authService.getStoredAuth()

// Logout and clear tokens
authService.logout()
```

**localStorage keys:**
- `access_token` - Google access token for API calls
- `sheet_id` - User's Google Sheet ID

### apiService

Handles all API calls to the backend:

```typescript
// Submit gratitude entry
apiService.submitGratitude(gratitude1, gratitude2, gratitude3, token, sheetId)

// Get paginated history
apiService.getHistory(token, sheetId, page, pageSize)

// Search entries by date
apiService.searchByDate(token, sheetId, date)
```

## Styling & Design

### Color Palette

- **Primary Pink**: `#c96b81` - Main action buttons
- **Dark Pink**: `#a04f63` - Hover states
- **Light Pink**: `#f0d4da` - Borders and secondary elements
- **Very Light Pink**: `#fff5f7` - Background
- **Dark Gray**: `#5a4a4a` - Text color

### CSS Modules

Each component has its own CSS module for scoped styling:
- No global style conflicts
- Easy to maintain and modify
- Component-specific styling

### Responsive Design

- Mobile-first approach
- Flexbox and Grid layouts
- Responsive font sizes
- Touch-friendly button sizes

## Authentication Flow

### Step 1: User Clicks "Sign in with Google"

```
Frontend → Backend: GET /api/auth/login
Backend → Frontend: Returns auth_url
```

### Step 2: User Approves Google OAuth

```
Frontend → Google: Redirects to auth_url
Google → Backend: Sends authorization code
```

### Step 3: Backend Exchanges Code for Token

```
Backend → Google: Exchanges code for access token
Google → Backend: Returns access token
```

### Step 4: Backend Redirects to Frontend

```
Backend → Frontend: Redirects to /callback?success=true&access_token=TOKEN&sheet_id=SHEET_ID
Frontend: Stores tokens in localStorage
```

### Step 5: User Logged In

```
Frontend: Shows Home page
User: Can submit gratitude entries
```

## Data Flow

### Submitting Gratitude

```
User fills form
      ↓
Validates (10+ chars each)
      ↓
Sends to Backend (with tokens)
      ↓
Backend stores in Google Sheets
      ↓
Shows success message
      ↓
Clears form
```

### Viewing History

```
User clicks "View History"
      ↓
Fetches page 1 of entries
      ↓
Displays in card grid
      ↓
User can navigate pages or search
      ↓
Results update dynamically
```

## API Integration

### Request Format

All API requests include:
- **access_token** - Query parameter for authentication
- **sheet_id** - Query parameter for user's sheet
- **Request body** - JSON data (for POST requests)

### Response Format

Success response:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* relevant data */ }
}
```

Error response:
```json
{
  "detail": "Error message describing what went wrong"
}
```

## Browser Storage

### localStorage

Persists across browser sessions:
```javascript
localStorage.getItem('access_token')
localStorage.getItem('sheet_id')
```

### sessionStorage (not used)

Would clear when browser closes (currently using localStorage)

## Error Handling

### Types of Errors Handled

1. **Validation Errors**
   - Character count validation
   - Required field validation
   - Date format validation

2. **API Errors**
   - Network failures
   - Authentication errors
   - Server errors

3. **Auth Errors**
   - Invalid tokens
   - Failed login
   - Expired sessions

### User Feedback

- Success messages (green background)
- Error messages (red background)
- Loading states (disable buttons)
- Empty states (no entries found)

## Development Tips

### Adding a New Component

1. Create folder: `src/components/NewComponent/`
2. Create files:
   - `NewComponent.tsx` - Component logic
   - `NewComponent.module.css` - Styles
3. Import and use in parent component

### Modifying Styles

- Edit `.module.css` files for component styling
- Edit `index.css` for global styles
- Use CSS variables for consistency

### Debugging

Use browser DevTools:
- **Console**: Check for errors
- **Network**: Monitor API calls
- **Storage**: View localStorage and sessionStorage
- **React DevTools**: Inspect component state

## Common Issues

### "Failed to fetch from backend"

1. Verify backend is running on `http://localhost:8000`
2. Check `VITE_API_URL` in `.env`
3. Check browser console for CORS errors
4. Verify backend CORS configuration

### "Access token expired"

- Access tokens expire after ~1 hour
- User needs to log in again
- Implement refresh token logic for production

### "No entries found when searching"

1. Verify the date format is `YYYY-MM-DD`
2. Check if entries actually exist for that date
3. Verify access token is still valid

### Blank page or no styling

1. Clear browser cache: Cmd + Shift + Delete
2. Restart dev server: `npm run dev`
3. Check browser console for errors

## Production Deployment

### Build Optimization

```bash
npm run build
```

Creates optimized files:
- Minified JavaScript
- Optimized CSS
- Hashed file names for caching

### Deployment Platforms

**Vercel (Recommended)**
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Auto-deploys on git push

**Netlify**
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

**Traditional Server**
1. Run `npm run build`
2. Copy `dist/` folder to server
3. Configure web server to serve `index.html`

### Environment Variables for Production

```bash
VITE_API_URL=https://your-backend.railway.app
```

## Performance Optimization

### Current Optimizations

- Component code splitting via Vite
- CSS modules for minimal CSS output
- Lazy loading of pages (can be added)
- Efficient state management with Hooks

### Future Optimizations

- Image optimization
- Service workers for offline support
- Code splitting for routes
- API response caching

## Testing

### Manual Testing Checklist

- [ ] Login with Google OAuth
- [ ] Submit gratitude entry
- [ ] View history with pagination
- [ ] Search by date
- [ ] Logout and verify localStorage cleared
- [ ] Test on mobile (responsive)
- [ ] Test form validation
- [ ] Test error scenarios

### Testing Tools

```bash
# Lint code
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

When making changes:

1. Keep components small and focused
2. Use TypeScript for type safety
3. Follow existing code style
4. Update README for new features
5. Test thoroughly before committing

## Security Notes

- Access tokens stored in localStorage (consider sessionStorage for sensitive apps)
- Never commit `.env` file with real values
- Implement token refresh for longer sessions
- Add HTTPS for production deployments
- Validate all user inputs

## Support

For issues or questions:

1. Check the Troubleshooting section
2. Review API documentation in backend README
3. Check browser console for errors
4. Verify backend is running and accessible
5. Check environment variables configuration

## License

This project is private and for personal use.

## Changelog

### v1.0.0 (Initial Release)
- Google OAuth authentication
- Submit daily gratitude entries
- View gratitude history with pagination
- Search entries by date
- Daily inspirational quotes
- Responsive design
- Persistent login with localStorage

---

**Happy journaling! 🙏✨**