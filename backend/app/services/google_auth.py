from google_auth_oauthlib.flow import Flow
from app.config import settings
from typing import Dict, Tuple
import json

class GoogleAuthService:
    SCOPES = [
        'https://www.googleapis.com/auth/drive',
        'https://www.googleapis.com/auth/spreadsheets'
    ]
    
    @staticmethod
    def get_auth_url() -> Tuple[str, str]:
        """Generate Google OAuth authorization URL"""
        
        client_config = {
            "installed": {
                "client_id": settings.GOOGLE_CLIENT_ID,
                "client_secret": settings.GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [settings.GOOGLE_REDIRECT_URI]
            }
        }
        
        print(f"DEBUG: Client config = {json.dumps(client_config, indent=2)}")
        
        flow = Flow.from_client_config(
            client_config,
            scopes=GoogleAuthService.SCOPES,
            redirect_uri=settings.GOOGLE_REDIRECT_URI
        )
        
        auth_url, state = flow.authorization_url(
            access_type='offline',
            include_granted_scopes='true'
        )
        
        return auth_url, state
    
    @staticmethod
    def get_token_from_code(code: str, state: str) -> Dict:
        """Exchange authorization code for access token"""
        
        client_config = {
            "installed": {
                "client_id": settings.GOOGLE_CLIENT_ID,
                "client_secret": settings.GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [settings.GOOGLE_REDIRECT_URI]
            }
        }
        
        flow = Flow.from_client_config(
            client_config,
            scopes=GoogleAuthService.SCOPES,
            redirect_uri=settings.GOOGLE_REDIRECT_URI
        )
        
        try:
            credentials = flow.fetch_token(code=code)
            print(f"DEBUG: Token received successfully")
            return credentials
        except Exception as e:
            print(f"DEBUG: Error fetching token = {str(e)}")
            raise