const express = require('express')
require('dotenv').config()
require('./config/database')


const PORT = process.env.PORT || 1234

const app = express()
const playerRouter = require('./routes/playerRouter')
const orderRouter = require ('./routes/orderRouter')
const productRouter = require('./routes/productRouter')
const cartItemRouter = require('./routes/cartItemRouter')
const cartRouter = require ('./routes/cartRouter')
const categoryRouter = require ('./routes/categoryRouter')


app.use(express.json())
app.use(playerRouter,orderRouter,productRouter,cartItemRouter, cartRouter, categoryRouter)

app.listen(PORT, ()=>{
    console.log(`Server is runing on PORT: ${PORT}`)
})