const mongoose = require('mongoose')

const guardianSchema = new mongoose.Schema({
guardianfullName:{
    type:String,
    required:true
},
phoneNumber:{
    type:String,
},
email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true
},
password:{
  type:String,
  required:true
},
relationship:{
    type:String,
},
playerName:{
   type:String,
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
 dateOfBirth: {
    type: String,
 },
otp:{
    type:String
},
otpExpiresAt:{
    type:Date
},
isVerified:{
    type:Boolean,
    default:false
}
},{timestamps:true})

const guardianModel = mongoose.model('Guardians', guardianSchema)

module.exports = guardianModel