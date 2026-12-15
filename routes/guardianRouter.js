const router = require('express').Router();

const {guardianSignUp,guardianAccountCompletion,verify,Login,guardianResendOtp,forgotPassword,resetPassword,getAuthenticatedGuardian} = require('../controllers/guardianController');

// const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, } = require('../middleware/validation');



router.post('/guardian/create-account',  guardianSignUp);

router.patch('/guardian/complete-account/:id', guardianAccountCompletion);

router.post('/guardian/login', Login);

router.post('/auth/resend-otp', guardianResendOtp);

router.post('/auth/verify-email', verify);

router.post('/auth/forgot-password', forgotPassword);

router.post('/auth/reset-password', resetPassword);

router.get('/auth/one-account', getAuthenticatedGuardian);



module.exports = router