import getpass
import sys

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Admin
from app.security import hash_password


def create_admin(username: str, password: str, db: Session | None = None) -> None:
    if not username or not password:
        sys.exit('Username and password are required')

    session_ctx = db if db is not None else SessionLocal()

    with session_ctx as session:
        if session.scalar(select(Admin).where(Admin.username == username)):
            sys.exit(f"Admin '{username}' already exists")

        session.add(Admin(username=username, hashed_password=hash_password(password)))
        session.commit()

    print('Admin created')


def main() -> None:
    username = input('Username: ').strip()
    password = getpass.getpass('Password: ')
    create_admin(username, password)


if __name__ == '__main__':
    main()
