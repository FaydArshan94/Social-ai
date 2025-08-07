const express = require("express");
const {
  registerController,
  loginController,
  logoutController,
  fetchUser,
} = require("../controllers/auth.controllers");

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/logout", logoutController);
router.get("/fetchuser", fetchUser);


module.exports = router;
