const router = require('express').Router();

const {guardianSignUp,guardianAccountCompletion,verify,Login,guardianResendOtp,forgotPassword,resetPassword,getAuthenticatedGuardian} = require('../controllers/guardianController');

// const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, } = require('../middleware/validation');



router.post('/create-account',  guardianSignUp);

router.patch('/complete-account/:id', guardianAccountCompletion);

router.post('/login', Login);

router.post('/resend-otp', guardianResendOtp);

router.post('/verify-email', verify);

router.post('/forgot-password', forgotPassword);

router.post('/reset-password', resetPassword);

router.get('/one-account', getAuthenticatedGuardian);



module.exports = router