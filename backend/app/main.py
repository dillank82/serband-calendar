from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import get_current_admin
from app.config import settings
from app.database import get_db
from app.models import Admin
from app.schemas.auth import AdminRead
from app.security import create_access_token, verify_password

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=['*'],
    allow_headers=['*'],
)

@app.post('/login')
def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Annotated[Session, Depends(get_db)],
):
    query = select(Admin).where(Admin.username == form_data.username)
    admin = db.execute(query).scalar_one_or_none()

    if not admin or not verify_password(form_data.password, admin.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Incorrect login or password',
            headers={'WWW-Authenticate': 'Bearer'},
        )

    access_token = create_access_token(id=admin.id)
    return {'access_token': access_token, 'token_type': 'bearer'}


@app.get('/me', response_model=AdminRead)
def me(admin: Annotated[AdminRead, Depends(get_current_admin)]):
    return admin