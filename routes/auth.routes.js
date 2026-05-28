const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("/", (req, res) => {
  res.json({ message: "Auth routes working" });
});

router.get("/test", (req, res) => {
  res.json({ message: "Auth working" });
});
router.post("/send-otp", authController.sendOTP);
router.post("/sendOtp", authController.sendOTP);
router.post("/verify-otp", authController.verifyOTP);
router.post("/verifyOtp", authController.verifyOTP);
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.post("/refresh-token", authController.refreshToken);
router.get("/me", authMiddleware, authController.getMyProfile);

module.exports = router;