const express=require("express")
const authRouter=express.Router()
const {createUser,loginUser,logout}=require("../controller/userController")

authRouter.post("/signup",createUser)
authRouter.post("/login",loginUser)
authRouter.post("/logout",logout)
module.exports=authRouter