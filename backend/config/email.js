const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (to, subject, message) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            text: message
        });

        console.log("Email sent successfully");
        console.log("Accepted:", info.accepted);
        console.log("Response:", info.response);

    } catch (error) {
        console.log("Email sending failed:", error.message);
        throw error;
    }
};

module.exports = sendEmail;