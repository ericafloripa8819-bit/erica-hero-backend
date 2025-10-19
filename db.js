import sqlite3 from 'sqlite3';
sqlite3.verbose();

const DB_FILE = process.env.DB_FILE || 'heroes.db';

export const db = new sqlite3.Database(DB_FILE, (err) => {
  if (err) {
    console.error('Erro ao abrir o banco:', err.message);
  } else {
    console.log('🧡 Banco conectado:', DB_FILE);
  }
});

export function init() {
  const sql = `CREATE TABLE IF NOT EXISTS heroes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    codinome TEXT NOT NULL,
    poder TEXT NOT NULL,
    equipe TEXT NOT NULL
  );`;

  db.serialize(() => {
    db.run(sql, (err) => {
      if (err) console.error('Erro ao criar tabela:', err.message);
      else console.log('🧡 Tabela heroes pronta.');
    });
  });
}