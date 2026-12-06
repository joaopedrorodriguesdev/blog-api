import deletePostService from "../services/deletePostService.js";
import createPostService from "../services/createPostService.js";
import getPostByIdService from "../services/getPostByIdService.js";
import getPostByUserService from "../services/getPostByUserService.js";
import Post from '../models/Post.js';
import getPostsByPageService from "../services/getPostsByPageService.js";
import searchByKeywordsService from "../services/searchByKeywordsService.js";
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
    if(req.params.id == undefined) return res.status(400).send();
    const result = deletePostService(req.id, req.params.id);
    return res.status(result).send();
  }
  static page(req, res) {
    const pageNum = req.params.page;
    if(pageNum == undefined) return res.status(400).send();
    const result = getPostsByPageService(pageNum);
    if(result == 400) return res.status(result).send();
    if(result == 500) return res.status(result).send();
    return res.json(result);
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
  static getByUser(req, res) {
    if(req.params.name == undefined) return res.status(400).send();
    if(req.params.page == undefined) return res.status(400).send();
    const result = getPostByUserService(req.params.name, req.params.page);
    if(result == 400) return res.status(result).send();
    if(result == 500) return res.status(result).send();
    return res.json(result);
  }
  static getByKeywords(req, res) {
    const body = req.body;
    if(body == undefined) return res.status(400).send();
    if(body.keywords == undefined) return res.status(400).send();
    if(Object.keys(body).length > 1) return res.status(400).send();

    const result = searchByKeywordsService(body.keywords);
    if (result == 500) return res.status(500).send();
    if (result == 400) return res.status(400).send();
    return res.json(result);
  }
}