import express from 'express';
const PostRoute = express.Router();
import Auth from '../middlewares/Auth.js';
import PostController from '../controllers/PostController.js';

PostRoute.post('/', Auth, PostController.create);
PostRoute.delete('/{:id}', Auth, PostController.delete);
PostRoute.get('/page/{:page}', PostController.page);
PostRoute.get('/latest', PostController.latest);
PostRoute.get('/{:id}', PostController.getById);

export default PostRoute;