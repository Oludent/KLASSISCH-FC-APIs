const playerModel = require('../models/playerModel')
const bcrypt = require('bcrypt')
const otpGenerator = require('otp-generator')
const sendEmail = require('../utils/email')
const {playerSignUpTemplate, playerResendOtpTemplate, playerForgotPasswordTemplate} = require('../utils/emailTemplates')
const jwt = require('jsonwebtoken')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')


exports.playerCreateAccount = async (req, res)=>{
    try {
        const {fullName, email, password } = req.body

        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(player){
            return res.status(400).json({
                message: `Player Account with Email:${email} Already Exist!`
            })
        }

        const saltedRounds = await bcrypt.genSalt(12);

        const hashedPassword = await bcrypt.hash(password, saltedRounds)



        const data = {
            playerFullName: fullName,
            email: email.toLowerCase(),
            password: hashedPassword,
        }

        const newPlayer = new playerModel(data)

        await newPlayer.save()

        res.status(201).json({
            message: `Player Account Created Successfully!`,
            data: newPlayer
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.playerAccountCompletion = async (req, res)=>{
    try { 
        const {id} = req.params
        const { dateOfBirth, guardianName, ageGroup, preferredProgramme, phoneNumber, footballExperience} = req.body
        
        const player = await playerModel.findById(id)
        
        if(!player){
            return res.status(404).json({
                message: `Player Account Not Found`
            })
        }

         const saltedRounds = await bcrypt.genSalt(12);

        const otp = otpGenerator.generate(6, {lowerCaseAlphabets: false, specialChars: false, upperCaseAlphabets: false})

        const hashedOtp = await bcrypt.hash(otp, saltedRounds)

        const otpExpiresAt = new Date(Date.now() + 15 * 60 * 1000)


        const data = {
            dateOfBirth,
            guardianName,
            ageGroup,
            preferredProgramme,
            phoneNumber,
            footballExperience,
            otp: hashedOtp,
            otpExpiresAt
        }

        const newPlayer = await playerModel.findByIdAndUpdate(id, data, {new: true}).select('-password -otp -otpExpiresAt')

        await newPlayer.save()


        const emailContent = {
            name: newPlayer.playerFullName,
            email: newPlayer.email,
            subject: `Welcome to Klasshish Football Academy!`,
            htmlContent: playerSignUpTemplate(newPlayer.playerFullName, otp, otpExpiresAt.toLocaleString())
        }

        await sendEmail(emailContent)   

        res.status(201).json({
            message: `Player Account Created Successfully,Please, proceed to verify account!`,
            data: newPlayer
        })


    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}

exports.playerResendOtp = async (req, res)=>{
    try {
        const {email} = req.body
        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(!player){
            return res.status(404).json({
                message: `Player Not Found!`
            })
        }

        
        const otp = otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const saltedRounds = await bcrypt.genSalt(12)

        const hashedOtp = await bcrypt.hash(otp, saltedRounds)

        const otpExpiresAt = new Date(Date.now()  + 15 * 60 * 1000)

        const emailContent= {
            name: player.playerFullName,
            email: player.email,
            subject: `Welcome to Klasshish Football Academy!`,
            htmlContent: playerResendOtpTemplate(player.playerFullName, otp, otpExpiresAt.toLocaleString())

        }

        player.otp = hashedOtp;
        player.otpExpiresAt = otpExpiresAt

        await sendEmail(emailContent)
        await player.save()

        res.status(200).json({
            message: `OTP Sent Successfully!`
        })

    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}


exports.playerVerifyEmail = async (req, res)=>{
    try {
        const {email, otp} = req.body
        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(!player){
            return res.status(404).json({
                message: `Player Not Found!`
            })
        }

        const isOtpValid = await bcrypt.compare(otp, player.otp)

        if(!isOtpValid || player.otpExpiresAt < new Date()){
            return res.status(400).json({
                message: `Invalid or Expired OTP!`
            })
        }

        if(player.isVerified){
            return res.status(400).json({
                message: `Player already verified please, proceed to login!`
            })

        }

        player.isVerified = true
        player.otp = null

        await player.save()

        res.status(200).json({
            message: `Email Verified Successfully ✔️`,
            data: player
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.playerLogin = async (req, res)=>{
    try {
        const {email, password} = req.body
        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(!player){
            return res.status(404).json({
                message: `Player account doesn't exists!`
            })
        }

        const correctedPassword = await bcrypt.compare(password, player.password)

        if(correctedPassword == false){
            return res.status(400).json({
                message: `Incorrect password, please enter the correct password`
            })
        }

          if(player.isVerified == false){
            return res.status(400).json({
                message: `User not verified, please check your email for the OTP sent to you`
            })
        }

        const token = await jwt.sign({
            id: player._id, 
            email: player.email
        }, process.env.JWT_SECRET, {expiresIn: '24h'})


        res.status(200).json({
            message: `Login Successful`,
            data: player,
            token
        })
        
    } catch (error) {
          res.status(500).json({
            message: error.message
        })
    }
}


exports.playerForgetPassword = async (req, res)=>{
    try {
        const {email} = req.body

        const player = await playerModel.findOne({email: email.toLowerCase()})



        if(!player){
            return res.status(404).json({
                message: `Player Account not found`
            })
        }

        const otp = otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const saltedRounds = await bcrypt.genSalt(12)

        const hashedOtp = await bcrypt.hash(otp, saltedRounds)

        
        const otpExpiresAt = new Date(Date.now()  + 15 * 60 * 1000)

        const emailContent= {
            name: player.playerFullName,
            email: player.email,
            subject: `Welcome to Klasshish Football Academy!`,
            htmlContent: playerForgotPasswordTemplate(player.playerFullName, otp, otpExpiresAt.toLocaleString())
        }


        player.otp = hashedOtp
        player.otpExpiresAt = otpExpiresAt

        await sendEmail(emailContent)

        await player.save()

        res.status(200).json({
            message: `OTP code sent successfully!`
        })

    } catch (error) {
          res.status(500).json({
            message: error.message
        })
    }
}

exports.playerForgetPasswordVerification = async (req, res)=>{
    try {
    
        const {email, otp} = req.body
        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(!player){
            return res.status(404).json({
                message: `Player Not Found!`
            })
        }

        const isOtpValid = await bcrypt.compare(otp, player.otp)

        if(!isOtpValid || player.otpExpiresAt < new Date()){
            return res.status(400).json({
                message: `Invalid or Expired OTP!`
            })
        }


        player.otp = null

        await player.save()

        res.status(200).json({
            message: `Proceed to change your password`,
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.playerResetPassword = async (req, res)=>{
    try {
        
        const{email, newPassword, confirmedPassword} = req.body

        const player = await playerModel.findOne({email: email.toLowerCase()})

        if(!player){
            return res.status(404).json({
                message: `Player account not found`
            })
        }

        if(newPassword !== confirmedPassword){
            return res.status(400).json({
                message: `Password does not match`
            })

        }

         const saltedRounds = await bcrypt.genSalt(12)
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)

        player.password = hashedPassword
        player.otp = null

        await player.save()

        res.status(200).json({
            message: `Password Reset Successfully`
        })

        
    } catch (error) {
          res.status(500).json({
            message: error.message
        })
    }
}



exports.getOnePlayerAccount = async(req, res)=>{
    try {
        const {id} = req.player

        const player = await playerModel.findById(id).select('-password -otp -otpExpiresAt')

        if(!player){
            return res.status(404).json({
                message: `Player Not Found!`
            })
        }

        res.status(200).json({
            message: `Player Account Found!`,
            data: player
        })
    } catch (error) {
            res.status(500).json({
            message: error.message
        })
    }
}



exports.playerUploadProfilePicture = async (req, res) =>{
    try {
        const {id} = req.player
        const player = await playerModel.findById(id)
        const file = req.file

        if(!player){
            return res.status(404).json({
                message: `Player account does not exist`
            })
        }

        const data = {

        }

         if (file) {
            if (player.profilePicture && player.profilePicture.imageId) {
                 await cloudinary.uploader.destroy(player.profilePicture.imageId);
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

        const updatePlayer = await playerModel.findByIdAndUpdate(id, data, {new: true}).select('-password');

        res.status(200).json({
            message: `Profile Picture Uploaded Successfully`,
            data: updatePlayer
        })

        fs.unlinkSync(file.path)




    } catch (error) {
          res.status(500).json({
            message: error.message
        })
    }
}