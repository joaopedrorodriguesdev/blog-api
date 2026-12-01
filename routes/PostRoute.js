import express from 'express';
const PostRoute = express.Router();
import Auth from '../middlewares/Auth.js';
import PostController from '../controllers/PostController.js';

PostRoute.post('/create', Auth, PostController.create);

export default PostRoute;