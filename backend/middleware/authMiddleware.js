const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json("Access Denied");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "secretkey");

    req.user = {
      id: decoded.id,
      role: decoded.role   
    };

    next();
  } catch (err) {
    return res.status(400).json("Invalid Token");
  }
};

module.exports = verifyToken;