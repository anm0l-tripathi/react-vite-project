import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import redis from "../configs/redis.js";
import { generateOTP, hashOTP } from "../utils/otp.js";
import { sendEmailOTP } from "../configs/mailer.js";
import { sendSMSOTP } from "../configs/sms.js";


// ==============================
// 🔐 JWT
// ==============================
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
{sendSMSOTP}

// ==============================
// 🔧 Helpers (internal only)
// ==============================
const getResetKey = (email, mobile) =>
  email ? `reset:email:${email}` : `reset:mobile:${mobile}`;

// ==============================
// 🔹 SIGNUP OTP
// ==============================
export const sendSignupOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const otp = generateOTP();
    const hashed = hashOTP(otp);

    await redis.set(`signup:${email}`, hashed, "EX", 300);
    await sendEmailOTP(email, otp);

    return res.json({ success: true, message: "OTP sent" });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ==============================
// 🔹 VERIFY SIGNUP OTP
// ==============================
export const verifySignupOTP = async (req, res) => {
  try {
    const { name, email , mobile, password, role, otp , document} = req.body;

    const stored = await redis.get(`signup:${email}`);

    if (!stored || stored !== hashOTP(otp)) {
      return res.json({ success: false, message: "Invalid OTP" });
    }
    if (!mobile) {
  return res.json({ success: false, message: "Mobile is required" });
}

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      role, document
    });

    const token = generateToken(user._id);

    await redis.del(`signup:${email}`);

    return res.json({ success: true, token, user });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ==============================
// 🔹 FORGOT PASSWORD - SEND OTP
// ==============================
export const sendForgotOTP = async (req, res) => {
  try {
    const { email, mobile } = req.body;

    // ✅ STEP 1: CHECK USER EXISTS FIRST
    let user;

    if (email) {
      user = await User.findOne({ email });
    } else if (mobile) {
      user = await User.findOne({ mobile });
    }

    // ❌ USER NOT FOUND
    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    // ✅ STEP 2: GENERATE OTP ONLY AFTER VERIFICATION
    const otp = generateOTP();
    console.log("OTP GENERATED:", otp);

    const hashed = hashOTP(otp);
    const key = getResetKey(email, mobile);

    await redis.set(key, hashed, "EX", 300);

    // send OTP only after validation
    if (email) {
      await sendEmailOTP(email, otp);
    }

    if (mobile) {
      await sendSMSOTP(mobile, otp);
    }

    return res.json({
      success: true,
      message: "OTP sent successfully"
    });

  } catch (error) {
    console.log("OTP ERROR:", error);
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// ==============================
// 🔹 VERIFY FORGOT OTP
// ==============================
export const verifyForgotOTP = async (req, res) => {
  try {
    const { email, mobile, otp } = req.body;

    const key = getResetKey(email, mobile);
    const stored = await redis.get(key);

    if (!stored || stored !== hashOTP(otp)) {
      return res.json({
        success: false,
        message: "Invalid OTP"
      });
    }

    return res.json({
      success: true,
      message: "OTP verified"
    });

  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// ==============================
// 🔹 RESET PASSWORD
// ==============================
export const resetPassword = async (req, res) => {
  try {
    const { email, mobile, newPassword } = req.body;

    const key = getResetKey(email, mobile);

    const hashed = await bcrypt.hash(newPassword, 10);

    const query = email ? { email } : { mobile };

    if (!email && !mobile) {
  return res.json({
    success: false,
    message: "Email or mobile required"
  });
}

    await User.findOneAndUpdate(query, { password: hashed });

    await redis.del(key);

    return res.json({
      success: true,
      message: "Password updated"
    });

  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};