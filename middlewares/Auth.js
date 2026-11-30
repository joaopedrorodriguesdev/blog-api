import jwt from 'jsonwebtoken';
import Env from '../config/Env.js';

export default function Auth(req, res, next) {
  const authorization = req.headers.authorization;
  if(authorization == undefined) {
    res.status(400);
    return res.json({
      message: "Wrong format, correct: Brearer <token>",
    });
  }
  if(!authorization.includes("Bearer")) {
    res.status(400);
    return res.json({
      message: "Wrong format, correct: Brearer <token>",
    });
  }
  const token = authorization.split(' ')[1];
  
  jwt.verify(token, Env.jwtSecret, (err, decoded) => {
    if(err) {
      res.status(401);
      return res.json({
        message: "Invalid token",
      });
    }
    req.id = decoded.id;
  });

  next();
}