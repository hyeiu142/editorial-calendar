from sqlalchemy import Column, Integer, String, Text, DateTime
from database import Base


class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    platform = Column(String(100), nullable=False)
    scheduled_date = Column(DateTime, nullable=False)
    content_draft = Column(Text, nullable=True)
    status = Column(String(50), default="scheduled")
