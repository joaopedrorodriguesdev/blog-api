import express from 'express';
import RegisterController from '../controllers/RegisterController.js';
const RegisterRoute = express.Router();

RegisterRoute.post('/', RegisterController.registerUser);

export default RegisterRoute;