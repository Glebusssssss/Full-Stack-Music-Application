const db = require('../db');

function getAllAlbums(req, res) {
  const sql = `
    SELECT albums.*, artists.name AS artist_name
    FROM albums
    LEFT JOIN artists ON albums.artist_id = artists.id
    ORDER BY albums.id
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json(rows);
  });
}

function getAlbumById(req, res) {
  db.get('SELECT * FROM albums WHERE id = ?', [req.params.id], (error, row) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (!row) {
      return res.status(404).json({ error: 'Album not found.' });
    }

    return res.json(row);
  });
}

function createAlbum(req, res) {
  const { name, release_year, listens, artist_id } = req.body;

  if (!name || release_year === undefined || listens === undefined || artist_id === undefined) {
    return res.status(400).json({ error: 'name, release_year, listens, and artist_id are required.' });
  }

  const sql = 'INSERT INTO albums (name, release_year, listens, artist_id) VALUES (?, ?, ?, ?)';

  db.run(sql, [name, release_year, listens, artist_id], function (error) {
    if (error) {
      return res.status(400).json({ error: 'Could not create album. Make sure artist_id exists.' });
    }

    return res.status(201).json({
      id: this.lastID,
      name,
      release_year,
      listens,
      artist_id
    });
  });
}

function updateAlbum(req, res) {
  const { name, release_year, listens, artist_id } = req.body;

  if (!name || release_year === undefined || listens === undefined || artist_id === undefined) {
    return res.status(400).json({ error: 'name, release_year, listens, and artist_id are required.' });
  }

  const sql = 'UPDATE albums SET name = ?, release_year = ?, listens = ?, artist_id = ? WHERE id = ?';

  db.run(sql, [name, release_year, listens, artist_id, req.params.id], function (error) {
    if (error) {
      return res.status(400).json({ error: 'Could not update album. Make sure artist_id exists.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Album not found.' });
    }

    return res.json({
      id: Number(req.params.id),
      name,
      release_year,
      listens,
      artist_id
    });
  });
}

function deleteAlbum(req, res) {
  db.run('DELETE FROM albums WHERE id = ?', [req.params.id], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Album not found.' });
    }

    return res.json({ message: 'Album deleted successfully.' });
  });
}

module.exports = {
  getAllAlbums,
  getAlbumById,
  createAlbum,
  updateAlbum,
  deleteAlbum
};
