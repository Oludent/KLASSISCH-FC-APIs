const router = require('express').Router();

const {playerCreateAccount, playerAccountCompletion, playerResendOtp, playerVerifyEmail, playerLogin, playerForgetPassword,  playerForgetPasswordVerification, playerResetPassword, getOnePlayerAccount, playerUploadProfilePicture} = require('../controllers/playerController');

const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, playerForgotPasswordValidation, playerResetPasswordValidation, playerLoginValidation, playerForgotPasswordCodeValidation } = require('../middleware/playerValidation');

const {authenticate} = require('../middleware/playerAuthorization');

const upload = require('../middleware/multer')



router.post('/player/create-account', playerCreateAccountValidation, playerCreateAccount);

router.patch('/player/complete-account/:id', playerAccountCompletionValidation, playerAccountCompletion);

router.post('/player/resend-otp', playerResendOtpValidation, playerResendOtp);

router.post('/player/verify-email', playerVerifyEmailValidation, playerVerifyEmail);

router.post('/player/login', playerLoginValidation, playerLogin);

router.post('/player/forgot-password', playerForgotPasswordValidation, playerForgetPassword)

router.post('/player/forgot-password-code', playerForgotPasswordCodeValidation, playerForgetPasswordVerification)

router.post('/player/reset-password',playerResetPasswordValidation, playerResetPassword)

router.get('/player-account', authenticate, getOnePlayerAccount);

router.patch('/player/upload-profilepicture', authenticate, upload.single('profilePicture'), playerUploadProfilePicture)





module.exports = router