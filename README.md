# 🧩 Assignment 8 — REST API for User Management

A Node.js + Express REST API with full CRUD operations, input validation, and a clean controllers/routes architecture.

---

## 📁 Project Structure

```
assignment-8/
├── server.js                  # Entry point, app setup
├── data/
│   └── users.js               # In-memory data store
├── routes/
│   └── userRoutes.js          # Route definitions
├── controllers/
│   └── userController.js      # Business logic + validation
└── package.json
```

---

## 🚀 Getting Started

```bash
npm install
npm start
```

Server runs on **http://localhost:3000**

---

## 📡 API Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/users     | Get all users     |
| GET    | /api/users/:id | Get user by ID    |
| POST   | /api/users     | Create a new user |
| PUT    | /api/users/:id | Update a user     |
| DELETE | /api/users/:id | Delete a user     |

---

## 📋 User Schema

```json
{
	"name": "string  (min 2 chars, required)",
	"email": "string  (valid email, required, unique)",
	"age": "number  (0–120, required)"
}
```

---

## 🔍 Example Requests

### GET all users

```
GET http://localhost:3000/api/users
```

### GET one user

```
GET http://localhost:3000/api/users/1
```

### POST — create user

```
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "Dana Lee",
  "email": "dana@example.com",
  "age": 30
}
```

### PUT — update user

```
PUT http://localhost:3000/api/users/1
Content-Type: application/json

{
  "name": "Alice Updated",
  "email": "alice@example.com",
  "age": 29
}
```

### DELETE user

```
DELETE http://localhost:3000/api/users/1
```

---

## ✅ Validation Rules

- `name`: required, string, min 2 characters
- `email`: required, valid format, must be unique
- `age`: required, number between 0–120

Validation errors return **HTTP 400** with an `errors` array.

---

## 📦 HTTP Status Codes Used

| Code | Meaning                        |
| ---- | ------------------------------ |
| 200  | OK                             |
| 201  | Created                        |
| 400  | Bad Request (validation error) |
| 404  | User not found                 |
| 409  | Conflict (duplicate email)     |
| 500  | Internal server error          |
