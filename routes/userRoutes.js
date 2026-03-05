const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// GET    /api/users        → get all users
// POST   /api/users        → create a new user
router.route("/").get(getAllUsers).post(createUser);

// GET    /api/users/:id    → get one user
// PUT    /api/users/:id    → replace a user (full update)
// DELETE /api/users/:id    → delete a user
router.route("/:id").get(getUserById).put(updateUser).delete(deleteUser);

module.exports = router;
