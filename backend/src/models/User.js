const { getDb } = require('../config/database');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

class User {
  static findById(id) {
    return getDb()
      .prepare('SELECT id, username, email, created_at FROM users WHERE id = ?')
      .get(id);
  }

  static findByEmail(email) {
    return getDb()
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(email);
  }

  static findByUsername(username) {
    return getDb()
      .prepare('SELECT * FROM users WHERE username = ?')
      .get(username);
  }

  static create({ username, email, password }) {
    const db = getDb();
    const id = uuidv4();
    const passwordHash = bcrypt.hashSync(password, 12);

    db.prepare(
      'INSERT INTO users (id, username, email, password_hash) VALUES (?, ?, ?, ?)'
    ).run(id, username, email, passwordHash);

    return this.findById(id);
  }

  static verifyPassword(plainPassword, hash) {
    return bcrypt.compareSync(plainPassword, hash);
  }
}

module.exports = User;