const otpTemplate = (otp) => {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>OTP Verification Email</title>
  <style>
    body {
      background-color: #f9fafb;
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      color: #1f2937;
      margin: 0;
      padding: 0;
    }

    .container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      padding: 30px;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    }

    .brand {
      font-size: 28px;
      font-weight: bold;
      color: #2563eb;
      margin-bottom: 10px;
    }

    .message {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 20px;
    }

    .body {
      font-size: 16px;
      margin-bottom: 20px;
    }

    .otp {
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 4px;
      color: #000000;
      margin: 20px 0;
    }

    .note {
      font-size: 14px;
      color: #6b7280;
      margin-top: 20px;
    }

    .support {
      font-size: 14px;
      color: #6b7280;
      margin-top: 30px;
    }

    a {
      color: #2563eb;
      text-decoration: none;
    }
  </style>
</head>

<body>
  <div class="container">
    <div class="brand">StudyNotion</div>
    <div class="message">OTP Verification Email</div>

    <div class="body">
      <p>Dear User,</p>
      <p>
        Thank you for registering with <strong>StudyNotion</strong>.
        To complete your registration, please use the following
        One-Time Password (OTP):
      </p>

      <div class="otp">${otp}</div>

      <p>
        This OTP is valid for <strong>5 minutes</strong>.
        If you did not request this verification, please ignore this email.
      </p>
    </div>

    <div class="support">
      Need help? Contact us at
      <a href="mailto:info@studynotion.com">info@studynotion.com</a>
    </div>
  </div>
</body>
</html>`;
};

module.exports = otpTemplate;
