import express from 'express';
import RegisterController from '../controllers/RegisterController.js';
const RegisterRoute = express.Router({ caseSensitive: true, strict: true });

RegisterRoute.post('/', RegisterController.register);

export default RegisterRoute;