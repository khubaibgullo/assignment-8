const db = require("../data/users");

// ─── Validation Helper ───────────────────────────────────────────────────────

const validateUser = (data, requireAll = true) => {
  const errors = [];
  const { name, email, age } = data;

  if (requireAll || name !== undefined) {
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      errors.push("name is required and must be at least 2 characters");
    }
  }

  if (requireAll || email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      errors.push("email is required and must be a valid email address");
    }
  }

  if (requireAll || age !== undefined) {
    if (age === undefined || typeof age !== "number" || age < 0 || age > 120) {
      errors.push("age is required and must be a number between 0 and 120");
    }
  }

  return errors;
};

// ─── Controllers ─────────────────────────────────────────────────────────────

// GET /api/users
const getAllUsers = (req, res) => {
  const users = db.getAll();
  res.json({
    count: users.length,
    users,
  });
};

// GET /api/users/:id
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const user = db.getById(id);
  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  res.json(user);
};

// POST /api/users
const createUser = (req, res) => {
  const errors = validateUser(req.body, true);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, email, age } = req.body;

  // Check for duplicate email
  const existing = db.getAll().find((u) => u.email === email);
  if (existing) {
    return res.status(409).json({ error: "A user with this email already exists" });
  }

  const newUser = db.create({ name: name.trim(), email, age });
  res.status(201).json({ message: "User created successfully", user: newUser });
};

// PUT /api/users/:id  (full update)
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  if (!db.getById(id)) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const errors = validateUser(req.body, true); // require all fields for PUT
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, email, age } = req.body;

  // Check for duplicate email (ignore current user)
  const duplicate = db.getAll().find((u) => u.email === email && u.id !== id);
  if (duplicate) {
    return res.status(409).json({ error: "A user with this email already exists" });
  }

  const updated = db.update(id, { name: name.trim(), email, age });
  res.json({ message: "User updated successfully", user: updated });
};

// DELETE /api/users/:id
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const deleted = db.delete(id);
  if (!deleted) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  res.json({ message: "User deleted successfully", user: deleted });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
