import Post from "../models/Post.js";
export default function getPostsByPageService(pageNumber) {
  if(isNaN(Number(pageNumber))) return 400;
  const offset = (pageNumber - 1)*10;
  const result = Post.searchByLimitAndOffset(10,offset);
  if(result == 500) return 500;
  return result;
}