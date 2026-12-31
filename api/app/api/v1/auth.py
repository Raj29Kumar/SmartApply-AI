from datetime import UTC, datetime

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_password, new_csrf_token, new_session_token, session_expiry, token_digest, valid_csrf_token, verify_password
from app.db.dependencies import get_db
from app.models.identity import LoginSession, User
from app.schemas.auth import CsrfView, Registration, UserView, Credentials

router = APIRouter()
settings = get_settings()
SESSION_COOKIE = "__Host-smartapply_session"
CSRF_COOKIE = "__Host-smartapply_csrf"
COOKIE_OPTIONS = {"secure": True, "samesite": "lax", "path": "/"}


def current_user(request: Request, db: Session = Depends(get_db)) -> User:
    token = request.cookies.get(SESSION_COOKIE)
    if not token:
        raise HTTPException(status_code=401, detail="Log in to continue.")
    login_session = db.scalar(select(LoginSession).where(LoginSession.token_hash == token_digest(token)))
    now = datetime.now(UTC)
    if not login_session or login_session.revoked_at is not None or login_session.expires_at.replace(tzinfo=UTC) <= now:
        raise HTTPException(status_code=401, detail="Log in to continue.")
    user = db.get(User, login_session.user_id)
    if not user or user.deletion_state != "active":
        raise HTTPException(status_code=401, detail="Log in to continue.")
    return user


def public_user(user: User) -> UserView:
    return UserView(id=user.id, email=user.email, display_name=user.display_name)


def set_session(response: Response, db: Session, user: User) -> None:
    token = new_session_token()
    db.add(LoginSession(user_id=user.id, token_hash=token_digest(token), expires_at=session_expiry()))
    db.commit()
    response.set_cookie(SESSION_COOKIE, token, httponly=True, max_age=900, **COOKIE_OPTIONS)


@router.get("/csrf", response_model=CsrfView)
def csrf(response: Response) -> CsrfView:
    token = new_csrf_token(settings.session_secret)
    response.set_cookie(CSRF_COOKIE, token, httponly=False, max_age=1800, **COOKIE_OPTIONS)
    return CsrfView(csrf_token=token)


@router.post("/register", response_model=UserView, status_code=201)
def register(payload: Registration, response: Response, db: Session = Depends(get_db)) -> UserView:
    user = User(email=payload.email, password_hash=hash_password(payload.password), display_name=(payload.display_name or "").strip() or None)
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="This account could not be created with those details.") from None
    db.refresh(user)
    set_session(response, db, user)
    return public_user(user)


@router.post("/login", response_model=UserView)
def login(payload: Credentials, response: Response, db: Session = Depends(get_db)) -> UserView:
    user = db.scalar(select(User).where(User.email == payload.email))
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Email or password is incorrect.")
    set_session(response, db, user)
    return public_user(user)


@router.post("/logout")
def logout(request: Request, response: Response, db: Session = Depends(get_db)) -> dict[str, bool]:
    token = request.cookies.get(SESSION_COOKIE)
    if token:
        login_session = db.scalar(select(LoginSession).where(LoginSession.token_hash == token_digest(token)))
        if login_session and login_session.revoked_at is None:
            login_session.revoked_at = datetime.now(UTC)
            db.commit()
    response.delete_cookie(SESSION_COOKIE, path="/", secure=True, httponly=True, samesite="lax")
    response.delete_cookie(CSRF_COOKIE, path="/", secure=True, httponly=False, samesite="lax")
    return {"logged_out": True}


