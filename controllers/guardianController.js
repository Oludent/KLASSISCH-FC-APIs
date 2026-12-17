const guardianModel = require('../models/Guardianmodel')
const bcrypt = require('bcrypt')
const otpGenerator = require('otp-generator')
const sendEmail = require('../utils/email')
const {guardianSignUpTemplate, guardianResendOtpTemplate, guardianforgotPasswordTemplate} = require('../utils/emailTemplates')
const jwt = require('jsonwebtoken')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')

exports.guardianSignUp = async (req,res) => {
    try {
        const {fullName,email,password} = req.body

        const guardian = await guardianModel.findOne({email})
        if(guardian){
        return res.status(400).json({
            message:`Guardian with email: ${email} already exists`
        })
        }

        const salt = await bcrypt.genSalt(12)
        const hashedPass = await bcrypt.hash(password, salt)

        const data = {
            guardianfullName: fullName,
            email,
            password:hashedPass
        }

        const newGuardian = await guardianModel(data)
        await newGuardian.save()

        res.status(201).json({
            message:'Account created successfully',
            data:newGuardian
        })
    } catch (err) {
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.guardianAccountCompletion = async (req,res) => {
   try{
    const {id} = req.params
   const {fullName,phoneNumber,relationship,dateofBirth,preferredProgramme,ageGroup} = req.body

   const guardian = await guardianModel.findById(id)
   if(!guardian){
    return res.status(404).json({
        message: `Guardian not found`
    })
   }

   const otp = otpGenerator.generate(6,{upperCaseAlphabets:false,lowerCaseAlphabets:false,specialChars:false})
    const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000)

    const data = {
        playerfullName: fullName,
        phoneNumber,
        relationship,
        dateofBirth,
        preferredProgramme,
        ageGroup,
        otp,
        otpExpiresAt
    }

   const updatedGuardian = await guardianModel.findByIdAndUpdate(id,data,{returnDocument:'after'}).select('-otp, -otpExpiresAt')
   await updatedGuardian.save()

   const emailContent = {
    name: updatedGuardian.fullName,
    email:updatedGuardian.email,
    subject:'Welcome to Klassich Football Academy!',
    htmlContent:guardianSignUpTemplate(updatedGuardian.guardianfullName,otp,otpExpiresAt.toLocaleString())
   }

   await sendEmail(emailContent)

   res.status(200).json({
    message:'Guardian updated successfully',
    data:updatedGuardian
   })
   }catch(err){
    return res.status(500).json({
        message:err.message
    })
   }
}

exports.verify =  async (req,res) => {
  try{
  const {email,otp} = req.body

  const guardian = await guardianModel.findOne({email})
  if(!guardian){
    return res.status(404).json({
        message:'Guardian not found'
    })
  }

  
if(guardian.isVerified){
    return res.status(400).json({
        message:'Guardian is already verified please, proceed to Login!'
    })
}



if(guardian.otp !== String(otp) || guardian.otpExpiresAt < new Date()){
     return res.status(400).json({
        message:'Invalid or Expired otp'
     })
    }

guardian.isVerified = true
guardian.otp = null
guardian.otpExpiresAt = null

await guardian.save()

 res.status(200).json({
 message: 'Email Verified Successfully ✔️',
 data: guardian
 })
  }catch(err){
    return res.status(500).json({
        message:err.message
    })
  }
}

exports.Login = async (req,res)=> {
   try{
   const {email,password} = req.body

   const guardian = await guardianModel.findOne({email})
   if(!guardian){
    return res.status(404).json({
        message:'Guardian not found'
    })
   }

   const isMatch = await bcrypt.compare(password, guardian.password)
   if(!isMatch){
    return res.status(400).json({
    message: `Incorrect password, please enter the correct password`
    })
   }

    if(guardian.isVerified == false){
        return res.status(400).json({
         message: `User not verified, please check your email for the OTP sent to you`
         })
    }
   
    const token = await jwt.sign({
               id: guardian._id, 
               email: guardian.email
     }, process.env.JWT_SECRET, {expiresIn: '24h'})

    res.status(200).json({
        message: `Login Successful`,
        data: guardian,
        token
    })

   }catch(err){
    return res.status(500).json({
        message:err.message
    })
   }
}

exports.guardianResendOtp = async (req, res)=>{
    try {
        const {email} = req.body
        const guardian = await guardianModel.findOne({email})

        if(!guardian){
            return res.status(404).json({
                message: `Guardian Not Found!`
            })
        }

        
        const otp = otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const saltedRounds = await bcrypt.genSalt(12)

        const hashedOtp = await bcrypt.hash(otp, saltedRounds)

        const otpExpiresAt = new Date(Date.now()  + 15 * 60 * 1000)

        const emailContent= {
            name: guardian.guardianFullName,
            email: guardian.email,
            subject: `Welcome to Klasshish Football Academy!`,
            htmlContent: guardianResendOtpTemplate(guardian.guardianFullName, otp, otpExpiresAt.toLocaleString())

        }

        guardian.otp = hashedOtp;
        guardian.otpExpiresAt = otpExpiresAt

        await sendEmail(emailContent)
        await guardian.save()

        res.status(200).json({
            message: `OTP Sent Successfully!`
        })

    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}

exports.forgotPassword = async (req,res)=> {
  try{
  const {email} = req.body
  const guardian = await guardianModel.findOne({email})

  if(!guardian){
    return res.status(404).json({
        message:'Guardian Not Found'
    })
  }

  const otp = otpGenerator.generate(6, {lowerCaseAlphabets:false,upperCaseAlphabets:false,specialChars:false})

  const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const content = {
            name:guardian.fullName,
            email:guardian.email,
            subject:'Welcome to Klassich Footbally Academy!',
            htmlContent: guardianforgotPasswordTemplate(guardian.fullName, otp, otpExpiresAt.toLocaleString())
        }
    
    guardian.otp = otp
    guardian.otpExpiresAt = otpExpiresAt
    await sendEmail(content)
    await guardian.save()

    res.status(200).json({
        message: 'Check your email for your One-Time-Password'
    })
  }catch(err){
    return res.status(500).json({
        message:err.message
    })
  }
}

exports.resetPassword = async (req,res)=> {
    try{
    const {email,otp,newPassword,confirmPassword} = req.body
    const guardian = await guardianModel.findOne({email})

    if(!guardian){
        return res.status(404).json({
            message:'Guardian Not Found'
        })
    }

    if(newPassword !== confirmPassword){
        return res.status(400).json({
            message:'confirmPassword is not same as newPassword'
        })
    }

    if(guardian.otp !== otp || guardian.otpExpiresAt < new Date()){
    return res.status(400).json({
        message:'Invalid or expired OTP'
    })
    }

    const salt = await bcrypt.genSalt(10)
     guardian.password = await bcrypt.hash(newPassword, salt)

    guardian.otp = null
    guardian.otpExpiresAt = null
    await guardian.save()

    res.status(200).json({
        message:'Password reset completed'
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.getAuthenticatedGuardian = async (req,res) => {
    try{
    const {id} = req.guardian
    
    const guardian = await guardianModel.findById(id).select('-password -otp -otpExpiresAt')

    if(!guardian){
        return res.status(404).json({
            message:'Guardian Not Found'
        })
    }

    res.status(200).json({
        message:'Authenticated Guardian Found',
        data:guardian
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}


exports.guardianUploadProfilePicture = async (req, res) =>{
    try {
        const {id} = req.guardian
        const guardian = await guardianModel.findById(id)
        const file = req.file

        if(!guardian){
            return res.status(404).json({
                message: `Guardian account does not exist`
            })
        }

        const data = {

        }

         if (file) {
            if (guardian.profilePicture && guardian.profilePicture.imageId) {
                 await cloudinary.uploader.destroy(guardian.profilePicture.imageId);
            }

            const result = await cloudinary.uploader.upload(file.path);

            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }

            data.profilePicture = {
                imagePath: result.secure_url,
                imageId: result.public_id
            };
        }

        const updateGuardian = await guardianModel.findByIdAndUpdate(id, data, {new: true}).select('-password');

        res.status(200).json({
            message: `Profile Picture Uploaded Successfully`,
            data: updateGuardian
        })

        fs.unlinkSync(file.path)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

}