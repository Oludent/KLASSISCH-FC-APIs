const router = require('express').Router();

const {playerCreateAccount, playerAccountCompletion, playerResendOtp, playerVerifyEmail, playerLogin, playerForgetPassword,  playerForgetPasswordVerification, playerResetPassword, getOnePlayerAccount, playerUploadProfilePicture} = require('../controllers/playerController');

const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, playerForgotPasswordValidation, playerResetPasswordValidation, playerLoginValidation, playerForgotPasswordCodeValidation } = require('../middleware/validation');

const {authenticate} = require('../middleware/authorization');

const upload = require('../middleware/multer')



router.post('/create-account', playerCreateAccountValidation, playerCreateAccount);

router.post('/complete-account/:id', playerAccountCompletionValidation, playerAccountCompletion);

router.post('/resend-otp', playerResendOtpValidation, playerResendOtp);

router.post('/verify-email', playerVerifyEmailValidation, playerVerifyEmail);

router.post('/login', playerLoginValidation, playerLogin);

router.post('/forgot-password', playerForgotPasswordValidation, playerForgetPassword)

router.post('/forgot-password-code', playerForgotPasswordCodeValidation, playerForgetPasswordVerification)

router.post('/reset-password',playerResetPasswordValidation, playerResetPassword)

router.get('/player-account', authenticate, getOnePlayerAccount);

router.patch('/upload-profilepicture', authenticate, upload.single('profilePicture'), playerUploadProfilePicture)





module.exports = router