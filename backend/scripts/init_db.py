from sqlalchemy import Engine

from app.database import Base, engine


def init_db(db_engine: Engine = engine) -> None:
    Base.metadata.create_all(bind=db_engine)


if __name__ == '__main__':
    init_db()
