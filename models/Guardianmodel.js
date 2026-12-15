const mongoose = require('mongoose')

const guardianSchema = new mongoose.Schema({
guardianfullName:{
    type:String,
    required:true
},
phoneNumber:{
    type:String,
    required:true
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
    required:true
},
playerName:{
   type:String,
   required:true
},
preferredProgramme: {
    type: String,
    enum: ['Full-Time', 'Part-Time'],
    default: null
},
ageGroup: {
    type: Number,
    required:true,
    enum: [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
     default: null
},
 dateOfBirth: {
    type: String,
    required:true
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

const Guardian = mongoose.model('Guardian', guardianSchema)

module.exports = Guardian