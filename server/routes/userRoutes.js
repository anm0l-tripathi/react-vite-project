import express from "express";
import upload from "../middleware/multer.js";
import { uploadDocument } from "../controllers/documentController.js";

import {
  getCars,
  getUserData,
  loginUser,
  registerUser
} from "../controllers/userController.js";

import protect from "../middleware/auth.js";

import {
  sendSignupOTP,
  verifySignupOTP,
  sendForgotOTP,
  verifyForgotOTP,
  resetPassword
} from "../controllers/authController.js";

import { otpLimiter } from "../middleware/rateLimiter.js";

const userRoute = express.Router();

/* ======================
   AUTH BASIC
====================== */
userRoute.post("/register", registerUser);
userRoute.post("/login", loginUser);

/* ======================
   USER DATA
====================== */
userRoute.get("/data", protect, getUserData);
userRoute.get("/cars", getCars);

/* ======================
   SIGNUP OTP FLOW
====================== */
userRoute.post("/send-signup-otp", otpLimiter, sendSignupOTP);
userRoute.post("/verify-signup-otp", verifySignupOTP);

/* ======================
   FORGOT PASSWORD FLOW
====================== */
userRoute.post("/forgot-password", otpLimiter, sendForgotOTP);
userRoute.post("/verify-forgot-otp", verifyForgotOTP);
userRoute.post("/reset-password", resetPassword);

/* ======================
   upload documents
====================== */
userRoute.post("/upload-document", upload.single("document"), uploadDocument);

export default userRoute;