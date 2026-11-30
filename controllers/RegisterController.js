import User from "../models/User.js";

export default class RegisterController {
  static registerUser(req, res) {
    const data = req.body;
    console.log(data);
    const username = data.username;
    const email = data.email;
    const password = data.password;
    if(User.createUser(email, password, username)) {
      res.status(201);
    } else {
      res.status(400);
    }
    return res.send();
  }
}