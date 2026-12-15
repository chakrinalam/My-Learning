const fs = require("fs");
const data = require("../data.json");
// import data from "../data.json" with { type: "json" };

let users = [
  { id: 1, name: "Alice", age: 22 },
  { id: 2, name: "Bob", age: 25 },
];

// GET /users
function getUsers(req, res) {
  const localdata = fs.readFileSync("data.json", "utf8");
  const jsondata = JSON.parse(localdata);  
  res.json(jsondata);
}

// GET /users/:id
function getUserById(req, res) {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
}

// POST /users
function createUser(req, res) {
  // log(req.body);
  console.log(req.body);
  const { name, age } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
}

// PUT /users/:id
function updateUser(req, res) {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  user.name = req.body.name || user.name;
  user.age = req.body.age || user.age;

  res.json({
    message: "User updated successfully",
    user,
  });
}

// DELETE /users/:id
function deleteUser(req, res) {
  const id = Number(req.params.id);

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  users.splice(index, 1);

  res.json({
    message: "User deleted successfully",
  });
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
