from fastapi import APIRouter, HTTPException, Query
from app.models.gratitude import GratitudeEntry, GratitudeResponse, GratitudeHistoryResponse
from app.services.google_drive import GoogleDriveService
from typing import Dict
from datetime import datetime

router = APIRouter(prefix="/api/gratitude", tags=["gratitude"])

def get_credentials_from_header(token: str) -> Dict:
    """Parse token from header and create credentials"""
    try:
        # Token should be passed as Bearer token
        # In production, you'd validate and decode this
        return {"access_token": token}
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid token")

@router.post("/submit")
async def submit_gratitude(entry: GratitudeEntry, 
                          access_token: str = Query(...),
                          sheet_id: str = Query(...)):
    """Submit a new gratitude entry"""
    try:
        # Create credentials from token
        credentials = GoogleDriveService.create_credentials_from_token({
            "access_token": access_token,
            "refresh_token": None,
            "token_uri": "https://oauth2.googleapis.com/token"
        })
        
        # Add entry to sheet
        GoogleDriveService.add_gratitude_entry(
            credentials,
            sheet_id,
            entry.gratitude_1,
            entry.gratitude_2,
            entry.gratitude_3
        )
        
        return {
            "success": True,
            "message": "Gratitude entry saved successfully",
            "date": datetime.now().strftime('%Y-%m-%d')
        }
    except ValueError as ve:
        raise HTTPException(status_code=422, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history")
async def get_history(access_token: str = Query(...),
                     sheet_id: str = Query(...),
                     page: int = Query(1, ge=1),
                     page_size: int = Query(10, ge=1, le=100)):
    """Get paginated gratitude history"""
    try:
        credentials = GoogleDriveService.create_credentials_from_token({
            "access_token": access_token,
            "refresh_token": None,
            "token_uri": "https://oauth2.googleapis.com/token"
        })
        
        # Get all entries
        all_entries = GoogleDriveService.get_all_entries(credentials, sheet_id)
        
        # Sort by date descending
        all_entries.sort(key=lambda x: x['date'], reverse=True)
        
        # Paginate
        total = len(all_entries)
        start = (page - 1) * page_size
        end = start + page_size
        paginated_entries = all_entries[start:end]
        
        return GratitudeHistoryResponse(
            entries=paginated_entries,
            total=total,
            page=page,
            page_size=page_size
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/search")
async def search_by_date(access_token: str = Query(...),
                        sheet_id: str = Query(...),
                        date: str = Query(...)):
    """Search gratitude entries by specific date (YYYY-MM-DD format)"""
    try:
        credentials = GoogleDriveService.create_credentials_from_token({
            "access_token": access_token,
            "refresh_token": None,
            "token_uri": "https://oauth2.googleapis.com/token"
        })
        
        entries = GoogleDriveService.search_by_date(credentials, sheet_id, date)
        
        return {
            "date": date,
            "entries": entries,
            "found": len(entries) > 0
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))