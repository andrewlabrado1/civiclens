const bcrypt = require("bcrypt")
const User = require("../models/User")
const jwt = require("jsonwebtoken")
const { extensions } = require("sequelize/lib/utils/validator-extras")

async function registerUser(req,res){
    try{
        //retrieve submitted credentials
        const{ email, password } = req.body ?? {}
        //check if valid email provided
        if(typeof email !== "string" || !email.trim()){
            return res.status(400).json({
                message: "Email is required"
            })
        }

        //delete whitespace, lowercase entry
        const normalizedEmail = email.trim().toLowerCase()
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        //verify password is email, whitespace cleared, and lowercase
        if(!emailPattern.test(normalizedEmail)){
            return res.status(400).json({
                message: "Invalid email format"
            })
        }
        //verify string and length of password
        if(typeof password !== "string" || password.length < 12){
            return res.status(400).json({
                message: "Password must be at least 12 characters"
            })
        }
        //check if email is already registered, searches sql
        const existingUser = await User.findOne({
            where: {
                email: normalizedEmail
            }
        })

        if(existingUser){
            return res.status(409).json({
                message: "Email is already registered"
            })
        }
        //hash pw
        const hashedPassword = await bcrypt.hash(password, 12)
        //save user to sql
        const newUser = await User.create({
            email: normalizedEmail,
            password: hashedPassword
        })
        //return a successful response
        return res.status(201).json({
            id: newUser.id,
            email: newUser.email
        })
    } catch(error){
        if(error.name === "SequelizeUniqueConstraintError"){
            return res.status(409).json({
                message: "Email is already registered"
            })
        }
        console.error("Registration failed")

        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

async function loginUser(req,res){
    try{
        const { email, password } = req.body ?? {}

        if(
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ){
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const existingUser = await User.findOne({
            where: {
                email: normalizedEmail
            }
        })

        if(!existingUser){
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const checkMatch = await bcrypt.compare(
            password,
            existingUser.password
        )

        if(!checkMatch){
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            {userId: existingUser.id},
            process.env.JWT_SECRET,
            { expiresIn: "1h"}
        )

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: existingUser.id,
                email: existingUser.email
            }
        })
    } catch(error){
        console.error("Login failed", error)

        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

module.exports = { registerUser, loginUser }