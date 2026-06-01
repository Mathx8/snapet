import pytest
from app.core import security

def test_password_hashing():
    password = "secret_password"
    hashed = security.get_password_hash(password)
    assert hashed != password
    assert security.verify_password(password, hashed)
    assert not security.verify_password("wrong_password", hashed)

def test_create_access_token():
    subject = "123"
    roles = ["user"]
    token = security.create_access_token(subject, roles)
    assert isinstance(token, str)
    assert len(token) > 0

def test_create_refresh_token():
    subject = "123"
    token = security.create_refresh_token(subject)
    assert isinstance(token, str)
    assert len(token) > 0
