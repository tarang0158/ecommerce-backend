const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const user = new User(req.body);
  const saved = await user.save();
  res.json(saved);
});

module.exports = router;
