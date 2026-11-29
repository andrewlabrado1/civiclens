const jwt = require("jsonwebtoken")

function requireAuth(req,res,next){
    //retrieve the authorization header
    const authHeader = req.headers.authorization

    //reject request without an authorization header
    if(!authHeader){
        return res.status(401).json({
            message: "Authorization token required"
        })
    }

    //split auth header into two parts
    const parts = authHeader.trim().split(/\s+/)
    //validate the bearer format
    if(parts.length !== 2 || parts[0] !== "Bearer"){
        return res.status(401).json({
            message: "Invalid authorization format"
        })
    }
    //extract the JWT
    const token = parts[1]

    //verify jwt
    try{
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"]}
        )

        //attach the verified user id to the request
        req.user = {
            id: decoded.userId
        }
        // continue the next middleware/controller
        next()

    }catch(error){
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}

module.exports = requireAuth