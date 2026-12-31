import logging
import uuid

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.api.v1.auth import router as auth_router, current_user, public_user
from app.api.v1.health import router as health_router
from app.core.config import get_settings
from app.core.security import valid_csrf_token
from app.models.identity import User
from fastapi import APIRouter, Depends

settings = get_settings()
app = FastAPI(title=settings.app_name, version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "X-CSRF-Token", "X-Request-Id"],
)
api = APIRouter(prefix="/api/v1")
api.include_router(health_router)
api.include_router(auth_router, prefix="/auth", tags=["auth"])


@api.get("/me")
def me(user: User = Depends(current_user)):
    return public_user(user)


@app.middleware("http")
async def request_security(request: Request, call_next):
    request_id = str(uuid.uuid4())
    request.state.request_id = request_id
    if request.method in {"POST", "PUT", "PATCH", "DELETE"} and request.url.path.startswith("/api/v1/"):
        origin = request.headers.get("origin")
        cookie_token = request.cookies.get("__Host-smartapply_csrf", "")
        header_token = request.headers.get("x-csrf-token", "")
        valid = bool(cookie_token) and cookie_token == header_token and valid_csrf_token(cookie_token, settings.session_secret)
        if origin != settings.frontend_origin or not valid:
            response = JSONResponse(status_code=403, content={"error": {"code": "CSRF_REJECTED", "message": "This request could not be verified. Refresh and try again.", "details": [], "requestId": request_id}})
            response.headers["X-Request-Id"] = request_id
            return response
    response = await call_next(request)
    response.headers["X-Request-Id"] = request_id
    return response


@app.exception_handler(HTTPException)
async def http_error(request: Request, exc: HTTPException):
    code = "UNAUTHENTICATED" if exc.status_code == 401 else "NOT_FOUND" if exc.status_code == 404 else "REQUEST_FAILED"
    message = str(exc.detail) if isinstance(exc.detail, str) else "The request could not be completed."
    return JSONResponse(status_code=exc.status_code, content={"error": {"code": code, "message": message, "details": [], "requestId": getattr(request.state, "request_id", "unknown")}})


@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    details = [{"field": ".".join(str(part) for part in issue["loc"] if part != "body"), "message": "Check this value."} for issue in exc.errors()]
    return JSONResponse(status_code=422, content={"error": {"code": "VALIDATION_ERROR", "message": "Check the submitted fields and try again.", "details": details, "requestId": getattr(request.state, "request_id", "unknown")}})


@app.exception_handler(Exception)
async def unexpected_error(request: Request, _exc: Exception):
    request_id = getattr(request.state, "request_id", "unknown")
    logging.getLogger("smartapply").error("request_failed request_id=%s", request_id)
    return JSONResponse(status_code=500, content={"error": {"code": "INTERNAL_ERROR", "message": "Something went wrong. Try again later.", "details": [], "requestId": request_id}})


app.include_router(api)
