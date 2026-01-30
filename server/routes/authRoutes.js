import express from "express";
import {
  register,
  login,
  logout,
  sendResetOtp,
  sendVerifyOtp,
  verifyEmail,
  isAuthenticated,
  resetPassword,
} from "../controllers/authController.js";
import userAuth from "../middleware/userauth.js"; // make sure the filename matches exactly

const authRouter = express.Router();

// Public routes
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.post("/send-reset-otp", sendResetOtp);
authRouter.post("/reset-password", resetPassword);

// Protected routes (require login)
authRouter.post("/send-verify-otp", userAuth, sendVerifyOtp);
authRouter.post("/verify-email", userAuth, verifyEmail); // renamed for clarity
authRouter.get("/is-auth", userAuth, isAuthenticated);    // GET is better for checking auth

export default authRouter;
