import express from 'express';
import LoginController from '../controllers/LoginController.js';
const LoginRoute = express.Router();

LoginRoute.post('/', LoginController.authenticate);

export default LoginRoute;