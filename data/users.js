// In-memory data store (simulates a database)
let users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 28 },
  { id: 2, name: "Bob Smith",     email: "bob@example.com",   age: 34 },
  { id: 3, name: "Carol White",   email: "carol@example.com", age: 22 },
];

let nextId = 4; // Auto-increment ID counter

module.exports = {
  getAll: () => users,

  getById: (id) => users.find((u) => u.id === id),

  create: (data) => {
    const user = { id: nextId++, ...data };
    users.push(user);
    return user;
  },

  update: (id, data) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...data, id }; // id cannot be overwritten
    return users[index];
  },

  delete: (id) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    const deleted = users[index];
    users.splice(index, 1);
    return deleted;
  },
};
