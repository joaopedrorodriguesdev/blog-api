import express from 'express';
import RegisterController from '../controllers/RegisterController.js';
const RegisterRoute = express.Router();

RegisterRoute.get('/', RegisterController.registerUser);

export default RegisterRoute;