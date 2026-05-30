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
app.get('/api/productos',     (req, res) => res.json(db.prepare('SELECT * FROM productos').all()));
app.get('/api/productos/:id', (req, res) => {
  const r = db.prepare('SELECT * FROM productos WHERE id = ?').get(req.params.id);
  if (!r) return res.status(404).json({ error: 'No encontrado.' });
  res.json(r);
});
app.post('/api/productos', (req, res) => {
  const { miel, leche, precio } = req.body;
  if (!miel || precio === undefined)
    return res.status(400).json({ error: 'miel y precio son requeridos.' });
  const result = db.prepare('INSERT INTO productos (miel, leche, precio) VALUES (?, ?, ?)')
                   .run(miel, leche || '', precio);
  res.status(201).json({ id: result.lastInsertRowid, miel, leche, precio });
});
app.put('/api/productos/:id', (req, res) => {
  const { miel, leche, precio } = req.body;
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM productos WHERE id = ?').get(id))
    return res.status(404).json({ error: 'No encontrado.' });
  db.prepare('UPDATE productos SET miel=?, leche=?, precio=? WHERE id=?')
    .run(miel, leche || '', precio, id);
  res.json({ id: Number(id), miel, leche, precio });
});
app.delete('/api/productos/:id', (req, res) => {
  const { id } = req.params;
  if (!db.prepare('SELECT id FROM productos WHERE id = ?').get(id))
    return res.status(404).json({ error: 'No encontrado.' });
  db.prepare('DELETE FROM productos WHERE id = ?').run(id);
  res.json({ mensaje: 'Eliminado correctamente.' });
});

const PUERTO = 3001;
app.listen(PUERTO, () => console.log(`🚀 Servidor en http://localhost:${PUERTO}`));
