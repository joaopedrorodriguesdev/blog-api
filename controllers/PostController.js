import Post from "../models/Post.js";
export default class PostController {
  static create(req, res) {
    const body = req.body;
    if(Post.create(req.id, body.title, body.subtitle, body.body)) {
      return res.status(201).send();
    }
    return res.status(400).send();
  }
}