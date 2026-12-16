require('node:dns').setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express')
require('dotenv').config()
require('./config/database')


const PORT = process.env.PORT || 1234

const app = express()
const playerRouter = require('./routes/playerRouter')
const guardianRouter = require('./routes/guardianRouter')

app.use(express.json())
app.use(playerRouter)
app.use(guardianRouter)

app.listen(PORT, ()=>{
    console.log(`Server is runing on PORT: ${PORT}`)
})