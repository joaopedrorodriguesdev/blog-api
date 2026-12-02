import db from "../config/Database.js";

export default class Post {
  static create(user_id, title, subtitle, body) {
    //O id vai ser pego do Token jwt
    if(typeof(user_id) != "number") return false;
    if(typeof(title) != "string") return false;
    if(typeof(subtitle) != "string") return false;
    if(typeof(body) != "string") return false;

    if(title.length == 0 || subtitle.length == 0 || body.length == 0) return false;

    try {
      const info = db.prepare("INSERT INTO tb_post (user_id, title, subtitle, body) VALUES (?,?,?,?)").run(user_id,title,subtitle,body);
      console.log("Post created");
      console.info(info);
    } catch(error) {
      console.error(error);
      return false;
    }

    return true
  }

  static delete(user_id, post_id) {
    if(isNaN(Number(post_id))) return false;
    if(typeof(user_id) != "number") return false;
    try {
      const info = db.prepare("DELETE FROM tb_post WHERE user_id = ? AND id = ?").run(user_id,post_id);
      console.log("Post deleted");
      console.info(info);
    } catch(error) {
      console.error(error);
      return false;
    }

    return true;
  }

  static search(post_id) {
    //Fazer lógica de buscar e retornar os dados do post
  }
}