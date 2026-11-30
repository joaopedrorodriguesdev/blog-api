import express from 'express';
const PostRoute = express.Router();
import Auth from '../middlewares/Auth.js';

PostRoute.post('/', Auth, (req, res) => {
  res.json({
    message: "Authorized"
  })
});

export default PostRoute;