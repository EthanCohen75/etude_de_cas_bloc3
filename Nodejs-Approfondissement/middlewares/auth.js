const UnauthorizedError = require("../errors/unauthorized");
const jwt = require("jsonwebtoken");
const config = require("../config");
const User = require("../api/users/users.model");

module.exports = async (req, res, next) => {
  try {
    const token = req.headers["x-access-token"];
    if (!token) {
      throw "Token manquant";
    }

    const decoded = jwt.verify(token, config.secretJwtToken);
    const user = await User.findById(decoded.userId, "-password");
    if (!user) {
      throw "Utilisateur introuvable";
    }

    req.user = user; 
    next();
  } catch (message) {
    next(new UnauthorizedError(message));
  }
};
