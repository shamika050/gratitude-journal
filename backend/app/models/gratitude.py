from pydantic import BaseModel, field_validator
from datetime import date
from typing import List

class GratitudeEntry(BaseModel):
    gratitude_1: str
    gratitude_2: str
    gratitude_3: str
    
    @field_validator('gratitude_1', 'gratitude_2', 'gratitude_3')
    @classmethod
    def validate_gratitude(cls, v: str) -> str:
        if len(v.strip()) < 10:
            raise ValueError('Each gratitude must be at least 10 characters')
        return v.strip()

class GratitudeResponse(BaseModel):
    date: str
    gratitude_1: str
    gratitude_2: str
    gratitude_3: str

class GratitudeHistoryResponse(BaseModel):
    entries: List[GratitudeResponse]
    total: int
    page: int
    page_size: int