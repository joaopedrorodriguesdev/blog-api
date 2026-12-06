import Post from "../models/Post.js";
export default function searchByKeywordsService(keywords) {
  //As palavras não devem conter espaço, devem haver no máximo 5 palavras, deve ser aditiva, as palavras devem ter no máximo 20 caracteres
  if(keywords.length > 5 || keywords.length <= 0) return 400;
  let status = 200;
  keywords.map((element) => {
    if(typeof(element) != "string") {
      status = 400;
      return;
    }
    if(element.includes(" ")) {
      status = 400;
      return;
    }
    if(element.length > 20 || element.length < 1) {
      status = 400;
      return;
    }
  });
  if(status != 200) return status;
  const result = Post.searchByKeywords(keywords);
  return result;
}