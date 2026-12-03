import Post from "../models/Post.js";
export default function getPostByIdService(id) {
  const result = Post.searchByPostId(id);
  if(result == 400) return 400;
  if(result == 500) return 400;
  if(result == undefined) return 404;
  return result;
}