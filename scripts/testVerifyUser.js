import User from "../models/User.js";

const result = User.verifyUser("pedrinho@gmail.com","12345");

console.log(result);