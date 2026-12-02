from sqlalchemy import Engine

# Imported for its side effect: registers the models in Base.metadata
from app import models  # pyright: ignore[reportUnusedImport] # noqa: F401
from app.database import Base, engine


def init_db(db_engine: Engine = engine) -> None:
    Base.metadata.create_all(bind=db_engine)


if __name__ == '__main__':
    init_db()
