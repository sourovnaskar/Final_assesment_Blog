const transporter = require("../config/email");
const otpModel = require("../models/otpModel");

const sendEmail = async (req, user) => {
  const otp = Math.floor(100000 + Math.random() * 900000);

  const gg = await new otpModel({ userId: user._id, otp: otp }).save();

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: user.email,
    subject: "OTP Verification",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OTP Verification</title>
</head>

<body style="margin:0; padding:0; background-color:#F4F7FF; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; -webkit-font-smoothing: antialiased;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F7FF; padding:50px 20px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0" 
          style="max-width:600px; background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 10px 40px rgba(0,0,0,0.06); border: 1px solid #EAEEF5;">

          <!-- Header -->
          <tr>
            <td 
              style="background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%); padding: 45px 35px; text-align: center;">
              
              <!-- Optional: Add a logo image here -->
              <div style="background: rgba(255,255,255,0.2); width: 60px; height: 60px; border-radius: 50%; line-height: 60px; margin: 0 auto 20px auto; font-size: 28px;">
                🔒
              </div>

              <h1 style="margin:0; color:#ffffff; font-size:26px; font-weight: 700; letter-spacing: 0.5px;">
                Verify Your Account
              </h1>

              <p style="margin-top:12px; color:#E0E7FF; font-size:15px; font-weight: 400;">
                Secure One-Time Password Verification
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:45px 40px; color:#374151;">

              <p style="font-size:16px; margin-top:0; font-weight: 600; color: #111827;">
                Hi ${user.name},
              </p>

              <p style="font-size:15px; line-height:1.6; color: #4B5563;">
                Thank you for signing up. To complete your registration and secure your account, please use the verification code below.
              </p>

              <!-- OTP Box -->
              <div style="margin: 40px 0; text-align: center;">
                <div style="
                  display: inline-block;
                  background: #EEF2FF;
                  color: #4338CA;
                  padding: 20px 45px;
                  border-radius: 12px;
                  font-size: 36px;
                  font-weight: 800;
                  letter-spacing: 12px;
                  border: 2px dashed #C7D2FE;
                ">
                  ${otp}
                </div>
              </div>

              <div style="background-color: #F9FAFB; padding: 20px; border-radius: 10px; border-left: 4px solid #4F46E5;">
                <p style="font-size:14px; line-height:1.6; color:#4B5563; margin: 0 0 10px 0;">
                  ⏳ This OTP is valid for <strong>15 minutes</strong>. For your security, please do not share this code with anyone.
                </p>
                <p style="font-size:14px; line-height:1.6; color:#4B5563; margin: 0;">
                  🛡️ If you did not request this verification, you can safely ignore this email.
                </p>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td 
              style="background:#F9FAFB; padding:30px; text-align:center; border-top:1px solid #E5E7EB;">

              <p style="margin:0 0 10px 0; font-size:13px; color:#6B7280;">
                Need help? <a href="#" style="color: #4F46E5; text-decoration: none; font-weight: 600;">Contact our support team</a>
              </p>

              <p style="margin:0; font-size:12px; color:#9CA3AF;">
                © 2026 Your Company Name. All rights reserved.
              </p>

            </td>
          </tr>

        </table>

        <!-- Sub-footer text (optional) -->
        <p style="text-align: center; font-size: 12px; color: #9CA3AF; margin-top: 20px;">
          You received this email because a request was made to verify this address.
        </p>

      </td>
    </tr>
  </table>

</body>
</html>`,
  });
  return otp;
};
module.exports = sendEmail;
