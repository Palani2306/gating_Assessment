const users = require("../model/userModel");
const crypto = require("crypto");

//get All users
const getAllUsers = (req, res) => {
  try {
    const count = users.length;
    res.status(200).json({
      success: true,
      data: users,
      meta: {
        total: count,
        count: count,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

//add new user
const addUser = (req, res) => {
  try {
    const { username, email } = req.body;
    if (!username || !email) {
      return res
        .status(400)
        .json({ success: false, message: "username and email are required" });
    }

    const userId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const newUser = { userId, username, email, createdAt };
    users.push(newUser);
    res.status(201).json({
      success: true,
      message: "User Created Successfully",
      data: newUser,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

//get user by id
const getUserById = (req, res) => {
  const userid = req.params.id;
  const user = users.find((u) => u.userId === userid);

  if (user) {
    return res.status(200).json({ success: true, data: user });
  }
  res.status(404).json({
    success: false,
    error: "User not found",
    message: "No user found with ID: invalid-id",
  });
};

module.exports = { getAllUsers, addUser, getUserById };
