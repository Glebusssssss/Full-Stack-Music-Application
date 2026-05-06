PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS artists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  genre TEXT NOT NULL,
  monthly_listeners INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS albums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  release_year INTEGER NOT NULL,
  listens INTEGER NOT NULL,
  artist_id INTEGER NOT NULL,
  FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS songs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  release_year INTEGER NOT NULL,
  album_id INTEGER NOT NULL,
  FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);

INSERT OR IGNORE INTO artists (id, name, genre, monthly_listeners) VALUES
  (1, 'Luna Echo', 'Pop', 2500000),
  (2, 'The Midnight Keys', 'Jazz', 850000),
  (3, 'Static Horizon', 'Rock', 1300000);

INSERT OR IGNORE INTO albums (id, name, release_year, listens, artist_id) VALUES
  (1, 'Neon Skies', 2021, 900000, 1),
  (2, 'City Lights', 2023, 1250000, 1),
  (3, 'Blue Hour Sessions', 2020, 450000, 2),
  (4, 'Late Train', 2022, 610000, 2),
  (5, 'Electric Roads', 2019, 780000, 3);

INSERT OR IGNORE INTO songs (id, name, release_year, album_id) VALUES
  (1, 'Starlight Drive', 2021, 1),
  (2, 'Glow Again', 2021, 1),
  (3, 'Downtown Pulse', 2023, 2),
  (4, 'After Midnight', 2023, 2),
  (5, 'Soft Rain', 2020, 3),
  (6, 'Piano Window', 2020, 3),
  (7, 'Platform Seven', 2022, 4),
  (8, 'Last Car Home', 2022, 4),
  (9, 'Open Highway', 2019, 5),
  (10, 'Feedback Sunrise', 2019, 5);
