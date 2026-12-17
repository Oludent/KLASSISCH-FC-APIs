const jwt = require('jsonwebtoken')
const guardianModel = require('../models/guardianModel')


exports.authenticate = async(req, res, next) =>{
    try {
        const auth = req.headers.authorization;

        if(!auth){
            return res.status(401).json({
                message: 'Auth not found'

            })
        }

        const token = auth.split(' ')[1]

        const decoded = await jwt.verify(token, process.env.JWT_SECRET)

        const guardian = await guardianModel.findById(decoded.id)

        if(!guardian){
            return res.status(401).json({
                message: `Auth Failed: Guardian not found`
            })
        }

        req.guardian = decoded

        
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