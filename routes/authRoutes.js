const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
const { seedData } = require("../controllers/seedController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
//router.get('/me', authMiddleware, getProfile);

// Route temporaire pour le seed
router.get("/seed", seedData);

module.exports = router;
