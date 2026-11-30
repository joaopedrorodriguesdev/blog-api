import User from "../models/User.js";
import jwt from 'jsonwebtoken';
import Env from '../config/Env.js';

export default class LoginController {
  static authenticate(req, res) {
    const body = req.body;
    const id = User.verifyUser(body.email, body.password);
    if(id) {
      res.status(200);
      const token = jwt.sign({id:id}, Env.jwtSecret, {expiresIn: "1h"});
      return res.json({
        token: token
      })
    }
    return res.status(401).send();
  }
}