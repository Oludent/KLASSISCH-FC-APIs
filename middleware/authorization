const jwt = require('jsonwebtoken')
const playerModel = require('../models/playerModel')


exports.authenticate = async(req, res, next) =>{
    try {
        const auth = req.headers.authorization;

        if(!auth){
            return res.status(401).json({
                message: 'Auth not found'

            })
        }

        const token = auth.split(' ')[1]

        const decodedToken = await jwt.verify(token, process.env.JWT_SECRET)

        const player = await playerModel.findById(decodedToken.id)

        if(!player){
            return res.status(401).json({
                message: `Auth Failed: Player not found`
            })
        }

        req.player = decodedToken

        
        next()


    } catch (error) {
        if(error instanceof jwt.TokenExpiredError || error instanceof jwt.JsonWebTokenError){
            message: `Session expired, please login again`
        }
        res.status(500).json({
            message: error.message
        })
    }
}