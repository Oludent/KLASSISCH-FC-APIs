const router = require('express').Router();

const {guardianSignUp,guardianAccountCompletion,verify,Login,guardianResendOtp,forgotPassword,resetPassword,getAuthenticatedGuardian, guardianUploadProfilePicture} = require('../controllers/guardianController');

// const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, } = require('../middleware/validation');

const upload = require('../middleware/multer')

const {authenticate} = require('../middleware/guardianAuthorization')


router.post('/guardian/create-account',  guardianSignUp);

router.patch('/guardian/complete-account/:id', guardianAccountCompletion);

router.post('/guardian/login', Login);

router.post('/guardian/auth/resend-otp', guardianResendOtp);

router.post('/guardian/auth/verify-email', verify);

router.post('/guardian/auth/forgot-password', forgotPassword);

router.post('/guardian/auth/reset-password', resetPassword);

router.get('/guardian/auth/one-account', authenticate, getAuthenticatedGuardian);

router.post('/guardian/upload-profilepicture', authenticate, upload.single('profilePicture'), guardianUploadProfilePicture )





module.exports = router