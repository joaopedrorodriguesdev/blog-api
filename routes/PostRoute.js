import express from 'express';
const PostRoute = express.Router();
import Auth from '../middlewares/Auth.js';
import PostController from '../controllers/PostController.js';

PostRoute.post('/', Auth, PostController.create);
PostRoute.delete('/:id', Auth, PostController.delete);
PostRoute.get('/page/:page', PostController.page);
PostRoute.get('/latest', PostController.latest);
PostRoute.get('/:id', PostController.getById);
//Criar rotas de buscar nas páginas do feed (5 por página no máximo)

export default PostRoute;