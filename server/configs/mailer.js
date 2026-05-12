import nodemailer from "nodemailer";

export const sendEmailOTP = async (email, otp) => {
  try {

     console.log("📧 Sending OTP to:", email);
    console.log("🔐 OTP:", otp); // 
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
      }
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}`
    });

    console.log("📨 Email sent:", info.response);

  } catch (error) {
    console.log("❌ EMAIL ERROR:", error.message);
    throw error; // IMPORTANT
  }
};