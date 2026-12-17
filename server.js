require('dotenv').config()
const express = require('express')
require('./config/database');


const PORT = process.env.PORT || 1234

const app = express()



const playerRouter = require('./routes/playerRouter');
const guardianRouter = require('./routes/guardianRouter');
const productRouter = require('./routes/productRouter')
const cartRouter = require ('./routes/cartRouter')


const cors = require('cors');
const morgan = require('morgan');


app.use(cors({
    origin: '*',
}));
app.use(express.json());

app.use(morgan('dev'));



app.use(playerRouter)
app.use(guardianRouter)
app.use(productRouter)
app.use(cartRouter)


app.listen(PORT, ()=>{
    console.log(`Server is runing on PORT: ${PORT}`)
})