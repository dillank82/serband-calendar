from typing import Annotated

import jwt
from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models import Admin
from app.schemas.auth import AdminRead
from app.security import oauth2_scheme


def get_current_admin(
    token: Annotated[str, Depends(oauth2_scheme)],
    db: Annotated[Session, Depends(get_db)],
) -> AdminRead:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail='Authorization error',
        headers={'WWW-Authenticate': 'Bearer'},
    )

    try:
        payload = jwt.decode(
            token,
            settings.secret_key,
            [settings.algorithm],
            options={'require': ['exp', 'sub']},
        )
        id: str | None = payload.get('sub')

        if id is None:
            raise credentials_exception

        admin = db.get(Admin, int(id))

        if admin is None:
            raise credentials_exception

        return AdminRead.model_validate(admin)

    except (jwt.PyJWTError, ValueError):
        raise credentials_exception
