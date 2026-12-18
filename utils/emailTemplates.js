
exports.playerSignUpTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verify Your Account</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            Thank you for creating an account with us!
            We're excited to have you on board.
            To complete your registration, please use
            the verification code below.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't create an account or request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};



exports.playerResendOtpTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verify Your Account</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            Thank you for creating an account with us!
            We're excited to have you on board.
            To complete your registration, please use
            the verification code below.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't create an account or request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};


exports.playerForgotPasswordTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Reset Your Password</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            We received a request to reset the password for your account. Enter the verification code below to create a new password:.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};



exports.guardianSignUpTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verify Your Account</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            Thank you for creating an account with us!
            We're excited to have you on board.
            To complete your registration, please use
            the verification code below.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't create an account or request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};



exports.guardianResendOtpTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verify Your Account</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            Thank you for creating an account with us!
            We're excited to have you on board.
            To complete your registration, please use
            the verification code below.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't create an account or request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};


exports.guardianForgotPasswordTemplate = (name, otp, otpExpiry) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Reset Your Password</title>

<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
        padding: 30px 15px;
    }

    .email-wrapper {
        width: 100%;
        max-width: 580px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
    }

    /* Header */
    .email-header {
        background: #ff0000;
        background: linear-gradient(135deg, #ff0000, #ff0000);
        padding: 38px 30px;
        text-align: center;
    }

    .logo {
        color: #000000;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 1px;
        text-decoration: none;
    }

    .header-subtitle {
        color: #000000;
        font-size: 14px;
        margin-top: 10px;
    }

    /* Content */
    .email-content {
        padding: 40px 35px;
    }

    .icon-circle {
        width: 65px;
        height: 65px;
        background-color: #eef2ff;
        border-radius: 50%;
        text-align: center;
        line-height: 65px;
        font-size: 30px;
        margin: 0 auto 25px;
    }

    .email-title {
        font-size: 25px;
        font-weight: 700;
        color: #0f172a;
        text-align: center;
        margin-bottom: 18px;
    }

    .greeting {
        font-size: 16px;
        color: #334155;
        margin-bottom: 15px;
        line-height: 1.7;
    }

    .description {
        font-size: 15px;
        color: #64748b;
        line-height: 1.8;
        margin-bottom: 25px;
    }

    /* OTP Section */
    .otp-section {
        background-color: #f8faff;
        border: 2px dashed #a5b4fc;
        border-radius: 12px;
        padding: 28px 15px;
        text-align: center;
        margin: 25px 0;
    }

    .otp-label {
        font-size: 12px;
        font-weight: 700;
        color: #6366f1;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 15px;
    }

    .otp-code {
        font-family: 'Courier New', monospace;
        font-size: 36px;
        font-weight: 800;
        letter-spacing: 9px;
        color: #312e81;
        margin-bottom: 15px;
    }

    .expiry-text {
        font-size: 13px;
        color: #64748b;
    }

    .expiry-text strong {
        color: #dc2626;
    }

    /* Security Notice */
    .security-notice {
        background-color: #fffbeb;
        border-left: 4px solid #f59e0b;
        padding: 15px;
        border-radius: 5px;
        margin-top: 25px;
    }

    .security-notice p {
        font-size: 13px;
        color: #92400e;
        line-height: 1.7;
    }

    /* Footer */
    .email-footer {
        background-color: #f8fafc;
        border-top: 1px solid #e2e8f0;
        padding: 25px 30px;
        text-align: center;
    }

    .footer-text {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.8;
    }

    .footer-brand {
        color: #4f46e5;
        font-weight: 700;
    }

    /* Responsive */
    @media screen and (max-width: 600px) {
        body {
            padding: 15px 10px;
        }

        .email-content {
            padding: 30px 20px;
        }

        .email-header {
            padding: 30px 20px;
        }

        .email-title {
            font-size: 22px;
        }

        .otp-code {
            font-size: 29px;
            letter-spacing: 6px;
        }

        .email-footer {
            padding: 20px;
        }
    }
</style>
</head>

<body>

<div class="email-wrapper">

    <!-- Header -->
    <div class="email-header">
        <div class="logo">Klasshish Football Academy</div>
        <p class="header-subtitle">
            Welcome aboard! Let's get your account ready.
        </p>
    </div>

    <!-- Main Content -->
    <div class="email-content">

        <div class="icon-circle">
            🔐
        </div>

        <h1 class="email-title">
            Verify Your Email Address
        </h1>

        <p class="greeting">
            Hello <strong>${name}</strong>,
        </p>

        <p class="description">
            We received a request to reset the password for your account. Enter the verification code below to create a new password:.
        </p>

        <!-- OTP -->
        <div class="otp-section">

            <p class="otp-label">
                Your Verification Code
            </p>

            <div class="otp-code">
                ${otp}
            </div>

            <p class="expiry-text">
                This code expires in
                <strong>${otpExpiry}</strong>.
            </p>

        </div>

        <!-- Security Notice -->
        <div class="security-notice">
            <p>
                <strong>Security Notice:</strong>
                Never share this verification code with anyone.
                Our team will never ask you for your OTP.
            </p>
        </div>

        <p class="description" style="margin-top: 25px; margin-bottom: 0;">
            If you didn't request
            this verification code, you can safely
            ignore this email.
        </p>

    </div>

    <!-- Footer -->
    <div class="email-footer">

        <p class="footer-text">
            Thank you for choosing
            <span class="footer-brand">Klasshish Football Academy</span>.
        </p>

        <p class="footer-text">
            &copy; ${new Date().getFullYear()} Klasshish Football Academy.
            All rights reserved.
        </p>

        <p class="footer-text">
            This is an automated email. Please do not reply.
        </p>

    </div>

</div>

</body>
</html>
    `;
};



