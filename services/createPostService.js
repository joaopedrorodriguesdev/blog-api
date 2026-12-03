import Post from '../models/Post.js';
import Env from '../config/Env.js';
export default function createPostService(user_id, title, subtitle, body) {
  const result = Post.create(user_id, title, subtitle, body);
  if(!result) return 400;
  if(result != 400 && result != 500) {
    return {message: "created at " + Env.serverName + "post/" + result.lastInsertRowid}
  } else {
    return result;
  }
}