const express=require("express")
const authController=require("../controllers/auth.controller")

const router=express.Router()

router.post("/auth/register",authController.registerUser)
router.post("/auth/login",authController.loginUser)
router.get("/auth/me",authController.getCurrentUser)
router.get("/users",authController.getAllUsers)

module.exports=router
