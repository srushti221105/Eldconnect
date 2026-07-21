"""
Engine + session factory.

SQLite needs `check_same_thread=False` because FastAPI can serve a single
request across multiple threads. This flag is a no-op / ignored for
PostgreSQL, so this same code works unmodified when DATABASE_URL is swapped
to a postgres:// URL in production -- no code change required, only the
.env value changes.
"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from app.core.config import settings

connect_args = {}
if settings.DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    echo=settings.DEBUG,
    future=True,
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
    future=True,
)


def get_db() -> Session:
    """FastAPI dependency. Yields a DB session and guarantees it closes."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()