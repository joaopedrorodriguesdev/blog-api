import bcrypt from "bcryptjs";
import validateEmail from "../utils/emailValidator.js";
import db from "../config/Database.js";

export default class User {
  static createUser(email, password, username) {
    //Aqui temos que verificar se o email é válido e se ele já existe
    if(!validateEmail(email)) return false;
    if(this.getUserByEmail(email) != undefined) return false;

    //Aqui temos que verificar se o usuário já existe(Nome de usuário), e se o nome é válido
    if(username == "") return false;
    if(this.getUserByUsername(username) != undefined) return false;
    if(username.includes(" ")) return false;
    if(password.includes(" ")) return false;

    if(username.length > 80) return false;
    if(email.length > 255) return false;
    if(password.length > 120 || password.length < 1) return false;

    //Hash da senha
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    //Após validar os dados podemos inserir os dados na tabela
    const info = db.prepare("INSERT INTO tb_user (email, password, username) VALUES (?,?,?)").run(email,hash,username);
    console.log(info);
    return true;
  }

  static getUserByEmail(email) {
    if(!validateEmail(email)) return false;
    const user = db.prepare("SELECT * FROM tb_user WHERE email = ?").get(email);
    return user;
  }

  static getUserByUsername(username) {
    if(username == "") return false;
    const user = db.prepare("SELECT * FROM tb_user WHERE username = ?").get(username);
    return user;
  }

  static verifyUser(email, password) {
    if(!validateEmail(email) || password == "") return false;
    const user = db.prepare("SELECT * FROM tb_user WHERE email = ?").get(email);
    if(user == undefined) return false;
    const result = bcrypt.compareSync(password, user.password);
    if(result) {
      return user.id;
    }
    return false;
  }
}