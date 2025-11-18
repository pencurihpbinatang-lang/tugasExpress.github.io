const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'pasword@123',
  database: 'tanaman'
});

db.connect(err => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('Terhubung ke database MySQL (tumbuhan)');
  }
});

// GET semua bunga
app.get('/bunga', (req, res) => {
  db.query('SELECT * FROM bunga', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST tambah bunga
app.post('/bunga', (req, res) => {
  const { nama, umur } = req.body;
  db.query(
    'INSERT INTO bunga (nama, umur) VALUES (?, ?)',
    [nama, umur],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Data bunga berhasil ditambahkan', id: result.insertId });
    }
  );
});

// GET bunga berdasarkan ID
app.get('/bunga/:id', (req, res) => {
  db.query('SELECT * FROM bunga WHERE id = ?', [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

// UPDATE bunga
app.put('/bunga/:id', (req, res) => {
  const { nama, umur } = req.body;
  db.query(
    'UPDATE bunga SET nama=?, umur=? WHERE id=?',
    [nama, umur, req.params.id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data bunga berhasil diperbarui' });
    }
  );
});

// DELETE bunga
app.delete('/bunga/:id', (req, res) => {
  db.query('DELETE FROM bunga WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.json({ message: 'Data bunga berhasil dihapus' });
  });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
