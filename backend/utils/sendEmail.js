import nodemailer from "nodemailer";

export const sendEmail = async (email, otp, type = "signup") => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASS, 
    },
  });


  const isSignup = type === "signup";
  const subject = isSignup ? "Verify your Email - StyleHub" : "Reset your Password - StyleHub";
  const title = isSignup ? "Welcome to StyleHub!" : "Password Reset Request";
  const message = isSignup 
    ? "Thanks for joining us! Use the code below to verify your account and start shopping."
    : "We received a request to reset your password. Use the verification code below to proceed:";

  await transporter.sendMail({
    from: "StyleHub- Online Shopping Platform",
    to: email,
    subject: subject,
   html: `
      <div style="font-family: sans-serif; text-align: center; padding: 40px; background-color: #f4f4f4;">
        <div style="max-width: 450px; margin: 0 auto; background-color: #ffffff; padding: 40px; border-radius: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          
          <h1 style="color: #000; font-style: italic; font-weight: 900; letter-spacing: -2px; margin-bottom: 30px; font-size: 32px;">STYLEHUB</h1>
          
          <h2 style="color: #1a1a1a; font-size: 22px; font-weight: 800; margin-bottom: 15px;">${title}</h2>
          
          <p style="color: #666; font-size: 15px; line-height: 1.6; margin-bottom: 30px;">
            ${message}
          </p>
          
          <div style="margin: 30px 0; padding: 20px; background-color: #000; border-radius: 20px;">
            <span style="color: #ffffff; font-size: 36px; font-weight: bold; letter-spacing: 12px; font-family: 'Courier New', Courier, monospace;">${otp}</span>
          </div>
          
          <p style="color: #999; font-size: 12px; margin-top: 30px;">
            This code is valid for 15 minutes.<br>
            If you did not request this, please ignore this email.
          </p>
          
          <div style="margin-top: 40px; border-top: 1px solid #eee; padding-top: 20px;">
            <p style="color: #ccc; font-size: 11px; text-transform: uppercase; letter-spacing: 3px;">Elevate Your Style</p>
          </div>
        </div>
      </div>
   `,
  });
};