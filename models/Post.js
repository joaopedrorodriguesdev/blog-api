import db from "../config/Database.js";

export default class Post {
  static create(user_id, title, subtitle, body) {
    //O id vai ser pego do Token jwt
    if(typeof(user_id) != "number") return 400;
    if(typeof(title) != "string") return 400;
    if(typeof(subtitle) != "string") return 400;
    if(typeof(body) != "string") return 400;

    if(title.length == 0 || subtitle.length == 0 || body.length == 0) return false;
    if(title.length > 120 || subtitle.length > 120 || body.length > 255) return false;

    try {
      const info = db.prepare("INSERT INTO tb_post (user_id, title, subtitle, body) VALUES (?,?,?,?)").run(user_id,title,subtitle,body);
      //{changes: x, lastInsertedRowiD: y}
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
    } catch(error) {
      console.error(error);
      return false;
    }

    return true;
  }

  static searchByPostId(id) {
    if(isNaN(Number(id))) return 400;
    try {
      const info = db.prepare("SELECT * FROM tb_post WHERE id = ?").get(id);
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
      //Retorna array vazio se não existe
      //Retorna arrays de JSON's com dados se existir
      return info;
    } catch(error) {
      console.error(error);
      return false;
    }
  }

  static getMinPostId() {
    try {
      const info = db.prepare("SELECT MIN(id) FROM tb_post").get();
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static getMaxPostId() {
    try {
      const info = db.prepare("SELECT MAX(id) FROM tb_post WHERE id > ?").get();
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static getLatest(limit = 10) {
    try {
      const info = db.prepare("SELECT * FROM tb_post ORDER BY id DESC LIMIT ?").all(limit);
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static searchByLimitAndOffset(limit = 10, offset = 0) {
    try {
      const info = db.prepare("SELECT * FROM tb_post ORDER BY id DESC LIMIT ? OFFSET ?").all(limit, offset);
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static searchByLimitAndOffsetAndUser(limit = 10, offset = 0, username) {
    try {
      const info = db.prepare("SELECT tb_post.id AS 'id', tb_post.user_id AS 'user_id', tb_post.title AS 'title', tb_post.subtitle AS 'subtitle', tb_post.body AS 'body' FROM tb_post JOIN tb_user ON tb_post.user_id = tb_user.id WHERE tb_user.username = ? ORDER BY tb_post.id DESC LIMIT ? OFFSET ?").all(username, limit, offset);
      return info;
    } catch(error) {
      console.error(error);
      return 500;
    }
  }

  static searchByKeywords(keywords) {
    let params = [];
    let sqlQuery = "SELECT * FROM tb_post WHERE ";
    keywords.map((element) => {
      sqlQuery += "title LIKE ? OR subtitle LIKE ? OR body LIKE ? OR "
      for(let i = 0; i < 3; i++) {
        params.push(`%${element}%`);
      };
    });
    sqlQuery = sqlQuery.slice(0, sqlQuery.length - 3);
    try {
      const result = db.prepare(sqlQuery).all(params);
      return result;
    } catch(error) {
      console.log(error);
      return 500;
    }
  }
}