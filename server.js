const express = require('express');
const cors = require('cors');

// Requiring db.js connects to SQLite and runs model.sql automatically.
require('./db');

const artistsRoutes = require('./routes/artists');
const albumsRoutes = require('./routes/albums');
const songsRoutes = require('./routes/songs');

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Music Library API is running.' });
});

app.use('/artists', artistsRoutes);
app.use('/albums', albumsRoutes);
app.use('/songs', songsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
