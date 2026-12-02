import db from "../config/Database.js";

export default class Post {
  static create(user_id, title, subtitle, body) {
    //O id vai ser pego do Token jwt
    if(typeof(user_id) != "number") return 400;
    if(typeof(title) != "string") return 400;
    if(typeof(subtitle) != "string") return 400;
    if(typeof(body) != "string") return 400;

    if(title.length == 0 || subtitle.length == 0 || body.length == 0) return false;

    try {
      const info = db.prepare("INSERT INTO tb_post (user_id, title, subtitle, body) VALUES (?,?,?,?)").run(user_id,title,subtitle,body);
      console.log("Post created");
      //{changes: x, lastInsertedRowiD: y}
      console.info(info);
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  //Mudar para ser só o post_id e fazer a lógica no serviço
  static delete(id) {
    if(isNaN(Number(id))) return false;
    try {
      const info = db.prepare("DELETE FROM tb_post WHERE id = ?").run(id);
      console.log("Post deleted");
      console.info(info);
    } catch(error) {
      console.error(error);
      return false;
    }

    return true;
  }

  static searchByPostId(id) {
    if(isNaN(Number(id))) return false;
    try {
      const info = db.prepare("SELECT * FROM tb_post WHERE id = ?").get(id);
      console.info(info);
      //Retorna undefined se não existe
      //Retorna JSON com dados se existir
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static searchAll() {
    try {
      const info = db.prepare("SELECT * FROM tb_post").all();
      console.info(info);
      //Retorna array vazio se não existe
      //Retorna arrays de JSON's com dados se existir
      return info;
    } catch(error) {
      console.error(error);
      return false;
    }
  }
}