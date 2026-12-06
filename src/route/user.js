const express=require("express")
const { userAuth } = require("../middleAuth/auth")
const { pendingRequest, allConnection } = require("../controller/requestcontroller")
const { userfeedApi } = require("../controller/userController")
const userRoute=express.Router()
userRoute.get("/user/requests/received",userAuth,pendingRequest)
userRoute.get("/user/connections",userAuth,allConnection)
userRoute.get("/user/feed",userAuth,userfeedApi)
module.exports=userRoute