const jwt=require("jsonwebtoken")
const userModel=require("../Models/userModel")
const userAuth=async (req,res,next)=>{
// read the token from request
try{
const cookieparser=req.cookies
// console.log("find",token)
const {token}=cookieparser
if(!token){
    throw new Error("Invalid Token")
}

const decodemessage=await jwt.verify(token,"Node#37878")
// console.log("findk",decodemessage)
const user=await userModel.findById({_id:decodemessage._id})
// console.log("find",user)
if(!user){
    throw new Error("User Not Found")
}
req.user=user
// console.log("req.user",req.user)
next()
} catch (err) {
    res.status(400).send({ status: false, message: err.message });
  }
// return res.status(200).send({status:true,data:finduser})
// validate the token
// find the user
}
module.exports={userAuth}