import jwt

from app.config import settings
from app.security import create_access_token


def test_create_access_token_succes():
    token = create_access_token(42, 'admin')

    payload = jwt.decode(token, settings.secret_key, [settings.algorithm])

    assert payload.get('sub') == '42'
    assert payload.get('username') == 'admin'
    assert 'exp' in payload
