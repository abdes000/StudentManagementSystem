const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { rateLimit } = require("express-rate-limit");
const router = express.Router();

router.post(
  "/login",
  rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
  }),
  async (req, res) => {
    const { username, password } = req.body ?? {};
    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      Buffer.byteLength(password, "utf-8") > 72
    ) {
      return res.status(400).json({ error: "Invalid input!!!" });
    }

    const valid = await bcrypt.compare(password, process.env.ADMIN_HASH);
    if (username !== process.env.ADMIN_USER || !valid) {
      res.status(401).json({ error: "Invalid login" });
    }

    const token = jwt.sign({ sub: username }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "1h",
    });
    res.json({ token });
  });

module.exports = router;