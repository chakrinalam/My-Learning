from flask import Blueprint
from controllers.user_controller import *

user_bp = Blueprint("user_bp", __name__)


# GET ALL
@user_bp.route("/users", methods=["GET"])
def get_all():
    return get_users()


# GET BY ID
@user_bp.route("/users/<int:id>", methods=["GET"])
def get_one(id):
    return get_user(id)


# CREATE
@user_bp.route("/users", methods=["POST"])
def create():
    return create_user()


# UPDATE
@user_bp.route("/users/<int:id>", methods=["PUT"])
def update(id):
    return update_user(id)


# DELETE
@user_bp.route("/users/<int:id>", methods=["DELETE"])
def delete(id):
    return delete_user(id)
