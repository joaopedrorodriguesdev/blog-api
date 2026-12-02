import Post from "../models/Post.js";

export default function deletePost(user_id, post_id) {
  //Verificar se o post existe e se ele é do usuário e depois deletar
  const result = Post.searchByPostId(post_id);
  if(!result) {
    return 404;
  }
  if(result == 500) {
    return 500;
  }
  if((result.user_id == user_id)) {
    Post.delete(result.id);
    return 204;
  } else {
    return 401;
  }
  //Se sucesso 201
  //Se não existir 404
  //Se não for do usuário 401
}