import express from 'express';
const PostRoute = express.Router({ caseSensitive: true, strict: true });
import Auth from '../middlewares/Auth.js';
import PostController from '../controllers/PostController.js';

PostRoute.get('/keywords', PostController.getByKeywords);
PostRoute.post('/', Auth, PostController.create);
PostRoute.delete('/{:id}', Auth, PostController.delete);
PostRoute.get('/page/{:page}', PostController.page);
PostRoute.get('/latest', PostController.latest);
PostRoute.get('/{:id}', PostController.getById);
PostRoute.get('/user/{:name}/{:page}', PostController.getByUser);

export default PostRoute;