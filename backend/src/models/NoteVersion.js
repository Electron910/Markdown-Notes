const { getDb } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class NoteVersion {
  static save(noteId, { title, content }) {
    const db = getDb();
    const latest = db
      .prepare('SELECT MAX(version_number) as max_v FROM note_versions WHERE note_id = ?')
      .get(noteId);
    const versionNumber = (latest?.max_v || 0) + 1;
    const id = uuidv4();

    db.prepare(
      'INSERT INTO note_versions (id, note_id, title, content, version_number) VALUES (?, ?, ?, ?, ?)'
    ).run(id, noteId, title, content, versionNumber);

    db.prepare(
      `DELETE FROM note_versions WHERE note_id = ? AND id NOT IN (
        SELECT id FROM note_versions WHERE note_id = ? ORDER BY version_number DESC LIMIT 20
      )`
    ).run(noteId, noteId);

    return this.getVersions(noteId);
  }

  static getVersions(noteId) {
    return getDb()
      .prepare('SELECT * FROM note_versions WHERE note_id = ? ORDER BY version_number DESC')
      .all(noteId);
  }

  static getVersion(noteId, versionId) {
    return getDb()
      .prepare('SELECT * FROM note_versions WHERE id = ? AND note_id = ?')
      .get(versionId, noteId);
  }
}

module.exports = NoteVersion;