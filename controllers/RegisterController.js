export default class RegisterController {
  static registerUser(req, res, next) {
    return res.json({
      message: "Olá meu nego"
    });
  }
}