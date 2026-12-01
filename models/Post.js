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
      console.log(info);
    } catch(error) {
      console.log(error);
      return false;
    }

    return true
  }
}