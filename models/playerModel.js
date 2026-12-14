const mongoose = require('mongoose')


const playerSchema = new mongoose.Schema({
    playerFullName: {
        type: String
    },
    guardianName: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String
    },
    preferredProgramme: {
        type: String,
        enum: ['Full-Time', 'Part-Time'],
        default: null
    },
    ageGroup: {
        type: Number,
        enum: [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
        default: null
    },
    phoneNumber: {
        type: Number
    },
    dateOfBirth: {
        type: String
    },
    otp: {
        type: String
    },
    otpExpiresAt: {
        type: Date
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    footballExperience: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Expert'],
        default: null
    },
    profilePicture: {
        imagePath: {
            type: String,
            default: null
        },
        imageId: {
            type: String,
            default: null
        }
    }
}, {
    timestamps: true
})


const playerModel = mongoose.model('Players', playerSchema)


module.exports = playerModel