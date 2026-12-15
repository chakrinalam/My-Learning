import json
from pathlib import Path
from flask import request, jsonify

FILE = Path(__file__).resolve().parent.parent / "data.json"


def read_data():
    with open(FILE, "r") as file:
        return json.load(file)


def write_data(data):
    with open(FILE, "w") as file:
        json.dump(data, file, indent=4)


# GET ALL USERS
def get_users():
    users = read_data()
    return jsonify(users)


# GET USER BY ID
def get_user(id):
    users = read_data()

    for user in users:
        if user["id"] == id:
            return jsonify(user)

    return jsonify({"message": "User not found"}), 404


# CREATE USER
def create_user():
    users = read_data()

    body = request.get_json()

    new_user = {
        "id": users[-1]["id"] + 1 if users else 1,
        "name": body["name"],
        "age": body["age"],
    }

    users.append(new_user)

    write_data(users)

    return jsonify({"message": "User Created Successfully", "user": new_user}), 201


# UPDATE USER
def update_user(id):

    users = read_data()

    body = request.get_json()

    for user in users:

        if user["id"] == id:

            user["name"] = body.get("name", user["name"])
            user["age"] = body.get("age", user["age"])

            write_data(users)

            return jsonify({"message": "User Updated Successfully", "user": user})

    return jsonify({"message": "User not found"}), 404


# DELETE USER
def delete_user(id):

    users = read_data()

    for user in users:

        if user["id"] == id:

            users.remove(user)

            write_data(users)

            return jsonify({"message": "User Deleted Successfully"})

    return jsonify({"message": "User not found"}), 404
