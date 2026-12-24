const jwt = require("jsonwebtoken");

module.exports = function requireAuth(req, res, next) {
  const header = req.get("Authorization") || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Login Required" });
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    return next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token"});
  }
};
