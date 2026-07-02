const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users(name,email,password) VALUES(?,?,?)",
    [name, email, hash],
    (err, result) => {
      if (err) return res.send(err);

      res.json({
        message: "User Registered"
      });
    }
  );
});
// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (result.length === 0) {
        return res.json({
          message: "User Not Found"
        });
      }

      const valid = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!valid) {
        return res.json({
          message: "Wrong Password"
        });
      }

      const token = jwt.sign(
        { id: result[0].id },
        "secret"
      );

      res.json({
        token,
        user: result[0]
      });
    }
  );
});

module.exports = router;