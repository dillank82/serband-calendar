import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Admin
from app.security import verify_password
from scripts.create_admin import create_admin


def test_success(db_session: Session):
    plain_password = 'pppaaassswwwooorrrddd'
    create_admin('adminTEST', plain_password, db_session)
    admin = db_session.scalar(select(Admin).where(Admin.username == 'adminTEST'))

    assert admin is not None
    assert admin.id is not None
    assert verify_password(plain_password, admin.hashed_password)


@pytest.mark.parametrize(
    ('username', 'password'),
    [('', 'pass_word'), ('adminWW', ''), ('', '')],
)
def test_empty_input(db_session: Session, username: str, password: str):
    with pytest.raises(SystemExit) as exc_info:
        create_admin(username, password, db_session)

    assert str(exc_info.value) == 'Username and password are required'


def test_duplicate(db_session: Session):
    create_admin('SUPERSTAS', '123', db_session)

    with pytest.raises(SystemExit) as exc_info:
        create_admin('SUPERSTAS', '123', db_session)

    assert str(exc_info.value) == "Admin 'SUPERSTAS' already exists"
