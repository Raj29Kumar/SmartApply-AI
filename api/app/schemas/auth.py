from pydantic import BaseModel, Field, field_validator


class Credentials(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=10, max_length=128)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        normalized = value.strip().lower()
        if "@" not in normalized or "." not in normalized.rsplit("@", 1)[-1]:
            raise ValueError("Enter a valid email address")
        return normalized


class Registration(Credentials):
    display_name: str | None = Field(default=None, max_length=80)


class UserView(BaseModel):
    id: int
    email: str
    display_name: str | None


class CsrfView(BaseModel):
    csrf_token: str
