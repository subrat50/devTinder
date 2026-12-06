const express=require("express")
const requestRouter=express.Router()
const {userAuth}=require("../middleAuth/auth")
const {sendConnectionReq}=require("../controller/userController")
const { sendconnection, requsetreview } = require("../controller/connectionController")

requestRouter.post("/request/send/:status/:toUserId",userAuth,sendconnection)
requestRouter.post("/request/review/:status/:requestId",userAuth,requsetreview)
module.exports=requestRouter