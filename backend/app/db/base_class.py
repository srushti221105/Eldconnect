"""
Shared declarative base. Every model in app/models/ inherits from this.
Keeping it in its own file (separate from session.py) avoids circular imports
when models need to import the engine/session elsewhere.
"""
from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass