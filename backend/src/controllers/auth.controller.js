const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")
const userModel=require("../models/user.model")

function userData(user){
    return {
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role
    }
}

async function registerUser(req,res){
    try{
        const { name,email,password,role }=req.body

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }

        if(password.length<8){
            return res.status(400).json({
                success:false,
                message:"Password should be at least 8 characters"
            })
        }

        const isUserAlreadyExist=await userModel.findOne({ email })

        if(isUserAlreadyExist){
            return res.status(409).json({
                success:false,
                message:"User already exist"
            })
        }

        const passwordHash=await bcrypt.hash(password,10)

        const user=await userModel.create({
            name,
            email,
            passwordHash,
            role:role || "user"
        })

        const token=jwt.sign({
            id:user._id,
            email:user.email,
            role:user.role
        },process.env.JWT_SECRETKEY,{ expiresIn:process.env.JWT_EXPIRES_IN || "1d" })

        res.cookie("token",token)

        res.status(201).json({
            success:true,
            message:"Registered successfully",
            data:{
                user:userData(user),
                token
            }
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function loginUser(req,res){
    try{
        const { email,password }=req.body

        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required"
            })
        }

        const user=await userModel.findOne({ email })

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            })
        }

        const isPasswordCorrect=await bcrypt.compare(password,user.passwordHash)

        if(!isPasswordCorrect){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            })
        }

        const token=jwt.sign({
            id:user._id,
            email:user.email,
            role:user.role
        },process.env.JWT_SECRETKEY)

        res.cookie("token",token)

        res.status(200).json({
            success:true,
            message:"Login successful",
            data:{
                user:userData(user),
                token
            }
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function getCurrentUser(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({   
                success:false,
                message:"User not found"
            })
        }

        res.status(200).json({
            success:true,
            data:userData(user)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function getAllUsers(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        if(user.role!=="admin"){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            })
        }

        const users=await userModel.find().sort({ createdAt:-1 })

        res.status(200).json({
            success:true,
            data:users.map(userData)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

module.exports={ registerUser,loginUser,getCurrentUser,getAllUsers,userData }
