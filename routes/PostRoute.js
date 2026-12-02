import express from 'express';
const PostRoute = express.Router();
import Auth from '../middlewares/Auth.js';
import PostController from '../controllers/PostController.js';

PostRoute.post('/create', Auth, PostController.create);
PostRoute.delete('/delete/:id', Auth, PostController.delete);
//Criar rotas de buscar nas páginas do feed (5 por página no máximo)

export default PostRoute;