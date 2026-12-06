const express = require("express");
const router = express.Router();
const {createUser,finduser,finduserbyId,updateuser,loginUser,findProfile,sendConnectionReq}=require("../controller/userController")


router.get("/getuser",finduser)
router.get("/getuserbyId/:userId",finduserbyId)
router.patch("/updateuser/:userId",updateuser)

module.exports = router;
