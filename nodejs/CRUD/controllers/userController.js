const fs = require("fs");
const path = require("path");

const FILE_PATH = path.join(__dirname, "..", "data.json");

function readUsers() {
  return JSON.parse(fs.readFileSync(FILE_PATH, "utf8"));
}

function writeUsers(users) {
  fs.writeFileSync(FILE_PATH, `${JSON.stringify(users, null, 2)}\n`);
}

function getUsers(req, res) {
  res.json(readUsers());
}

function getUserById(req, res) {
  const user = readUsers().find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json(user);
}

function createUser(req, res) {
  const { name, age } = req.body || {};
  if (typeof name !== "string" || !name.trim() || age === undefined || age === "") {
    return res.status(400).json({ message: "A non-empty name and age are required" });
  }

  const users = readUsers();
  const newUser = {
    id: users.reduce((maxId, user) => Math.max(maxId, user.id), 0) + 1,
    name: name.trim(),
    age: Number(age),
  };
  if (!Number.isFinite(newUser.age)) {
    return res.status(400).json({ message: "Age must be a number" });
  }

  users.push(newUser);
  writeUsers(users);
  return res.status(201).json({ message: "User created successfully", user: newUser });
}

function updateUser(req, res) {
  const users = readUsers();
  const user = users.find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  const { name, age } = req.body || {};
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ message: "Name must be a non-empty string" });
    }
    user.name = name.trim();
  }
  if (age !== undefined) {
    if (age === "" || !Number.isFinite(Number(age))) {
      return res.status(400).json({ message: "Age must be a number" });
    }
    user.age = Number(age);
  }

  writeUsers(users);
  return res.json({ message: "User updated successfully", user });
}

function deleteUser(req, res) {
  const users = readUsers();
  const index = users.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "User not found" });

  const [user] = users.splice(index, 1);
  writeUsers(users);
  return res.json({ message: "User deleted successfully", user });
}

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
