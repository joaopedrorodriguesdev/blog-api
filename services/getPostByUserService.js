import Post from "../models/Post.js";
import Env from "../config/Env.js";

export default function getPostByUserService(username, pageNumber) {
  if(isNaN(Number(pageNumber))) return 400;
  if(pageNumber <= 0) return 400;
  const offset = (pageNumber - 1)*Env.postsPerPage;
  const result = Post.searchByLimitAndOffsetAndUser(Env.postsPerPage,offset,username);
  if(result == 500) return 500;
  return result;
}