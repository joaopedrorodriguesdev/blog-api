import db from '../config/Database.js';

db.exec(`CREATE TABLE IF NOT EXISTS tb_user (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(120) NOT NULL,
  username VARCHAR(80) NOT NULL  
)`);

console.log("User table created!");

db.exec(`CREATE TABLE IF NOT EXISTS tb_post (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title VARCHAR(120) NOT NULL,
  subtitle VARCHAR(120) NOT NULL,
  body VARCHAR(255) NOT NULL,
  FOREIGN KEY(user_id) REFERENCES tb_user(id)
)`);

console.log("Post table created!");

console.log("OK!");