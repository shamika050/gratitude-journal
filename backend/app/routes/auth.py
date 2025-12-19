from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import RedirectResponse
from app.services.google_auth import GoogleAuthService
from app.services.google_drive import GoogleDriveService
from app.config import settings
from urllib.parse import urlencode

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.get("/login")
async def login():
    """Get Google OAuth authorization URL"""
    try:
        auth_url, state = GoogleAuthService.get_auth_url()
        return {
            "auth_url": auth_url,
            "state": state
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/callback")
async def callback(code: str = Query(...), state: str = Query(...)):
    """Handle Google OAuth callback"""
    try:
        token = GoogleAuthService.get_token_from_code(code, state)
        
        # Verify user can access Google Drive by getting/creating sheet
        credentials = GoogleDriveService.create_credentials_from_token(token)
        sheet_id = GoogleDriveService.get_or_create_sheet(credentials)
        
        # Redirect to frontend with tokens
        redirect_url = f"{settings.FRONTEND_URL}/callback?success=true&access_token={token.get('access_token')}&sheet_id={sheet_id}"
        return RedirectResponse(url=redirect_url)
        
    except Exception as e:
        error_url = f"{settings.FRONTEND_URL}/callback?success=false&error={str(e)}"
        return RedirectResponse(url=error_url)