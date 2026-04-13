const { getDb } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Tag {
  static findAllByUser(userId) {
    return getDb()
      .prepare(
        `SELECT t.*, COUNT(nt.note_id) as note_count
         FROM tags t
         LEFT JOIN note_tags nt ON t.id = nt.tag_id
         WHERE t.user_id = ?
         GROUP BY t.id
         ORDER BY t.name ASC`
      )
      .all(userId);
  }

  static findById(id, userId) {
    return getDb()
      .prepare('SELECT * FROM tags WHERE id = ? AND user_id = ?')
      .get(id, userId);
  }

  static create({ userId, name, color }) {
    const db = getDb();
    const id = uuidv4();
    db.prepare('INSERT INTO tags (id, user_id, name, color) VALUES (?, ?, ?, ?)').run(
      id, userId, name, color || '#9AB17A'
    );
    return this.findById(id, userId);
  }

  static delete(id, userId) {
    const result = getDb()
      .prepare('DELETE FROM tags WHERE id = ? AND user_id = ?')
      .run(id, userId);
    return result.changes > 0;
  }
}

module.exports = Tag;