const { Error } = require("mongoose");
const userModel = require("../Models/userModel.js");
const { validatesignupdata, validateProfiledata } = require("../utils/validation.js");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const connectionModel = require("../Models/connectionModel.js");
const createUser = async (req, res) => {
  try {
    // validation data
    validatesignupdata(req);
    const { password, email } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("hashed", hashedPassword);
    // let requestbody = req.body;
    // console.log("requestbody",requestbody)
    let findemail = await userModel.findOne({ email: email });
    // console.log("findemail",findemail)
    if (findemail) {
      throw new Error("Email is already register");
    }
    let newUser = await userModel.create({
      ...req.body,
      password: hashedPassword,
    });

    // console.log("new user",newUser)
    return res.status(201).send({ status: true, data: newUser });
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};

// login api
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await userModel.findOne({ email: email });
    if (!user) {
      throw new Error("invalid credential");
    }
    const ispasswordvalid = await bcrypt.compare(password, user.password);
    if (ispasswordvalid) {
      const token = await user.getJwt()
      console.log("token", token);
      res.cookie("token",token);
      res.status(200).send({ status: true, message: "login sucessfully" });
    } else {
      res.status(200).send({ status: false, message: "invalid credential" });
    }
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};

// logout api 
const logout=async (req,res)=>{
   res.clearCookie("token",null, {
      path: "/login"
    });                                                                                                                                         
//  res.cookie("token",null,{


//   expires:new Date(Date.now())
//  })
 res.send({status:true,message:"log out successfully"})
}

// feed api -get api
// find all user
const finduser = async (req, res) => {
  try {
    // const alluser = req.query;
    // console.log("all", alluser);
    const findAll = await userModel.find({}).select("-password");
    console.log("all", findAll);
    if (!findAll) {
      return res.status(404).send({ status: false, message: "no user found" });
    } else {
      return res.status(200).send({ status: true, data: findAll });
    }
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};

// find user by id
const finduserbyId = async (req, res) => {
  const userId = req.params?.userId;
  try {
    const findalluser = await userModel
      .findById({ _id: userId })
      .select("-password");
    if (!findalluser) {
      return res
        .status(404)
        .send({ status: false, message: "User is not found" });
    }
    return res.status(200).send({ status: true, data: findalluser });
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};

// update user by id
const updateuser = async (req, res) => {
  const userId = req.params?.userId;
  console.log("userId", userId);
  const data = req.body;
  try {
    const allowed_filed = ["gender", "photourl", "about", "skills", "email"];
    const isupdateallowed = Object.keys(data).every((key) =>
      allowed_filed.includes(key),
    );
    if (!isupdateallowed) {
      throw new Error("Update not allowed");
    }

    const findandupdate = await userModel.findByIdAndUpdate(
      { _id: userId },
      data,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    console.log(findandupdate);
    return res.status(200).send({ status: true, data: findandupdate });
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};
// find profile after login
const findProfile=async(req,res)=>{
  try{
  
  const decodemessage=req.user
  console.log("decodemessage",req)
  const finduser=await userModel.findById({_id:decodemessage._id})
   if(!finduser){
    throw new Error ("User Not Found")
  }
  return res.status(200).send({status:true,data:finduser})
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
}
const editprofile=async(req,res)=>{
  try{
if(!validateProfiledata(req)){
  throw new Error ("invalid Edit request")
}
const loggedinUser=req.user

object.keys(req.body).forEach(key=>(loggedinUser(key)=req.body(key)))
 await  loggedinUser.save()
 res.status(200).send({status:true,message:'${loggedinUser.firstName},your profile updated successfully',data:loggedinUser})
   } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
}
// change password
const changepassword=async (req,res)=>{
const loggedinUser=req.user
const {currentPassword,newPassword}=req.body
if(!loggedinUser){
   throw new Error ("please loggedIn ")
}
const checkedPass= await bcrypt.compare(currentPassword,loggedinUser.password)
if(!checkedPass){
  throw new Error ("Password is not correct")
}
const hashedPass=await bcrypt.hash(newPassword,10)
const updatepassword=await userModel.findByIdAndUpdate(loggedinUser._id,{
password:hashedPass
},{new:true,runValidators:true})
return res.status(200).send({status:true,message:"password is updated",data:updatepassword})
}
// send connection request
const sendConnectionReq=async(req,res)=>{
  const user=req.user
console.log(user.firstName+"sent request")
}

const userfeedApi=async(req,res)=>{
  try{
    // users sees all the usercard
// first the loggedin user dont see his card  /
// should not see his already connection card
// loggedin user dont see accpeted and ignored profile
// already sent to connection request his card dont show 
// they see only intrested profile and new people profile whose new to the platform
// see all people post
// add pagination page and no come from params
const loggedinUser=req.user
// parseInt convert string to intiger
const page=parseInt(req.query.page) || 1
let limit=parseInt(req.query.limit) || 10
limit=limit>50?50:limit
const skip=(page-1)*limit
const findAllConnection=await connectionModel.find({
  $or:[
    {
      fromUserId:loggedinUser._id
    },
    {
      toUserId:loggedinUser._id
    }
  ]
})
const hideConnectedUser= new Set()
findAllConnection.forEach((req)=>{
  hideConnectedUser.add(req.fromUserId,toString());
  hideConnectedUser.add(req.toUserId.toString())
})
console.log("hideConnectedUser",hideConnectedUser)
// Array.from(hideConnectedUser) thi is the which convert set into n array
const findalluser=await userModel.find({
 $and:[{_id:{
    $nin:Array.from(hideConnectedUser)
  }},
  {
    _id:{
      $ne:loggedinUser._id
    }
  }
]

}).select("firstName lastName photoUrl about skills").skip(skip).limit(limit)
return res.status(200).send({status:true,data:findalluser})
  }
  catch (err) {
    res.status(500).send({ status: false, message: err.message })   
  }
}

module.exports = {userfeedApi, createUser, loginUser,logout, finduser, finduserbyId, updateuser ,findProfile,sendConnectionReq,logout,editprofile};


