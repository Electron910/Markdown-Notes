const { getDb } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Note {
  static findAllByUser(userId, { page = 1, limit = 20, search = '', tagId = '' } = {}) {
    const db = getDb();
    const offset = (page - 1) * limit;

    let noteIds = null;

    if (search.trim()) {
      const ftsResults = db
        .prepare(
          `SELECT id FROM notes_fts WHERE notes_fts MATCH ? AND id IN (
            SELECT id FROM notes WHERE user_id = ?
          ) ORDER BY rank LIMIT ? OFFSET ?`
        )
        .all(`${search.trim()}*`, userId, limit, offset);
      noteIds = ftsResults.map((r) => r.id);
    }

    let query = `
      SELECT 
        n.id, n.title, n.content, n.is_pinned, n.created_at, n.updated_at,
        GROUP_CONCAT(t.id || ':' || t.name || ':' || t.color) AS tags_raw
      FROM notes n
      LEFT JOIN note_tags nt ON n.id = nt.note_id
      LEFT JOIN tags t ON nt.tag_id = t.id
      WHERE n.user_id = ?
    `;

    const params = [userId];

    if (noteIds !== null) {
      if (noteIds.length === 0) return { notes: [], total: 0 };
      query += ` AND n.id IN (${noteIds.map(() => '?').join(',')})`;
      params.push(...noteIds);
    }

    if (tagId) {
      query += ` AND n.id IN (SELECT note_id FROM note_tags WHERE tag_id = ?)`;
      params.push(tagId);
    }

    query += ` GROUP BY n.id ORDER BY n.is_pinned DESC, n.updated_at DESC`;

    const countQuery = query.replace(
      /SELECT[\s\S]+?FROM notes n/,
      'SELECT COUNT(DISTINCT n.id) as total FROM notes n'
    ).replace(/GROUP BY[\s\S]+$/, '');

    const total = db.prepare(countQuery).get(...params)?.total || 0;

    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const rows = db.prepare(query).all(...params);

    const notes = rows.map((row) => this._formatNote(row));
    return { notes, total };
  }

  static findById(id, userId) {
    const db = getDb();
    const row = db
      .prepare(
        `SELECT 
          n.id, n.title, n.content, n.is_pinned, n.created_at, n.updated_at,
          GROUP_CONCAT(t.id || ':' || t.name || ':' || t.color) AS tags_raw
        FROM notes n
        LEFT JOIN note_tags nt ON n.id = nt.note_id
        LEFT JOIN tags t ON nt.tag_id = t.id
        WHERE n.id = ? AND n.user_id = ?
        GROUP BY n.id`
      )
      .get(id, userId);

    return row ? this._formatNote(row) : null;
  }

  static create({ userId, title, content }) {
    const db = getDb();
    const id = uuidv4();

    db.prepare(
      'INSERT INTO notes (id, user_id, title, content) VALUES (?, ?, ?, ?)'
    ).run(id, userId, title || 'Untitled Note', content || '');

    return this.findById(id, userId);
  }

  static update(id, userId, { title, content, isPinned }) {
    const db = getDb();
    const note = this.findById(id, userId);
    if (!note) return null;

    const fields = [];
    const values = [];

    if (title !== undefined) { fields.push('title = ?'); values.push(title); }
    if (content !== undefined) { fields.push('content = ?'); values.push(content); }
    if (isPinned !== undefined) { fields.push('is_pinned = ?'); values.push(isPinned ? 1 : 0); }

    if (fields.length === 0) return note;

    values.push(id, userId);
    db.prepare(`UPDATE notes SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`).run(...values);

    return this.findById(id, userId);
  }

  static delete(id, userId) {
    const result = getDb()
      .prepare('DELETE FROM notes WHERE id = ? AND user_id = ?')
      .run(id, userId);
    return result.changes > 0;
  }

  static setTags(noteId, tagIds) {
    const db = getDb();
    const setTagsTx = db.transaction(() => {
      db.prepare('DELETE FROM note_tags WHERE note_id = ?').run(noteId);
      tagIds.forEach((tagId) => {
        db.prepare('INSERT OR IGNORE INTO note_tags (note_id, tag_id) VALUES (?, ?)').run(noteId, tagId);
      });
    });
    setTagsTx();
  }

  static _formatNote(row) {
    const tags = row.tags_raw
      ? row.tags_raw.split(',').map((t) => {
          const [id, name, color] = t.split(':');
          return { id, name, color };
        })
      : [];

    return {
      id: row.id,
      title: row.title,
      content: row.content,
      isPinned: Boolean(row.is_pinned),
      tags,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}

module.exports = Note;