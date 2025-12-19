from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google.api_core.exceptions import GoogleAPICallError
from google_auth_oauthlib.flow import Flow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from datetime import datetime
from typing import List, Dict, Tuple
import json

class GoogleDriveService:
    SHEET_NAME = "My Gratitude Journal"
    HEADERS = ["Date", "Gratitude 1", "Gratitude 2", "Gratitude 3"]
    
    @staticmethod
    def create_credentials_from_token(token: Dict) -> Credentials:
        """Create Credentials object from token dict"""
        credentials = Credentials(
            token=token.get('access_token'),
            refresh_token=token.get('refresh_token'),
            token_uri='https://oauth2.googleapis.com/token',
            client_id=token.get('client_id'),
            client_secret=token.get('client_secret'),
            scopes=['https://www.googleapis.com/auth/drive',
                   'https://www.googleapis.com/auth/spreadsheets']
        )
        return credentials
    
    @staticmethod
    def get_or_create_sheet(credentials: Credentials) -> str:
        """Get existing sheet or create new one. Returns sheet ID."""
        try:
            drive_service = build('drive', 'v3', credentials=credentials)
            sheets_service = build('sheets', 'v4', credentials=credentials)
            
            # Search for existing sheet
            query = f"name='{GoogleDriveService.SHEET_NAME}' and trashed=false and mimeType='application/vnd.google-apps.spreadsheet'"
            results = drive_service.files().list(
                q=query,
                spaces='drive',
                fields='files(id, name)',
                pageSize=1
            ).execute()
            
            files = results.get('files', [])
            
            if files:
                # Sheet exists
                return files[0]['id']
            else:
                # Create new sheet
                spreadsheet = sheets_service.spreadsheets().create(
                    body={
                        'properties': {'title': GoogleDriveService.SHEET_NAME}
                    }
                ).execute()
                
                sheet_id = spreadsheet.get('spreadsheetId')
                
                # Add headers
                sheets_service.spreadsheets().values().update(
                    spreadsheetId=sheet_id,
                    range='Sheet1!A1:D1',
                    valueInputOption='RAW',
                    body={'values': [GoogleDriveService.HEADERS]}
                ).execute()
                
                return sheet_id
                
        except HttpError as error:
            raise Exception(f'Google Drive API error: {error}')
    
    @staticmethod
    def add_gratitude_entry(credentials: Credentials, sheet_id: str, 
                           gratitude_1: str, gratitude_2: str, gratitude_3: str) -> bool:
        """Add a new gratitude entry to the sheet"""
        try:
            sheets_service = build('sheets', 'v4', credentials=credentials)
            
            today = datetime.now().strftime('%Y-%m-%d')
            values = [[today, gratitude_1, gratitude_2, gratitude_3]]
            
            sheets_service.spreadsheets().values().append(
                spreadsheetId=sheet_id,
                range='Sheet1',
                valueInputOption='RAW',
                body={'values': values}
            ).execute()
            
            return True
            
        except HttpError as error:
            raise Exception(f'Failed to add gratitude entry: {error}')
    
    @staticmethod
    def get_all_entries(credentials: Credentials, sheet_id: str) -> List[Dict]:
        """Retrieve all gratitude entries from the sheet"""
        try:
            sheets_service = build('sheets', 'v4', credentials=credentials)
            
            result = sheets_service.spreadsheets().values().get(
                spreadsheetId=sheet_id,
                range='Sheet1'
            ).execute()
            
            values = result.get('values', [])
            
            if len(values) <= 1:
                return []
            
            # Skip header row
            entries = []
            for row in values[1:]:
                if len(row) >= 4:
                    entries.append({
                        'date': row[0],
                        'gratitude_1': row[1],
                        'gratitude_2': row[2],
                        'gratitude_3': row[3]
                    })
            
            return entries
            
        except HttpError as error:
            raise Exception(f'Failed to retrieve entries: {error}')
    
    @staticmethod
    def search_by_date(credentials: Credentials, sheet_id: str, 
                      search_date: str) -> List[Dict]:
        """Search for entries by specific date"""
        try:
            all_entries = GoogleDriveService.get_all_entries(credentials, sheet_id)
            filtered = [e for e in all_entries if e['date'] == search_date]
            return filtered
        except Exception as error:
            raise Exception(f'Failed to search by date: {error}')