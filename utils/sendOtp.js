const nodemailer = require("nodemailer");

const sendOtp = async (email, otp) => {
  try {
    console.log("EMAIL:", process.env.EMAIL);
    console.log("PASS EXISTS:", !!process.env.EMAIL_PASS);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.verify();
    console.log("SMTP VERIFY: connected to Gmail SMTP successfully");

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is: ${otp}`,
    });

    console.log("EMAIL INFO:", info);
    console.log("OTP EMAIL SENT");

    return info;
  } catch (error) {
    console.error("EMAIL ERROR MESSAGE:", error.message);
    console.error("EMAIL ERROR STACK:", error.stack);
    console.error("EMAIL ERROR FULL:", error);
    throw error;
  }
};

module.exports = sendOtp;