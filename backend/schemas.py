from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class PostBase(BaseModel):
    title: str
    platform: str
    scheduled_date: datetime
    content_draft: Optional[str] = None
    status: Optional[str] = "scheduled"


class PostCreate(PostBase):
    pass


class PostUpdate(BaseModel):
    title: Optional[str] = None
    platform: Optional[str] = None
    scheduled_date: Optional[datetime] = None
    content_draft: Optional[str] = None
    status: Optional[str] = None


class PostOut(PostBase):
    id: int

    model_config = {"from_attributes": True}
