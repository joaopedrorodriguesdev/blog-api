import db from '../config/Database.js';

db.exec(`CREATE TABLE IF NOT EXISTS tb_usuario (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) NOT NULL,
  senha VARCHAR(120) NOT NULL,
  usuario VARCHAR(80) NOT NULL  
)`);

console.log("Tabela de usuários criada com sucesso!");