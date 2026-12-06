const express=require("express")
const profileRouter=express.Router()
const {userAuth}=require("../middleAuth/auth")
const {findProfile,editprofile}=require("../controller/userController")

profileRouter.get("/profile/view",userAuth,findProfile)
profileRouter.get("/profile/edit",userAuth,editprofile)
profileRouter.get("/profile/password",userAuth,findProfile)
module.exports=profileRouter