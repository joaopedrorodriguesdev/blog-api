import deletePostService from "../services/deletePostService.js";
import createPostService from "../services/createPostService.js";
import getPostByIdService from "../services/getPostByIdService.js";
import Post from '../models/Post.js';
export default class PostController {
  static create(req, res) {
    const body = req.body;
    const result = createPostService(req.id, body.title, body.subtitle, body.body)
    if(result != 400 && result != 500) {
      res.status(201);
      return res.json(result);
    } else {
      return res.status(result).send();
    }
  }
  static delete(req, res) {
    const result = deletePostService(req.id, req.params.id);
    return res.status(result).send();
  }
  static page(req, res) {
    //Pegar id min e max, e ir incrementando de 5 em 5 baseado no número da página
    //Fórmula (min(id) + 5 * (numPag - 1))
  }
  static getById(req, res) {
    if(req.params.id == undefined) return res.status(400).send();
    const result = getPostByIdService(req.params.id);
    return res.json(result).send();
  }

  static latest(req, res) {
    const result = Post.getLatest();
    if(result == 500) return res.status(500).send();
    return res.json(result);
  }
}