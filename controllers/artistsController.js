const db = require('../db');

function getAllArtists(req, res) {
  db.all('SELECT * FROM artists ORDER BY id', [], (error, rows) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json(rows);
  });
}

function getArtistById(req, res) {
  db.get('SELECT * FROM artists WHERE id = ?', [req.params.id], (error, row) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (!row) {
      return res.status(404).json({ error: 'Artist not found.' });
    }

    return res.json(row);
  });
}

function createArtist(req, res) {
  const { name, genre, monthly_listeners } = req.body;

  // Basic validation keeps empty records out of the database.
  if (!name || !genre || monthly_listeners === undefined) {
    return res.status(400).json({ error: 'name, genre, and monthly_listeners are required.' });
  }

  const sql = 'INSERT INTO artists (name, genre, monthly_listeners) VALUES (?, ?, ?)';

  db.run(sql, [name, genre, monthly_listeners], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(201).json({
      id: this.lastID,
      name,
      genre,
      monthly_listeners
    });
  });
}

function updateArtist(req, res) {
  const { name, genre, monthly_listeners } = req.body;

  if (!name || !genre || monthly_listeners === undefined) {
    return res.status(400).json({ error: 'name, genre, and monthly_listeners are required.' });
  }

  const sql = 'UPDATE artists SET name = ?, genre = ?, monthly_listeners = ? WHERE id = ?';

  db.run(sql, [name, genre, monthly_listeners, req.params.id], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Artist not found.' });
    }

    return res.json({
      id: Number(req.params.id),
      name,
      genre,
      monthly_listeners
    });
  });
}

function deleteArtist(req, res) {
  db.run('DELETE FROM artists WHERE id = ?', [req.params.id], function (error) {
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Artist not found.' });
    }

    return res.json({ message: 'Artist deleted successfully.' });
  });
}

module.exports = {
  getAllArtists,
  getArtistById,
  createArtist,
  updateArtist,
  deleteArtist
};
