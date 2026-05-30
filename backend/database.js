// backend/database.js
const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'app.db'));

function inicializarDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario  TEXT    NOT NULL UNIQUE,
      password TEXT    NOT NULL
    );
  `);

  const count = db.prepare('SELECT COUNT(*) as total FROM usuarios').get();
  if (count.total === 0) {
    db.prepare("INSERT INTO usuarios (usuario, password) VALUES (?, ?)")
      .run('Casta' ,'Venado07');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      miel      TEXT    NOT NULL,
      leche TEXT,
      precio      REAL    NOT NULL
    );
  `);

  console.log('✅ Base de datos inicializada correctamente.');
}

inicializarDB();
module.exports = db;
