from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = 'sqlite:///./app.db'
    secret_key: str = 'dev-secret'
    algorithm: str = 'HS256'
    access_token_expire_minutes: int = 60 * 24

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings: Settings = Settings()