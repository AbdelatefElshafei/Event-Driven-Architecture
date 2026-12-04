import nodemailer from "nodemailer";
import { USER_REGISTERED } from "../Event System/eventTypes.js";
import subscribe from "../Event System/subscribe.js";
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: 'your-email@gmail.com',
        pass: 'your-password'
    }
});

subscribe(USER_REGISTERED, "Email Service", async (event) => {
    const user = event.payload;
    console.log(`Sending welcome email to: ${user.email}`);

    const mailOptions = {
        from: 'your-email@gmail.com',
        to: user.email,
        subject: 'Welcome to Our App',
        text: `Hi ${user.name}, welcome to our app!`
    };

    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent successfully to: ${user.email}`);
});