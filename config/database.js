const mongoose = require('mongoose')

const URI = process.env.MONGODB_URI

mongoose.connect(URI).
then(()=>{
    console.log(`MONGO_DB DATABASE CONNECTION SUCCESSFUL!`)
})
.catch((error)=>{
    console.log(`MONGO_DB DATABASE CONNECTION FAILED!`, error.message)
})