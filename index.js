import express from 'express';
import cors from 'cors';
import { db, init } from './db.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Inicializa tabela
init();

// Health
app.get('/', (req, res) => res.json({ ok: true, service: 'Erica Hero API' }));

// Listar
app.get('/heroes', (req, res) => {
  db.all('SELECT * FROM heroes ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Criar
app.post('/heroes', (req, res) => {
  const { nome, codinome, poder, equipe } = req.body;
  if (!nome || !codinome || !poder || !equipe) {
    return res.status(400).json({ error: 'Campos obrigatórios: nome, codinome, poder, equipe' });
  }
  const sql = 'INSERT INTO heroes (nome, codinome, poder, equipe) VALUES (?, ?, ?, ?)';
  db.run(sql, [nome, codinome, poder, equipe], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, nome, codinome, poder, equipe });
  });
});

// Atualizar
app.put('/heroes/:id', (req, res) => {
  const { id } = req.params;
  const { nome, codinome, poder, equipe } = req.body;
  const sql = 'UPDATE heroes SET nome=?, codinome=?, poder=?, equipe=? WHERE id=?';
  db.run(sql, [nome, codinome, poder, equipe, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Remover
app.delete('/heroes/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM heroes WHERE id=?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`🧡 Erica Hero API rodando na porta ${PORT}`);
});