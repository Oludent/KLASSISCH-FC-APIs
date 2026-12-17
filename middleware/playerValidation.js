const Joi = require('joi')

exports.playerCreateAccountValidation = (req, res, next)=>{
    const playerSchema = Joi.object({
         fullName: Joi.string().trim().pattern(new RegExp("^[\\p{L}]+([\\s'\\-\\.][\\p{L}]+)*$", "u")).required().messages({
            "any.required": "Fullname is required",
            "string.empty": "Fullname cannot be empty",
            "string.pattern.base": "Fullname must contain only letters, spaces, hyphens, apostrophes, and periods"
        }),
         email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
    })

    const {error} = playerSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })
    }


    next()
}


exports.playerAccountCompletionValidation = (req, res, next)=>{
    const playerSchema = Joi.object({
         guardianName: Joi.string().trim().pattern(new RegExp("^[\\p{L}]+([\\s'\\-\\.][\\p{L}]+)*$", "u")).required().messages({
            "any.required": "Guardian Name is required",
            "string.empty": "Guardian Name cannot be empty",
            "string.pattern.base": "Guardian Name must contain only letters, spaces, hyphens, apostrophes, and periods"
        }),
        dateOfBirth: Joi.string().trim().pattern( new RegExp(
    '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$'
)).required().messages({
            "any.required": "Date of Birth is required",
            "string.empty": "Date of Birth cannot be empty",
            "string.pattern.base": "Date of Birth must be in YYYY-MM-DD format"
        }),
         ageGroup: Joi.string().valid('16','17','18','19','20','21','22','23','24','25','26','27','28','29','30').trim().required().messages({
            "any.only": "Age group must be between 16 to 30",
            "any.required": "Age group is required",
            "string.empty": "Age group cannot be empty"
        }),
        preferredProgramme: Joi.string().valid('Full-Time', 'Part-Time').trim().required().messages({
            "any.only": 'Preferred programme must be either Full-Time or Part-Time',
            "any.required": "Preferred programme is required",
            "string.empty": "Preferred programme  cannot be empty"
        }),
        footballExperience: Joi.string().valid('Beginner', 'Intermediate', 'Expert').trim().required().messages({
            "any.only": "Football experience must be either Beginner, Intermediate or Expert",
            "any.required": "Football experience is required",
            "string.empty": "Football experience  cannot be empty"
        }),
        phoneNumber: Joi.string().trim().pattern(new RegExp("^[0-9+\\-\\s()]+$")).required().messages({
            "any.required": "Phone number is required",
            "string.empty": "Phone number cannot be empty",
            "string.pattern.base": "Phone number must contain only numbers, spaces, plus, minus, and parentheses"
        }),
    })

    const {error} = playerSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })
    }


    next()
}


exports.playerResendOtpValidation = (req, res, next)=>{
     const resendSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        })

    })
const {error} = resendSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};


exports.playerVerifyEmailValidation = (req, res, next)=>{
     const emailSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
       otp: Joi.string().trim().required().messages({
             "any.required": "OTP is required",
             "string.empty": "OTP cannot be empty"
        }),

    })

    
    const {error} = emailSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};



exports.playerForgotPasswordValidation = (req, res, next)=>{
     const forgotSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        })

    })
const {error} = forgotSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};


exports.playerForgotPasswordCodeValidation = (req, res, next)=>{
     const forgotSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
         otp: Joi.string().trim().required().messages({
             "any.required": "OTP is required",
             "string.empty": "OTP cannot be empty"
        }),


    })
const {error} = forgotSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};



exports.playerLoginValidation = (req, res, next) =>{
    const loginSchema = Joi.object({
        email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        })

    })

    
    const {error} = loginSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }

next()    
};




exports.playerResetPasswordValidation = (req, res, next)=>{
    const resetSchema = Joi.object({
         email: Joi.string().trim().email().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        newPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "New password is required",
            "string.empty": "New password is not allowed to be empty",
            "string.pattern.base": "New password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
)).required().messages({
            "any.required": "Confirm password is required",
            "string.empty": "Confirm password is not allowed to be empty",
            "string.pattern.base": "Confirm password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        })


    })


    const {error} = resetSchema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })

    }


next()
};