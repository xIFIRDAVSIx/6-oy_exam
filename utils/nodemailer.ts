const nodemailer = require("nodemailer")

export default async function emailService(email: string, otp: number) {
    const transport = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS
        }
    })
    
    await transport.sendMail({
        from: "firdavszarifboev@gmail.com",
        to: email,
        subject: "Library email verify",
        html: `OTP: <b style = "font-size: 40px; color: blue;">${otp}</b> ushbu password 2 minutga amal qiladi`
    })
}

