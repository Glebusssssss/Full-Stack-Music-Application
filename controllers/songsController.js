const db = require('../db');

function getAllSongs(req, res) {
  const sql = `
    SELECT songs.*, albums.name AS album_name
    FROM songs
    LEFT JOIN albums ON songs.album_id = albums.id
    ORDER BY songs.id
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json(rows);
  });
}

function getSongById(req, res) {
  db.get('SELECT * FROM songs WHERE id = ?', [req.params.id], (error, row) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (!row) {
      return res.status(404).json({ error: 'Song not found.' });
    }

    return res.json(row);
  });
}

function createSong(req, res) {
  const { name, release_year, album_id } = req.body;

  if (!name || release_year === undefined || album_id === undefined) {
    return res.status(400).json({ error: 'name, release_year, and album_id are required.' });
  }

  const sql = 'INSERT INTO songs (name, release_year, album_id) VALUES (?, ?, ?)';

  db.run(sql, [name, release_year, album_id], function (error) {
    if (error) {
      return res.status(400).json({ error: 'Could not create song. Make sure album_id exists.' });
    }

    return res.status(201).json({
      id: this.lastID,
      name,
      release_year,
      album_id
    });
  });
}

function updateSong(req, res) {
  const { name, release_year, album_id } = req.body;

  if (!name || release_year === undefined || album_id === undefined) {
    return res.status(400).json({ error: 'name, release_year, and album_id are required.' });
  }

  const sql = 'UPDATE songs SET name = ?, release_year = ?, album_id = ? WHERE id = ?';

  db.run(sql, [name, release_year, album_id, req.params.id], function (error) {
    if (error) {
      return res.status(400).json({ error: 'Could not update song. Make sure album_id exists.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Song not found.' });
    }

    return res.json({
      id: Number(req.params.id),
      name,
      release_year,
      album_id
    });
  });
}

function deleteSong(req, res) {
  db.run('DELETE FROM songs WHERE id = ?', [req.params.id], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Song not found.' });
    }

    return res.json({ message: 'Song deleted successfully.' });
  });
}

module.exports = {
  getAllSongs,
  getSongById,
  createSong,
  updateSong,
  deleteSong
};
