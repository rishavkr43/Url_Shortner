const express = require("express");
const { handleUserSignup, handleUserLogin } = require("../controllers/user");

const router = express.Router();

// Render pages for GET requests
router.get("/signup", (req, res) => res.render("signup"));
router.get("/login", (req, res) => res.render("login"));

// Form submissions
router.post("/", handleUserSignup);
router.post("/login", handleUserLogin);

module.exports = router;