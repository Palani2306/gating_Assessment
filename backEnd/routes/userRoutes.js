const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  addUser,
  getUserById,
} = require("../controller/userController");

router.get("/users", getAllUsers);
router.post("/users", addUser);
router.get("/user/:id", getUserById);

module.exports = router;
