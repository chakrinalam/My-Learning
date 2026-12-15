import json
import pytest

from app import app


@pytest.fixture
def client():
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client


# -----------------------
# GET ALL USERS
# -----------------------


def test_get_users(client):

    response = client.get("/users")

    assert response.status_code == 200

    assert response.is_json


# -----------------------
# GET USER BY ID
# -----------------------


def test_get_user(client):

    response = client.get("/users/1")

    assert response.status_code == 200


# -----------------------
# CREATE USER
# -----------------------


def test_create_user(client):

    response = client.post("/users", json={"name": "Python User", "age": 21})

    assert response.status_code == 201

    body = response.get_json()

    assert body["message"] == "User Created Successfully"


# -----------------------
# UPDATE USER
# -----------------------


def test_update_user(client):

    response = client.put("/users/1", json={"name": "Updated Name", "age": 30})

    assert response.status_code == 200

    body = response.get_json()

    assert body["message"] == "User Updated Successfully"


# -----------------------
# DELETE USER
# -----------------------


def test_delete_user(client):

    response = client.delete("/users/2")

    assert response.status_code == 200

    body = response.get_json()

    assert body["message"] == "User Deleted Successfully"
