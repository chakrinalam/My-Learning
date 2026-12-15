const fs = require("fs");

const FILE_PATH = require("path").join(__dirname, "..", "data.json");

// Read JSON
function readData() {
  const data = fs.readFileSync(FILE_PATH, "utf8");
  return JSON.parse(data);
}

// Write JSON
function writeData(data) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 4));
}

// GET ALL
const getAllUsers = (req, res) => {
  const users = readData();

  res.status(200).json(users);
};

// GET BY ID
const getUserById = (req, res) => {
  const users = readData();

  const user = users.find((user) => user.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json(user);
};

// CREATE
const createUser = (req, res) => {
  const users = readData();

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name: req.body.name,
    age: req.body.age,
  };

  users.push(newUser);

  writeData(users);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
};

// UPDATE
const updateUser = (req, res) => {
  const users = readData();

  const index = users.findIndex((user) => user.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  users[index] = {
    ...users[index],
    ...req.body,
  };

  writeData(users);

  res.status(200).json({
    message: "User updated successfully",
    user: users[index],
  });
};

// DELETE
const deleteUser = (req, res) => {
  const users = readData();

  const index = users.findIndex((user) => user.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(index, 1);

  writeData(users);

  res.status(200).json({
    message: "User deleted successfully",
    user: deletedUser[0],
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
