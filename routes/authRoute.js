const express = require("express");
const { register, login, profile } = require("../Controller/authController");
const authenticate = require("../middleware/auth");

const router = express.Router();

//api للعرض في صفحة html
router.post("/api/register", register);
router.post("/api/login", login);
router.get("/profile", authenticate, profile);

module.exports = router;
