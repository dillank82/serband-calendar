from datetime import UTC, datetime, timedelta
from typing import Any

import jwt
import pytest
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.auth import get_current_admin
from app.config import settings
from app.models import Admin
from app.schemas.auth import AdminRead
from app.security import create_access_token

settings_expire_delta = timedelta(minutes=settings.access_token_expire_minutes)


def assert_unauthorized(token: str, db_session: Session) -> None:
    with pytest.raises(HTTPException) as exc_info:
        get_current_admin(token, db_session)

    assert exc_info.value.status_code == 401
    assert exc_info.value.detail == 'Authorization error'
    assert exc_info.value.headers == {'WWW-Authenticate': 'Bearer'}


def test_get_current_admin_success(db_session: Session, admin: Admin):
    token = create_access_token(admin.id)

    current_admin = get_current_admin(token, db_session)

    assert isinstance(current_admin, AdminRead)
    assert current_admin.id == admin.id
    assert current_admin.username == admin.username


def test_get_current_admin_random_string_token(db_session: Session):
    assert_unauthorized(token='asdfhgjkl', db_session=db_session)


def test_get_current_admin_expired_token(db_session: Session, admin: Admin):
    token = jwt.encode(
        {
            'exp': datetime.now(UTC) - 2 * settings_expire_delta,
            'sub': str(admin.id),
        },
        settings.secret_key,
        settings.algorithm,
    )
    assert_unauthorized(token, db_session)


@pytest.mark.parametrize(
    'claim',
    ['sub', 'exp'],
)
def test_get_current_admin_missing_args(claim: str, db_session: Session, admin: Admin):
    payload: dict[str, Any] = {
        'sub': str(admin.id),
        'exp': datetime.now(UTC) + settings_expire_delta,
    }
    del payload[claim]

    token = jwt.encode(payload, settings.secret_key, settings.algorithm)
    assert_unauthorized(token, db_session)


def test_get_current_admin_none_sub(db_session: Session):
    token = jwt.encode(
        {'sub': None, 'exp': datetime.now(UTC) + settings_expire_delta},
        settings.secret_key,
        settings.algorithm,
    )
    assert_unauthorized(token, db_session)


def test_get_current_admin_str_id(db_session: Session):
    token = jwt.encode(
        {'sub': 'average_id', 'exp': datetime.now(UTC) + settings_expire_delta},
        settings.secret_key,
        settings.algorithm,
    )
    assert_unauthorized(token, db_session)


def test_get_current_admin_wrong_secret_key(db_session: Session, admin: Admin):
    token = jwt.encode(
        {'sub': str(admin.id), 'exp': datetime.now(UTC) + settings_expire_delta},
        'wrong_secret_key_that_at_least_32_chars_length',
        settings.algorithm,
    )
    assert_unauthorized(token, db_session)


def test_get_current_admin_unknown_sub(db_session: Session):
    token = create_access_token(42)  # no admin with this id
    assert_unauthorized(token, db_session)
