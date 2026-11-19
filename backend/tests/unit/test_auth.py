from datetime import datetime, timedelta, timezone
from typing import Any

from fastapi import HTTPException
import jwt
import pytest

from app.auth import get_current_admin
from app.config import settings
from app.schemas.auth import AdminRead
from app.security import create_access_token

def assert_unauthorized(token: str) -> None:
    with pytest.raises(HTTPException) as exc_info:
        get_current_admin(token)

    assert exc_info.value.status_code == 401
    assert exc_info.value.detail == 'Authorization error'
    assert exc_info.value.headers == {'WWW-Authenticate': 'Bearer'}



def test_get_current_admin_success():
    token = create_access_token(42, 'admin')

    admin = get_current_admin(token)

    assert isinstance(admin, AdminRead)
    assert admin.id == 42
    assert admin.username == 'admin'

def test_get_current_admin_random_string_token():
    assert_unauthorized(token='asdfhgjkl')

def test_get_current_admin_expired_token():
    token = jwt.encode(
        {
            'exp': datetime.now(timezone.utc) - 2 * timedelta(minutes=settings.access_token_expire_minutes),
            'sub': '42',
            'username': 'admin'
        },
        settings.secret_key,
        settings.algorithm
    )
    assert_unauthorized(token)

@pytest.mark.parametrize(
    'payload',
    [
        {'username': 'admin'},
        {'sub': '42'},
        {'sub': None, 'username': 'superadmin'},
        {}
    ]
)
def test_get_current_admin_missing_args(payload: dict[str, Any]):
    token = jwt.encode(payload, settings.secret_key, settings.algorithm)
    assert_unauthorized(token)

def test_get_current_admin_str_id():
    token = jwt.encode(
        {'sub': 'average_id', 'username': 'admin'},
        settings.secret_key,
        settings.algorithm
    )
    assert_unauthorized(token)

def test_get_current_admin_wrong_secret_key():
    token = jwt.encode(
        {'sub': '42', 'username': 'admin'},
        'wrong_secret_key_that_at_least_32_chars_length',
        settings.algorithm
    )
    assert_unauthorized(token)