const express = require("express");
const router = express.Router();
const UserController = require("../controllers/UserController");
const checkToken = require("../middleware/CheckToken");

//create register user
router.post("/register", UserController.registerUser);
//create login user
router.post("/login", UserController.loginUser);

// profile
router.get("/profile", checkToken.verifyToken, UserController.profile);
module.exports = router; 