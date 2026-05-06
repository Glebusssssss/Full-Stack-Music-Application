const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'data', 'app.db');
const modelPath = path.join(__dirname, 'model.sql');

// This opens the SQLite database file. SQLite creates the file if it does not exist.
const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error('Could not connect to the database:', error.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Foreign keys must be enabled for every SQLite connection.
db.run('PRAGMA foreign_keys = ON;');

// Run the table creation and seed data script when the server starts.
const modelSql = fs.readFileSync(modelPath, 'utf8');
db.exec(modelSql, (error) => {
  if (error) {
    console.error('Could not run model.sql:', error.message);
  } else {
    console.log('Database tables and seed data are ready.');
  }
});

module.exports = db;
