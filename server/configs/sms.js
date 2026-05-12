import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendSMSOTP = async (mobile, otp) => {
  try {
    console.log("📤 Sending SMS...");
    console.log("📱 Mobile:", mobile);
    console.log("🔐 OTP:", otp);

    // ✅ Normalize Indian number properly
    let formattedNumber = mobile;

    if (!formattedNumber.startsWith("+")) {
      formattedNumber = `+91${formattedNumber}`;
    }

    const message = await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: formattedNumber
    });

    console.log("✅ SMS sent SID:", message.sid);

    return message.sid;

  } catch (err) {
    console.log("❌ SMS error:", err.message);
    throw err;
  }
};