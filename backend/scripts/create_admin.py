import getpass
import sys

from sqlalchemy import select

from app.database import Base, SessionLocal, engine
from app.models import Admin
from app.security import hash_password


def main() -> None:
    Base.metadata.create_all(bind=engine)

    username = input('Username: ').strip()
    password = getpass.getpass('Password: ')

    if not username or not password:
        sys.exit('Username and password are required')

    with SessionLocal() as db:
        if db.scalar(select(Admin).where(Admin.username == username)):
            sys.exit(f"Admin '{username}' already exists")

        db.add(Admin(username=username, hashed_password=hash_password(password)))
        db.commit()

    print('Admin created')


if __name__ == '__main__':
    main()
