const router = require('express').Router();

const {playerCreateAccount, playerAccountCompletion, playerResendOtp, playerVerifyEmail, getOnePlayerAccount} = require('../controllers/playerController');

const {playerCreateAccountValidation, playerAccountCompletionValidation, playerResendOtpValidation, playerVerifyEmailValidation, } = require('../middleware/validation');



router.post('/create-account', playerCreateAccountValidation, playerCreateAccount);

router.post('/complete-account/:id', playerAccountCompletionValidation, playerAccountCompletion);

router.post('/resend-otp', playerResendOtpValidation, playerResendOtp);

router.post('/verify-email', playerVerifyEmailValidation, playerVerifyEmail);

// router.get('/one-account', getOnePlayerAccount);



module.exports = router