// backend/server.js
const express = require('express');
const cors    = require('cors');
const db      = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// LOGIN
app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password)
    return res.status(400).json({ error: 'Usuario y contraseña son requeridos.' });

  const user = db.prepare('SELECT * FROM usuarios WHERE usuario = ? AND password = ?')
                 .get(usuario, password);
  if (!user)
    return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });

  res.json({ mensaje: 'Login exitoso', usuario: user.usuario });
});

// CRUD
app.get('/api/carros',     (req, res) => res.json(db.prepare('SELECT * FROM carros').all()));
app.get('/api/carros/:id', (req, res) => {
  const r = db.prepare('SELECT * FROM carros WHERE id = ?').get(req.params.id);
  if (!r) return res.status(404).json({ error: 'No encontrado.' });
  res.json(r);
});
app.post('/api/carros', (req, res) => {
  const { marca, modelo, precio } = req.body;
  if (!marca || precio === undefined)
    return res.status(400).json({ error: 'marca y precio son requeridos.' });
  const result = db.prepare('INSERT INTO carros (marca, modelo, precio) VALUES (?, ?, ?)')
                   .run(marca, modelo || '', precio);
  res.status(201).json({ id: result.lastInsertRowid, marca, modelo, precio });
});
app.put('/api/carros/:id', (req, res) => {
  const { marca, modelo, precio } = req.body;
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM carros WHERE id = ?').get(id))
    return res.status(404).json({ error: 'No encontrado.' });
  db.prepare('UPDATE carros SET marca=?, modelo=?, precio=? WHERE id=?')
    .run(marca, modelo || '', precio, id);
  res.json({ id: Number(id), marca, modelo, precio });
});
app.delete('/api/carros/:id', (req, res) => {
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM carros WHERE id = ?').get(id))
    return res.status(404).json({ error: 'No encontrado.' });
  db.prepare('DELETE FROM carros WHERE id = ?').run(id);
  res.json({ mensaje: 'Eliminado correctamente.' });
});

const PUERTO = 3001;
app.listen(PUERTO, () => console.log(`🚀 Servidor en http://localhost:${PUERTO}`));
