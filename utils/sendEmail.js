const nodemailer = require("nodemailer");

const sendEmail = async (email, subject, text) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.verify();

        const info = await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject,
            text
        });

        console.log("EMAIL INFO:", info);
        return info;
    } catch (error) {
        console.error("EMAIL ERROR MESSAGE:", error.message);
        console.error("EMAIL ERROR STACK:", error.stack);
        console.error("EMAIL ERROR FULL:", error);
        throw error;
    }
};

module.exports = sendEmail;