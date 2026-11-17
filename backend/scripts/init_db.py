from app.database import Base, engine

def init_db() -> None:
    Base.metadata.create_all(bind=engine)

if __name__ == 'main':
    init_db()