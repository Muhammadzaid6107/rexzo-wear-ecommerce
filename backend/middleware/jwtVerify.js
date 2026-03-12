import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

let private_key = process.env.jwt_secret_key;

function jwtVerify(req, res, next) {
  let authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({
      message: "No token provided",
    });
  }

  let token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  jwt.verify(token, private_key, function (err, decoded) {
    if (err) {
      return res.status(403).json({
        message: "Token Invalid",
      });
    }

    req.user = decoded; // optional but recommended
    next(); // ✅ Only run if token is valid
  });
}

export default jwtVerify;