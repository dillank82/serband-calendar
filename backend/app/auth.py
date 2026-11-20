import jwt
from fastapi import HTTPException, status

from app.config import settings
from app.schemas.auth import AdminRead


def get_current_admin(token: str) -> AdminRead:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail='Authorization error',
        headers={'WWW-Authenticate': 'Bearer'},
    )

    try:
        payload = jwt.decode(token, settings.secret_key, settings.algorithm)
        id: str | None = payload.get('sub')
        username: str | None = payload.get('username')

        if username is None or id is None:
            raise credentials_exception

        return AdminRead(id=int(id), username=username)

    except (jwt.PyJWTError, ValueError):
        raise credentials_exception